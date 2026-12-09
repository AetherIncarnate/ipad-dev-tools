const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const loader = fs.readFileSync(path.join(root, 'ipad-dev-tools-loader-bookmarklet.txt'), 'utf8').trim();
const minified = fs.readFileSync(path.join(root, 'ipad-devtools-min.js'), 'utf8');
const canonicalBuildUrl = 'https://cdn.jsdelivr.net/gh/AetherIncarnate/ipad-dev-tools@main/ipad-devtools-min.js';

test('bookmarklet loader fetches this repository’s current main build', () => {
  assert.ok(loader.startsWith('javascript:'), 'loader remains a bookmarklet');
  assert.ok(loader.includes(`s.src='${canonicalBuildUrl}'`), 'loader points at this repository on main');
  assert.doesNotMatch(loader, /mikerotchburnes103/i, 'loader does not fetch the stale fork');
  assert.ok(minified.includes('data-tab') && minified.includes('Extensions') && minified.includes('Frames'), 'the generated build includes Frames and Extensions navigation');
});
