const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const zlib = require('node:zlib');

const source = fs.readFileSync(path.join(__dirname, '..', 'ipad-devtools-source.js'), 'utf8');
const parserStart = source.indexOf('// EXTENSION_PACKAGE_PARSER_START');
const parserEnd = source.indexOf('// EXTENSION_PACKAGE_PARSER_END', parserStart);
assert.notEqual(parserStart, -1, 'package parser start marker exists in the source');
assert.notEqual(parserEnd, -1, 'package parser end marker exists in the source');

const parserContext = vm.createContext({
  ArrayBuffer,
  Blob,
  DataView,
  DecompressionStream: globalThis.DecompressionStream,
  Math,
  Promise,
  Response,
  TextDecoder,
  Uint8Array,
  URL
});
vm.runInContext(
  `${source.slice(parserStart, parserEnd)}\n` +
    'this.parseZipOrCrx = parseZipOrCrx;\n' +
    'this.extractExtensionId = extractExtensionId;\n' +
    'this.normalizeExtensionArchivePath = normalizeExtensionArchivePath;',
  parserContext
);

const discoveryStart = source.indexOf('// EXTENSION_DISCOVERY_TEST_START');
const discoveryEnd = source.indexOf('// EXTENSION_DISCOVERY_TEST_END', discoveryStart);
assert.notEqual(discoveryStart, -1, 'extension discovery helper start marker exists');
assert.notEqual(discoveryEnd, -1, 'extension discovery helper end marker exists');
const discoveryContext = vm.createContext({ URL, extractExtensionId: parserContext.extractExtensionId });
vm.runInContext(
  `${source.slice(discoveryStart, discoveryEnd)}\n` +
    'this.parseGoogleStoreSearchResults = parseGoogleStoreSearchResults;\n' +
    'this.firefoxAddonStableId = firefoxAddonStableId;\n' +
    'this.parseFirefoxAddonSlug = parseFirefoxAddonSlug;\n' +
    'this.normalizeFirefoxDownloadUrl = normalizeFirefoxDownloadUrl;\n' +
    'this.normalizeFirefoxAddonResult = normalizeFirefoxAddonResult;',
  discoveryContext
);

const storageStart = source.indexOf('// EXTENSION_STORAGE_TEST_START');
const storageEnd = source.indexOf('// EXTENSION_STORAGE_TEST_END', storageStart);
assert.notEqual(storageStart, -1, 'extension storage helper start marker exists');
assert.notEqual(storageEnd, -1, 'extension storage helper end marker exists');
const localStorageValues = new Map();
const localStorageMock = {
  getItem(key) { return localStorageValues.has(key) ? localStorageValues.get(key) : null; },
  setItem(key, value) { localStorageValues.set(key, String(value)); },
  removeItem(key) { localStorageValues.delete(key); }
};
const storageContext = vm.createContext({ Blob, Promise, localStorage: localStorageMock });
let supportsRawDeflate = typeof globalThis.DecompressionStream === 'function';
if (supportsRawDeflate) {
  try { new globalThis.DecompressionStream('deflate-raw'); } catch (error) { supportsRawDeflate = false; }
}
vm.runInContext(
  'const extensionStorageListenerMap = new Map();\n' +
    `${source.slice(storageStart, storageEnd)}\n` +
    'this.createExtensionStorage = createExtensionStorage;\n' +
    'this.extensionStorageEvent = extensionStorageEvent;',
  storageContext
);


const registrationStart = source.indexOf('// EXTENSION_REGISTRATION_TEST_START');
const registrationEnd = source.indexOf('// EXTENSION_REGISTRATION_TEST_END', registrationStart);
assert.notEqual(registrationStart, -1, 'extension registration start marker exists');
assert.notEqual(registrationEnd, -1, 'extension registration end marker exists');
const registrationState = { extensions: [], logs: [], runs: [] };
const registrationContext = vm.createContext({
  Blob,
  Date,
  MAX_EXTENSION_ARCHIVE_ENTRIES: 10000,
  MAX_EXTENSION_ENTRY_BYTES: 2 * 1024 * 1024,
  MAX_EXTENSION_TEXT_BYTES: 3 * 1024 * 1024,
  addLog: (...args) => registrationState.logs.push(args),
  extractExtensionId: parserContext.extractExtensionId,
  loadExtensions: () => registrationState.extensions,
  normalizeExtensionArchivePath: parserContext.normalizeExtensionArchivePath,
  renderExtensionsView() {},
  runMatchingExtensions: (...args) => registrationState.runs.push(args),
  stableLocalExtensionId: () => 'local-0000000000000000',
  writeExtensions: extensions => { registrationState.extensions = extensions; return true; }
});
vm.runInContext(
  `${source.slice(registrationStart, registrationEnd)}\nthis.registerParsedExtension = registerParsedExtension;`,
  registrationContext
);

const matchingStart = source.indexOf('// EXTENSION_MATCHING_TEST_START');
const matchingEnd = source.indexOf('// EXTENSION_MATCHING_TEST_END', matchingStart);
assert.notEqual(matchingStart, -1, 'extension matching start marker exists');
assert.notEqual(matchingEnd, -1, 'extension matching end marker exists');
const matchingContext = vm.createContext({ URL });
vm.runInContext(
  `${source.slice(matchingStart, matchingEnd)}\nthis.extensionContentScriptMatches = extensionContentScriptMatches;\nthis.extensionMatchPatternMatches = extensionMatchPatternMatches;`,
  matchingContext
);

const bundleStart = source.indexOf('// EXTENSION_BUNDLE_TEST_START');
const bundleEnd = source.indexOf('// EXTENSION_BUNDLE_TEST_END', bundleStart);
assert.notEqual(bundleStart, -1, 'extension bundle start marker exists');
assert.notEqual(bundleEnd, -1, 'extension bundle end marker exists');
const bundleContext = vm.createContext({ normalizeExtensionArchivePath: parserContext.normalizeExtensionArchivePath });
vm.runInContext(
  `${source.slice(bundleStart, bundleEnd)}\nthis.extensionBundleFiles = extensionBundleFiles;`,
  bundleContext
);
function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeZip(entries, { dataDescriptor = false } = {}) {
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;

  for (const entry of entries) {
    const name = Buffer.from(entry.name, 'utf8');
    const raw = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const method = entry.method === undefined ? 0 : entry.method;
    const compressed = method === 8 ? zlib.deflateRawSync(raw) : raw;
    const checksum = crc32(raw);
    const flags = dataDescriptor ? 0x08 : 0;

    const local = Buffer.alloc(30 + name.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(flags, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt32LE(dataDescriptor ? 0 : checksum, 14);
    local.writeUInt32LE(dataDescriptor ? 0 : compressed.length, 18);
    local.writeUInt32LE(dataDescriptor ? 0 : raw.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    name.copy(local, 30);
    localParts.push(local, compressed);

    let localEntryLength = local.length + compressed.length;
    if (dataDescriptor) {
      const descriptor = Buffer.alloc(16);
      descriptor.writeUInt32LE(0x08074b50, 0);
      descriptor.writeUInt32LE(checksum, 4);
      descriptor.writeUInt32LE(compressed.length, 8);
      descriptor.writeUInt32LE(raw.length, 12);
      localParts.push(descriptor);
      localEntryLength += descriptor.length;
    }

    const central = Buffer.alloc(46 + name.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(flags, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(localOffset, 42);
    name.copy(central, 46);
    centralParts.push(central);
    localOffset += localEntryLength;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralDirectory.length, 12);
  end.writeUInt32LE(localOffset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, centralDirectory, end]);
}

function toArrayBuffer(buffer) {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
}

const manifest = JSON.stringify({
  manifest_version: 3,
  name: 'Fixture extension',
  version: '1.2.3',
  content_scripts: [{ matches: ['https://example.com/*'], js: ['content.js'], css: ['styles.css'] }]
});
const contentScript = 'document.documentElement.dataset.extensionFixture = "loaded";';
const stylesheet = 'body { color: rgb(1, 2, 3); }';

async function parse(buffer) {
  return parserContext.parseZipOrCrx(toArrayBuffer(buffer));
}

test('normalizes exported JSON backups and manifest-only imports', () => {
  const data = {
    id: 'abcdefghijklmnopabcdefghijklmnop',
    enabled: false,
    manifest: { manifest_version: 3, name: 'Backup' },
    scripts: { './content.js': contentScript },
    styles: { './styles.css': stylesheet }
  };
  const bundle = bundleContext.extensionBundleFiles(data);
  assert.equal(bundle.manifestOnly, false);
  assert.equal(bundle.id, data.id);
  assert.equal(bundle.enabled, false);
  assert.equal(bundle.files['content.js'], contentScript);
  assert.equal(bundle.files['styles.css'], stylesheet);
  assert.equal(bundle.files['manifest.json'], JSON.stringify(data.manifest));

  const manifestOnly = bundleContext.extensionBundleFiles({ manifest: data.manifest });
  assert.equal(manifestOnly.manifestOnly, true);
  assert.equal(manifestOnly.files['manifest.json'], JSON.stringify(data.manifest));
  assert.equal(bundleContext.extensionBundleFiles(data.manifest), null);
});

test('applies Chrome match patterns, exclusions, and include/exclude globs', () => {
  const contentScript = {
    matches: ['https://*.example.com/*'],
    exclude_matches: ['https://private.example.com/*'],
    include_globs: ['*example.com/path*'],
    exclude_globs: ['*blocked=*']
  };
  assert.equal(matchingContext.extensionContentScriptMatches(contentScript, 'https://docs.example.com/path?ok=1'), true);
  assert.equal(matchingContext.extensionContentScriptMatches(contentScript, 'https://private.example.com/path?ok=1'), false);
  assert.equal(matchingContext.extensionContentScriptMatches(contentScript, 'https://docs.example.com/other?ok=1'), false);
  assert.equal(matchingContext.extensionContentScriptMatches(contentScript, 'https://docs.example.com/path?blocked=1'), false);
  assert.equal(matchingContext.extensionMatchPatternMatches('https://example.com/a', 'https://example.com/*'), true);
  assert.equal(matchingContext.extensionMatchPatternMatches('https://sub.example.com/a', 'https://example.com/*'), false);
  assert.equal(matchingContext.extensionMatchPatternMatches('https://example.com/a', '<all_urls>'), true);
});

test('registers Manifest V2/V3 metadata, referenced files, and requested permissions', async () => {
  registrationState.extensions = [];
  registrationState.logs = [];
  registrationState.runs = [];
  const id = 'abcdefghijklmnopabcdefghijklmnop';
  const manifestObject = {
    manifest_version: 3,
    name: 'Fixture extension',
    version: '1.2.3',
    permissions: ['storage', 'tabs'],
    host_permissions: ['https://example.com/*'],
    content_scripts: [{
      matches: ['https://example.com/*'],
      exclude_matches: ['https://example.com/private/*'],
      include_globs: ['*example.com/*'],
      js: ['content.js'],
      css: ['styles.css']
    }]
  };
  const record = await registrationContext.registerParsedExtension({
    'package/manifest.json': JSON.stringify(manifestObject),
    'package/content.js': contentScript,
    'package/styles.css': stylesheet
  }, id, { source: 'Chrome Web Store' });

  assert.equal(record.id, id);
  assert.equal(record.manifestVersion, 3);
  assert.equal(record.scripts['content.js'], contentScript);
  assert.equal(record.styles['styles.css'], stylesheet);
  assert.deepEqual(Array.from(record.requestedPermissions), ['storage', 'tabs', 'https://example.com/*']);
  assert.equal(record.contentScripts[0].exclude_matches[0], 'https://example.com/private/*');
  assert.equal(record.missingFiles.length, 0);
  assert.equal(registrationState.runs.length, 1, 'a new enabled package is scheduled for the current page');
  assert.equal(registrationState.extensions.length, 1);

  await assert.rejects(
    () => registrationContext.registerParsedExtension({ 'manifest.json': JSON.stringify({ manifest_version: 1 }) }),
    /Only Manifest V2 and V3/);
  assert.equal(registrationState.extensions.length, 1, 'invalid manifests are not saved');
});

test('uses a stable Firefox Add-ons slug identity when updating a package', async () => {
  registrationState.extensions = [];
  registrationState.runs = [];
  const stableId = 'firefox-fixture-addon';
  const makeFiles = version => ({
    'manifest.json': JSON.stringify({
      manifest_version: 3,
      name: 'Firefox fixture',
      version,
      content_scripts: [{ matches: ['https://example.com/*'], js: ['content.js'] }]
    }),
    'content.js': `window.fixtureVersion = '${version}';`
  });
  const first = await registrationContext.registerParsedExtension(makeFiles('1.0.0'), '', {
    source: 'Firefox Add-ons', stableId
  });
  const updated = await registrationContext.registerParsedExtension(makeFiles('1.1.0'), '', {
    source: 'Firefox Add-ons', stableId
  });
  assert.equal(first.id, stableId);
  assert.equal(updated.id, stableId);
  assert.equal(updated.version, '1.1.0');
  assert.equal(updated.source, 'Firefox Add-ons');
  assert.equal(registrationState.extensions.length, 1, 'the stable Firefox listing ID replaces the existing package');
  assert.equal(registrationState.runs.length, 1, 'an update does not duplicate the newly-installed run');
  const restored = await registrationContext.registerParsedExtension(makeFiles('1.2.0'), stableId, {
    source: 'JSON backup'
  });
  assert.equal(restored.id, stableId, 'Firefox identity survives JSON backup import');
  assert.equal(registrationState.extensions.length, 1);
});

test('extracts deflated entries from the ZIP central directory, including data descriptors', { skip: !supportsRawDeflate }, async () => {
  const files = await parse(makeZip([
    { name: 'manifest.json', data: manifest, method: 8 },
    { name: 'content.js', data: contentScript, method: 8 },
    { name: 'styles.css', data: stylesheet, method: 8 },
    { name: 'icons/icon.png', data: Buffer.from([0, 1, 2, 3]) }
  ], { dataDescriptor: true }));

  assert.equal(files['manifest.json'], manifest);
  assert.equal(files['content.js'], contentScript);
  assert.equal(files['styles.css'], stylesheet);
  assert.equal(Object.keys(files).some(name => name.endsWith('.png')), false, 'binary assets are not persisted');
});

test('parses stored entries and normalizes Windows-style package paths', async () => {
  const files = await parse(makeZip([
    { name: 'package\\manifest.json', data: manifest, method: 0 },
    { name: 'package\\content.js', data: contentScript, method: 0 }
  ]));
  assert.equal(files['package/manifest.json'], manifest);
  assert.equal(files['package/content.js'], contentScript);
});

test('handles CRX2 headers before the embedded ZIP data', async () => {
  const zip = makeZip([{ name: 'manifest.json', data: manifest }]);
  const header = Buffer.alloc(16);
  header.write('Cr24', 0, 'ascii');
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(2, 8);
  header.writeUInt32LE(3, 12);
  const files = await parse(Buffer.concat([header, Buffer.from('pk'), Buffer.from('sig'), zip]));
  assert.equal(files['manifest.json'], manifest);
});

test('handles CRX3 headers before the embedded ZIP data', async () => {
  const zip = makeZip([{ name: 'manifest.json', data: manifest }]);
  const header = Buffer.alloc(12);
  header.write('Cr24', 0, 'ascii');
  header.writeUInt32LE(3, 4);
  header.writeUInt32LE(4, 8);
  const files = await parse(Buffer.concat([header, Buffer.from([0x0a, 0x02, 0x01, 0x02]), zip]));
  assert.equal(files['manifest.json'], manifest);
});

test('rejects truncated or checksum-corrupted packages', async () => {
  const zip = makeZip([{ name: 'manifest.json', data: manifest }]);
  await assert.rejects(() => parse(zip.subarray(0, 20)), /ZIP end-of-directory|truncated/i);

  const damaged = Buffer.from(zip);
  const centralOffset = damaged.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
  assert.notEqual(centralOffset, -1);
  damaged[centralOffset + 16] ^= 0xff;
  await assert.rejects(() => parse(damaged), /checksum/i);
});

test('accepts bare IDs and canonical Web Store URLs, but rejects unrelated hosts', () => {
  const id = 'abcdefghijklmnopabcdefghijklmnop';
  assert.equal(parserContext.extractExtensionId(id), id);
  assert.equal(parserContext.extractExtensionId(`https://chromewebstore.google.com/detail/sample/${id}?hl=en`), id);
  assert.equal(parserContext.extractExtensionId(`https://chrome.google.com/webstore/detail/sample/${id}`), id);
  assert.equal(parserContext.extractExtensionId(`https://example.com/detail/${id}`), null);
  assert.equal(parserContext.extractExtensionId(`https://chromewebstore.google.com/detail/sample?id=${id}`), null);
  assert.equal(parserContext.extractExtensionId('not-an-extension-id'), null);
});

test('parses Google Chrome Web Store results from trusted store links only', () => {
  const firstId = 'abcdefghijklmnopabcdefghijklmnop';
  const secondId = 'ponmlkjihgfedcbaponmlkjihgfedcba';
  const html = `<a href="/detail/reader-tools/${firstId}" aria-label="Reader &amp; Tools"><span>Open listing</span></a>` +
    `<a href="https://example.com/detail/fake/${secondId}">External result</a>` +
    `<a href="/detail/other/${secondId}">Open</a>` +
    `<a href="/detail/duplicate/${firstId}">Duplicate</a>`;
  const results = Array.from(discoveryContext.parseGoogleStoreSearchResults(html));
  assert.deepEqual(results.map(result => result.id), [firstId, secondId]);
  assert.equal(results[0].name, 'Reader & Tools');
  assert.equal(results[0].storeUrl, `https://chromewebstore.google.com/detail/${firstId}`);
  assert.equal(results[1].name, `Chrome extension ${secondId}`, 'generic action labels are not mistaken for extension names');
});

test('keeps Extensions as a separate top-level page with registered navigation icons', () => {
  assert.match(source, /data-tab="extensions"><span class="tab-icon">\$\{ICONS\.extensions\}<\/span>Extensions/);
  assert.match(source, /<div id="extensions-pane">/);
  assert.doesNotMatch(source, /data-us-tab="extensions"|id="us-view-extensions"/);
  assert.match(source, /expand:`<svg/);
  assert.match(source, /search:`<svg/);
});

test('normalizes Firefox Add-ons search results and restricts download URLs to Mozilla XPI hosts', () => {
  const slug = 'tracker-blocker';
  const downloadUrl = 'https://addons.mozilla.org/firefox/downloads/file/42/tracker_blocker-2.1.xpi?src=search';
  const addon = discoveryContext.normalizeFirefoxAddonResult({
    id: 42,
    guid: 'tracker-blocker@example.org',
    slug,
    name: { 'en-US': 'Tracker Blocker' },
    summary: { 'en-US': 'Blocks unwanted trackers.' },
    authors: [{ name: 'Example publisher' }],
    ratings: { average: 4.6 },
    average_daily_users: 12345,
    current_version: { version: '2.1', file: { url: downloadUrl } }
  });
  assert.equal(addon.name, 'Tracker Blocker');
  assert.equal(addon.summary, 'Blocks unwanted trackers.');
  assert.equal(addon.author, 'Example publisher');
  assert.equal(addon.rating, 4.6);
  assert.equal(addon.users, 12345);
  assert.equal(addon.stableId, 'firefox-tracker-blocker');
  assert.equal(addon.downloadUrl, downloadUrl);
  assert.equal(discoveryContext.parseFirefoxAddonSlug('ublock-origin'), 'ublock-origin');
  assert.equal(discoveryContext.parseFirefoxAddonSlug('https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/'), 'ublock-origin');
  assert.equal(discoveryContext.parseFirefoxAddonSlug('https://addons.mozilla.org.evil.example/firefox/addon/ublock-origin/'), null);
  assert.equal(discoveryContext.parseFirefoxAddonSlug('http://addons.mozilla.org/firefox/addon/ublock-origin/'), null);
  assert.equal(discoveryContext.normalizeFirefoxDownloadUrl('https://example.com/extension.xpi'), '');
  assert.equal(discoveryContext.normalizeFirefoxDownloadUrl('https://addons.mozilla.org/downloads/extension.zip'), '');
  assert.equal(discoveryContext.normalizeFirefoxAddonResult({ slug: '../bad' }), null);
});

test('provides promise and callback storage with separate local/sync namespaces', async () => {
  localStorageValues.clear();
  const local = storageContext.createExtensionStorage('fixture-extension', 'local');
  const sync = storageContext.createExtensionStorage('fixture-extension', 'sync');
  const storageEvents = [];
  storageContext.extensionStorageEvent('fixture-extension').addListener((changes, area) => storageEvents.push({ changes, area }));

  await local.set({ count: 2, enabled: true });
  const localValue = await local.get('count');
  assert.equal(localValue.count, 2);
  const defaults = await local.get({ count: 0, label: 'default' });
  assert.equal(defaults.count, 2);
  assert.equal(defaults.label, 'default');
  await sync.set({ count: 9 });
  assert.equal((await sync.get('count')).count, 9);
  assert.equal((await local.get('count')).count, 2, 'sync and local areas use different keys');

  let callbackValue;
  await local.get(value => { callbackValue = value; });
  assert.equal(callbackValue.enabled, true, 'the get(callback) overload is supported');
  assert.ok(await local.getBytesInUse() > 0);
  assert.equal(storageEvents.at(-1).area, 'sync');

  await local.remove('count');
  assert.equal((await local.get('count')).count, undefined);
  await local.clear();
  assert.equal(Object.keys(await local.get()).length, 0);

  localStorageValues.set('__ipad_ext_storage_legacy-id__', JSON.stringify({ retained: true }));
  const migrated = storageContext.createExtensionStorage('legacy-id', 'local');
  assert.equal((await migrated.get('retained')).retained, true);
  assert.equal(localStorageValues.has('__ipad_ext_storage_legacy-id_local__'), true, 'legacy per-extension values migrate to the local area');
});

test('rejects unsafe archive paths', () => {
  assert.equal(parserContext.normalizeExtensionArchivePath('./nested/content.js'), 'nested/content.js');
  assert.equal(parserContext.normalizeExtensionArchivePath('../content.js'), '');
  assert.equal(parserContext.normalizeExtensionArchivePath('/content.js'), '');
});
