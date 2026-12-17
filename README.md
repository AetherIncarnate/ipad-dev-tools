# iPad DevTools Bookmarklet

A compact, iPad/Safari-friendly developer-tools panel that runs as a bookmarklet on the current web page.

The normal installation uses a short loader bookmarklet. The loader downloads the generated implementation from jsDelivr, so source updates can be published without replacing the bookmarklet saved in Safari.

It provides a practical subset of browser DevTools without requiring an App Store extension, Safari Web Extension, or private backend.

> This is a bookmarklet, not a full browser extension. Safari page, popup, Content Security Policy, CORS, storage, CDN, and device-management restrictions still apply.

## Features

### Console

- Run JavaScript in the main page or an accessible same-origin frame using the context selector.
- Plain Enter runs the current command; Shift+Enter inserts a newline for multiline input.
- Syntax highlighting, autocomplete, command history, previous-state restoration, Promise results, and a compact rerun control.
- Results use guarded, bounded object formatting; errors include available stacks and execution timing.
- Save, load, rename, duplicate, import, export, and delete reusable snippets.
- Copy individual log entries or the complete console log.

### Frames

- List the main page and detected `iframe`/`frame` elements, including nested frames in accessible documents.
- Show frame URL, title, dimensions, loading/access state, and parent; dynamically added, removed, and navigated frames refresh automatically.
- Copy or open an HTTP(S) frame URL, use an accessible frame as the Console context, or inspect its document.
- Cross-origin and sandbox-restricted documents are explicitly marked inaccessible. A bookmarklet cannot bypass the browser same-origin policy; only URL/title attributes and dimensions that the parent page exposes can be shown for those frames.

### Elements and styles

- Inspect the selected accessible document's DOM in a compact tree, with a selector to return to the main page.
- Search through document elements and text.
- Pick an element directly from the main page or an accessible frame.
- Use **Pick iframe** to select a visible iframe boundary—including a cross-origin or sandbox-restricted frame—without inspecting its child document.
- Edit an element as HTML, delete it, and undo or redo changes.
- Replace text in the selected document and optionally watch for newly added matching content.
- Inspect and edit inline styles and inspect computed styles in the selected document.
- Highlight the selected element in the top-level viewport, including same-origin nested frames.
- Run a basic accessibility report for the selected document.

### Network

- Capture top-level page-side `fetch` and `XMLHttpRequest` activity.
- Import iframe navigation and resource timing where the Performance API exposes it; attribute a parent-observed iframe load to a matching frame when its URL identifies that frame unambiguously.
- Filter records by main page or frame, and distinguish parent-captured and accessible child-frame timing records.
- Filter requests by status and search by URL or request data.
- Inspect request details; copy/replay is offered only where request data was actually captured.
- Add persistent per-site URL rules to block or redirect future page-side requests.

Performance Resource Timing does not expose HTTP status, request method, response headers, or response body. Such records are labelled as timing-only with unknown status rather than being assigned synthetic `200 OK` results. Cross-origin timing detail remains subject to browser timing-allow rules. Network rules are not Safari Content Blocker rules and do not provide browser-level interception for every request, navigation, media load, service worker, or extension-managed network operation.

### Storage and page state

- Inspect and edit `localStorage` and `sessionStorage`.
- Inspect readable cookies.
- Add, edit, delete, or clear storage values.
- Copy the current page URL.
- Copy a page-state snapshot or export logs.
- Capture a page screenshot where the browser permits canvas-based capture.

DevTools settings, saved snippets, userscripts, installed extension packages, extension storage, update history, network rules, and previous panel state are stored in the current site's `localStorage`.

### Sources and performance

- Inspect available page sources and refresh the source list.
- View basic page performance metrics.

### Tampermonkey-compatible userscripts

The **User scripts** tab supports a bookmarklet-compatible userscript workflow:

- Import a `.user.js` file.
- Import a metadata or raw JavaScript URL through the visible URL form.
- Create and edit a new userscript.
- Enable, disable, delete, export, save, and run scripts.
- Run enabled scripts that match the current page.
- Run a selected script manually when necessary.
- Load `@require` JavaScript and binary `@resource` files with bounded browser fetches; CORS-blocked cross-origin HTTPS resources can retry through the WISP relay pool.
- Register userscript menu commands, value storage, styles, elements, notifications, clipboard actions, and supported GM APIs.
- Check updates from declared `@updateURL` or `@downloadURL` values.
- Automatically install trusted declared-source updates when automatic updates are enabled.
- Ask for confirmation before installing other update sources.
- Keep up to five rollback copies when an update replaces an active script.
- Copy the generated URL for `GM_openInTab` instead of attempting a popup that Safari may block.

The default update mode is power-user oriented: enabled userscripts with declared update URLs are checked when the bookmarklet starts, and trusted declared-source updates can be installed automatically. This can be changed in Settings.

The runner applies declared-grant filtering. It also provides a narrow compatibility exception for scripts that actually reference `unsafeWindow` without declaring `@grant unsafeWindow`; this exception is logged visibly.

### Extension discovery and content-script support

The dedicated top-level **Extensions** page is separate from the **User Scripts** manager. Search either the Google Chrome Web Store or Firefox Add-ons, quick-add a result, or paste a trusted store URL/ID/slug. Upload recognizes CRX2/CRX3 packages, XPI/ZIP archives, exported extension backups, or manifest JSON by contents, regardless of the filename extension.

- Google searches try the Chrome Web Store search page, parse its links and embedded results, then fall back to a public search-index query restricted to Chrome Web Store listing URLs. Quick-add downloads the CRX from Google’s update service; use a 32-character extension ID or a Chrome Web Store listing URL for direct add.
- Firefox searches use Mozilla’s public Add-ons API. Quick-add downloads the current `.xpi` from a Mozilla-hosted URL; use an AMO add-on slug or `addons.mozilla.org/firefox/addon/...` URL for direct add.
- Store searches and remote package downloads use a WISP-over-WebSocket tunnel modeled on [GUST's WISP transport](https://github.com/nautilus-os/GUST/tree/main/alts/gust-extension). The pinned `@mercuryworkshop/epoxy-tls@2.1.19-1` module is tried from jsDelivr and then Unpkg; the client can fail over across 13 configured public WISP relay endpoints and remembers the last successful relay. Store traffic stays in the WISP tunnel; no generic public CORS-fetch proxy is used. WISP relays see destination hosts and traffic metadata; HTTPS remains TLS-protected end-to-end to the store. The configured endpoints are fallbacks, not an availability guarantee.
- Google searches parse store links and embedded results, then fall back to a DuckDuckGo index if Chrome Web Store HTML has no readable listings; DuckDuckGo receives that fallback query. Upload accepts any filename and detects CRX2/CRX3, ZIP/XPI archives, exported JSON backups, or manifest JSON by file contents. ZIP64 and encrypted ZIP entries are not supported. Deflate extraction includes an embedded fallback for browsers without `DecompressionStream('deflate-raw')`.
- For userscripts, same-origin and CORS-readable resources use browser fetch first; a cross-origin HTTPS network/CORS failure can fall back through the same WISP pool. `@require` text is checked for HTML error pages and supported integrity fragments, while `@resource` data preserves its MIME type and is exposed with a Blob URL. Fetches default to an 8 MiB response cap and a 20-second timeout.
- `GM_xmlhttpRequest` enforces `@connect`, supports abort/timeout and response-size limits, and tries WISP first for cross-origin HTTPS. It may retry safe GET/HEAD requests directly if WISP fails; non-idempotent requests are not replayed through multiple relays. Cross-origin credentials are omitted. No generic public CORS-fetch proxy is used.
- This tunnel does not handle installed extension content-script traffic. Content scripts still run in the page and follow the page's own CORS/network policy. Use local packages if you do not want store traffic to use public WISP relays. Result cards link to the original official store listing.
- The browser unpacks CRX2, CRX3, XPI, and ZIP archives, including stored and DEFLATE-compressed entries. Package paths, sizes, and ZIP CRC checksums are validated before saving; this is corruption checking, not verification of a publisher signature.
- The page reads Manifest V2/V3 metadata, requested permissions, content-script JavaScript/CSS, URL match/exclude rules, and supported glob filters. It can enable/disable packages, run matching content scripts on the current page, inspect packaged file names, export JSON backups, and remove packages.
- A small compatibility shim supports common `chrome.runtime`, `chrome.storage.local`, `chrome.storage.sync`, `chrome.i18n`, and `chrome.extension` calls. Browser-specific APIs and permissions are not fully emulated.

**This does not install a real Chrome or Firefox browser extension.** Only declared content scripts are considered; they run in the page's JavaScript context after the bookmarklet is launched. `run_at` timing, isolated content-script worlds, automatic iframe injection, browser permissions, extension UI, and background pages/service workers are not reproduced. Firefox-specific `browser.*` APIs are not emulated. Requested permissions are displayed for review but are neither granted nor enforced; page-script behavior still follows the page's own CORS and browser policy. Many Store extensions will therefore be incompatible or only partially functional. Disabling or removing a package cannot undo arbitrary JavaScript effects already made to the page; reload to clear them.

Extension packages and namespaced `chrome.storage` data are saved in the current site's `localStorage`. This is origin-specific storage, not a browser-wide extension profile, and it is readable from page JavaScript on that origin. Only install code you trust. The parser also enforces 32 MiB package, 2 MiB per relevant file, and 3 MiB total unpacked text limits.
## Installation on iPad Safari

1. Download or open [`ipad-dev-tools-loader-bookmarklet.txt`](ipad-dev-tools-loader-bookmarklet.txt).
2. Copy the complete single-line value, including the `javascript:` prefix.
3. In Safari on iPad, create any temporary bookmark.
4. Open Safari's bookmarks, edit that bookmark, and replace its URL with the copied bookmarklet text.
5. Save the bookmark.
6. Open the page you want to inspect and tap the bookmarklet bookmark.

The loader downloads [`ipad-devtools-min.js`](ipad-devtools-min.js) from `https://cdn.jsdelivr.net/gh/AetherIncarnate/ipad-dev-tools@main/ipad-devtools-min.js`. A previously saved bookmark that points to the old `mikerotchburnes103/ipad-dev-tools` URL must be replaced once with the current loader; that old bookmark cannot redirect itself to this repository. Afterward, ordinary source updates do not require another bookmark edit because the generated implementation is rebuilt and published on `main`.

The panel appears at the bottom of the page. Use the drag handle to resize it. The **Collapse** button leaves a small bottom bar, and **Close** removes the panel for the current page. On an iPad A16 (2360 × 1640 physical pixels, about 1180 × 820 CSS pixels in landscape), the inspector opens taller by default and its navigation wraps so **Extensions** stays visible without horizontal swiping. In portrait, tabs use a compact multi-column grid; extension search results and the installed list have separate touch-scroll areas.

If Safari strips the `javascript:` prefix while editing the bookmark, restore the prefix before saving. The loader bookmarklet must remain one line.

## Repository files

| File | Purpose |
| --- | --- |
| [`ipad-devtools-source.js`](ipad-devtools-source.js) | Readable development source. Edit this file when changing the implementation. |
| [`ipad-devtools-min.js`](ipad-devtools-min.js) | Generated minified implementation loaded by the loader bookmarklet. |
| [`ipad-dev-tools-loader-bookmarklet.txt`](ipad-dev-tools-loader-bookmarklet.txt) | Compact `javascript:` loader bookmarklet for Safari. This normally stays unchanged while the source is updated. |
| [`build-min.yml`](.github/workflows/build-min.yml) | GitHub Actions workflow that rebuilds the generated minified implementation. |
| [`tampermonkey-compatibility-evaluation.md`](tampermonkey-compatibility-evaluation.md) | Detailed compatibility evaluation and known limitations. |
| [`userscript-compatibility-report.md`](userscript-compatibility-report.md) | Userscript API and regression notes. |
| [`tests/extension-package.test.cjs`](tests/extension-package.test.cjs) | Dependency-free tests for archive parsing, store discovery, WISP relay failover, userscript resource fetching, GM request behavior, URL matching, and storage shims. |
| [`tests/frames-network.test.cjs`](tests/frames-network.test.cjs) | Simulates accessible, cross-origin, and sandboxed frames; checks picker selection/clearing, timing-only network data, and safe console formatting. |
| [`tests/loader.test.cjs`](tests/loader.test.cjs) | Guards the bookmarklet loader URL and verifies that the generated bundle contains the navigation. |

For normal iPad use, install the linked loader bookmarklet. The readable source and generated implementation are provided for review, maintenance, and automated publishing.

## Development and updates

The implementation uses vanilla JavaScript, DOM APIs, Shadow DOM, browser storage, and page-side browser APIs. It has no runtime dependency on a framework or external stylesheet.

When changing the implementation:

1. Edit [`ipad-devtools-source.js`](ipad-devtools-source.js).
2. Run JavaScript syntax checks and the test suite:

   ```bash
   node --check ipad-devtools-source.js
   node --check ipad-devtools-min.js
   node --test tests/*.test.cjs
   ```

3. Regenerate [`ipad-devtools-min.js`](ipad-devtools-min.js) from the source with the same Terser command used by the workflow before shipping a branch build. The workflow also rebuilds it on `main`.
4. Commit and push the source change and generated artifact.
5. Test the installed loader bookmarklet on the target iPad/Safari version.

The loader bookmarklet only needs to be changed when the CDN location, repository path, branch, or release tag changes. If the loader continues to point at `@main`, pushing a source change and allowing the workflow to update the generated implementation is sufficient.

For stable releases, point the loader at a version tag instead of `@main`. This prevents an existing Safari bookmark from changing unexpectedly when new code is pushed.

A bookmarklet cannot reproduce extension-only capabilities. Test changes on the target iPad/Safari version, especially for:

- Clipboard permission and user-gesture requirements.
- Popup and download policies.
- Strict page CSP and nonce handling.
- Cross-origin fetch and `@connect` behavior.
- Private browsing and storage limits.
- Embedded frames and MDM-managed Safari restrictions.
- Pages that replace their DOM or use service workers.

## Compatibility boundaries

This project deliberately does not claim full Tampermonkey or Safari Web Extension equivalence.

- `@run-at document-start` cannot run before a bookmarklet is tapped and injected.
- Background execution and extension-wide script storage are unavailable.
- `GM_xmlhttpRequest` is a bookmarklet-level compatibility API, not a browser extension API. Cross-origin requests require `@connect`; HTTPS can use the public WISP relay pool, while cross-origin credentials are deliberately omitted and browser/server restrictions still apply.
- `GM_webRequest` affects future page-side requests observed by the compatibility layer; it is not browser-level request interception.
- `GM_cookie` can only access cookies exposed through `document.cookie`; HttpOnly cookies are not available.
- Isolated worlds from `@inject-into` and `@sandbox` cannot be created by a normal bookmarklet.
- Chrome Web Store support only runs declared content-script JS/CSS in page context; it does not provide real Chrome extension permissions, UI, service workers, or isolated worlds.
- Download, notification, clipboard, and navigation behavior remains subject to Safari permissions.
- The bookmarklet does not modify or bypass third-party authentication, API-key, or account systems used by page applications such as Auto-Duolingo.

## Privacy and security

The bookmarklet executes with access to the current page. Only install userscripts and run code that you trust. A userscript or extension content script can modify the page and may be able to read data exposed to page JavaScript.

The tool does not require a private remote backend. The loader fetches the generated implementation from the configured public CDN URL. Store searches, remote package downloads, and eligible userscript HTTPS resources can use the pinned Epoxy TLS module from jsDelivr or Unpkg and the configured public WISP relays. Relays can observe destination hosts and traffic metadata, while HTTPS payloads remain TLS-protected to their destination; cross-origin credentials are omitted. A Chrome public-index fallback sends the search term to DuckDuckGo. The tunnel does not proxy installed extensions' runtime traffic. Extension records and namespaced extension values are stored in the current site's origin-scoped `localStorage`, which is not an extension security boundary. Use the Storage and Settings controls to clear saved data when required.

Markdown

## License

This project is licensed under the GNU General Public License v2.0. See the [LICENSE](LICENSE) file for the complete license text.
