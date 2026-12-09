const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'ipad-devtools-source.js'), 'utf8');

function extractContext(startMarker, endMarker, exports, globals = {}) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.notEqual(start, -1, `${startMarker} exists`);
  assert.notEqual(end, -1, `${endMarker} exists`);
  const context = vm.createContext({ URL, ...globals });
  vm.runInContext(
    `${source.slice(start, end)}\n${exports.map(name => `this.${name} = ${name};`).join('\n')}`,
    context
  );
  return context;
}

const frameHelpers = extractContext(
  '// FRAME_DISCOVERY_TEST_START',
  '// FRAME_DISCOVERY_TEST_END',
  [
    'collectFrameContexts',
    'collectResourceTimingRows',
    'createFrameNavigationRow',
    'framePerformanceOrigin',
    'frameContextForResourceTiming',
    'attributeFrameResourceTiming',
    'hasMatchingFrameNavigation',
    'frameResolvedUrl',
    'frameDocumentAccess'
  ]
);
const consoleHelpers = extractContext(
  '// SAFE_CONSOLE_OUTPUT_TEST_START',
  '// SAFE_CONSOLE_OUTPUT_TEST_END',
  ['inspect', 'valueType', 'formatException']
);

function makeDocument({ title = '', readyState = 'complete', baseURI = '', frames = [] } = {}) {
  return {
    title,
    readyState,
    baseURI,
    documentElement: {},
    frames,
    querySelectorAll(selector) {
      assert.equal(selector, 'iframe,frame');
      return this.frames;
    }
  };
}

function makeWindow(document, href) {
  return { document, location: { href } };
}

function makeFrame({ src, title = '', name = '', width = 320, height = 180, window: childWindow, loading = 'eager' }) {
  const attributes = { src, title, name, loading };
  return {
    src,
    contentWindow: childWindow,
    getAttribute(key) { return Object.hasOwn(attributes, key) ? attributes[key] : null; },
    getBoundingClientRect() { return { width, height }; },
    offsetWidth: width,
    offsetHeight: height
  };
}

function testFrameTree() {
  const nestedDocument = makeDocument({ title: 'Nested same-origin' });
  const nestedWindow = makeWindow(nestedDocument, 'https://site.test/nested');
  const nestedFrame = makeFrame({ src: '/nested', title: 'Nested same', window: nestedWindow, width: 220, height: 100 });

  let crossOriginDocumentReads = 0;
  const blockedWindow = { location: { href: 'https://other.test/blocked' } };
  Object.defineProperty(blockedWindow, 'document', {
    get() {
      crossOriginDocumentReads++;
      throw new Error('Blocked by same-origin policy');
    }
  });
  const nestedCrossFrame = makeFrame({
    src: 'https://other.test/nested',
    title: 'Nested cross-origin',
    window: blockedWindow,
    width: 90,
    height: 70
  });

  const firstDocument = makeDocument({ title: 'Shop frame', frames: [nestedFrame, nestedCrossFrame] });
  const firstWindow = makeWindow(firstDocument, 'https://site.test/shop');
  const firstFrame = makeFrame({ src: '/shop', title: 'Shop', window: firstWindow, width: 640, height: 360 });

  const secondDocument = makeDocument({ title: 'Second same-origin' });
  const secondWindow = makeWindow(secondDocument, 'https://site.test/second');
  const secondFrame = makeFrame({ src: '/second', window: secondWindow, width: 400, height: 240 });

  const crossWindow = { location: { href: 'https://foreign.test/embedded' } };
  Object.defineProperty(crossWindow, 'document', {
    get() {
      crossOriginDocumentReads++;
      throw new Error('Blocked by same-origin policy');
    }
  });
  const crossFrame = makeFrame({
    src: 'https://foreign.test/embedded',
    title: 'External widget',
    window: crossWindow,
    width: 300,
    height: 120
  });

  const mainDocument = makeDocument({ title: 'Host page', frames: [firstFrame, secondFrame, crossFrame] });
  const mainWindow = makeWindow(mainDocument, 'https://site.test/host');
  const ids = new WeakMap();
  let nextId = 0;
  const identity = frame => {
    if (!ids.has(frame)) ids.set(frame, `test-frame-${++nextId}`);
    return ids.get(frame);
  };

  return {
    mainDocument,
    mainWindow,
    firstDocument,
    firstFrame,
    secondFrame,
    crossFrame,
    nestedFrame,
    nestedCrossFrame,
    crossOriginReadCount: () => crossOriginDocumentReads,
    identity
  };
}

test('frame discovery lists multiple accessible and cross-origin frames without crossing the same-origin boundary', () => {
  const tree = testFrameTree();
  const contexts = frameHelpers.collectFrameContexts(tree.mainDocument, tree.mainWindow, tree.identity);

  assert.equal(contexts.length, 6, 'main page, three top-level frames, and two nested frames are discovered');
  assert.deepEqual(
    Array.from(contexts, context => context.kind),
    ['main', 'frame', 'frame', 'frame', 'frame', 'frame']
  );
  assert.equal(contexts[0].title, 'Host page');
  assert.equal(contexts[1].title, 'Shop');
  assert.equal(contexts[1].url, 'https://site.test/shop');
  assert.deepEqual(JSON.parse(JSON.stringify(contexts[1].dimensions)), { width: 640, height: 360 });
  assert.equal(contexts[1].accessible, true);
  assert.equal(contexts[2].parentId, contexts[1].id);
  assert.equal(contexts[2].depth, 2);
  assert.equal(contexts[2].title, 'Nested same');
  assert.equal(contexts[2].accessible, true);
  assert.equal(contexts[3].parentId, contexts[1].id);
  assert.equal(contexts[3].accessible, false);
  assert.equal(contexts[3].access, 'Inaccessible');
  assert.match(contexts[3].reason, /same-origin policy/i);
  assert.equal(contexts[4].accessible, true);
  assert.equal(contexts[5].accessible, false);
  assert.equal(contexts[5].url, 'https://foreign.test/embedded');
  assert.equal(contexts[5].title, 'External widget');
  assert.equal(tree.crossOriginReadCount(), 2, 'only a guarded document access is attempted per cross-origin frame');
});

test('sandboxed iframe documents remain inaccessible when the browser blocks their origin', () => {
  let documentReads = 0;
  const sandboxedWindow = {};
  Object.defineProperty(sandboxedWindow, 'document', {
    get() {
      documentReads++;
      throw new Error('Sandbox blocks child-document access');
    }
  });

  const access = frameHelpers.frameDocumentAccess(sandboxedWindow);

  assert.equal(access.accessible, false);
  assert.equal(access.document, null);
  assert.equal(access.state, 'Inaccessible');
  assert.match(access.reason, /same-origin policy or frame sandbox/i);
  assert.equal(documentReads, 1);
});

test('relative iframe URLs are resolved from the parent without reading an inaccessible child document', () => {
  const blockedWindow = {};
  Object.defineProperty(blockedWindow, 'location', { get() { throw new Error('Cross-origin location'); } });
  Object.defineProperty(blockedWindow, 'document', { get() { throw new Error('Cross-origin document'); } });
  const frame = makeFrame({ src: '/payment/embedded', window: blockedWindow });
  const document = makeDocument({ frames: [frame] });
  const window = makeWindow(document, 'https://shop.test/cart');
  const contexts = frameHelpers.collectFrameContexts(document, window, () => 'payment-frame');

  assert.equal(contexts[1].url, 'https://shop.test/payment/embedded');
  assert.equal(contexts[1].accessible, false);
  assert.equal(contexts[1].access, 'Inaccessible');

  const basedFrameWindow = {};
  Object.defineProperty(basedFrameWindow, 'location', { get() { throw new Error('Cross-origin location'); } });
  Object.defineProperty(basedFrameWindow, 'document', { get() { throw new Error('Cross-origin document'); } });
  const basedFrame = makeFrame({ src: 'embedded', window: basedFrameWindow });
  const basedDocument = makeDocument({ baseURI: 'https://cdn.test/app/', frames: [basedFrame] });
  const basedWindow = makeWindow(basedDocument, 'https://shop.test/cart');
  const basedContexts = frameHelpers.collectFrameContexts(basedDocument, basedWindow, () => 'based-frame');
  assert.equal(basedContexts[1].url, 'https://cdn.test/app/embedded');
});

test('frame discovery refreshes after dynamic additions and removals while preserving live frame identities', () => {
  const tree = testFrameTree();
  const first = frameHelpers.collectFrameContexts(tree.mainDocument, tree.mainWindow, tree.identity);
  const firstId = first.find(context => context.element === tree.firstFrame).id;
  const addedDocument = makeDocument({ title: 'Late frame' });
  const addedWindow = makeWindow(addedDocument, 'https://site.test/late');
  const addedFrame = makeFrame({ src: '/late', title: 'Late', window: addedWindow });
  tree.mainDocument.frames.push(addedFrame);

  const afterAddition = frameHelpers.collectFrameContexts(tree.mainDocument, tree.mainWindow, tree.identity);
  assert.equal(afterAddition.length, 7);
  assert.equal(afterAddition.find(context => context.element === tree.firstFrame).id, firstId);
  assert.equal(afterAddition.find(context => context.element === addedFrame).title, 'Late');

  tree.mainDocument.frames = tree.mainDocument.frames.filter(frame => frame !== tree.crossFrame);
  const afterRemoval = frameHelpers.collectFrameContexts(tree.mainDocument, tree.mainWindow, tree.identity);
  assert.equal(afterRemoval.length, 6);
  assert.ok(!afterRemoval.some(context => context.element === tree.crossFrame));
  assert.equal(afterRemoval.find(context => context.element === tree.firstFrame).id, firstId);
});

test('resource timing origin fallbacks remain stable when legacy navigation timing is unavailable', () => {
  const performance = {};
  const first = frameHelpers.framePerformanceOrigin(performance);
  const second = frameHelpers.framePerformanceOrigin(performance);
  assert.equal(second, first);
  assert.ok(first > 0);
  assert.equal(frameHelpers.framePerformanceOrigin({ timing: { navigationStart: 1700000000000 } }), 1700000000000);
});

test('resource timing rows retain frame attribution and do not invent methods, statuses, or response bodies', () => {
  const performance = { timeOrigin: 1700000000000 };
  const entries = [
    {
      name: 'https://cdn.test/app.js',
      startTime: 10,
      duration: 37.5,
      transferSize: 0,
      encodedBodySize: 1420,
      initiatorType: 'script'
    },
    {
      name: 'https://foreign.test/embedded',
      startTime: 25,
      duration: 80,
      transferSize: 0,
      encodedBodySize: 0,
      initiatorType: 'iframe'
    },
    { name: 'blob:https://site.test/ignored', startTime: 30, duration: 1, initiatorType: 'fetch' }
  ];
  const context = { id: 'child-1', label: 'Shop › Nested', url: 'https://site.test/shop' };
  const formatBytes = bytes => `${bytes} B`;
  const rows = frameHelpers.collectResourceTimingRows(
    entries,
    performance,
    context,
    [],
    formatBytes,
    (entry, start, frameId) => `timing-${frameId}-${start}`
  );

  assert.equal(rows.length, 2, 'opaque blob URLs are omitted');
  assert.equal(rows[0].frameId, 'child-1');
  assert.equal(rows[0].frameLabel, 'Shop › Nested');
  assert.equal(rows[0].method, '—');
  assert.equal(rows[0].status, '—');
  assert.equal(rows[0].statusText, 'HTTP status is not exposed by Performance Resource Timing.');
  assert.equal(rows[0].bytes, 1420);
  assert.equal(rows[0].size, '1420 B');
  assert.equal(rows[0].responseAvailable, false);
  assert.deepEqual(JSON.parse(JSON.stringify(rows[0].responseHeaders)), {});
  assert.match(rows[0].preview, /timing only/i);
  assert.doesNotMatch(rows[0].preview, /resource loaded/i);
  assert.equal(rows[1].type, 'frame-navigation');
  assert.equal(rows[1].status, '—');
  assert.equal(rows[1].bytes, null, 'zero timing-size fields are treated as unavailable rather than an asserted zero-byte response');
  assert.equal(rows[1].size, '—');

  const duplicate = frameHelpers.collectResourceTimingRows(
    [entries[0]], performance, context, rows, formatBytes, () => 'should-not-be-added'
  );
  assert.equal(duplicate.length, 0, 'repeat scans deduplicate within a frame');
  const otherFrame = frameHelpers.collectResourceTimingRows(
    [entries[0]], performance, { id: 'child-2', label: 'Second' }, rows, formatBytes, () => 'other-frame'
  );
  assert.equal(otherFrame.length, 1, 'the same URL and timestamp in another frame remains separately attributable');

  const repeatedLoad = frameHelpers.collectResourceTimingRows(
    [{ ...entries[0], startTime: 700 }], performance, context, rows, formatBytes, () => 'repeated-load'
  );
  assert.equal(repeatedLoad.length, 1, 'a later load of the same URL is not collapsed into the earlier timing entry');

  const captured = [{ url: entries[0].name, frameId: context.id, start: performance.timeOrigin + 15, fromPerformance: false }];
  const alreadyCaptured = frameHelpers.collectResourceTimingRows(
    [entries[0]], performance, context, captured, formatBytes, () => 'already-captured'
  );
  assert.equal(alreadyCaptured.length, 0, 'a nearby instrumented request suppresses its duplicate timing-only row');
});

test('iframe resource timing is attributed to a unique child frame and deduplicates its navigation entry', () => {
  const origin = 1700000000000;
  const mainPerformance = { timeOrigin: origin };
  const childPerformance = { timeOrigin: origin + 20 };
  const main = { id: 'main', url: 'https://shop.test/cart', label: 'Main page' };
  const child = { id: 'checkout', parentId: 'main', url: 'https://shop.test/checkout', label: 'Checkout frame' };
  const contexts = [main, child];
  const formatBytes = bytes => `${bytes} B`;
  const [resource] = frameHelpers.collectResourceTimingRows(
    [{ name: child.url, startTime: 20, duration: 80, transferSize: 128, initiatorType: 'iframe' }],
    mainPerformance,
    main,
    [],
    formatBytes,
    () => 'parent-frame-resource'
  );

  assert.equal(resource.frameId, 'main', 'the collector initially knows which document initiated the iframe load');
  assert.equal(resource.initiatorFrameId, 'main');
  assert.equal(resource.entryType, 'resource');
  assert.equal(frameHelpers.attributeFrameResourceTiming(resource, contexts), child);
  assert.equal(resource.frameId, 'checkout');
  assert.equal(resource.frameLabel, 'Checkout frame');
  assert.equal(resource.type, 'frame-navigation');

  const navigation = { duration: 80, transferSize: 128 };
  assert.equal(
    frameHelpers.createFrameNavigationRow(navigation, childPerformance, child, [resource], formatBytes),
    null,
    'the child navigation row does not duplicate its already-imported parent resource timing'
  );

  const navigationFirst = frameHelpers.createFrameNavigationRow(navigation, childPerformance, child, [], formatBytes);
  assert.equal(frameHelpers.hasMatchingFrameNavigation(resource, [navigationFirst]), true);

  const relativeChild = { ...child, url: '/checkout' };
  assert.equal(
    frameHelpers.frameContextForResourceTiming({ name: child.url, initiatorType: 'iframe' }, main, [main, relativeChild]),
    relativeChild,
    'relative frame URLs are resolved against the parent document URL'
  );
  const duplicateUrlChild = { ...child, id: 'checkout-2' };
  assert.equal(
    frameHelpers.frameContextForResourceTiming({ name: child.url, initiatorType: 'iframe' }, main, [main, child, duplicateUrlChild]),
    null,
    'same-URL sibling frames remain unassigned when timing cannot identify which one navigated'
  );
});

test('timing-only rows cannot be replayed and retain unknown request/response fields in HAR', () => {
  assert.ok(source.includes("${!row.fromPerformance&&(row.type==='fetch'||row.type==='xhr')?"));
  assert.ok(source.includes("request:{method:r.fromPerformance?'':r.method||''"));
  assert.ok(source.includes('bodySize:r.fromPerformance?-1:r.requestBody?'));
  assert.ok(source.includes("status:hasKnownStatus?Number(r.status):-1"));
  assert.ok(source.includes('const responseContent={size:hasKnownSize?Number(r.bytes):-1'));
  assert.match(source, /Request method, headers, body, and HTTP response status, headers, and body unavailable/);
});

test('iframe navigation timing is reported as timing-only and deduplicated per document', () => {
  const performance = { timeOrigin: 1700000001234 };
  const context = { id: 'child/1', label: 'Payment frame', url: 'https://payments.test/form' };
  const navigation = { duration: 125, transferSize: 512 };
  const row = frameHelpers.createFrameNavigationRow(navigation, performance, context, [], bytes => `${bytes} B`);

  assert.equal(row.type, 'frame-navigation');
  assert.equal(row.frameId, 'child/1');
  assert.equal(row.url, context.url);
  assert.equal(row.method, '—');
  assert.equal(row.status, '—');
  assert.equal(row.responseAvailable, false);
  assert.equal(row.size, '512 B');
  assert.equal(row.duration, 125);
  assert.match(row.preview, /not exposed/i);
  assert.equal(frameHelpers.createFrameNavigationRow(navigation, performance, context, [row], bytes => `${bytes} B`), null);
  assert.equal(frameHelpers.createFrameNavigationRow(navigation, performance, { id: 'main' }, [], bytes => `${bytes} B`), null);
});

test('safe console formatting does not invoke getters and degrades gracefully for hostile objects and errors', () => {
  let getterCalls = 0;
  const circular = { value: 3 };
  circular.self = circular;
  Object.defineProperty(circular, 'danger', {
    enumerable: true,
    get() {
      getterCalls++;
      throw new Error('getter should not run');
    }
  });
  const preview = consoleHelpers.inspect(circular);
  assert.match(preview, /\[Circular\]/);
  assert.match(preview, /\[Getter\]/);
  assert.equal(getterCalls, 0);

  const revoked = Proxy.revocable({}, {});
  revoked.revoke();
  assert.match(consoleHelpers.inspect(revoked.proxy), /Uninspectable object/);
  assert.equal(consoleHelpers.valueType(revoked.proxy), 'Object');

  const hostileError = new Proxy({}, {
    get(_target, key) {
      if (key === 'name' || key === 'message' || key === 'stack') throw new Error('blocked property');
      return undefined;
    },
    getPrototypeOf() { throw new Error('blocked prototype'); }
  });
  assert.doesNotThrow(() => consoleHelpers.formatException(hostileError, 'Console error'));
  assert.match(consoleHelpers.formatException(hostileError, 'Console error'), /Console error/);
});

test('Frames tab and frame-scoped controls are wired into the existing UI', () => {
  assert.match(source, /data-tab="frames"/);
  assert.match(source, /id="frames-pane"/);
  assert.match(source, /id="console-context-select"/);
  assert.match(source, /id="inspector-context-select"/);
  assert.match(source, /data-element-action="pick-frame"/);
  assert.match(source, /id="network-frame-filter"/);
  assert.match(source, /same-origin policy/);
  assert.match(source, /function getConsoleContext\(\)/);
  assert.match(source, /evaluator\.call\(context\.window,code\)/);
  assert.match(source, /function renderDom\(\)\{nodeMap=new Map;nodeId=0;const tree=\$\('#dom-tree'\),context=getInspectorContext\(\)/);
  assert.match(source, /const ownerDocument=container\.ownerDocument\|\|container,ownerWindow=ownerDocument\.defaultView\|\|window/);
  assert.match(source, /const matchesFrame=frameFilter==='all'\|\|\(r\.frameId\|\|'main'\)===frameFilter/);
  assert.match(source, /function syncFrameConsoleHooks\(/);
  assert.match(source, /function syncFramePickerOverlays\(/);
  assert.match(source, /observer=new Observer\(records=>\{if\(!onlyFramePickerMutationRecords\(records\)\)scheduleFrameRefresh\(\)\}/);
  assert.match(source, /function selectFrameElement\(/);
  assert.match(source, /context\.element\.ownerDocument!==parent\.document\|\|!context\.element\.isConnected/);
  assert.match(source, /switchTab\('elements'\);const entry=\[\.\.\.nodeMap\.entries\(\)\]/);
  assert.match(source, /function clearElementSelection\(\)\{if\(pickerActive\)stopElementPicker\(\);selectElement\(null,null\)\}/);
  assert.match(source, /a==='clear-highlight'\)clearElementSelection\(\)/);
  assert.match(source, /a==='pick-frame'\)\{if\(pickerActive&&pickerMode==='frame'\)stopElementPicker\(\);else startElementPicker\('frame'\)\}/);
  assert.match(source, /frameContexts\.filter\(context=>context\.element\)/);
  assert.match(source, /window\.addEventListener\('scroll',\(\)=>\{highlightElement\(selectedEl\);scheduleFramePickerOverlayRefresh\(\)\},true\)/);
  assert.match(source, /function syncFrameWindowListeners\(\)\{const desired=new Map/);
  assert.match(source, /frameWindowListeners\.set\(frameWindow,\{handler,document:context\.document\}\)/);
  assert.match(source, /function syncFrameErrorListeners\(/);
  assert.match(source, /function cleanupFrameMonitoring\(/);
  assert.match(source, /frameURLWatchInterval=setInterval/);
  assert.match(source, /item\.document===context\.document/);
  assert.match(source, /listeners\.document===context\.document/);
  assert.match(source, /removeEventListener\('hashchange',handler\)/);
});

test('Frame-picker overlay mutations do not recursively schedule frame-tree refreshes', () => {
  const overlayDescendant = {};
  const overlay = { contains: node => node === overlayDescendant };
  const context = extractContext(
    'function onlyFramePickerMutationRecords(records){',
    'function syncPickerDocuments(){',
    ['onlyFramePickerMutationRecords'],
    { framePickerLayer: overlay }
  );

  assert.equal(context.onlyFramePickerMutationRecords([{ target: overlay }, { target: overlayDescendant }]), true);
  assert.equal(context.onlyFramePickerMutationRecords([{ target: {} }]), false);
  context.framePickerLayer = null;
  assert.equal(context.onlyFramePickerMutationRecords([{ target: overlay }]), false);
});

test('Clear selection removes the selected tree row, highlight, and active picker state', () => {
  const row = {
    selected: true,
    classList: {
      toggle(name, enabled) {
        assert.equal(name, 'selected');
        this.selected = enabled;
      }
    }
  };
  const highlights = [];
  const state = { toolUpdates: 0, pickerStops: 0 };
  const context = extractContext(
    'function selectElement(el,row){',
    'function updateElementTools(){',
    ['selectElement', 'clearElementSelection'],
    {
      selectedEl: { tagName: 'DIV' },
      pickerActive: true,
      activeTab: 'elements',
      frameContexts: [],
      shadow: { querySelectorAll: () => [row] },
      $: () => null,
      highlightElement: element => highlights.push(element),
      updateElementTools: () => { state.toolUpdates++; },
      stopElementPicker: () => { state.pickerStops++; }
    }
  );

  context.clearElementSelection();

  assert.equal(context.selectedEl, null);
  assert.equal(row.classList.selected, false);
  assert.equal(highlights.at(-1), null);
  assert.equal(state.toolUpdates, 1);
  assert.equal(state.pickerStops, 1);
});

test('Iframe picker selects a cross-origin host element without opening its child document', () => {
  const parentDocument = {};
  const frameElement = { tagName: 'IFRAME', ownerDocument: parentDocument, isConnected: true };
  const inaccessibleFrame = {
    id: 'cross-origin-frame',
    parentId: 'main',
    label: 'External widget',
    accessible: false,
    element: frameElement
  };
  Object.defineProperty(inaccessibleFrame, 'document', {
    get() { throw new Error('The inaccessible child document must not be read'); }
  });
  const parent = { id: 'main', accessible: true, document: parentDocument };
  const row = { id: 'iframe-row' };
  const state = { pickerStops: 0, domRenders: 0, selectedElement: null, selectedRow: null, logs: [] };
  let context;
  context = extractContext(
    'function selectFrameElement(id){',
    'function runAccessibilityCheck(){',
    ['selectFrameElement'],
    {
      inspectorContextId: 'another-document',
      nodeMap: new Map(),
      getFrameContext: id => ({ main: parent, [inaccessibleFrame.id]: inaccessibleFrame })[id] || null,
      stopElementPicker: () => { state.pickerStops++; },
      switchTab: tab => {
        state.tab = tab;
        if (tab === 'elements') context.renderDom();
      },
      renderDom: () => {
        state.domRenders++;
        assert.equal(context.inspectorContextId, 'main');
        context.nodeMap = new Map([['7', frameElement]]);
      },
      $: selector => selector === '#dom-tree [data-node-id="7"]' ? row : null,
      selectElement: (element, selectedRow) => {
        state.selectedElement = element;
        state.selectedRow = selectedRow;
      },
      addLog: (type, args) => { state.logs.push({ type, args }); }
    }
  );

  assert.equal(context.selectFrameElement(inaccessibleFrame.id), true);

  assert.equal(state.pickerStops, 1);
  assert.equal(state.domRenders, 1);
  assert.equal(state.tab, 'elements');
  assert.equal(state.selectedElement, frameElement);
  assert.equal(state.selectedRow, row);
  assert.equal(state.logs.at(-1).type, 'success');
});

test('Iframe picker refuses stale frame elements or frames under inaccessible parents', () => {
  const parentDocument = {};
  const frameElement = { tagName: 'IFRAME', ownerDocument: parentDocument, isConnected: true };
  const parent = { id: 'blocked-parent', accessible: false, document: parentDocument };
  const frame = { id: 'child-frame', parentId: parent.id, element: frameElement, label: 'Nested frame' };
  const state = { pickerStops: 0, domRenders: 0, selections: 0, logs: [] };
  const context = extractContext(
    'function selectFrameElement(id){',
    'function runAccessibilityCheck(){',
    ['selectFrameElement'],
    {
      inspectorContextId: 'main',
      nodeMap: new Map(),
      getFrameContext: id => ({ [parent.id]: parent, [frame.id]: frame })[id] || null,
      stopElementPicker: () => { state.pickerStops++; },
      switchTab: () => {},
      renderDom: () => { state.domRenders++; },
      $: () => null,
      selectElement: () => { state.selections++; },
      addLog: (type, args) => { state.logs.push({ type, args }); }
    }
  );

  assert.equal(context.selectFrameElement(frame.id), false);
  assert.equal(state.pickerStops, 0);
  assert.equal(state.domRenders, 0);
  assert.equal(state.selections, 0);
  assert.equal(state.logs.at(-1).type, 'warn');

  parent.accessible = true;
  frameElement.isConnected = false;
  assert.equal(context.selectFrameElement(frame.id), false);
  assert.equal(state.pickerStops, 0);
  assert.equal(state.selections, 0);
});
