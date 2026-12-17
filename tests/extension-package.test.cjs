const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { webcrypto } = require('node:crypto');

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
    'this.normalizeExtensionArchivePath = normalizeExtensionArchivePath;\n' +
    'this.readExtensionUploadFile = readExtensionUploadFile;\n' +
    'this.extensionInflateRaw = extensionInflateRaw;',
  parserContext
);
const parserNoStreamContext = vm.createContext({
  ArrayBuffer,
  Blob,
  DataView,
  DecompressionStream: undefined,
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
    'this.readExtensionUploadFile = readExtensionUploadFile;',
  parserNoStreamContext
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
    'this.normalizeFirefoxAddonResult = normalizeFirefoxAddonResult;\n' +
    'this.firefoxAddonSearchUrl = firefoxAddonSearchUrl;',
  discoveryContext
);

const quickAddStart = source.indexOf('// EXTENSION_QUICK_ADD_TEST_START');
const quickAddEnd = source.indexOf('// EXTENSION_QUICK_ADD_TEST_END', quickAddStart);
assert.notEqual(quickAddStart, -1, 'quick-add handler start marker exists');
assert.notEqual(quickAddEnd, -1, 'quick-add handler end marker exists');
const quickAddCalls = [];
const quickAddInput = { value: '' };
const quickAddContext = vm.createContext({
  extractExtensionId: parserContext.extractExtensionId,
  $: selector => selector === '#extension-install-input' ? quickAddInput : null,
  installExtensionFromWebStore: value => quickAddCalls.push({ store: 'google', value }),
  installFirefoxAddonFromInput: value => quickAddCalls.push({ store: 'firefox', value })
});
vm.runInContext(
  `let extensionStore = 'google';\n${source.slice(quickAddStart, quickAddEnd)}\n` +
    'this.quickAddSelectedExtension = quickAddSelectedExtension;\n' +
    'this.setQuickAddStore = store => { extensionStore = store; };',
  quickAddContext
);

const storeSearchStart = source.indexOf('// EXTENSION_STORE_SEARCH_TEST_START');
const storeSearchEnd = source.indexOf('// EXTENSION_STORE_SEARCH_TEST_END', storeSearchStart);
assert.notEqual(storeSearchStart, -1, 'store search helper start marker exists');
assert.notEqual(storeSearchEnd, -1, 'store search helper end marker exists');
const wispStart = source.indexOf('// EXTENSION_WISP_TEST_START');
const wispEnd = source.indexOf('// EXTENSION_WISP_TEST_END', wispStart);
assert.notEqual(wispStart, -1, 'extension WISP helper start marker exists');
assert.notEqual(wispEnd, -1, 'extension WISP helper end marker exists');
const userScriptFetchStart = source.indexOf('// USERSCRIPT_FETCH_TEST_START');
const userScriptFetchEnd = source.indexOf('// USERSCRIPT_FETCH_TEST_END', userScriptFetchStart);
assert.notEqual(userScriptFetchStart, -1, 'userscript fetch helper start marker exists');
assert.notEqual(userScriptFetchEnd, -1, 'userscript fetch helper end marker exists');
const userScriptConnectStart = source.indexOf('function userScriptConnectAllowed(');
const userScriptConnectEnd = source.indexOf('\n// USERSCRIPT_FETCH_TEST_START', userScriptConnectStart);
assert.notEqual(userScriptConnectStart, -1, 'userscript @connect helper exists');
assert.notEqual(userScriptConnectEnd, -1, 'userscript @connect helper end exists');
const userScriptXhrStart = source.indexOf('function createUserScriptXmlHttpRequest(script) {');
const userScriptXhrEnd = source.indexOf('\nfunction createUserScriptApi(script){', userScriptXhrStart);
assert.notEqual(userScriptXhrStart, -1, 'userscript XHR helper exists');
assert.notEqual(userScriptXhrEnd, -1, 'userscript XHR helper end exists');
let browserFetchCalls = 0;
const wispStorageValues = new Map();
const wispLocalStorage = {
  getItem(key) { return wispStorageValues.has(key) ? wispStorageValues.get(key) : null; },
  setItem(key, value) { wispStorageValues.set(key, String(value)); },
  removeItem(key) { wispStorageValues.delete(key); }
};
const storeSearchContext = vm.createContext({
  AbortController,
  ArrayBuffer,
  Blob,
  Date,
  Promise,
  TextDecoder,
  TextEncoder,
  Uint8Array,
  URL,
  btoa,
  clearTimeout,
  crypto: webcrypto,
  decodeURIComponent,
  encodeURIComponent,
  escape,
  fetch: (...args) => { browserFetchCalls++; throw new Error(`Unexpected native fetch: ${args[0]}`); },
  location: { href: 'https://page.example/path', origin: 'https://page.example', hostname: 'page.example' },
  localStorage: wispLocalStorage,
  setTimeout,
  extractExtensionId: parserContext.extractExtensionId
});
vm.runInContext(
  `${source.slice(discoveryStart, discoveryEnd)}\n` +
    `${source.slice(wispStart, wispEnd)}\n` +
    'function effectiveUserScriptConnects(script) { return script ? [...(script.connect || []), ...(script.userConnects || [])] : []; }\n' +
    `${source.slice(userScriptConnectStart, userScriptConnectEnd)}\n` +
    'let userScriptResources = new Map();\n' +
    `${source.slice(userScriptFetchStart, userScriptFetchEnd)}\n` +
    `${source.slice(userScriptXhrStart, userScriptXhrEnd)}\n` +
    `${source.slice(storeSearchStart, storeSearchEnd)}\n` +
    'this.fetchExtensionStoreResource = fetchExtensionStoreResource;\n' +
    'this.loadExtensionWispApi = loadExtensionWispApi;\n' +
    'this.getExtensionWispRelayCandidates = getExtensionWispRelayCandidates;\n' +
    'this.readExtensionResponseBody = readExtensionResponseBody;\n' +
    'this.EXTENSION_WISP_MODULE_URL = EXTENSION_WISP_MODULE_URL;\n' +
    'this.EXTENSION_WISP_MODULE_URLS = EXTENSION_WISP_MODULE_URLS;\n' +
    'this.EXTENSION_WISP_RELAYS = EXTENSION_WISP_RELAYS;\n' +
    'this.fetchUserScriptPayload = fetchUserScriptPayload;\n' +
    'this.fetchUserScriptText = fetchUserScriptText;\n' +
    'this.createUserScriptXmlHttpRequest = createUserScriptXmlHttpRequest;\n' +
    'this.prepareUserScriptDependencies = prepareUserScriptDependencies;\n' +
    'this.userScriptResourceMap = userScriptResourceMap;\n' +
    'this.userScriptConnectAllowed = userScriptConnectAllowed;\n' +
    'this.userScriptResources = userScriptResources;\n' +
    'this.parseGoogleStoreSearchResults = parseGoogleStoreSearchResults;\n' +
    'this.searchGoogleStore = searchGoogleStore;\n' +
    'this.searchFirefoxAddons = searchFirefoxAddons;\n' +
    'this.firefoxAddonSearchUrl = firefoxAddonSearchUrl;',
  storeSearchContext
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

test('unpacks deflated ZIP entries without DecompressionStream support', async () => {
  const zip = makeZip([
    { name: 'manifest.json', data: manifest, method: 8 },
    { name: 'content.js', data: contentScript, method: 8 }
  ]);
  const files = await parserNoStreamContext.parseZipOrCrx(toArrayBuffer(zip));
  assert.equal(files['manifest.json'], manifest);
  assert.equal(files['content.js'], contentScript);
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

test('recognizes CRX, XPI, ZIP and JSON extension uploads from their contents', async () => {
  const zip = makeZip([
    { name: 'manifest.json', data: manifest, method: 8 },
    { name: 'content.js', data: contentScript, method: 8 }
  ]);
  const read = (context, name, buffer) => context.readExtensionUploadFile({
    name,
    size: buffer.length,
    async arrayBuffer() { return toArrayBuffer(buffer); }
  });
  for (const name of ['addon.zip', 'addon.xpi', 'addon.crx', 'extension.unusual']) {
    const uploaded = await read(parserContext, name, zip);
    assert.equal(uploaded.kind, 'archive', `${name} should be detected as a ZIP-based package`);
    assert.equal(uploaded.files['manifest.json'], manifest);
    assert.equal(uploaded.files['content.js'], contentScript);
  }
  const crxHeader = Buffer.alloc(12);
  crxHeader.write('Cr24', 0, 'ascii');
  crxHeader.writeUInt32LE(3, 4);
  crxHeader.writeUInt32LE(4, 8);
  const crx3 = Buffer.concat([crxHeader, Buffer.from([0x0a, 0x02, 0x01, 0x02]), zip]);
  const uploadedCrx = await read(parserContext, 'extension.download', crx3);
  assert.equal(uploadedCrx.kind, 'archive');
  assert.equal(uploadedCrx.files['manifest.json'], manifest);

  const backup = Buffer.from(JSON.stringify({
    id: 'abcdefghijklmnopabcdefghijklmnop',
    manifest: JSON.parse(manifest),
    scripts: { 'content.js': contentScript },
    styles: {}
  }));
  const uploadedJson = await read(parserContext, 'backup.extension-data', backup);
  assert.equal(uploadedJson.kind, 'json', 'JSON backups are recognized even when the extension is unusual');
  assert.deepEqual(JSON.parse(JSON.stringify(uploadedJson.data)), JSON.parse(backup.toString('utf8')));
  const manifestOnly = await read(parserContext, 'manifest.export', Buffer.from(manifest));
  assert.equal(manifestOnly.kind, 'json', 'manifest JSON is recognized by contents without a .json extension');
  assert.equal(manifestOnly.data.manifest_version, 3);
});

test('reads an uploaded file with FileReader when Blob.arrayBuffer is unavailable', async () => {
  const zip = makeZip([{ name: 'manifest.json', data: manifest }]);
  parserNoStreamContext.FileReader = class {
    readAsArrayBuffer(file) {
      this.result = file.payload;
      this.onload();
    }
  };
  const uploaded = await parserNoStreamContext.readExtensionUploadFile({
    name: 'addon.xpi',
    size: zip.length,
    payload: toArrayBuffer(zip)
  });
  assert.equal(uploaded.kind, 'archive');
  assert.equal(uploaded.files['manifest.json'], manifest);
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

test('quick-add routes Chrome IDs and URLs plus Firefox URLs and slugs to the matching store', () => {
  const chromeId = 'abcdefghijklmnopabcdefghijklmnop';
  quickAddInput.value = `  ${chromeId}  `;
  quickAddContext.quickAddSelectedExtension();
  quickAddInput.value = `https://chromewebstore.google.com/detail/example/${chromeId}`;
  quickAddContext.quickAddSelectedExtension();
  quickAddInput.value = 'https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/';
  quickAddContext.quickAddSelectedExtension();
  quickAddContext.setQuickAddStore('firefox');
  quickAddInput.value = 'privacy-addon';
  quickAddContext.quickAddSelectedExtension();
  quickAddContext.setQuickAddStore('google');
  quickAddInput.value = 'not-a-store-url';
  quickAddContext.quickAddSelectedExtension();

  assert.deepEqual(quickAddCalls, [
    { store: 'google', value: chromeId },
    { store: 'google', value: `https://chromewebstore.google.com/detail/example/${chromeId}` },
    { store: 'firefox', value: 'https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/' },
    { store: 'firefox', value: 'privacy-addon' },
    { store: 'google', value: 'not-a-store-url' }
  ]);
});

test('upload change handler uses content detection for JSON and archive packages regardless of filename', () => {
  const start = source.indexOf('// EXTENSION_UPLOAD_HANDLER_TEST_START');
  const end = source.indexOf('// EXTENSION_UPLOAD_HANDLER_TEST_END', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const handler = source.slice(start, end);
  assert.match(handler, /await readExtensionUploadFile\(file\)/);
  assert.match(handler, /upload\.kind === 'json'/);
  assert.match(handler, /extensionBundleFiles\(upload\.data\)/);
  assert.match(handler, /registerParsedExtension\(upload\.files, '', \{ source: 'Local package' \}\)/);
  assert.doesNotMatch(handler, /file\.text\(/);
  assert.doesNotMatch(handler, /file\.name/);
  assert.match(source, /id="extension-file-input"[^>]*accept="\*\/\*"/);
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

test('finds Chrome Web Store results in search redirects, markdown, and embedded page JSON', () => {
  const html = [
    '<a href="/detail/reader-tools/abcdefghijklmnopabcdefghijklmnop" aria-label="Reader &amp; Tools"><span>Details</span></a>',
    '<a href="https://duckduckgo.com/l/?uddg=https%3A%2F%2Fchromewebstore.google.com%2Fdetail%2Ffocus%2Fponmlkjihgfedcbaponmlkjihgfedcba">Focus mode</a>',
    '[Night Reader](https://chromewebstore.google.com/detail/night-reader/abcdefghijklmnoaabcdefghijklmnoa)',
    '<script>AF_initDataCallback({key:"ds:0",data:[{"id":"abcdefghijklmnoaabcdefghijklmnoa","name":"Night Reader"}],sideChannel:{}});</script>',
    '<a href="https://example.com/detail/fake/abcdefghijklmnopabcdefghijklmnop">Untrusted host</a>'
  ].join('');
  const results = Array.from(discoveryContext.parseGoogleStoreSearchResults(html));
  assert.deepEqual(results.map(result => result.id), [
    'abcdefghijklmnopabcdefghijklmnop',
    'ponmlkjihgfedcbaponmlkjihgfedcba',
    'abcdefghijklmnoaabcdefghijklmnoa'
  ]);
  assert.equal(results[0].name, 'Reader & Tools');
  assert.equal(results[1].name, 'Focus mode');
  assert.equal(results[2].name, 'Night Reader');

  const escapedId = 'ponmlkjihgfedcbaponmlkjihgfedcba';
  const escapedPage = String.raw`<script>window.href="https:\u002F\u002Fchromewebstore.google.com\u002Fdetail\u002Fescaped\u002F${escapedId}";</script>`;
  const escapedResults = Array.from(discoveryContext.parseGoogleStoreSearchResults(escapedPage));
  assert.equal(escapedResults[0].id, escapedId, 'escaped slash sequences in embedded page data are decoded');
});

function mockResponse(body, { status = 200, contentLength = '', contentType = 'text/plain; charset=utf-8', url = '', statusText = '' } = {}) {
  const buffer = Buffer.isBuffer(body) ? body : Buffer.from(String(body));
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText,
    url,
    headers: {
      get(name) {
        if (name.toLowerCase() === 'content-length') return contentLength || String(buffer.byteLength);
        if (name.toLowerCase() === 'content-type') return contentType;
        return null;
      },
      entries() { return [['content-length', contentLength || String(buffer.byteLength)], ['content-type', contentType]][Symbol.iterator](); }
    },
    async text() { return buffer.toString('utf8'); },
    async arrayBuffer() { return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength); }
  };
}

function makeWispRuntime(fetchHandler, { relays = ['wss://wisp-one.example/', 'wss://wisp-two.example/wisp/'] } = {}) {
  const state = { calls: [], clients: [], freed: [], loadedModules: [], initialized: 0, preferredRelay: '' };
  class MockEpoxyClientOptions {
    constructor() {
      this.wisp_v2 = true;
      this.udp_extension_required = true;
    }
  }
  class MockEpoxyClient {
    constructor(endpoint, options) {
      this.endpoint = endpoint;
      this.options = options;
      state.clients.push(this);
    }
    async fetch(url, options) {
      state.calls.push({ endpoint: this.endpoint, url, options });
      return fetchHandler(this.endpoint, url, options);
    }
    free() { state.freed.push(this.endpoint); }
  }
  const module = {
    EpoxyClient: MockEpoxyClient,
    EpoxyClientOptions: MockEpoxyClientOptions,
    async default() { state.initialized++; }
  };
  return {
    state,
    runtime: {
      relays,
      async loadModule(url) { state.loadedModules.push(url); return module; },
      getLastRelay() { return state.preferredRelay; },
      setLastRelay(url) { state.preferredRelay = url; }
    }
  };
}

function fetchWispResource(runtime) {
  return (...args) => storeSearchContext.fetchExtensionStoreResource(...args, runtime);
}

test('uses the GUST-style WISP relay pool for store and package requests', () => {
  assert.deepEqual(Array.from(storeSearchContext.EXTENSION_WISP_RELAYS), [
    'wss://definitelyscience.com/wisp/',
    'wss://mages.io/wisp/',
    'wss://lichology.com/wisp/',
    'wss://motor-cycle-part.org/wisp/',
    'wss://wisp.terbiumon.top/wisp/',
    'wss://anura.pro/',
    'wss://nebulaproxy.io/wisp/',
    'wss://invisiproxy.com/wisp/',
    'wss://english.algebra.teacher.vocabulary.homework.forwardersoft.com/wisp/',
    'wss://freewisp.org/',
    'wss://wisp.freewisp.org/',
    'wss://wisp.mercurywork.shop/',
    'wss://wisp.rhw.one/wisp/'
  ]);
  assert.deepEqual(Array.from(storeSearchContext.EXTENSION_WISP_MODULE_URLS), [
    'https://cdn.jsdelivr.net/npm/@mercuryworkshop/epoxy-tls@2.1.19-1/full/epoxy-bundled.js',
    'https://unpkg.com/@mercuryworkshop/epoxy-tls@2.1.19-1/full/epoxy-bundled.js'
  ]);
});

test('tries the pinned Unpkg module mirror when the primary CDN fails', async () => {
  const attempted = [];
  class MockClientOptions {}
  class MockClient {}
  const module = { EpoxyClient: MockClient, EpoxyClientOptions: MockClientOptions, async default() {} };
  const loaded = await storeSearchContext.loadExtensionWispApi({
    moduleAttemptTimeoutMs: 100,
    initTimeoutMs: 500,
    async loadModule(url) {
      attempted.push(url);
      if (attempted.length === 1) throw new TypeError('CDN unavailable');
      return module;
    }
  });

  assert.equal(loaded, module);
  assert.deepEqual(attempted, Array.from(storeSearchContext.EXTENSION_WISP_MODULE_URLS));
});

test('rejects unsafe WISP relay URLs and normalizes valid relay entries', () => {
  const valid = storeSearchContext.getExtensionWispRelayCandidates({
    relays: [
      'wss://relay.example/wisp',
      'wss://relay.example/wisp/',
      'ws://insecure.example/',
      'https://not-a-websocket.example/',
      'wss://user:password@credentialed.example/',
      'not a URL'
    ]
  });
  assert.deepEqual(Array.from(valid), ['wss://relay.example/wisp/']);
});

test('bounds streamed extension responses and cancels an oversized body', async () => {
  const chunks = [new Uint8Array([1, 2]), new Uint8Array([3, 4])];
  let cancelled = false;
  let index = 0;
  const response = {
    body: {
      getReader() {
        return {
          async read() { return index < chunks.length ? { done: false, value: chunks[index++] } : { done: true }; },
          async cancel() { cancelled = true; },
          releaseLock() {}
        };
      }
    }
  };
  await assert.rejects(
    () => storeSearchContext.readExtensionResponseBody(response, 'arrayBuffer', 3, 'fixture package'),
    error => error.code === 'EXTENSION_SIZE_LIMIT'
  );
  assert.equal(cancelled, true);
});

test('tunnels extension requests over WISP and retries the next relay after a failure', async () => {
  const calls = [];
  const statuses = [];
  const relays = ['wss://down.example/', 'wss://working.example/wisp/'];
  const { runtime, state } = makeWispRuntime((endpoint, url, options) => {
    calls.push({ endpoint, url, options });
    if (endpoint === relays[0]) throw new TypeError('WISP stream disconnected');
    return mockResponse('<html>usable result</html>');
  }, { relays });
  const result = await storeSearchContext.fetchExtensionStoreResource(
    'https://store.example/search?q=extension', 'text', 1024 * 1024,
    message => statuses.push(message), 'store search',
    html => {
      if (!html.includes('usable result')) throw new Error('The tunneled response was unusable.');
      return 'parsed results';
    },
    runtime
  );
  assert.equal(result.validated, 'parsed results');
  assert.equal(result.transport, 'WISP');
  assert.equal(result.wispRelay, relays[1]);
  assert.equal(calls.length, 2, 'the second WISP relay is tried after the first fails');
  assert.equal(state.loadedModules[0], storeSearchContext.EXTENSION_WISP_MODULE_URL);
  assert.equal(state.initialized, 1);
  assert.ok(state.clients.every(client => client.options.wisp_v2 === false && client.options.udp_extension_required === false));
  assert.equal(state.preferredRelay, relays[1], 'the last working relay is remembered');
  assert.equal(state.freed.length, 2, 'each short-lived tunnel client is cleaned up');
  assert.ok(statuses.some(message => message.includes('working.example')));
  assert.equal(browserFetchCalls, 0, 'all store traffic stays inside the WISP tunnel');
});

test('retries the next WISP relay after an aborted per-relay timeout', async () => {
  const relays = ['wss://slow.example/', 'wss://fast.example/'];
  const { runtime, state } = makeWispRuntime((endpoint, url, options) => {
    if (endpoint === relays[0]) {
      return new Promise((resolve, reject) => {
        options.signal.addEventListener('abort', () => {
          const error = new Error('relay attempt timed out');
          error.name = 'AbortError';
          reject(error);
        }, { once: true });
      });
    }
    return mockResponse('usable response');
  }, { relays });
  runtime.totalTimeoutMs = 100;
  runtime.firstRelayTimeoutMs = 5;
  runtime.retryRelayTimeoutMs = 20;

  const response = await storeSearchContext.fetchExtensionStoreResource(
    'https://store.example/search', 'text', 1024, null, 'store search', null, runtime
  );
  assert.equal(response.wispRelay, relays[1]);
  assert.deepEqual(state.calls.map(call => call.endpoint), relays);
  assert.deepEqual(state.freed, relays, 'both short-lived relay clients are cleaned up');
});

test('retries another WISP relay when a store response is not parseable', async () => {
  const relays = ['wss://blocked-content.example/wisp/', 'wss://valid-content.example/wisp/'];
  const { runtime, state } = makeWispRuntime(endpoint => mockResponse(
    endpoint === relays[0] ? '<html>interstitial page</html>' : '<html>valid extension listing</html>'
  ), { relays });
  const result = await storeSearchContext.fetchExtensionStoreResource(
    'https://chromewebstore.google.com/search/example',
    'text',
    1024,
    null,
    'store search',
    text => {
      if (!text.includes('valid extension listing')) throw new Error('The response could not be parsed.');
      return 'valid';
    },
    runtime
  );
  assert.equal(result.validated, 'valid');
  assert.equal(result.transport, 'WISP');
  assert.equal(result.wispRelay, relays[1]);
  assert.equal(state.calls.length, 2);
});

test('falls back to indexed official Chrome Web Store results through WISP', async () => {
  const addonId = 'abcdefghijklmnopabcdefghijklmnop';
  const listing = `https://chromewebstore.google.com/detail/example/${addonId}`;
  const { runtime, state } = makeWispRuntime((endpoint, url) => {
    if (url.startsWith('https://chromewebstore.google.com/search/')) return mockResponse('<html>store shell without results</html>');
    if (url.startsWith('https://html.duckduckgo.com/html/')) {
      return mockResponse(`<a class="result__a" href="https://duckduckgo.com/l/?uddg=${encodeURIComponent(listing)}">Example extension</a>`);
    }
    throw new Error(`Unexpected WISP destination: ${url}`);
  }, { relays: ['wss://search-relay.example/'] });
  const result = await storeSearchContext.searchGoogleStore(
    'example extension',
    null,
    fetchWispResource(runtime)
  );
  assert.equal(result.searchSource, 'public search index');
  assert.equal(result.results[0].id, addonId);
  assert.equal(result.results[0].name, 'Example extension');
  assert.equal(result.wispRelay, 'wss://search-relay.example/');
  assert.equal(state.calls.length, 2, 'store HTML and indexed fallback both use the WISP client');
  assert.ok(state.calls.some(call => new URL(call.url).searchParams.get('q') === 'site:chromewebstore.google.com/detail example extension'));
  assert.equal(browserFetchCalls, 0);
});

test('searches Firefox with supported AMO parameters through the WISP tunnel', async () => {
  const slug = 'privacy-addon';
  const apiResult = {
    slug,
    name: { 'en-US': 'Privacy Add-on' },
    current_version: { version: '2.0', file: { url: 'https://addons.mozilla.org/firefox/downloads/file/42/privacy-addon.xpi' } }
  };
  const { runtime, state } = makeWispRuntime((endpoint, url) => {
    if (url.startsWith('https://addons.mozilla.org/api/v5/addons/search/')) return mockResponse(JSON.stringify({ results: [apiResult] }));
    throw new Error(`Unexpected WISP destination: ${url}`);
  }, { relays: ['wss://amo-relay.example/'] });
  const result = await storeSearchContext.searchFirefoxAddons('privacy add-on', null, fetchWispResource(runtime));
  const request = new URL(state.calls[0].url);
  assert.equal(request.searchParams.get('q'), 'privacy add-on');
  assert.equal(request.searchParams.get('type'), 'extension');
  assert.equal(request.searchParams.has('app'), false, 'search omits the removed AMO app filter');
  assert.equal(result.results[0].name, 'Privacy Add-on');
  assert.equal(result.wispRelay, 'wss://amo-relay.example/');
  assert.equal(storeSearchContext.firefoxAddonSearchUrl('x').includes('app='), false);
  assert.equal(browserFetchCalls, 0);
});

test('tunnels binary extension package responses through WISP with size validation', async () => {
  const packageBytes = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x01, 0x02]);
  const { runtime, state } = makeWispRuntime(() => mockResponse(packageBytes), { relays: ['wss://package-relay.example/'] });
  const result = await storeSearchContext.fetchExtensionStoreResource(
    'https://addons.mozilla.org/firefox/downloads/file/42/addon.xpi',
    'arrayBuffer',
    1024,
    null,
    'package download',
    data => {
      assert.equal(data.byteLength, packageBytes.length);
      return 'parsed package';
    },
    runtime
  );
  assert.equal(result.validated, 'parsed package');
  assert.equal(result.wispRelay, 'wss://package-relay.example/');
  assert.equal(state.calls[0].url, 'https://addons.mozilla.org/firefox/downloads/file/42/addon.xpi');
  assert.equal(browserFetchCalls, 0, 'binary package data stays inside the WISP tunnel');
});

test('includes WISP module loading in the extension request deadline', async () => {
  const relays = ['wss://relay.example/'];
  const { runtime, state } = makeWispRuntime(() => mockResponse('never requested'), { relays });
  const originalLoadModule = runtime.loadModule;
  runtime.moduleAttemptTimeoutMs = 100;
  runtime.initTimeoutMs = 200;
  runtime.totalTimeoutMs = 5;
  runtime.loadModule = async url => {
    await new Promise(resolve => setTimeout(resolve, 20));
    return originalLoadModule(url);
  };
  const startedAt = Date.now();

  await assert.rejects(
    () => storeSearchContext.fetchExtensionStoreResource(
      'https://store.example/search', 'text', 1024, null, 'store search', null, runtime
    ),
    /timed out while loading the WISP tunnel client/
  );
  assert.ok(Date.now() - startedAt < 100);
  assert.equal(state.calls.length, 0, 'a relay is not contacted after the shared deadline expires');
});

test('limits non-idempotent userscript requests to one WISP relay', async () => {
  const relays = ['wss://first-relay.example/', 'wss://second-relay.example/'];
  const { runtime, state } = makeWispRuntime(() => mockResponse('saved'), { relays });
  const result = await storeSearchContext.fetchUserScriptPayload(
    { name: 'POST fixture' },
    'https://api.example.test/write',
    'text',
    { method: 'POST', body: 'payload' },
    { proxyFirst: true, fetch: async () => { throw new Error('direct fallback must not run'); }, wispRuntime: runtime }
  );

  assert.equal(result.data, 'saved');
  assert.equal(state.calls.length, 1);
  assert.equal(state.calls[0].endpoint, relays[0]);
  assert.equal(state.calls[0].options.method, 'POST');
  assert.equal(state.calls[0].options.body, 'payload');
});

test('tries every configured WISP relay after content validation failures', async () => {
  const relays = ['wss://first.example/', 'wss://second.example/', 'wss://third.example/'];
  const { runtime, state } = makeWispRuntime(endpoint => mockResponse(
    endpoint === relays[2] ? 'valid script response' : '<html>relay interstitial</html>',
    { contentType: endpoint === relays[2] ? 'text/javascript' : 'text/html' }
  ), { relays });
  const response = await storeSearchContext.fetchExtensionStoreResource(
    'https://cdn.example/script.js',
    'text',
    1024,
    null,
    'script fetch',
    text => {
      if (text.startsWith('<html>')) throw new Error('Proxy returned an interstitial page.');
      return text;
    },
    runtime
  );

  assert.equal(response.validated, 'valid script response');
  assert.equal(response.wispRelay, relays[2]);
  assert.deepEqual(state.calls.map(call => call.endpoint), relays);
});

test('fetches same-origin and CORS-readable userscript source with response and size limits', async () => {
  const script = { name: 'Fetch fixture' };
  const url = 'https://cdn.example/scripts/tool.js';
  const sourceText = 'window.fetchFixture = true;';
  let seenOptions;
  const result = await storeSearchContext.fetchUserScriptPayload(script, url, 'text', {}, {
    maxBytes: 1024,
    async fetch(requestUrl, options) {
      assert.equal(requestUrl, url);
      seenOptions = options;
      return mockResponse(sourceText, { contentType: 'text/javascript; charset=utf-8', url });
    }
  });

  assert.equal(result.data, sourceText);
  assert.equal(result.contentType, 'text/javascript');
  assert.equal(result.status, 200);
  assert.equal(result.transport, 'browser');
  assert.equal(seenOptions.mode, 'cors');
  assert.equal(seenOptions.credentials, 'omit');

  await assert.rejects(
    () => storeSearchContext.fetchUserScriptPayload(script, url, 'text', {}, {
      maxBytes: 2,
      async fetch(requestUrl) { return mockResponse(sourceText, { url: requestUrl }); }
    }),
    error => error.code === 'USER_SCRIPT_SIZE_LIMIT'
  );
});

test('falls back through the WISP relay pool for CORS-blocked userscript imports and skips HTML relays', async () => {
  const sourceText = 'window.proxiedUserScript = true;';
  const relays = ['wss://html-relay.example/', 'wss://working-relay.example/'];
  const { runtime, state } = makeWispRuntime(endpoint => mockResponse(
    endpoint === relays[0] ? '<html>access denied</html>' : sourceText,
    { contentType: endpoint === relays[0] ? 'text/html' : 'text/javascript' }
  ), { relays });
  const result = await storeSearchContext.fetchUserScriptText({ name: 'CORS fixture' }, 'https://cdn.example/script.user.js', {
    fetch: async () => { throw new TypeError('Failed to fetch because of CORS.'); },
    wispRuntime: runtime
  });

  assert.equal(result, sourceText);
  assert.equal(state.calls.length, 2);
  assert.equal(state.calls[0].url, 'https://cdn.example/script.user.js');
  assert.equal(state.calls.every(call => call.options.credentials === 'omit'), true);
});

test('includes WISP setup and relay work in the userscript timeout', async () => {
  const startedAt = Date.now();
  await assert.rejects(
    () => storeSearchContext.fetchUserScriptPayload({}, 'https://cdn.example/slow.js', 'text', {}, {
      timeoutMs: 20,
      proxyFirst: true,
      fetch: async () => { throw new TypeError('browser CORS blocked'); },
      fetchViaWisp: () => new Promise(() => {})
    }),
    error => error.name === 'TimeoutError'
  );
  assert.ok(Date.now() - startedAt < 500, 'the request timeout settles promptly instead of hanging on WISP setup');
});

test('cancels userscript payload work immediately when the caller aborts', async () => {
  const controller = new AbortController();
  const pending = storeSearchContext.fetchUserScriptPayload({}, 'https://cdn.example/slow.js', 'text', {
    signal: controller.signal
  }, {
    timeoutMs: 1000,
    proxyFirst: true,
    fetch: async () => { throw new TypeError('browser CORS blocked'); },
    fetchViaWisp: () => new Promise(() => {})
  });
  controller.abort();
  await assert.rejects(pending, error => error.name === 'AbortError');
});

test('does not proxy non-HTTPS userscript requests or retry explicit HTTP errors', async () => {
  let proxyCalls = 0;
  await assert.rejects(
    () => storeSearchContext.fetchUserScriptText({}, 'http://cdn.example/script.js', {
      fetch: async () => { throw new TypeError('Load failed'); },
      fetchViaWisp: async () => { proxyCalls++; throw new Error('unexpected proxy'); }
    }),
    /Load failed/
  );
  await assert.rejects(
    () => storeSearchContext.fetchUserScriptText({}, 'https://cdn.example/missing.js', {
      fetch: async url => mockResponse('not found', { status: 404, statusText: 'Not Found', url }),
      fetchViaWisp: async () => { proxyCalls++; throw new Error('unexpected proxy'); }
    }),
    /Request failed: 404 Not Found/
  );
  assert.equal(proxyCalls, 0);
});

test('verifies userscript dependency integrity and accepts data/blob response schemes', async () => {
  const sourceText = 'console.log("integrity");';
  const digest = require('node:crypto').createHash('sha256').update(sourceText).digest('base64');
  const url = `https://cdn.example/script.js#sha256=${digest}`;
  const fetch = async requestUrl => mockResponse(sourceText, { contentType: 'text/javascript', url: requestUrl.split('#')[0] });
  assert.equal(await storeSearchContext.fetchUserScriptText({}, url, { fetch }), sourceText);
  await assert.rejects(
    () => storeSearchContext.fetchUserScriptText({}, 'https://cdn.example/script.js#sha256=incorrect', { fetch }),
    /Subresource integrity check failed/
  );
  await assert.rejects(
    () => storeSearchContext.fetchUserScriptText({}, 'https://cdn.example/script.js#sha256=', { fetch }),
    /integrity fragment is malformed/
  );
  let localOptions;
  assert.equal(await storeSearchContext.fetchUserScriptText({}, 'data:text/javascript,console.log%281%29', {
    fetch: async (requestUrl, options) => {
      localOptions = options;
      return mockResponse('console.log(1);', { contentType: 'text/javascript' });
    }
  }), 'console.log(1);');
  assert.equal(localOptions.mode, 'same-origin', 'data/blob resources do not use CORS mode');
  assert.equal(localOptions.credentials, 'same-origin');
});

test('prepares text dependencies and preserves binary @resource MIME types and URLs', async () => {
  const script = {
    id: 'resource-fixture',
    name: 'Resource fixture',
    require: ['https://cdn.example/dependency.js'],
    resource: ['logo https://cdn.example/logo.png']
  };
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x00, 0xff]);
  const requested = [];
  const oldFetch = storeSearchContext.fetch;
  storeSearchContext.fetch = async url => {
    requested.push(url);
    return url.endsWith('logo.png')
      ? mockResponse(png, { contentType: 'image/png', url })
      : mockResponse('window.dependencyLoaded = true;', { contentType: 'text/javascript', url });
  };
  try {
    const prepared = await storeSearchContext.prepareUserScriptDependencies(script);
    const resource = storeSearchContext.userScriptResourceMap(script).get('logo');
    assert.equal(prepared.required[0], 'window.dependencyLoaded = true;');
    assert.equal(resource.contentType, 'image/png');
    assert.match(resource.blobURL, /^blob:/);
    assert.equal(resource.text, storeSearchContext.userScriptResourceMap(script).get('logo').text);
    assert.deepEqual(requested, ['https://cdn.example/dependency.js', 'https://cdn.example/logo.png']);
  } finally {
    storeSearchContext.fetch = oldFetch;
  }
});

test('honors @connect wildcard roots and subdomains for GM network access', () => {
  const script = { connect: ['*.example.test'] };
  assert.equal(storeSearchContext.userScriptConnectAllowed(script, 'https://example.test/data'), true);
  assert.equal(storeSearchContext.userScriptConnectAllowed(script, 'https://api.example.test/data'), true);
  assert.equal(storeSearchContext.userScriptConnectAllowed(script, 'https://example-other.test/data'), false);
});

test('routes GM_xmlhttpRequest through WISP after @connect checks and treats HTTP error statuses as load responses', async () => {
  const originalFetch = storeSearchContext.fetchUserScriptPayload;
  const script = { connect: ['api.example.test'] };
  const calls = [];
  storeSearchContext.fetchUserScriptPayload = (...args) => {
    calls.push(args);
    return Promise.resolve({
      data: '{"error":"missing"}',
      bytes: new TextEncoder().encode('{"error":"missing"}').buffer,
      contentType: 'application/json',
      status: 404,
      statusText: 'Not Found',
      ok: false,
      responseHeaders: 'content-length: 19',
      finalUrl: args[1]
    });
  };
  try {
    const events = [];
    const request = storeSearchContext.createUserScriptXmlHttpRequest(script);
    request({
      url: 'https://api.example.test/data',
      responseType: 'json',
      onload: value => events.push(['load', value.status, value.response.error]),
      onerror: value => events.push(['error', value]),
      onloadend: () => events.push(['end'])
    });
    await new Promise(resolve => setImmediate(resolve));

    assert.equal(calls.length, 1);
    assert.equal(calls[0][3].allowHttpErrors, true);
    assert.equal(calls[0][3].ignoreIntegrity, true);
    assert.equal(calls[0][4].proxyFirst, true);
    assert.deepEqual(events, [['load', 404, 'missing'], ['end']]);
  } finally {
    storeSearchContext.fetchUserScriptPayload = originalFetch;
  }
});

test('GM_xmlhttpRequest enforces timeout once even when its transport never settles', async () => {
  const originalFetch = storeSearchContext.fetchUserScriptPayload;
  const script = { connect: ['api.example.test'] };
  const events = [];
  storeSearchContext.fetchUserScriptPayload = () => new Promise(() => {});
  try {
    storeSearchContext.createUserScriptXmlHttpRequest(script)({
      url: 'https://api.example.test/data',
      timeout: 5,
      ontimeout: () => events.push('timeout'),
      onabort: () => events.push('abort'),
      onerror: () => events.push('error'),
      onloadend: () => events.push('end')
    });
    await new Promise(resolve => setTimeout(resolve, 20));
    assert.deepEqual(events, ['timeout', 'end']);
  } finally {
    storeSearchContext.fetchUserScriptPayload = originalFetch;
  }
});

test('GM_xmlhttpRequest aborts once and clears its pending timeout', async () => {
  const originalFetch = storeSearchContext.fetchUserScriptPayload;
  const script = { connect: ['api.example.test'] };
  const events = [];
  storeSearchContext.fetchUserScriptPayload = () => new Promise(() => {});
  try {
    const request = storeSearchContext.createUserScriptXmlHttpRequest(script)({
      url: 'https://api.example.test/data',
      timeout: 1000,
      ontimeout: () => events.push('timeout'),
      onabort: () => events.push('abort'),
      onerror: () => events.push('error'),
      onloadend: () => events.push('end')
    });
    request.abort();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(events, ['abort', 'end']);
  } finally {
    storeSearchContext.fetchUserScriptPayload = originalFetch;
  }
});

test('does not fall back to native fetch if the WISP client fails to load', async () => {
  const runtime = {
    relays: ['wss://one.example/'],
    async loadModule() { throw new TypeError('module blocked by page policy'); }
  };
  await assert.rejects(
    () => storeSearchContext.fetchExtensionStoreResource('https://store.example/search', 'text', 1024, null, 'store search', null, runtime),
    /needs the WISP tunnel client.*module blocked by page policy/
  );
  assert.equal(browserFetchCalls, 0);
});

test('rejects non-HTTPS or credentialed targets before loading WISP', async () => {
  const runtime = {
    relays: ['wss://one.example/'],
    async loadModule() { throw new Error('must not load'); }
  };
  await assert.rejects(
    () => storeSearchContext.fetchExtensionStoreResource('http://store.example/search', 'text', 1024, null, 'store search', null, runtime),
    /Only credential-free HTTPS store requests/
  );
  await assert.rejects(
    () => storeSearchContext.fetchExtensionStoreResource('https://user:pass@store.example/search', 'text', 1024, null, 'store search', null, runtime),
    /Only credential-free HTTPS store requests/
  );
  assert.equal(browserFetchCalls, 0);
});

test('generated build includes the pinned WISP client and does not bundle CORS-relay routes', () => {
  const minified = fs.readFileSync(path.join(__dirname, '..', 'ipad-devtools-min.js'), 'utf8');
  assert.match(minified, /epoxy-tls@2\.1\.19-1/);
  assert.match(minified, /wss:\/\/definitelyscience\.com\/wisp\//);
  assert.match(minified, /wss:\/\/mages\.io\/wisp\//);
  assert.match(minified, /wss:\/\/wisp\.terbiumon\.top\/wisp\//);
  assert.match(minified, /wss:\/\/anura\.pro\//);
  assert.match(minified, /wss:\/\/freewisp\.org\//);
  assert.match(minified, /wss:\/\/wisp\.mercurywork\.shop\//);
  assert.match(minified, /unpkg\.com\/@mercuryworkshop\/epoxy-tls/);
  assert.match(minified, /fetchUserScriptPayload/);
  assert.match(minified, /createUserScriptXmlHttpRequest/);
  assert.doesNotMatch(minified, /api\.allorigins\.win|api\.codetabs\.com|corsproxy\.io/);
});

test('keeps Extensions as a separate top-level page with registered navigation icons', () => {
  assert.match(source, /data-tab="extensions"><span class="tab-icon">\$\{ICONS\.extensions\}<\/span>Extensions/);
  assert.match(source, /<div id="extensions-pane">/);
  assert.doesNotMatch(source, /data-us-tab="extensions"|id="us-view-extensions"/);
  assert.match(source, /expand:`<svg/);
  assert.match(source, /search:`<svg/);
});

test('keeps Extensions visible and splits the iPad panel into usable, touch-scrollable regions', () => {
  assert.match(source, /<div id="topbar"><div id="tab-strip">/);
  assert.match(source, /@media\(max-width:1366px\)/);
  assert.match(source, /grid-template-columns:repeat\(10,minmax\(0,1fr\)\)/);
  assert.match(source, /@media\(max-width:900px\).*?grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/s);
  assert.match(source, /@media\(max-width:520px\).*?grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/s);
  assert.match(source, /Math\.floor\(innerHeight\*\(isTabletViewport \? 0\.72 : 0\.55\)\)/);
  assert.match(source, /#extensions-pane #extensions-list\{[^}]*min-height:0[^}]*overflow-y:auto/);
  assert.match(source, /#extensions-pane \.extension-marketplace\{[^}]*max-height:50%[^}]*overflow-y:auto/);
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
