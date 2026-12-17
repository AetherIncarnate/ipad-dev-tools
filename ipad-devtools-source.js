(()=>{
if(typeof window==='object'&&window.__ipad_devtools_instance__&&typeof window.__ipad_devtools_instance__.restore==='function'){window.__ipad_devtools_instance__.restore();return}
const existingPanel=document.getElementById('__ipad_devtools__');
if(existingPanel){if(existingPanel.hidden||existingPanel.style.display==='none'){existingPanel.hidden=false;existingPanel.style.removeProperty('display');const existingPill=document.getElementById('__ipad_devtools_launcher__');if(existingPill){existingPill.hidden=true;existingPill.style.setProperty('display','none','important')}return}return}
const C={bg:'#090b0f',panel:'#11151b',header:'#151a21',border:'#28303a',text:'#e7ebf2',dim:'#8d98a8',accent:'#7188ff',blue:'#77a9ff',green:'#55c98a',yellow:'#dfb85c',red:'#e06b75',orange:'#d79a63'};
const ICONS={
console:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4.5l3.5 3.5-3.5 3.5M8.5 11.5h4"/></svg>`,
elements:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5M9 3.5l-2 9"/></svg>`,
network:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 2.5v9M2 5l2.5-2.5L7 5M11.5 13.5v-9M9 11l2.5 2.5 2.5-2.5"/></svg>`,
storage:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="8" cy="4" rx="5.5" ry="2"/><path d="M2.5 4v4c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2V4M2.5 8v4c0 1.1 2.46 2 5.5 2s5.5-.9 5.5-2V8"/></svg>`,
styles:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h10M6 2.5l5.5 5.5-2 2-5.5-5.5 2-2zM4.5 10l-1.5 1.5"/></svg>`,
sources:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 2.5h6l3.5 3.5v7.5a1 1 0 01-1 1h-8.5a1 1 0 01-1-1v-10a1 1 0 011-1z"/><path d="M9.5 2.5V6H13"/></svg>`,
performance:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5a6 6 0 106 6M8 8.5l3-3"/><circle cx="8" cy="8.5" r="1.5"/></svg>`,
userscripts:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 3.5H4a1.5 1.5 0 000 3h8.5M3.5 6.5v6a1.5 1.5 0 001.5 1.5h7.5M12.5 3.5V14M6.5 9.5h4M6.5 11.5h2.5"/></svg>`,
extensions:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5H4.5a1.5 1.5 0 100 3H6v2.25h2a1.5 1.5 0 110 3H6v2.75h7.5v-3h-1a1.5 1.5 0 110-3h1V4h-2a1.5 1.5 0 10-3 0v1H6z"/></svg>`,
search:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.8" cy="6.8" r="4.3"/><path d="M10 10l3.5 3.5"/></svg>`,
gear:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="2.5"/><path d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9"/></svg>`,
ban:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M3.8 3.8l8.4 8.4"/></svg>`,
trash:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11M5.5 4.5V3a1 1 0 011-1h3a1 1 0 011 1v1.5M4 4.5l.8 9a1 1 0 001 .9h4.4a1 1 0 001-.9l.8-9M6.5 7.5v3.5M9.5 7.5v3.5"/></svg>`,
close:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4L4 12"/></svg>`,
collapse:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6l4.5 4.5 4.5-4.5"/></svg>`,
expand:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10l4.5-4.5 4.5 4.5"/></svg>`,
play:`<svg class="dt-icon" viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 3.2a.5.5 0 01.76-.43l8 4.8a.5.5 0 010 .86l-8 4.8a.5.5 0 01-.76-.43V3.2z"/></svg>`,
refresh:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 7A5.5 5.5 0 003 5.5M2.5 3v3h3M2.5 9A5.5 5.5 0 0013 10.5M13.5 13v-3h-3"/></svg>`,
download:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v8.5M4.5 7.5L8 11l3.5-3.5M2.5 13.5h11"/></svg>`,
shield:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2s4 1.5 5.5 2.5c0 4.5-2.5 8-5.5 9.5C5 12.5 2.5 9 2.5 4.5 4 3.5 8 2 8 2z"/></svg>`,
inspect:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2l8 8-3.5 1L11 14.5l-1.5.8-3.5-3.5L3 13.5V2z"/></svg>`,
edit:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5l2 2L5 13H3v-2l8.5-8.5zM10 4l2 2"/></svg>`,
plus:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>`,
copy:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3a1.5 1.5 0 00-1.5-1.5H3A1.5 1.5 0 001.5 3v6a1.5 1.5 0 001.5 1.5h2.5"/></svg>`,
folder:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3.5a1 1 0 011-1h3.5l1.8 2H13a1 1 0 011 1v7a1 1 0 01-1 1H3a1 1 0 01-1-1v-9z"/></svg>`,
camera:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5.5a1 1 0 011-1h2.2l1-1.5h2.6l1 1.5h2.2a1 1 0 011 1v7a1 1 0 01-1 1h-10a1 1 0 01-1-1v-7z"/><circle cx="8" cy="9" r="2.5"/></svg>`,
link:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 9.5a3 3 0 004.2 0l2-2a3 3 0 00-4.2-4.2l-1 1M9.5 6.5a3 3 0 00-4.2 0l-2 2a3 3 0 004.2 4.2l1-1"/></svg>`,
undo:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5h7.5a3.5 3.5 0 010 7H8M3 6.5L6 3.5M3 6.5L6 9.5"/></svg>`,
redo:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 6.5H5.5a3.5 3.5 0 000 7H8M13 6.5L10 3.5M13 6.5L10 9.5"/></svg>`,
error:`<svg class="dt-icon dt-icon-err" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm2.7-9.7a.8.8 0 00-1.1-1.1L8 6.9 6.4 5.2a.8.8 0 00-1.1 1.1L6.9 8l-1.6 1.6a.8.8 0 101.1 1.1L8 9.1l1.6 1.6a.8.8 0 001.1-1.1L9.1 8l1.6-1.6z"/></svg>`,
warn:`<svg class="dt-icon dt-icon-warn" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 1.5a1 1 0 01.87.5l6 10.5A1 1 0 0114 14H2a1 1 0 01-.87-1.5l6-10.5a1 1 0 01.87-.5zM8 5a.75.75 0 00-.75.75v3.5a.75.75 0 001.5 0v-3.5A.75.75 0 008 5zm0 7a1 1 0 100-2 1 1 0 000 2z"/></svg>`,
info:`<svg class="dt-icon dt-icon-info" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm0-9a1 1 0 100-2 1 1 0 000 2zm1 2.5a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z"/></svg>`,
success:`<svg class="dt-icon dt-icon-ok" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm3.3-8.7a.8.8 0 00-1.1-1.1L7 8.4 5.8 7.2a.8.8 0 00-1.1 1.1l1.8 1.8a.8.8 0 001.1 0l3.7-3.6z"/></svg>`,
chevronRight:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`,
bug:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h4M8 2v3M3 7h10M3 11h10M5.5 5.5a2.5 2.5 0 015 0v6a2.5 2.5 0 01-5 0v-6z"/></svg>`,
frames:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="2" width="13" height="12" rx="1.5"/><path d="M1.5 5h13M4 3.5h.1M6 3.5h.1M5 7v7M7 9h5M7 11h3"/></svg>`,
cookie:`<svg class="dt-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.5"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="10" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="10" r="1" fill="currentColor"/><circle cx="10.5" cy="10.5" r=".7" fill="currentColor"/></svg>`
};
const SETTINGS_KEY='__ipad_devtools_settings__',STATE_KEY='__ipad_devtools_previous_state__',NETWORK_RULE_KEY='__ipad_devtools_network_rules_v1__',SETTINGS_VERSION=6,DEFAULT_SETTINGS={theme:'webinspector',syntax:true,timestamps:true,autocomplete:true,experimentalPersistence:true,networkCapture:true,pageScripts:true,virtualKeyHelpers:false,userScriptAutoUpdates:'trusted-auto'};
const SCRIPT_KEY='__ipad_devtools_saved_scripts__',PRELOAD_KEY='__ipad_devtools_preloaded_scripts_v1__',USER_SCRIPT_KEY='__ipad_devtools_userscripts_v1__',DEFAULT_SCRIPTS={'Edit Anything Toggle':'(()=>{const enabled=document.designMode!=="on";document.designMode=enabled?"on":"off";console.log("Edit mode "+(enabled?"enabled":"disabled"));return document.designMode})()','Highlight Broken Images':'(()=>{const broken=[...document.images].filter(img=>!img.complete||img.naturalWidth===0);broken.forEach(img=>img.style.setProperty("outline","4px dashed #ff0055","important"));const urls=broken.map(img=>img.currentSrc||img.src);console.log(urls);return urls})()','Log Active Listeners':'(()=>{const elements=[...document.querySelectorAll("button,a,input,select,textarea,[onclick]")],active=elements.map(el=>{let listeners=null;try{if(typeof getEventListeners==="function")listeners=getEventListeners(el);else if(typeof window.getEventListeners==="function")listeners=window.getEventListeners(el)}catch(e){}const clickCount=listeners&&listeners.click?listeners.click.length:0;if(!el.onclick&&!clickCount)return null;return{tag:el.tagName.toLowerCase(),id:el.id||"",className:typeof el.className==="string"?el.className:"",text:(el.innerText||el.value||"").trim().slice(0,120),clickHandlers:clickCount||el.onclick?true:false}}).filter(Boolean);console.log(active);return active})()'};
let settings={...DEFAULT_SETTINGS},persistedState=null,executionAvailable=true,executionReason='',selectedEl=null,networkLog=[],consoleLog=[],originalConsole={},activeTab='console',collapsed=false,inspectorClosed=false,pageErrorHandler=null,unhandledRejectionHandler=null,marker=null,commandHistory=[],historyIndex=-1,pickerActive=false,elementSearch='',styleSearch='',networkSearch='',networkFilter='all',storageSearch='',undoStack=[],redoStack=[],storageEdit=null,styleEdit=null,htmlEdit=null,dynamicReplacement=null,dynamicReplacementObserver=null,dynamicReplacementBusy=false,previousStateTimer=0,previousStateSignature='',previousStateInterval=0,userScripts=[],selectedUserScriptId='',userScriptSubTab='editor',userScriptStorageSearch='',currentEditingStorageKey=null,userScriptCommands=new Map,userScriptValueListeners=new Map,userScriptResources=new Map,userScriptStyles=new Map,userScriptElements=new Map,userScriptTabs=new Map,userScriptAudioListeners=new Map,userScriptWebRequestRules=[],userNotificationRoot=null,virtualKeyRoot=null,virtualKeyStates=new Map,virtualKeyDrag=null,pageEvalUnavailable=false,userScriptAutoRunKeys=new Set,userScriptRuntime=new Map,networkRules=[],urlChangeSupportInstalled=false,userScriptNavigationInstalled=false,userScriptNavigationOriginals=null,userScriptURLChangeHandler=null,userScriptURLChangePreviousDescriptor=null,userScriptStorageListenerInstalled=false,networkOriginalFetch=null,networkHookedFetch=null,networkOriginalXHR=null,networkHookedXHR=null,networkOriginalWS=null,networkHookedWS=null,networkOriginalBeacon=null,networkHookedBeacon=null,networkPerformanceObserver=null,networkTypeFilter='all',selectedNetworkIndex=-1,networkDetailSubTab='headers',renderNetworkTimer=0,networkFrameFilter='all',frameContexts=[],frameIdentityMap=new WeakMap,frameIdentityNext=0,consoleContextId='main',inspectorContextId='main',nodeMap=new Map,nodeId=0,frameObservers=new Map,frameLoadListeners=new Map,frameWindowListeners=new Map,frameResizeObservers=new Map,framePerformanceObservers=new Map,frameConsoleHooks=new Map,frameErrorListeners=new Map,pickerDocuments=new Map,framePickerLayer=null,framePickerOverlays=new Map,pickerMode='element',framePickerRefreshTimer=0,frameRefreshTimer=0,frameMonitoring=false,extensionStore='google',extensionSearchResults=[],extensionSearchQuery='',extensionSearchRequest=0,lastObservedURL=location.href;
const root=document.createElement('div');root.id='__ipad_devtools__';
const isTabletViewport=Math.min(window.innerWidth,window.innerHeight)>=700&&((navigator.maxTouchPoints||0)>1||(typeof window.matchMedia==='function'&&window.matchMedia('(pointer: coarse)').matches));const PANEL_MIN=68;let panelH=Math.floor(innerHeight*(isTabletViewport ? 0.72 : 0.55));
root.style.cssText='position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:100%!important;max-width:100vw!important;z-index:2147483647!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;font-size:13px;user-select:none;-webkit-user-select:none;transform:none!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;margin:0!important;padding:0!important;border:none!important;box-sizing:border-box!important;';
const launcherPill=document.createElement('div');launcherPill.id='__ipad_devtools_launcher__';launcherPill.hidden=true;launcherPill.innerHTML='<span style="display:inline-flex;align-items:center;color:#7188ff">${ICONS.extensions}</span><span style="font-size:12px;font-weight:700;letter-spacing:0.02em;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif">DevTools</span>';launcherPill.style.cssText='position:fixed!important;top:16px!important;right:16px!important;z-index:2147483647!important;display:none;align-items:center;gap:7px;padding:8px 15px;background:rgba(18,22,31,0.88)!important;-webkit-backdrop-filter:blur(16px)!important;backdrop-filter:blur(16px)!important;color:#f0f6fc!important;border:1px solid rgba(113,136,255,0.45)!important;border-radius:9999px!important;box-shadow:0 8px 32px rgba(0,0,0,0.6),0 0 16px rgba(113,136,255,0.25)!important;cursor:pointer!important;user-select:none!important;-webkit-user-select:none!important;touch-action:none!important;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif!important;font-weight:600!important;font-size:12px!important;transition:transform 0.15s ease,box-shadow 0.15s ease!important;';
let pillDrag=false,pillStartX=0,pillStartY=0,pillStartRight=16,pillStartTop=16,pillMoved=false;
launcherPill.addEventListener('touchstart',e=>{if(!e.touches||!e.touches[0])return;pillDrag=true;pillMoved=false;pillStartX=e.touches[0].clientX;pillStartY=e.touches[0].clientY;const rect=launcherPill.getBoundingClientRect();pillStartRight=window.innerWidth-rect.right;pillStartTop=rect.top},{passive:true});
document.addEventListener('touchmove',e=>{if(!pillDrag||!e.touches||!e.touches[0])return;const dx=e.touches[0].clientX-pillStartX,dy=e.touches[0].clientY-pillStartY;if(Math.abs(dx)>4||Math.abs(dy)>4)pillMoved=true;const newRight=Math.max(8,Math.min(window.innerWidth-90,pillStartRight-dx)),newTop=Math.max(8,Math.min(window.innerHeight-44,pillStartTop+dy));launcherPill.style.setProperty('right',newRight+'px','important');launcherPill.style.setProperty('top',newTop+'px','important')},{passive:true});
document.addEventListener('touchend',()=>{if(!pillDrag)return;pillDrag=false;if(!pillMoved)restoreDevTools()});
launcherPill.addEventListener('click',()=>{if(pillMoved)return;restoreDevTools()});
function minimizeDevTools(){if(pickerActive)stopElementPicker();root.hidden=true;root.style.setProperty('display','none','important');launcherPill.hidden=false;launcherPill.style.setProperty('display','flex','important');ensureInspectorMounted()}
function restoreDevTools(){launcherPill.hidden=true;launcherPill.style.setProperty('display','none','important');root.hidden=false;root.style.removeProperty('display');inspectorClosed=false;ensureInspectorMounted();clampPanelHeight()}
function toggleDevTools(){if(root.hidden||root.style.display==='none')restoreDevTools();else minimizeDevTools()}
function clampPanelHeight(){const vh=window.visualViewport?window.visualViewport.height:window.innerHeight;if(!vh||vh<150)return;const maxH=Math.max(PANEL_MIN+40,vh-24),effectiveH=Math.min(panelH,maxH);if(!collapsed)wrap.style.setProperty('--ph',effectiveH+'px')}
window.addEventListener('resize',clampPanelHeight);if(window.visualViewport)window.visualViewport.addEventListener('resize',clampPanelHeight);
const shadow=root.attachShadow({mode:'open'}),style=document.createElement('style');
style.textContent=`*{box-sizing:border-box;margin:0;padding:0}:host{display:block;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","Inter","Segoe UI",Roboto,system-ui,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.16);border-radius:9999px}
::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,0.28)}

.dt-icon{width:13px;height:13px;flex-shrink:0;vertical-align:-2px;display:inline-block}
.tab .dt-icon{width:14px;height:14px;vertical-align:middle}
.btn .dt-icon,.mini .dt-icon,.tab-sub .dt-icon{width:12px;height:12px;vertical-align:middle}
.log-icon .dt-icon{width:14px;height:14px;vertical-align:middle}
.dt-icon-err{color:#f43f5e}
.dt-icon-warn{color:#f59e0b}
.dt-icon-info{color:#38bdf8}
.dt-icon-ok{color:#10b981}
#wrap{position:relative;background:${C.bg};border-top:1px solid ${C.border};height:var(--ph);max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);min-height:48px;transition:height .2s cubic-bezier(.4,0,.2,1);overflow:hidden;display:flex;flex-direction:column;box-shadow:0 -8px 32px rgba(0,0,0,0.65),0 -1px 0 rgba(255,255,255,0.08);color:${C.text}}

#dragbar{height:22px;background:${C.header};display:flex;align-items:center;justify-content:center;cursor:row-resize;flex-shrink:0;border-bottom:1px solid ${C.border};user-select:none;-webkit-user-select:none;touch-action:none}
#dragbar:hover #draghandle{background:${C.accent};transform:scaleY(1.2)}
#draghandle{width:42px;height:4px;background:rgba(255,255,255,0.22);border-radius:9999px;transition:background .2s,transform .2s}

#topbar{display:flex;align-items:center;background:${C.header};border-bottom:1px solid ${C.border};flex-shrink:0;height:42px;overflow:hidden;padding:0 8px;gap:4px}
#tab-strip{display:flex;align-items:center;gap:2px;flex:1 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none}
#tab-strip::-webkit-scrollbar{display:none}

.tab{padding:0 12px;height:34px;display:flex;align-items:center;gap:6px;cursor:pointer;border-radius:6px;color:${C.dim};font-size:12px;font-weight:500;white-space:nowrap;flex-shrink:0;transition:all .15s ease;user-select:none;-webkit-user-select:none;border-bottom:2px solid transparent}
.tab:hover{color:${C.text};background:rgba(255,255,255,0.04)}
.tab.active{color:${C.accent};background:rgba(113,136,255,0.08);border-bottom:2px solid ${C.accent};font-weight:600}
.tab-icon{font-size:12px;opacity:.85;font-family:ui-monospace,SF Mono,Menlo,monospace}

#actions{margin-left:auto;display:flex;gap:5px;flex-shrink:0;align-items:center}
.btn,.mini{min-height:30px;padding:5px 10px;border-radius:6px;border:1px solid ${C.border};background:linear-gradient(180deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.02) 100%);color:${C.text};font-size:11px;font-weight:500;cursor:pointer;font-family:inherit;white-space:nowrap;touch-action:manipulation;transition:all .15s ease;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 1px 2px rgba(0,0,0,0.2)}
.mini{padding:4px 8px;font-size:10px;min-height:26px}
.btn:hover,.mini:hover{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);color:#fff}
.btn:active,.mini:active,#run-btn:active{transform:scale(0.97);opacity:.85}
.btn:disabled,.mini:disabled{opacity:.35;cursor:default;transform:none}

#content{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;background:${C.bg}}
#console-pane,#elements-pane,#frames-pane,#network-pane,#storage-pane,#styles-pane,#sources-pane,#performance-pane,#userscripts-pane,#extensions-pane{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:0;display:none;flex-direction:column}
#console-pane.active,#elements-pane.active,#frames-pane.active,#network-pane.active,#storage-pane.active,#styles-pane.active,#sources-pane.active,#performance-pane.active,#userscripts-pane.active,#extensions-pane.active{display:flex}

.log-entry{padding:7px 12px;border-bottom:1px solid rgba(255,255,255,0.04);font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11.5px;line-height:1.5;word-break:break-word;display:flex;gap:8px;align-items:flex-start;white-space:pre-wrap;transition:background .1s}
.log-entry:hover{background:rgba(255,255,255,0.02)}
.log-icon{flex-shrink:0;margin-top:1px;min-width:16px;text-align:center;font-weight:700;font-size:12px}
.log-log{color:${C.text};border-left:2px solid transparent}
.log-warn{color:#f59e0b;background:rgba(245,158,11,0.08);border-left:2px solid #f59e0b}
.log-error{color:#f43f5e;background:rgba(244,63,94,0.08);border-left:2px solid #f43f5e}
.log-info{color:#38bdf8;background:rgba(56,189,248,0.08);border-left:2px solid #38bdf8}
.log-debug{color:${C.dim};border-left:2px solid rgba(255,255,255,0.1)}
.log-success{color:#10b981;background:rgba(16,185,129,0.08);border-left:2px solid #10b981}

#console-input-wrap{flex-shrink:0;display:flex;align-items:center;gap:8px;padding:8px 12px;background:${C.header};border-top:1px solid ${C.border};box-shadow:0 -2px 8px rgba(0,0,0,0.2)}
#console-prompt{color:${C.accent};font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:13px;font-weight:700;flex-shrink:0}
#console-input{flex:1;min-width:0;background:rgba(0,0,0,0.3);border:1px solid ${C.border};border-radius:6px;padding:8px 12px;color:${C.text};font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:12px;outline:none;-webkit-appearance:none;transition:border-color .15s,box-shadow .15s;resize:vertical;line-height:1.35}
#console-input:focus{border-color:${C.accent};box-shadow:0 0 0 2px rgba(113,136,255,0.35);background:rgba(0,0,0,0.45)}
#run-btn{min-height:34px;background:linear-gradient(135deg,#7188ff 0%,#536bfa 100%);color:#fff;border:0;border-radius:6px;padding:8px 16px;font-size:12px;cursor:pointer;font-family:inherit;font-weight:600;flex-shrink:0;touch-action:manipulation;box-shadow:0 2px 8px rgba(113,136,255,0.35);transition:all .15s}
#run-btn:hover{filter:brightness(1.1);box-shadow:0 3px 12px rgba(113,136,255,0.5)}

.node-tree{padding:6px 0}
.node-line{display:flex;align-items:center;gap:4px;padding:4px 8px;cursor:pointer;border-radius:4px;margin:1px 6px;transition:background .1s}
.node-line:hover{background:rgba(255,255,255,0.04)}
.node-toggle{color:${C.dim};font-size:10px;width:14px;text-align:center;flex-shrink:0;cursor:pointer;user-select:none;-webkit-user-select:none}
.node-tag{color:#f43f5e;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11.5px;font-weight:600}
.node-attr-name{color:#f59e0b;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px}
.node-attr-val{color:#10b981;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px}
.node-text{color:${C.dim};font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;font-style:italic}
.node-line.selected{background:rgba(113,136,255,0.15)!important;outline:1px solid rgba(113,136,255,0.5)}
.node-children{padding-left:16px;border-left:1px dashed rgba(255,255,255,0.08);margin-left:8px}

.net-filter-tabs{display:flex;align-items:center;gap:5px;padding:6px 10px;background:${C.header};border-bottom:1px solid ${C.border};overflow-x:auto;-webkit-overflow-scrolling:touch;flex-shrink:0}
.net-filter-tabs::-webkit-scrollbar{display:none}
.net-pill{padding:4px 10px;border-radius:9999px;border:1px solid transparent;background:rgba(255,255,255,0.05);color:${C.dim};font-size:10.5px;font-weight:500;cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:all .15s ease}
.net-pill:hover{background:rgba(255,255,255,0.1);color:${C.text}}
.net-pill.active{background:rgba(113,136,255,0.18);border-color:rgba(113,136,255,0.5);color:${C.accent};font-weight:600;box-shadow:0 0 8px rgba(113,136,255,0.2)}
.net-summary-bar{display:flex;align-items:center;gap:12px;padding:5px 12px;background:rgba(0,0,0,0.3);border-bottom:1px solid ${C.border};font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:10.5px;color:${C.dim};flex-shrink:0}
.net-summary-bar strong{color:${C.text}}

.net-table-wrap{flex:1;min-height:0;overflow-y:auto;overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative}
.net-row{display:grid;grid-template-columns:56px 64px minmax(140px,1.8fr) 72px 65px minmax(90px,1fr);gap:8px;padding:7px 12px;border-bottom:1px solid rgba(255,255,255,0.04);font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;cursor:pointer;align-items:center;transition:background .1s}
.net-row:hover{background:rgba(255,255,255,0.03)}
.net-row.selected{background:rgba(113,136,255,0.16)!important;outline:1px solid rgba(113,136,255,0.4)}
.net-header{background:${C.header};font-size:10px;font-weight:700;color:${C.dim};text-transform:uppercase;letter-spacing:.06em;position:sticky;top:0;z-index:2;cursor:default;border-bottom:1px solid ${C.border}}

.method-badge{display:inline-block;padding:2px 6px;border-radius:4px;font-size:9.5px;font-weight:700;text-align:center;letter-spacing:.03em}
.method-GET{background:rgba(56,189,248,0.16);color:#38bdf8}
.method-POST{background:rgba(16,185,129,0.16);color:#10b981}
.method-PUT,.method-PATCH{background:rgba(245,158,11,0.16);color:#f59e0b}
.method-DELETE{background:rgba(244,63,94,0.16);color:#f43f5e}
.method-WS{background:rgba(168,85,247,0.16);color:#c084fc}
.method-BEACON{background:rgba(20,184,166,0.16);color:#2dd4bf}
.method-OTHER{background:rgba(255,255,255,0.08);color:${C.dim}}

.status-badge{display:inline-flex;align-items:center;gap:5px;font-weight:600;font-size:10.5px}
.status-dot{width:6px;height:6px;border-radius:50%;display:inline-block}
.net-200{color:#10b981}.net-200 .status-dot{background:#10b981;box-shadow:0 0 6px rgba(16,185,129,0.6)}
.net-3xx{color:#f59e0b}.net-3xx .status-dot{background:#f59e0b;box-shadow:0 0 6px rgba(245,158,11,0.6)}
.net-4xx,.net-5xx,.net-ERR{color:#f43f5e}.net-4xx .status-dot,.net-5xx .status-dot,.net-ERR .status-dot{background:#f43f5e;box-shadow:0 0 6px rgba(244,63,94,0.6)}
.net-WS{color:#c084fc}.net-WS .status-dot{background:#c084fc;box-shadow:0 0 6px rgba(192,132,252,0.6)}
.net-pending,.net-unknown{color:${C.dim}}.net-pending .status-dot,.net-unknown .status-dot{background:${C.dim}}

.net-name-cell{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.net-filename{color:${C.text};font-weight:600}
.net-domain{color:${C.dim};font-size:9.5px;margin-left:5px}
.type-badge{display:inline-block;padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.06);color:${C.dim};font-size:9.5px;text-align:center;font-weight:500}
.waterfall-cell{display:flex;align-items:center;gap:6px}
.waterfall-track{flex:1;height:5px;background:rgba(255,255,255,0.08);border-radius:9999px;overflow:hidden;display:flex}
.waterfall-bar{height:100%;background:linear-gradient(90deg,#7188ff,#10b981);border-radius:9999px}

.tool-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 12px;background:${C.header};border-bottom:1px solid ${C.border};flex-shrink:0}
.tool-label{color:${C.dim};font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;margin-right:auto}
.tool-row select{max-width:42vw;background:${C.panel};border:1px solid ${C.border};border-radius:6px;color:${C.text};padding:5px 8px;font:11px inherit}

.storage-section{border-bottom:1px solid ${C.border}}
.storage-head{padding:9px 12px;background:${C.header};font-size:11px;font-weight:700;color:${C.dim};text-transform:uppercase;letter-spacing:.08em;display:flex;align-items:center;gap:6px}
.storage-head span{margin-right:auto}
.storage-kv{padding:7px 12px;border-bottom:1px solid rgba(255,255,255,0.04);display:grid;grid-template-columns:minmax(80px,1fr) minmax(100px,2fr) auto;gap:8px;align-items:center;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;transition:background .1s}
.storage-kv:hover{background:rgba(255,255,255,0.02)}
.sk{color:#fb923c;word-break:break-all;font-weight:600}
.sv{color:${C.text};word-break:break-all;white-space:pre-wrap}
.row-actions{display:flex;gap:4px}
.empty-msg{padding:28px;text-align:center;color:${C.dim};font-size:12px}

.styles-pane-inner{padding:10px 14px}
.style-section{margin-bottom:14px}
.style-section h4{font-size:10px;font-weight:700;color:${C.dim};text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px;padding-bottom:4px;border-bottom:1px solid ${C.border}}
.style-row{display:grid;grid-template-columns:140px 1fr;gap:6px;padding:4px 0;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;border-bottom:1px solid rgba(255,255,255,0.04)}
.sk2{color:#38bdf8}
.sv2{color:${C.text};word-break:break-word}
#selected-label{color:${C.dim};font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-right:auto;max-width:42vw}

.editor-modal{position:absolute;inset:62px 10px 10px;background:${C.panel};border:1px solid ${C.border};border-radius:10px;box-shadow:0 16px 40px rgba(0,0,0,0.65);z-index:20;display:flex;flex-direction:column;overflow:hidden}
.editor-modal[hidden]{display:none}
.editor-head{display:flex;align-items:center;gap:8px;padding:10px 14px;background:${C.header};border-bottom:1px solid ${C.border};font-size:12px;font-weight:700;color:${C.text}}
.editor-head span{margin-right:auto}
.editor-textarea{flex:1;min-height:0;width:100%;resize:none;border:0;outline:0;background:rgba(0,0,0,0.35);color:${C.text};padding:12px;font:11.5px/1.5 ui-monospace,SF Mono,Menlo,monospace;white-space:pre;tab-size:2}
.editor-actions{display:flex;justify-content:flex-end;gap:8px;padding:10px 12px;background:${C.header};border-top:1px solid ${C.border}}

@media(max-width:520px){.tab{padding:0 8px}.btn{padding:5px 7px}.storage-kv{grid-template-columns:1fr 1.5fr auto}.row-actions{flex-direction:column}}`;
shadow.appendChild(style);
const editorStyle=document.createElement('style');editorStyle.textContent=`#code-editor{position:relative;display:flex;flex:1;min-width:0;overflow:hidden}
#syntax-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;white-space:pre-wrap;word-break:break-word;padding:8px 12px;font:12px/1.35 ui-monospace,SF Mono,Menlo,monospace;color:${C.text};tab-size:2}
#code-editor:not(.syntax-off) #console-input{position:relative;z-index:1;background:transparent;color:transparent;caret-color:${C.text}}
#code-editor:not(.syntax-off) #console-input::placeholder{color:${C.dim};opacity:.85}
#code-editor.syntax-off #syntax-layer{display:none}
.tok-comment{color:#6e7681;font-style:italic}
.tok-string{color:#10b981}
.tok-number{color:#f59e0b}
.tok-keyword{color:#818cf8;font-weight:600}
.tok-literal{color:#c084fc}

.settings-drawer{position:absolute;inset:58px 12px 12px;background:${C.panel};border:1px solid ${C.border};border-radius:12px;box-shadow:0 16px 48px rgba(0,0,0,0.7);z-index:30;display:flex;flex-direction:column;overflow:hidden}
.settings-drawer[hidden]{display:none}
.settings-head{display:flex;align-items:center;gap:8px;padding:12px 16px;background:${C.header};border-bottom:1px solid ${C.border};font-size:13px;font-weight:700}
.settings-head span{margin-right:auto}
.settings-body{padding:14px;overflow:auto}
.settings-group{border-bottom:1px solid ${C.border};padding:0 0 14px;margin:0 0 14px}
.settings-group:last-child{border-bottom:0;margin-bottom:0}
.settings-group h4{font-size:10.5px;text-transform:uppercase;letter-spacing:.06em;color:${C.dim};margin-bottom:10px;font-weight:700}
.settings-line{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:12px}
.settings-line label{flex:1;font-weight:500}
.settings-line select{background:${C.bg};border:1px solid ${C.border};border-radius:6px;color:${C.text};padding:6px 10px;font:12px inherit}
.settings-note{font-size:11px;line-height:1.45;color:${C.dim};margin-top:4px}
.settings-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}

.panel-search{flex:1;min-width:120px;max-width:280px;height:30px;padding:5px 10px;border:1px solid ${C.border};border-radius:6px;background:${C.bg};color:${C.text};font:11.5px inherit;outline:none;-webkit-appearance:none;transition:border-color .15s,box-shadow .15s}
.panel-search:focus{border-color:${C.accent};box-shadow:0 0 0 2px rgba(113,136,255,0.25)}

#styles-tools,#storage-tools,#sources-tools,#performance-tools{position:sticky;top:0;z-index:8;box-shadow:0 3px 12px rgba(0,0,0,0.35)}

.source-row{display:grid;grid-template-columns:70px minmax(120px,1fr) 80px;gap:8px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,0.04);font:11px ui-monospace,SF Mono,Menlo,monospace;align-items:center;transition:background .1s}
.source-row:hover{background:rgba(255,255,255,0.03)}
.source-type{color:${C.accent};font-weight:600}
.source-url{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.source-size{color:${C.dim};text-align:right}

.waterfall-cell{display:flex;align-items:center;gap:5px;color:${C.dim};min-width:0}
.waterfall-track{position:relative;display:block;height:6px;flex:1;min-width:35px;background:rgba(255,255,255,0.08);border-radius:9999px;overflow:hidden}
.waterfall-track i{display:block;height:100%;min-width:2px;background:linear-gradient(90deg,${C.accent},#10b981);border-radius:9999px}

.metric-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px}
.metric-card{background:${C.panel};border:1px solid ${C.border};border-radius:8px;padding:12px;box-shadow:0 2px 6px rgba(0,0,0,0.2)}
.metric-label{display:block;color:${C.dim};font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px}
.metric-value{font:14px ui-monospace,SF Mono,Menlo,monospace;color:${C.text};font-weight:700}

.styles-pane-inner .style-row{grid-template-columns:130px minmax(0,1fr) auto;align-items:center}
.style-actions{display:flex;gap:4px;justify-content:flex-end}
.style-action{min-height:24px;padding:3px 8px;border:1px solid ${C.border};border-radius:4px;background:${C.panel};color:${C.text};font:10px inherit;touch-action:manipulation;transition:all .15s}
.style-action:hover{background:rgba(255,255,255,0.08)}
.style-action:active{opacity:.65}

.settings-file{display:none}
.completion-panel{display:flex;gap:5px;flex-wrap:wrap;padding:8px 12px;background:${C.bg};border-bottom:1px solid ${C.border};max-height:86px;overflow:auto}
.completion-panel[hidden]{display:none}
.completion-item{border:1px solid ${C.border};border-radius:6px;background:${C.panel};color:${C.text};padding:4px 9px;font:11px ui-monospace,SF Mono,Menlo,monospace;touch-action:manipulation;cursor:pointer;transition:all .15s}
.completion-item:hover,.completion-item:active{background:${C.accent};color:#fff;border-color:${C.accent}}

#element-tools{position:sticky;top:0;z-index:8;box-shadow:0 3px 12px rgba(0,0,0,0.35)}
.replace-status{width:100%;color:${C.dim};font-size:10px;line-height:1.3;padding-top:2px}
.replace-status.active{color:#10b981}

.inspection-report{margin:10px 12px;padding:12px;background:${C.panel};border:1px solid ${C.border};border-radius:8px;font-size:11px;line-height:1.45}
.network-rules-drawer{padding:10px 14px;background:rgba(0,0,0,0.3);border-bottom:1px solid ${C.border}}
.network-rules-drawer[hidden]{display:none}

.net-modal{position:absolute;inset:0;background:${C.panel};z-index:15;display:flex;flex-direction:column;overflow:hidden}
.net-modal[hidden]{display:none}
.net-modal-head{display:flex;align-items:center;gap:8px;padding:10px 14px;background:${C.header};border-bottom:1px solid ${C.border};flex-shrink:0}
.net-modal-title{display:flex;align-items:center;gap:8px;flex:1;min-width:0;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11.5px}
.net-modal-url{color:${C.text};font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.net-modal-tabs{display:flex;background:${C.panel};border-bottom:1px solid ${C.border};flex-shrink:0;padding:0 8px;overflow-x:auto;-webkit-overflow-scrolling:touch}
.net-modal-tabs::-webkit-scrollbar{display:none}
.net-modal-tab{padding:8px 14px;font-size:11.5px;font-weight:500;color:${C.dim};cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;touch-action:manipulation;transition:all .15s}
.net-modal-tab:hover{color:${C.text}}
.net-modal-tab.active{color:${C.accent};border-bottom-color:${C.accent};font-weight:600}
.net-modal-body{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px;font-size:11.5px;line-height:1.5}
.net-detail-actions{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.net-kv-table{width:100%;border-collapse:collapse;margin-bottom:14px;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px}
.net-kv-table tr{border-bottom:1px solid rgba(255,255,255,0.06)}
.net-kv-table td{padding:6px 8px;vertical-align:top;word-break:break-all}
.net-kv-key{color:#38bdf8;width:160px;flex-shrink:0;font-weight:600}
.net-kv-val{color:${C.text};white-space:pre-wrap}
.net-pre{background:rgba(0,0,0,0.3);border:1px solid ${C.border};border-radius:6px;padding:10px 12px;max-height:280px;overflow:auto;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;color:${C.text};white-space:pre-wrap;word-break:break-all}
.net-ws-msg-list{display:flex;flex-direction:column;gap:5px}
.net-ws-msg{display:flex;align-items:flex-start;gap:8px;padding:6px 10px;border-radius:6px;background:rgba(0,0,0,0.25);border:1px solid rgba(255,255,255,0.04);font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:10.5px}
.net-ws-msg.sent{border-left:3px solid #38bdf8}
.net-ws-msg.received{border-left:3px solid #10b981}
.net-ws-time{color:${C.dim};flex-shrink:0;font-size:9.5px}
.net-ws-data{flex:1;word-break:break-all;white-space:pre-wrap}
.net-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 16px;color:${C.dim};gap:8px;font-size:12px}

.inspection-report h4{font-size:11px;margin-bottom:6px;font-weight:700}
.inspection-report ul{padding-left:18px}
.inspection-report li{margin:3px 0}
.inspection-ok{color:#10b981}
.inspection-issue{color:#f59e0b}

.log-content{flex:1;min-width:0}
.log-copy{margin-left:auto;flex-shrink:0}
.log-result{margin-top:5px;color:${C.text};font:11px/1.4 ui-monospace,SF Mono,Menlo,monospace}
.log-result summary{cursor:pointer;color:#38bdf8;font:10px inherit}
.log-result pre{margin-top:5px;white-space:pre-wrap;word-break:break-word}

.execution-status{padding:10px 14px;background:rgba(244,63,94,0.12);border-bottom:1px solid #f43f5e;color:#fca5a5;font-size:11px;line-height:1.45}
.execution-status strong{display:block;color:#fff;margin-bottom:2px}
.execution-status[hidden]{display:none}

.editor-form{display:flex;flex-direction:column;gap:10px;padding:12px;overflow:auto}
.editor-form label{display:flex;flex-direction:column;gap:5px;color:${C.dim};font-size:11px}
.editor-input{width:100%;padding:8px 10px;border:1px solid ${C.border};border-radius:6px;background:${C.bg};color:${C.text};font:12px ui-monospace,SF Mono,Menlo,monospace;outline:none;transition:border-color .15s}
.editor-input:focus{border-color:${C.accent}}
.editor-form .editor-textarea{min-height:180px;flex:none}
.find-replace{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 12px;background:${C.header};border-bottom:1px solid ${C.border}}
.find-replace .editor-input{flex:1;min-width:110px;padding:6px 8px;font-size:11px}
.find-replace button{flex-shrink:0}

.user-script-select{flex:1;min-width:180px}
.user-script-info{padding:10px 14px;background:${C.panel};border-bottom:1px solid ${C.border};font-size:11px;line-height:1.5;color:${C.dim}}
.user-script-info strong{color:${C.text}}
.user-script-state{color:#10b981;font-weight:600}
.user-script-warning{color:#f59e0b}
.user-script-editor{min-height:180px;flex:1}
.user-script-note{padding:9px 12px;color:${C.dim};font-size:10px;line-height:1.45;border-top:1px solid ${C.border}}
.user-script-commands{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:8px 12px;background:${C.header};border-bottom:1px solid ${C.border}}
.user-script-commands:empty{display:none}
.user-script-command-label{font-size:10px;color:${C.dim};margin-right:auto}

.url-import-form{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 12px;background:${C.panel};border-bottom:1px solid ${C.border}}
.url-import-form[hidden]{display:none}
.url-import-form .editor-input{flex:1;min-width:180px}
.url-import-status{width:100%;color:${C.dim};font-size:10px;line-height:1.35}
.url-import-status.error{color:#f43f5e}
.url-import-status.success{color:#10b981}

.user-script-runtime{border-bottom:1px solid ${C.border};background:${C.bg}}
.user-script-runtime-head{display:flex;align-items:center;gap:6px;padding:8px 12px;background:${C.header};font-size:10px;color:${C.dim};font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.user-script-runtime-head span{margin-right:auto}
.user-script-runtime-list{display:flex;flex-direction:column}
.user-script-runtime-row{display:flex;align-items:center;gap:7px;padding:7px 12px;border-top:1px solid rgba(255,255,255,0.04);font-size:11px}
.user-script-runtime-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${C.text};font-weight:500}
.user-script-runtime-status{font-size:10px;color:#10b981;font-weight:600}
.user-script-runtime-status.starting{color:#f59e0b}
.user-script-runtime-status.failed{color:#f43f5e}
.user-script-runtime-empty{padding:8px 12px;color:${C.dim};font-size:10.5px}
.user-script-runtime-note{padding:6px 12px;color:${C.dim};font-size:9.5px;line-height:1.35;border-top:1px solid rgba(255,255,255,0.04)}

.user-script-tabs-bar{display:flex;align-items:center;gap:4px;padding:6px 10px;background:rgba(0,0,0,0.25);border-bottom:1px solid ${C.border};overflow-x:auto;-webkit-overflow-scrolling:touch;white-space:nowrap}
.script-tab-dot{width:7px;height:7px;border-radius:50%;display:inline-block;flex-shrink:0}
.us-all-list{display:flex;flex-direction:column;gap:8px;padding:12px;max-height:420px;overflow-y:auto}
.user-script-card{background:${C.panel};border:1px solid ${C.border};border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 6px rgba(0,0,0,0.2)}
.user-script-card-header{display:flex;align-items:center;gap:8px}
.user-script-card-meta{display:flex;flex-wrap:wrap;align-items:center;gap:10px;color:${C.dim};font-size:10px}
.user-script-card-actions{display:flex;align-items:center;gap:6px;margin-top:4px}
.user-script-subtabs{display:flex;align-items:center;gap:4px;padding:6px 10px;background:${C.header};border-bottom:1px solid ${C.border}}
.tab-sub{padding:4px 10px;font-size:11px;font-weight:600;border-radius:6px;border:1px solid transparent;background:transparent;color:${C.dim};cursor:pointer;display:flex;align-items:center;gap:5px;touch-action:manipulation;transition:all .15s}
.tab-sub:hover{color:${C.text}}
.tab-sub:active{opacity:.7}
.tab-sub.active{background:${C.panel};color:${C.text};border-color:${C.border};box-shadow:0 1px 3px rgba(0,0,0,0.2)}
.us-badge{display:inline-block;padding:2px 7px;font-size:9.5px;font-weight:700;border-radius:9999px;background:rgba(255,255,255,0.08);color:${C.text}}
.us-subview{display:flex;flex-direction:column;flex:1;min-height:0}
.us-subview[hidden]{display:none}
.us-settings-pane{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:12px}
.us-settings-section{background:${C.panel};border:1px solid ${C.border};border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px}
.us-settings-section-title{font-size:11px;font-weight:700;color:${C.accent};text-transform:uppercase;letter-spacing:.05em}
.us-settings-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}
.us-setting-row{display:flex;flex-direction:column;gap:4px;font-size:11px;color:${C.text}}
.us-setting-field{display:flex;flex-direction:column;gap:4px}
.us-setting-label{font-size:11px;font-weight:600;color:${C.dim}}
.us-setting-help{font-size:10px;color:${C.dim};line-height:1.4;word-break:break-all}
.us-meta-preview{color:#fb923c;font-family:ui-monospace,SF Mono,Menlo,monospace}
.us-settings-box{min-height:55px;max-height:120px;font-size:11px;font-family:ui-monospace,SF Mono,Menlo,monospace;border:1px solid ${C.border};border-radius:6px;padding:6px 8px;background:${C.bg};color:${C.text};resize:vertical}
.us-commands-container{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0}
.us-storage-toolbar{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 12px;background:${C.header};border-bottom:1px solid ${C.border}}
.us-storage-list{flex:1;overflow-y:auto}
.us-storage-row{padding:7px 12px;border-bottom:1px solid rgba(255,255,255,0.04);display:grid;grid-template-columns:minmax(110px,1.2fr) auto minmax(90px,2fr) auto;gap:8px;align-items:center;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;transition:background .1s}
.us-storage-row:hover{background:rgba(255,255,255,0.02)}
.us-storage-key{color:#fb923c;word-break:break-all;font-weight:600}
.us-storage-val{color:${C.text};word-break:break-all;white-space:pre-wrap;max-height:60px;overflow:hidden;text-overflow:ellipsis}
.us-type-pill{padding:2px 6px;font-size:9px;font-weight:700;border-radius:4px;text-transform:uppercase;letter-spacing:.04em}
.us-type-string{background:rgba(16,185,129,0.16);color:#10b981}
.us-type-number{background:rgba(245,158,11,0.16);color:#f59e0b}
.us-type-boolean{background:rgba(56,189,248,0.16);color:#38bdf8}
.us-type-object{background:rgba(192,132,252,0.16);color:#c084fc}
.us-type-null{background:rgba(255,255,255,0.08);color:${C.dim}}
.cookie-editor-drawer{position:absolute;inset:44px 0 0;background:${C.panel};z-index:25;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -8px 32px rgba(0,0,0,0.65)}
.cookie-editor-drawer[hidden]{display:none}
.cookie-editor-head{display:flex;align-items:center;padding:10px 14px;background:${C.header};border-bottom:1px solid ${C.border};flex-shrink:0}
.cookie-editor-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(200px,1.2fr) minmax(260px,2fr);overflow:hidden}
.cookie-list-pane{border-right:1px solid ${C.border};display:flex;flex-direction:column;min-height:0;overflow:hidden}
.cookie-items-list{flex:1;overflow-y:auto;padding:6px}
.cookie-item{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:6px;cursor:pointer;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:11px;border-bottom:1px solid rgba(255,255,255,0.04);transition:all .15s}
.cookie-item:hover{background:rgba(255,255,255,0.04)}
.cookie-item.active{background:rgba(113,136,255,0.18);border-color:rgba(113,136,255,0.4)}
.cookie-item-name{font-weight:600;color:${C.text};overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cookie-item-size{color:${C.dim};font-size:9.5px;margin-left:auto;flex-shrink:0}
.cookie-form-pane{padding:14px;overflow-y:auto;display:flex;flex-direction:column}
.cookie-field-row{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
.cookie-field-label{font-size:11px;font-weight:600;color:${C.dim};text-transform:uppercase;letter-spacing:.04em}
.extension-note{padding:10px 14px;color:${C.dim};font-size:10.5px;line-height:1.5;background:rgba(113,136,255,0.07);border-bottom:1px solid ${C.border}}
.extension-file-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;opacity:.001}
.extension-store-tabs{display:flex;gap:6px;padding:10px 12px 0;background:${C.panel}}
.extension-store-tabs .mini.active{color:${C.accent};border-color:${C.accent};background:rgba(113,136,255,0.12)}
.extension-marketplace{display:flex;flex-direction:column;gap:0;border-bottom:1px solid ${C.border}}
.extension-marketplace .tool-row{background:${C.panel}}
.extension-search-status{padding:2px 14px 8px;color:${C.dim};font-size:10.5px;line-height:1.4}
.extension-search-status:empty{display:none}
.extension-search-status.error{color:#f43f5e}
.extension-search-status.success{color:#10b981}
.extension-search-results{display:flex;flex-direction:column;gap:8px;padding:8px 12px 12px;max-height:340px;overflow-y:auto}
.extension-search-results:empty{display:none}
.extension-result-card{display:flex;flex-direction:column;gap:6px;padding:10px;background:${C.bg};border:1px solid ${C.border};border-radius:7px}
.extension-result-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.extension-result-title{font-size:11.5px;color:${C.text};font-weight:700;overflow-wrap:anywhere}
.extension-result-meta{font-size:10px;color:${C.dim};line-height:1.4}
.extension-result-summary{font-size:10.5px;color:${C.dim};line-height:1.45;overflow-wrap:anywhere}
.extension-result-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.extension-result-actions a{font-size:10px;color:${C.blue};text-decoration:none}
.extension-result-actions a:hover{text-decoration:underline}
.extension-results-empty{padding:14px;color:${C.dim};font-size:11px;line-height:1.5}
.extension-installed-head{display:flex;align-items:center;gap:8px;padding:9px 14px;background:${C.header};border-bottom:1px solid ${C.border};font-size:11px;font-weight:700;color:${C.text}}
.extension-installed-head #extension-count-badge{margin-left:auto}
.extension-result-card .ext-badge{white-space:nowrap}
.ext-card{background:${C.panel};border:1px solid ${C.border};border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 6px rgba(0,0,0,0.2)}
.ext-card-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ext-badge{display:inline-block;padding:2px 7px;font-size:9.5px;font-weight:700;border-radius:9999px;background:rgba(113,136,255,0.16);color:${C.accent}}
.ext-match-chip{display:inline-block;padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.06);color:${C.text};font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:10px}
.frame-security-note{color:${C.dim};font-size:10.5px;line-height:1.4;flex:1 1 280px;min-width:220px}
#frames-list{display:flex;flex-direction:column;gap:8px;padding:10px 12px 16px}
.frame-card{border:1px solid ${C.border};border-radius:8px;background:${C.panel};padding:10px 12px;display:flex;flex-direction:column;gap:7px;margin-left:var(--frame-indent,0px);min-width:0}
.frame-card-main{border-color:rgba(113,136,255,.42)}
.frame-card-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.frame-card-title{font-size:11.5px;font-weight:700;color:${C.text};overflow-wrap:anywhere}
.frame-card-state{font-size:9.5px;font-weight:700;border-radius:999px;padding:3px 7px;background:rgba(85,201,138,.12);color:${C.green}}
.frame-card-state.inaccessible{background:rgba(224,107,117,.13);color:${C.red}}
.frame-card-state.loading{background:rgba(215,154,99,.13);color:${C.orange}}
.frame-card-details{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:4px 12px;color:${C.dim};font-size:10.5px;line-height:1.4;min-width:0}
.frame-card-details span{overflow-wrap:anywhere}
.frame-card-url{font-family:ui-monospace,SF Mono,Menlo,monospace;color:${C.blue}}
.frame-card-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.frame-card-warning{font-size:10.5px;line-height:1.45;color:${C.orange};overflow-wrap:anywhere}
.frame-empty{padding:18px 14px;color:${C.dim};font-size:11px;line-height:1.5}
#console-context-select,#inspector-context-select,#network-frame-filter{max-width:230px;min-width:130px;min-height:30px;background:${C.panel};border:1px solid ${C.border};border-radius:6px;color:${C.text};padding:5px 8px;font:11px inherit;touch-action:manipulation}
#inspector-context-select{max-width:210px}
.net-frame-label{display:block;color:${C.accent};font-size:9px;line-height:1.2;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#frames-pane .tool-row{align-items:flex-start}
@media(max-width:520px){#console-context-select,#inspector-context-select,#network-frame-filter{max-width:55vw;min-width:115px}.frame-card{padding:9px;margin-left:0!important}.frame-security-note{min-width:100%}}
`;shadow.appendChild(editorStyle);const themeStyle=document.createElement('style');shadow.appendChild(themeStyle);const deviceStyle=document.createElement('style');deviceStyle.textContent=`@media(max-width:1366px){
#topbar{height:auto;min-height:82px;max-height:none;display:flex;flex-direction:column;align-items:stretch;gap:3px;overflow:visible;padding:4px 8px}
#tab-strip{display:grid;width:100%;grid-template-columns:repeat(10,minmax(0,1fr));grid-auto-rows:minmax(40px,auto);gap:3px;flex:0 0 auto;overflow:visible}
#tab-strip .tab{width:100%;min-width:0;height:auto;min-height:40px;padding:4px 5px;justify-content:center;gap:4px;white-space:normal;text-align:center;font-size:10px;line-height:1.1;overflow-wrap:anywhere}
#actions{width:100%;margin:0;min-height:36px;justify-content:flex-end;gap:6px}
#actions .btn{min-height:36px;padding:5px 10px}
#extensions-pane{overflow:hidden}
#extensions-pane .extension-note{flex:0 0 auto}
#extensions-pane .extension-marketplace{flex:0 1 auto;min-height:0;max-height:50%;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#extensions-pane .extension-search-results{max-height:none;overflow:visible}
#extensions-pane .extension-installed-head{flex:0 0 auto}
#extensions-pane #extensions-list{flex:1 1 0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
}
@media(max-width:900px){#tab-strip{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media(max-width:520px){#tab-strip{grid-template-columns:repeat(3,minmax(0,1fr))}#actions .btn{width:40px;min-width:40px;padding:0}#actions .btn>span{display:none}#actions .btn .dt-icon{width:16px;height:16px}}
`;shadow.appendChild(deviceStyle);
const wrap=document.createElement('div');wrap.id='wrap';wrap.style.setProperty('--ph',panelH+'px');shadow.appendChild(wrap);
wrap.innerHTML=`<div id="dragbar"><div id="draghandle"></div></div><div id="topbar"><div id="tab-strip"><div class="tab active" data-tab="console"><span class="tab-icon">${ICONS.console}</span>Console</div><div class="tab" data-tab="elements"><span class="tab-icon">${ICONS.elements}</span>Elements</div><div class="tab" data-tab="frames"><span class="tab-icon">${ICONS.frames}</span>Frames</div><div class="tab" data-tab="network"><span class="tab-icon">${ICONS.network}</span>Network</div><div class="tab" data-tab="storage"><span class="tab-icon">${ICONS.storage}</span>Storage</div><div class="tab" data-tab="styles"><span class="tab-icon">${ICONS.styles}</span>Styles</div><div class="tab" data-tab="sources"><span class="tab-icon">${ICONS.sources}</span>Sources</div><div class="tab" data-tab="performance"><span class="tab-icon">${ICONS.performance}</span>Performance</div><div class="tab" data-tab="userscripts"><span class="tab-icon">${ICONS.userscripts}</span>User Scripts</div><div class="tab" data-tab="extensions"><span class="tab-icon">${ICONS.extensions}</span>Extensions</div></div><div id="actions"><button class="btn" id="settings-btn" title="Settings">${ICONS.gear}<span>Settings</span></button><button class="btn" id="rerun-compact-btn" title="Rerun last command" aria-label="Rerun last command" hidden>${ICONS.refresh}<span>Rerun</span></button><button class="btn" id="clear-btn" title="Clear">${ICONS.ban}<span>Clear</span></button><button class="btn" id="collapse-btn" title="Collapse / Expand">${ICONS.collapse}<span>Collapse</span></button><button class="btn" id="close-btn" data-loader-close-fallback="1" title="Close DevTools">${ICONS.close}<span>Close</span></button></div></div><div id="content"><div id="console-pane" class="active"><div id="log-list"></div><div id="execution-status" class="execution-status" hidden></div><div id="console-input-wrap"><span id="console-prompt">></span><div id="code-editor"><pre id="syntax-layer" aria-hidden="true"></pre><textarea id="console-input" rows="2" placeholder="JavaScript expression or script..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea></div><button id="run-btn">${ICONS.play}<span>Run</span></button></div><div id="console-find-replace" class="find-replace"><input id="console-find" class="editor-input" placeholder="Find in console code" autocapitalize="off" autocorrect="off" spellcheck="false"><input id="console-replace" class="editor-input" placeholder="Replace with" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-console-action="find">Find next</button><button class="mini" data-console-action="replace">Replace</button><button class="mini" data-console-action="replace-all">Replace all</button></div><div id="console-qol" class="tool-row"><span class="tool-label">Context</span><select id="console-context-select" aria-label="Console execution context"><option value="main">Main page</option></select><button class="mini" data-console-action="clear-input">Clear input</button><button class="mini" data-console-action="newline">New line</button><button class="mini" data-console-action="previous">Previous</button><button class="mini" data-console-action="next">Next</button><button class="mini" data-console-action="rerun">Rerun last</button><button class="mini" data-console-action="copy-log">Copy log</button><button class="mini" data-console-action="suggest">Suggest</button></div><div id="completion-panel" class="completion-panel" hidden></div><div id="console-tools" class="tool-row"><span class="tool-label">Saved scripts</span><select id="script-select"><option value="">Choose script...</option></select><button class="mini" data-console-action="save">Save</button><button class="mini" data-console-action="load">Load</button><button class="mini" data-console-action="run">Run saved</button><button class="mini" data-console-action="rename">Rename</button><button class="mini" data-console-action="duplicate">Duplicate</button><button class="mini" data-console-action="delete">Delete</button><button class="mini" data-console-action="export-snippets">Export</button><button class="mini" data-console-action="import-snippets">Import</button><input id="snippets-file" class="settings-file" type="file" accept="application/json"></div></div><div id="elements-pane"><div id="element-tools" class="tool-row"><label class="tool-label" for="inspector-context-select">Document</label><select id="inspector-context-select" aria-label="Elements document context"><option value="main">Main page</option></select><input id="elements-search" class="panel-search" type="search" placeholder="Find throughout page..." autocapitalize="off" autocorrect="off" spellcheck="false"><input id="elements-replace" class="panel-search" type="search" placeholder="Replace with..." autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-element-action="replace-all-text">Replace all + watch</button><span id="element-replace-status" class="replace-status" aria-live="polite"></span><span id="selected-label">No element selected</span><button class="mini" id="edit-element-btn" data-element-action="edit" disabled>${ICONS.edit}<span>Edit HTML</span></button><button class="mini" id="delete-element-btn" data-element-action="delete" disabled>${ICONS.trash}<span>Delete</span></button><button class="mini" data-element-action="clear-highlight">${ICONS.ban}<span>Clear selection</span></button><button class="mini" data-element-action="pick">Pick element</button><button class="mini" data-element-action="pick-frame">${ICONS.frames}<span>Pick iframe</span></button><button class="mini" data-element-action="a11y">${ICONS.shield}<span>A11y check</span></button><button class="mini" id="undo-element-btn" data-element-action="undo" disabled>${ICONS.undo}<span>Undo</span></button><button class="mini" id="redo-element-btn" data-element-action="redo" disabled>${ICONS.redo}<span>Redo</span></button></div><div class="node-tree" id="dom-tree"></div><div id="a11y-report" class="inspection-report" hidden></div></div><div id="frames-pane"><div id="frames-tools" class="tool-row"><span class="tool-label" id="frames-count">Main page and 0 frames</span><button class="mini" data-frame-tool="refresh">${ICONS.refresh}<span>Refresh</span></button><span class="frame-security-note">Only same-origin, unsandboxed-accessible documents can be inspected. Cross-origin isolation is enforced by the browser.</span></div><div id="frames-list"></div></div><div id="network-pane"><div class="net-filter-tabs"><button class="net-pill active" data-net-filter="all">All</button><button class="net-pill" data-net-filter="fetch-xhr">Fetch / XHR</button><button class="net-pill" data-net-filter="frame-navigation">Frames</button><button class="net-pill" data-net-filter="websocket">WS</button><button class="net-pill" data-net-filter="script">JS</button><button class="net-pill" data-net-filter="stylesheet">CSS</button><button class="net-pill" data-net-filter="image">Img</button><button class="net-pill" data-net-filter="media">Media</button><button class="net-pill" data-net-filter="beacon">Beacon</button><button class="net-pill" data-net-filter="other">Other</button></div><div id="network-tools" class="tool-row"><input id="network-search" class="panel-search" type="search" placeholder="Filter requests (URL, method, type)..." autocapitalize="off" autocorrect="off" spellcheck="false" style="flex:1;min-width:130px"><select id="network-frame-filter" aria-label="Filter requests by frame"><option value="all">All frames</option><option value="main">Main page</option></select><select id="network-status-filter" style="max-width:125px"><option value="all">All statuses</option><option value="2xx">2xx Success</option><option value="3xx">3xx Redirects</option><option value="4xx">4xx Client Err</option><option value="5xx">5xx Server Err</option><option value="failed">Failed / ERR</option></select><button class="mini" data-network-tool="clear">${ICONS.ban}<span>Clear</span></button><button class="mini" data-network-tool="rules">${ICONS.shield}<span>Rules (<span id="net-rules-count">0</span>)</span></button><button class="mini" data-network-tool="export">${ICONS.download}<span>HAR</span></button><button class="mini" data-network-tool="rescan">${ICONS.refresh}<span>Rescan</span></button></div><div class="net-summary-bar"><span><strong id="net-count">0</strong> requests</span><span><strong id="net-bytes">0 B</strong></span><span><strong id="net-time">0 ms</strong></span><span id="net-filtered-info" style="margin-left:auto;color:${C.dim}"></span></div><div id="network-rules-drawer" class="network-rules-drawer" hidden><div id="network-rule-tools" class="tool-row"><input id="network-rule-pattern" class="panel-search" type="text" placeholder="URL pattern (e.g. *ads*)" autocapitalize="off" autocorrect="off" spellcheck="false"><select id="network-rule-action"><option value="block">Block</option><option value="redirect">Redirect</option></select><input id="network-rule-target" class="panel-search" type="url" placeholder="Redirect target URL" hidden autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-network-rule-action="add">Save Rule</button></div><div id="network-rules-list"></div></div><div class="net-table-wrap"><div class="net-row net-header"><span>Method</span><span>Status</span><span>Name / URL</span><span>Type</span><span>Size</span><span>Time</span></div><div id="net-list"></div></div><div id="network-detail" class="net-modal" hidden></div></div><div id="storage-pane"><div id="storage-tools" class="tool-row"><input id="storage-search" class="panel-search" type="search" placeholder="Search storage..." autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-action="copy-state">${ICONS.copy}<span>Copy state</span></button><button class="mini" data-action="export-logs">${ICONS.download}<span>Export</span></button><button class="mini" data-action="copy-url">${ICONS.link}<span>Copy URL</span></button><button class="mini" data-action="screenshot">${ICONS.camera}<span>Screenshot</span></button><button class="mini" data-action="cookie-editor">${ICONS.cookie}<span>Cookie Editor</span></button><button class="mini" data-action="export-cookies">${ICONS.download}<span>Export Cookies</span></button><button class="mini" data-action="import-cookies">${ICONS.plus}<span>Import Cookies</span></button></div><div id="storage-list"></div>
<div id="cookie-editor-drawer" class="cookie-editor-drawer" hidden>
  <div class="cookie-editor-head">
    <div style="display:flex;align-items:center;gap:8px">
      <span style="display:inline-flex;color:#f59e0b">${ICONS.cookie}</span>
      <strong>In-built Cookie Editor</strong>
      <span id="cookie-count-pill" class="us-badge">0 cookies</span>
    </div>
    <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
      <button class="mini" id="cookie-tool-new">${ICONS.plus}<span>New Cookie</span></button>
      <button class="mini" id="cookie-tool-export">${ICONS.download}<span>Export JSON</span></button>
      <button class="mini" id="cookie-tool-import">${ICONS.plus}<span>Import JSON</span></button>
      <button class="mini" id="cookie-tool-clear-all" style="color:#f43f5e">${ICONS.trash}<span>Delete All</span></button>
      <button class="mini" id="cookie-drawer-close" style="margin-left:8px">${ICONS.close}</button>
    </div>
  </div>
  <div class="cookie-editor-body">
    <div class="cookie-list-pane">
      <div style="padding:8px 10px;border-bottom:1px solid rgba(255,255,255,0.08);background:rgba(0,0,0,0.2)">
        <input id="cookie-search-input" class="panel-search" style="width:100%;max-width:none" placeholder="Filter cookies...">
      </div>
      <div id="cookie-items-list" class="cookie-items-list"></div>
    </div>
    <div class="cookie-form-pane">
      <div id="cookie-form-empty" style="padding:48px 16px;text-align:center;color:#8d98a8">
        Select a cookie from the list to inspect and edit, or click <strong>+ New Cookie</strong>.
      </div>
      <div id="cookie-form-content" hidden>
        <div class="cookie-field-row">
          <label class="cookie-field-label">Name</label>
          <input id="cookie-edit-name" class="editor-input" placeholder="Cookie name...">
        </div>
        <div class="cookie-field-row">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <label class="cookie-field-label">Value</label>
            <div style="display:flex;gap:4px">
              <button class="mini" data-cookie-fn="urldecode">URL Dec</button>
              <button class="mini" data-cookie-fn="b64dec">B64 Dec</button>
              <button class="mini" data-cookie-fn="jsonfmt">JSON</button>
              <button class="mini" data-cookie-fn="jwtdump">JWT</button>
            </div>
          </div>
          <textarea id="cookie-edit-value" class="editor-textarea" style="height:90px;font-size:11px" placeholder="Cookie value..."></textarea>
          <div id="cookie-jwt-box" style="margin-top:6px;display:none;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.08);border-radius:6px;padding:8px;font-size:10.5px"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="cookie-field-row">
            <label class="cookie-field-label">Domain</label>
            <input id="cookie-edit-domain" class="editor-input" placeholder="e.g. .example.com">
          </div>
          <div class="cookie-field-row">
            <label class="cookie-field-label">Path</label>
            <input id="cookie-edit-path" class="editor-input" value="/" placeholder="/">
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="cookie-field-row">
            <label class="cookie-field-label">Expires</label>
            <input id="cookie-edit-expires" class="editor-input" placeholder="Session or ISO date">
            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">
              <button class="mini" data-cookie-exp="session">Session</button>
              <button class="mini" data-cookie-exp="1h">+1h</button>
              <button class="mini" data-cookie-exp="1d">+1d</button>
              <button class="mini" data-cookie-exp="7d">+7d</button>
              <button class="mini" data-cookie-exp="1y">+1y</button>
            </div>
          </div>
          <div class="cookie-field-row">
            <label class="cookie-field-label">SameSite</label>
            <select id="cookie-edit-samesite" class="editor-input" style="height:32px">
              <option value="Lax">Lax (Default)</option>
              <option value="Strict">Strict</option>
              <option value="None">None</option>
              <option value="Default">Unspecified</option>
            </select>
            <label style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:11.5px;cursor:pointer">
              <input type="checkbox" id="cookie-edit-secure"> Secure (HTTPS)
            </label>
          </div>
        </div>
        <div style="display:flex;gap:8px;margin-top:14px;align-items:center">
          <button class="btn" id="cookie-save-btn" style="background:#10b981;border-color:#10b981;color:#fff">${ICONS.plus}<span>Save Cookie</span></button>
          <button class="btn" id="cookie-delete-btn" style="color:#f43f5e">${ICONS.trash}<span>Delete</span></button>
          <button class="btn" id="cookie-copy-btn">${ICONS.copy}<span>Copy Value</span></button>
          <span id="cookie-status-msg" style="margin-left:auto;font-size:11px;color:#10b981"></span>
        </div>
      </div>
    </div>
  </div>
</div>
</div><div id="styles-pane"></div><div id="sources-pane"><div id="sources-tools" class="tool-row"><input id="sources-search" class="panel-search" type="search" placeholder="Search sources..." autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-sources-action="refresh">${ICONS.refresh}<span>Refresh</span></button></div><div id="sources-list"></div></div><div id="performance-pane"><div id="performance-tools" class="tool-row"><button class="mini" data-performance-action="refresh">${ICONS.refresh}<span>Refresh</span></button></div><div id="performance-list"></div></div><div id="userscripts-pane"><div id="userscripts-tools" class="tool-row"><span class="tool-label">Tampermonkey user scripts</span><button class="mini" data-userscript-action="import">${ICONS.download}<span>Import .user.js</span></button><button class="mini" data-userscript-action="import-url">${ICONS.link}<span>Import URL</span></button><button class="mini" data-userscript-action="new">${ICONS.plus}<span>New script</span></button><button class="mini" data-userscript-action="export-all">${ICONS.download}<span>Export all</span></button><button class="mini" data-userscript-action="check-updates">${ICONS.refresh}<span>Check updates</span></button><input id="userscript-file" class="settings-file" type="file" accept=".user.js,.js,application/javascript,text/javascript,application/json"></div><div id="user-script-url-import" class="url-import-form" hidden><input id="user-script-url-input" class="editor-input" type="url" placeholder="https://example.com/script.user.js" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-userscript-url-action="import">Fetch and import</button><button class="mini" data-userscript-url-action="cancel">Cancel</button><span id="user-script-url-status" class="url-import-status" aria-live="polite"></span></div><div id="user-script-runtime" class="user-script-runtime"><div class="user-script-runtime-head"><span>Currently running</span><button class="mini" data-userscript-runtime-action="disable-all">Disable all</button></div><div id="user-script-runtime-list" class="user-script-runtime-list"></div><div class="user-script-runtime-note">Disable stops future runs and runner-managed hooks. Arbitrary page listeners, timers, and changes already created by a script may require a page reload.</div></div><div class="tool-row"><select id="user-script-select" class="user-script-select"><option value="">Choose a user script...</option></select><button class="mini" data-userscript-action="run" disabled>Run selected</button><button class="mini" data-userscript-action="toggle" disabled>Enable</button><button class="mini" data-userscript-action="delete" disabled>Delete</button><button class="mini" data-userscript-action="export-selected" disabled>Export selected</button><button class="mini" data-userscript-action="check-update" disabled>Check update</button><button class="mini" data-userscript-action="run-matching">Run matching enabled</button></div><div id="user-script-info" class="user-script-info">Import a Tampermonkey .user.js file or create a new user script.</div><div id="user-script-action-status" class="url-import-status" aria-live="polite"></div><div id="user-script-commands" class="user-script-commands"></div><div id="user-script-tabs-bar" class="user-script-tabs-bar"></div><div id="user-script-subtabs" class="user-script-subtabs"><button class="tab-sub" data-us-tab="all">${ICONS.folder}<span>All Scripts</span></button><button class="tab-sub active" data-us-tab="editor">${ICONS.elements}<span>Editor</span></button><button class="tab-sub" data-us-tab="settings">${ICONS.gear}<span>Settings</span></button><button class="tab-sub" data-us-tab="storage">${ICONS.storage}<span>Storage <span id="us-storage-badge" class="us-badge">0</span></span></button></div>
<div id="us-view-all" class="us-subview" hidden><div class="tool-row" style="padding:8px 12px;background:#16191f;border-bottom:1px solid #262b34;gap:8px;"><span class="tool-label" id="us-all-summary">All installed userscripts</span><button class="mini" data-userscript-action="run-matching">${ICONS.play}<span>Run matching now</span></button><button class="mini" data-userscript-action="enable-all">Enable all</button><button class="mini" data-userscript-action="disable-all">Disable all</button><button class="mini" data-userscript-action="check-updates">Check updates</button><button class="mini" data-userscript-action="new">+ New script</button></div><div id="us-view-all-list" class="us-all-list"></div><div class="us-all-global-settings" style="padding:12px;border-top:1px solid #262b34;background:#101318;"><div style="font-weight:700;font-size:12px;margin-bottom:8px;color:#c9d1d9;">Manager settings (all scripts)</div><div class="editor-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;"><label style="margin:0;">Automatic update checks<select id="us-global-update-mode" class="editor-input" style="padding:4px 6px;"><option value="trusted-auto">Trusted automatic updates</option><option value="manual">Manual check only</option></select></label><label style="margin:0;display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="us-global-pagescripts" checked><span>Allow page script execution & CSP fallback</span></label><label style="margin:0;display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="us-global-keyhelper"><span>Virtual keyboard game controls dock</span></label></div><div style="display:flex;gap:8px;margin-top:10px;"><button class="mini" data-userscript-action="export-all">Export all scripts (.json)</button><button class="mini" data-userscript-action="import">Import file</button><button class="mini" data-userscript-action="erase-all" style="color:#f85149;margin-left:auto;">Erase all scripts</button></div></div></div><div id="us-view-editor" class="us-subview"><textarea id="user-script-editor" class="editor-textarea user-script-editor" spellcheck="false" autocapitalize="off" autocorrect="off" disabled></textarea><div class="editor-actions"><button class="btn" data-userscript-action="save" disabled>Save script</button><button class="btn" data-userscript-action="rollback" disabled>Rollback update</button></div><div class="user-script-note">Import URL accepts a Tampermonkey metadata script or any CORS-readable raw text; raw text gets a generated current-site match and grant-none metadata. Metadata is parsed from the Tampermonkey block. Match and include rules are checked before running. Bookmarklets run after injection, so document-start timing and background execution are not available. @require and @resource files are fetched only when the browser permits them; cross-origin requests still require @connect and server CORS. Cookie APIs are limited to non-HttpOnly document.cookie values. Browser-level request interception before bookmarklet launch and other unsupported GM permissions are not emulated. Scripts are stored for this site and can be exported for backup or transfer.</div></div><div id="us-view-settings" class="us-subview" hidden><div class="us-settings-pane"><div class="us-settings-section"><div class="us-settings-section-title">Execution & Timing</div><div class="us-settings-grid"><label class="us-setting-row" style="flex-direction:row;align-items:center;gap:8px;"><input type="checkbox" id="us-setting-enabled"><span class="us-setting-label" style="color:${C.text};">Enabled</span></label><label class="us-setting-row"><span class="us-setting-label">Run-at override</span><select id="us-setting-runat" class="editor-input" style="padding:4px 6px;"><option value="">Default (from metadata)</option><option value="document-start">document-start</option><option value="document-body">document-body</option><option value="document-end">document-end</option><option value="document-idle">document-idle</option><option value="context-menu">context-menu</option></select></label><label class="us-setting-row"><span class="us-setting-label">Injection mode</span><select id="us-setting-unwrap" class="editor-input" style="padding:4px 6px;"><option value="">Default (from metadata)</option><option value="unwrap">Page context (Unwrap)</option><option value="sandbox">Isolated / Sandboxed</option></select></label></div></div><div class="us-settings-section"><div class="us-settings-section-title">Includes / Matches (User Rules)</div><div class="us-setting-help">Original script matches: <span id="us-meta-matches" class="us-meta-preview"></span></div><label class="us-setting-field"><span class="us-setting-label">Custom user includes / matches (one per line):</span><textarea id="us-setting-matches" class="editor-textarea us-settings-box" placeholder="*://*.battledudes.io/*" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea></label></div><div class="us-settings-section"><div class="us-settings-section-title">Excludes (User Rules)</div><div class="us-setting-help">Original script excludes: <span id="us-meta-excludes" class="us-meta-preview"></span></div><label class="us-setting-field"><span class="us-setting-label">Custom user excludes (one per line):</span><textarea id="us-setting-excludes" class="editor-textarea us-settings-box" placeholder="https://example.com/logout*" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea></label></div><div class="us-settings-section"><div class="us-settings-section-title">Connect Rules</div><div class="us-setting-help">Original script connects: <span id="us-meta-connects" class="us-meta-preview"></span></div><label class="us-setting-field"><span class="us-setting-label">Custom user connects (one per line):</span><textarea id="us-setting-connects" class="editor-textarea us-settings-box" placeholder="api.example.com" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea></label></div><div class="us-settings-section"><div class="us-settings-section-title">Grants & Permissions</div><div class="us-setting-help">Original script grants: <span id="us-meta-grants" class="us-meta-preview"></span></div><label class="us-setting-field"><span class="us-setting-label">Custom user grants (one per line):</span><textarea id="us-setting-grants" class="editor-textarea us-settings-box" placeholder="GM_setValue&#10;GM_getValue&#10;unsafeWindow" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea></label></div><div class="us-settings-section"><div class="us-settings-section-title">Registered Menu Commands</div><div id="us-settings-commands-list" class="us-commands-container"></div></div><div class="editor-actions"><button class="btn" data-userscript-settings-action="save">Save Settings</button><button class="btn" data-userscript-settings-action="reset">Reset to Defaults</button></div></div></div><div id="us-view-storage" class="us-subview" hidden><div class="tool-row us-storage-toolbar"><input id="us-storage-search" class="panel-search" type="search" placeholder="Search storage keys/values..." autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-userscript-storage-action="add">Add Value</button><button class="mini" data-userscript-storage-action="clear">Clear All</button><button class="mini" data-userscript-storage-action="export">Export JSON</button><button class="mini" data-userscript-storage-action="import">Import JSON</button><button class="mini" data-userscript-storage-action="refresh">Refresh</button><input id="us-storage-file" class="settings-file" type="file" accept=".json,application/json"></div><div id="us-storage-list" class="us-storage-list"></div></div></div><div id="extensions-pane">
<div class="extension-note">Store searches and package downloads use a GUST-style WISP-over-WebSocket tunnel. The pinned Epoxy TLS client loads from jsDelivr only when needed, with failover across public WISP relays. Relays can see destination hosts and traffic metadata, while HTTPS stays protected to the store. Chrome search can fall back to DuckDuckGo, which receives the query. Upload accepts any filename and detects CRX, ZIP/XPI, or JSON contents; ZIP64 and encrypted ZIP entries are not supported. Installed content scripts still use the page’s own network policy. Background/service workers, popups, isolated worlds, browser permissions, and full extension UI are not emulated. Review permissions and source before adding. Removing an extension cannot undo code already run; reload to clear effects. ZIP checks validate file integrity, not a publisher signature.</div>
<div class="extension-store-tabs" role="tablist" aria-label="Extension store">
<button class="mini active" type="button" data-extension-store="google" aria-pressed="true">Google Chrome Web Store</button>
<button class="mini" type="button" data-extension-store="firefox" aria-pressed="false">Firefox Add-ons</button>
</div>
<div class="extension-marketplace">
<div class="tool-row" style="padding:8px 12px;gap:8px;align-items:center">
<input id="extension-search-input" class="panel-search" type="search" style="flex:1;min-width:160px" placeholder="Search Google Chrome Web Store..." autocapitalize="off" autocorrect="off" spellcheck="false">
<button class="mini" id="extension-search-btn" type="button">${ICONS.search}<span>Search</span></button>
</div>
<div class="tool-row" style="padding:0 12px 8px;gap:8px;align-items:center">
<input id="extension-install-input" class="panel-search" style="flex:1;min-width:170px" placeholder="Chrome Web Store URL or 32-character extension ID" autocapitalize="off" autocorrect="off" spellcheck="false">
<button class="mini" id="extension-install-btn" type="button">${ICONS.plus}<span>Quick add</span></button>
<button class="mini" id="extension-upload-btn" type="button">${ICONS.download}<span>Upload package</span></button>
<input type="file" id="extension-file-input" class="extension-file-input" accept="*/*" aria-label="Choose an extension package">
</div>
<div id="extension-install-status" class="extension-search-status" style="display:none" aria-live="polite"></div>
<div id="extension-search-status" class="extension-search-status" aria-live="polite"></div>
<div id="extension-search-results" class="extension-search-results"></div>
</div>
<div class="extension-installed-head"><span>Installed extensions</span><span id="extension-count-badge" class="us-badge">0</span></div>
<div id="extensions-list" style="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px"></div>
</div></div><div id="us-storage-editor" class="editor-modal" hidden><div class="editor-head"><span id="us-storage-editor-title">Edit stored value</span><button class="mini" data-us-storage-editor="cancel">Close</button></div><div class="editor-form"><label>Key<input id="us-storage-editor-key" class="editor-input" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label>Value (JSON, string, number, or boolean)<textarea id="us-storage-editor-value" class="editor-textarea" style="min-height:140px;" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label><div class="tool-row" style="padding:4px 0;"><button class="mini" data-us-storage-editor="format">Format JSON</button><span id="us-storage-editor-type" class="tool-label" style="margin-left:auto;"></span></div></div><div class="editor-actions"><button class="btn" data-us-storage-editor="cancel">Cancel</button><button class="btn" data-us-storage-editor="save">Save value</button></div></div>
<div id="storage-editor" class="editor-modal" hidden><div class="editor-head"><span id="storage-editor-title">Edit storage</span><button class="mini" data-storage-editor="cancel">Close</button></div><div class="editor-form"><label>Key<input id="storage-editor-key" class="editor-input" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label>Value<textarea id="storage-editor-value" class="editor-textarea" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label><div class="find-replace"><input id="storage-find" class="editor-input" placeholder="Find in value" autocapitalize="off" autocorrect="off" spellcheck="false"><input id="storage-replace" class="editor-input" placeholder="Replace with" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-storage-editor="find">Find next</button><button class="mini" data-storage-editor="replace">Replace</button><button class="mini" data-storage-editor="replace-all">Replace all</button></div></div><div class="editor-actions"><button class="btn" data-storage-editor="cancel">Cancel</button><button class="btn" data-storage-editor="save">Save changes</button></div></div><div id="style-editor" class="editor-modal" hidden><div class="editor-head"><span id="style-editor-title">Edit style</span><button class="mini" data-style-editor="cancel">Close</button></div><div class="editor-form"><label>Property<input id="style-editor-property" class="editor-input" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label>Value<textarea id="style-editor-value" class="editor-textarea" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label><div class="find-replace"><input id="style-find" class="editor-input" placeholder="Find in value" autocapitalize="off" autocorrect="off" spellcheck="false"><input id="style-replace" class="editor-input" placeholder="Replace with" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-style-editor="find">Find next</button><button class="mini" data-style-editor="replace">Replace</button><button class="mini" data-style-editor="replace-all">Replace all</button></div></div><div class="editor-actions"><button class="btn" data-style-editor="cancel">Cancel</button><button class="btn" data-style-editor="save">Save changes</button></div></div><div id="settings-drawer" class="settings-drawer" hidden><div class="settings-head"><span>Settings</span><button class="mini" data-settings-action="close">Close</button></div><div class="settings-body"><div class="settings-group"><h4>Appearance</h4><div class="settings-line"><label for="theme-select">Theme</label><select id="theme-select"><option value="webinspector">Web Inspector Dark</option><option value="midnight">Midnight</option><option value="amoled">AMOLED black</option><option value="slate">Slate</option><option value="bluegrey">Blue-grey</option></select></div><div class="settings-line"><label for="syntax-toggle">Syntax highlighting</label><input id="syntax-toggle" type="checkbox"></div><div class="settings-line"><label for="timestamps-toggle">Show timestamps</label><input id="timestamps-toggle" type="checkbox"></div><div class="settings-line"><label for="autocomplete-toggle">Autocomplete suggestions</label><input id="autocomplete-toggle" type="checkbox"></div><div class="settings-line"><label for="persistence-toggle">Restore previous state (always on)</label><input id="persistence-toggle" type="checkbox" checked disabled></div><p class="settings-note">On every launch for this site, restores the last console, tab, searches, panel size, and recent captured logs from local storage. This persistence is always enabled; selection is restored only when the page URL is unchanged.</p><p class="settings-note">Settings and saved scripts are stored per site. Use export/import to move them between sites.</p></div><div class="settings-group"><h4>Privacy and execution</h4><div class="settings-line"><label for="network-capture-toggle">Capture network requests</label><input id="network-capture-toggle" type="checkbox"></div><div class="settings-line"><label for="page-scripts-toggle">Allow page script execution</label><input id="page-scripts-toggle" type="checkbox"></div><div class="settings-line"><label for="userscript-update-mode">Userscript updates</label><select id="userscript-update-mode"><option value="off">Manual only</option><option value="trusted-auto">Auto-install trusted declared updates</option></select></div><p class="settings-note">Network capture changes apply on the next launch. Disabling page scripts leaves the console available for inspection only.</p><div class="settings-actions"><button class="mini" data-settings-action="compat">Check compatibility</button></div><div id="compat-report" class="settings-note"></div></div><div class="settings-group"><h4>Experimental</h4><div class="settings-line"><label for="virtual-key-toggle">Show user-script key controls</label><input id="virtual-key-toggle" type="checkbox"></div><p class="settings-note">Detects common keyboard bindings in enabled matching user scripts and adds tappable on-screen keys. Press and hold a key to send keydown and keyup events. Synthetic events are untrusted and cannot change the browser’s real modifier state.</p></div><div class="settings-group"><h4>Settings data</h4><div class="settings-actions"><button class="mini" data-settings-action="export">Export settings</button><button class="mini" data-settings-action="import">Import settings</button><button class="mini" data-settings-action="erase">Erase saved data</button><button class="mini" data-settings-action="unload" style="color:#e06c75">Unload DevTools</button><input id="settings-file" class="settings-file" type="file" accept="application/json"></div></div></div></div><div id="html-editor" class="editor-modal" hidden><div class="editor-head"><span>Edit as HTML</span><button class="mini" data-editor-action="cancel">Close</button></div><div class="find-replace"><input id="html-find" class="editor-input" placeholder="Find" autocapitalize="off" autocorrect="off" spellcheck="false"><input id="html-replace" class="editor-input" placeholder="Replace with" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="mini" data-html-action="find">Find next</button><button class="mini" data-html-action="replace">Replace</button><button class="mini" data-html-action="replace-all">Replace all</button></div><textarea id="html-textarea" class="editor-textarea" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea><div class="editor-actions"><button class="btn" data-editor-action="cancel">Cancel</button><button class="btn" data-editor-action="save">Save HTML</button></div></div>`;
const $=s=>shadow.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const THEMES={midnight:{bg:'#0a0d14',panel:'#121722',header:'#171e2c',border:'#252e3e',row:'#1a2232',hover:'#222d42',text:'#f0f6fc',dim:'#8b98a8',accent:'#7188ff',input:'#141b27',selected:'#223254',warn:'#2e2612',error:'#32181c',info:'#16283d',success:'#142a1e'},amoled:{bg:'#000000',panel:'#08080a',header:'#101014',border:'#222228',row:'#141418',hover:'#1e1e24',text:'#ffffff',dim:'#8e8e98',accent:'#a855f7',input:'#0c0c10',selected:'#241a3e',warn:'#262000',error:'#2a0c12',info:'#081826',success:'#082216'},slate:{bg:'#0d1117',panel:'#161b22',header:'#1c2128',border:'#30363d',row:'#21262d',hover:'#2c323b',text:'#f0f6fc',dim:'#8b949e',accent:'#38bdf8',input:'#161b22',selected:'#25384d',warn:'#2d2613',error:'#34181d',info:'#182d42',success:'#182e22'},bluegrey:{bg:'#0c1219',panel:'#131d27',header:'#192634',border:'#2c3d50',row:'#1e2d3d',hover:'#273a4e',text:'#e2ebf2',dim:'#8da3b7',accent:'#38bdf8',input:'#16222e',selected:'#223c56',warn:'#2d2a1c',error:'#321c24',info:'#172f44',success:'#162f27'},webinspector:{bg:'#1e1e1e',panel:'#252525',header:'#2c2c2c',border:'#3a3a3a',row:'#2a2a2a',hover:'#333333',text:'#e0e0e0',dim:'#999999',accent:'#0a84ff',input:'#1b1b1b',selected:'#1a3c68',warn:'#2e2600',error:'#36151a',info:'#14283e',success:'#122e1e'}};
function loadStoredSettings(){try{const value=JSON.parse(localStorage.getItem(SETTINGS_KEY)||'{}'),version=Number(value.version)||0,next={...DEFAULT_SETTINGS,...value};if(value.version!==SETTINGS_VERSION&&value.theme==='midnight')next.theme=DEFAULT_SETTINGS.theme;if(version<4)next.experimentalPersistence=true;if(!THEMES[next.theme])next.theme=DEFAULT_SETTINGS.theme;next.version=SETTINGS_VERSION;next.syntax=next.syntax!==false;next.timestamps=next.timestamps!==false;next.autocomplete=next.autocomplete!==false;next.experimentalPersistence=true;next.networkCapture=next.networkCapture!==false;next.pageScripts=next.pageScripts!==false;next.virtualKeyHelpers=next.virtualKeyHelpers===true;next.userScriptAutoUpdates=['off','trusted-auto'].includes(next.userScriptAutoUpdates)?next.userScriptAutoUpdates:DEFAULT_SETTINGS.userScriptAutoUpdates;return next}catch(e){return{...DEFAULT_SETTINGS}}}
function persistSettings(){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify({...settings,version:SETTINGS_VERSION}))}catch(e){addLog('error',[formatException(e,'Settings save failed')])}}
function applyTheme(name){const t=THEMES[name]||THEMES.midnight;settings.theme=THEMES[name]?name:'midnight';themeStyle.textContent=`#wrap{background:${t.bg};border-color:${t.border};color:${t.text}}#dragbar,#topbar,#console-input-wrap,.tool-row,.net-header,.storage-head,.editor-head,.editor-actions,.settings-head{background:${t.header};border-color:${t.border}}.btn,.mini,.tool-row select,.settings-line select{background:${t.panel};border-color:${t.border};color:${t.text}}.panel-search{background:${t.bg};border-color:${t.border};color:${t.text}}.execution-status{background:${t.error};border-color:#c95762;color:#f3a1a7}.tab{color:${t.dim}}.tab.active{color:${t.accent};border-bottom-color:${t.accent}}.log-entry,.net-row,.storage-kv,.style-row{border-color:${t.row}}.log-warn{color:#e3c469;background:${t.warn}}.log-error{color:#f08a91;background:${t.error}}.log-info{color:#8bc7ff;background:${t.info}}.log-success{color:#76d99b;background:${t.success}}#console-input{border-color:${t.border};color:${t.text};background:${t.input}}#console-input:focus{border-color:${t.accent};background:${t.input}}#code-editor.syntax-off #console-input{background:${t.input};color:${t.text}}#run-btn{background:${t.accent}}.node-line:hover,.net-row:hover{background:${t.hover}}.node-line.selected{background:${t.selected};outline-color:${t.accent}}.node-tag{color:#e58a92}.node-attr-name{color:#e0ae7d}.node-attr-val{color:#9ed18a}.node-text,.empty-msg,.tool-label,.storage-head,.style-section h4{color:${t.dim}}.sk{color:${t.accent}}.sv,.sv2{color:${t.text}}.sk2{color:${t.accent}}.editor-modal,.settings-drawer{background:${t.panel};border-color:${t.border}}.editor-textarea{background:${t.bg};color:${t.text}}#syntax-layer{color:${t.text}}#syntax-layer .tok-comment{color:${t.dim}}#syntax-layer .tok-string{color:#9ed18a}#syntax-layer .tok-number{color:#dfb979}#syntax-layer .tok-keyword{color:${t.accent}}#syntax-layer .tok-literal{color:#d99ad9}.log-time{color:${t.dim}}.source-row{border-color:${t.border}}.source-row:hover{background:${t.hover}}.metric-grid{background:${t.border};border-color:${t.border}}.metric-card{background:${t.panel}}.metric-label{color:${t.dim}}.metric-value{color:${t.text}}.waterfall-track{background:${t.bg}}.waterfall-track i{background:${t.accent}}.user-script-info,.user-script-note{background:${t.panel};border-color:${t.border};color:${t.dim}}.user-script-info strong{color:${t.text}}.user-script-state{color:#76d99b}.user-script-warning{color:#e3c469}`;if(settings.theme==='webinspector')themeStyle.textContent+=`#wrap{border-top:1px solid #3a3a3a;box-shadow:0 -6px 24px rgba(0,0,0,0.5)}#dragbar{height:18px}#topbar{height:38px;padding:0 6px}.tab{height:32px;padding:0 10px;font-size:11.5px}.btn,.mini{min-height:28px;padding:4px 8px;border-radius:4px;font-size:10.5px}.mini{padding:3px 6px}#content{font-size:11.5px}.log-entry{padding:5px 10px;font-size:11px;gap:6px}.net-row{padding:6px 10px;font-size:10.5px}.tool-row{padding:6px 10px;gap:5px}#console-input-wrap{padding:6px 10px;gap:6px}#console-prompt{font-size:12px}#run-btn{min-height:30px;padding:6px 12px;border-radius:4px;font-size:11.5px}.node-line{padding:3px 6px;margin:0 4px;border-radius:3px}.node-children{padding-left:14px}.storage-head{padding:7px 10px}.storage-kv{padding:5px 10px}.editor-modal,.settings-drawer{border-radius:8px}.editor-head,.settings-head{padding:8px 10px}.editor-actions{padding:6px 10px}.network-detail,.inspection-report{margin:8px 10px;border-radius:6px;padding:10px}`}
function syntaxHighlight(source){const tokenRe=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b(?:const|let|var|function|return|if|else|for|while|new|class|extends|try|catch|throw|async|await|typeof|instanceof|in|of|switch|case|break|continue|import|from|export)\b|\b(?:true|false|null|undefined|NaN)\b)/g;let html='',last=0;String(source).replace(tokenRe,(token,_match,offset)=>{html+=esc(source.slice(last,offset));let kind='number';if(/^\/\//.test(token)||/^\/\*/.test(token))kind='comment';else if(/^["'`]/.test(token))kind='string';else if(/^(true|false|null|undefined|NaN)$/.test(token))kind='literal';else if(/^[A-Za-z]/.test(token))kind='keyword';html+=`<span class="tok-${kind}">${esc(token)}</span>`;last=offset+token.length;return token});return html+esc(String(source).slice(last))}
function renderSyntax(){const input=$('#console-input'),layer=$('#syntax-layer');if(!input||!layer)return;if(settings.syntax){layer.innerHTML=syntaxHighlight(input.value)||' ';layer.scrollTop=input.scrollTop;layer.scrollLeft=input.scrollLeft}else layer.textContent=''}
function hideCompletions(){const panel=$('#completion-panel');if(panel){panel.hidden=true;panel.innerHTML=''}}
function showCompletions(force=false){const input=$('#console-input'),panel=$('#completion-panel');if(!input||!panel)return;const before=input.value.slice(0,input.selectionStart),member=before.match(/([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)?$/),prefix=member?member[2]||'':(before.match(/[A-Za-z_$][\w$]*$/)||[''])[0];if(!force&&((!member&&prefix.length<2)||(member&&!prefix))){hideCompletions();return}let target=window;if(member){const base=member[1];try{target=base==='document'?document:base==='console'?console:base==='window'?window:window[base]||{}}catch(e){target={}}}let names=[];try{names=Object.getOwnPropertyNames(target)}catch(e){}if(!member)names=[...new Set([...names,'document','window','console','location','localStorage','sessionStorage','fetch','setTimeout','setInterval','JSON','Math','Array','Object','String','Number','Date'])];const lower=prefix.toLowerCase(),matches=names.filter(name=>name.toLowerCase().startsWith(lower)&&name!==prefix).sort((a,b)=>a.localeCompare(b)).slice(0,24);if(!matches.length){hideCompletions();return}panel.innerHTML=matches.map(name=>`<button class="completion-item" data-completion="${esc(name)}">${esc(name)}</button>`).join('');panel.hidden=false}
function applyCompletion(value){const input=$('#console-input');if(!input)return;const before=input.value.slice(0,input.selectionStart),after=input.value.slice(input.selectionEnd),match=before.match(/[A-Za-z_$][\w$]*$/),start=match?input.selectionStart-match[0].length:input.selectionStart;input.value=before.slice(0,start)+value+after;input.selectionStart=input.selectionEnd=start+value.length;renderSyntax();hideCompletions();input.focus()}
function renderLogEntry(record,index){const icons={log:ICONS.chevronRight,warn:ICONS.warn,error:ICONS.error,info:ICONS.info,debug:ICONS.bug,success:ICONS.success},entry=document.createElement('div');entry.className='log-entry log-'+record.type;const time=settings.timestamps?`<span class="log-time">${new Date(record.time).toLocaleTimeString()}</span>`:'',detail=record.detail!==undefined?`<details class="log-result"><summary>View ${esc(record.resultType||'result')}</summary><pre>${esc(record.detail)}</pre></details>`:'';entry.innerHTML=`<span class="log-icon">${icons[record.type]||'LOG'}</span>${time}<span class="log-content"><span>${esc(record.text)}</span>${detail}</span><button class="mini log-copy" data-log-copy="${index}">${ICONS.copy}<span>Copy</span></button>`;return entry}
function renderConsoleLog(){const list=$('#log-list');if(!list)return;list.innerHTML='';consoleLog.forEach((record,index)=>list.appendChild(renderLogEntry(record,index)));list.scrollTop=list.scrollHeight}
function syncSettingsUI(){const theme=$('#theme-select'),syntax=$('#syntax-toggle'),timestamps=$('#timestamps-toggle'),autocomplete=$('#autocomplete-toggle'),persistence=$('#persistence-toggle'),networkCapture=$('#network-capture-toggle'),pageScripts=$('#page-scripts-toggle'),virtualKeys=$('#virtual-key-toggle'),updateMode=$('#userscript-update-mode');if(theme)theme.value=settings.theme;if(syntax)syntax.checked=settings.syntax;if(timestamps)timestamps.checked=settings.timestamps;if(autocomplete)autocomplete.checked=settings.autocomplete;if(persistence)persistence.checked=settings.experimentalPersistence;if(networkCapture)networkCapture.checked=settings.networkCapture;if(pageScripts)pageScripts.checked=settings.pageScripts;if(virtualKeys)virtualKeys.checked=settings.virtualKeyHelpers;if(updateMode)updateMode.value=settings.userScriptAutoUpdates;const editor=$('#code-editor');if(editor)editor.classList.toggle('syntax-off',!settings.syntax);renderSyntax();renderConsoleLog()}
function renderExecutionStatus(){const status=$('#execution-status'),run=$('#run-btn');if(!status)return;if(executionAvailable){status.hidden=true;if(run)run.disabled=false;shadow.querySelectorAll('[data-console-action="run"]').forEach(button=>button.disabled=false);return}status.hidden=false;status.innerHTML='<strong>Console execution unavailable</strong>'+esc(executionReason)+'<br>Elements, Frames, Styles, Storage, Sources, Performance, and User scripts remain available for inspection and editing.';if(run)run.disabled=true;shadow.querySelectorAll('[data-console-action="run"]').forEach(button=>button.disabled=true)}
function pageScriptNonce(targetDocument=document){try{const node=targetDocument.querySelector('script[nonce]');return node&&(node.nonce||node.getAttribute('nonce'))||''}catch(error){return''}}
function injectInlinePageScript(code,label,targetDocument=document,targetWindow=window){const target=targetDocument.head||targetDocument.documentElement;if(!target)throw Error('The page has no script insertion point');const token='__ipad_devtools_csp_'+Date.now()+'_'+Math.random().toString(36).slice(2),state={ran:false};targetWindow[token]=state;const node=targetDocument.createElement('script'),nonce=pageScriptNonce(targetDocument);if(nonce)node.setAttribute('nonce',nonce);node.textContent=String(code)+'\n;globalThis['+JSON.stringify(token)+'].ran=true;';target.appendChild(node);node.remove();const ran=state.ran;try{delete targetWindow[token]}catch(e){}if(!ran)throw Error(`The page blocked inline script injection for ${label||'script'}; a nonce or an inline-script CSP allowance is required.`);return true}
function injectInlinePageScriptWithApi(code,api,names,label){const token='__ipad_devtools_api_'+Date.now()+'_'+Math.random().toString(36).slice(2),state={ran:false};globalThis[token]=api;const declarations=names.map(name=>`const ${name}=globalThis[${JSON.stringify(token)}][${JSON.stringify(name)}];`).join('\n'),wrapped=`(function(){\n${declarations}\n${code}\n}).call(globalThis);\nglobalThis[${JSON.stringify(token)}].__ran=true;`;try{injectInlinePageScript(wrapped,label);return true}finally{try{delete globalThis[token]}catch(e){}}}
function executeUserScriptViaCSPFallback(script,dependencies,api,names){const pageContext=effectiveUserScriptUnwrap(script)||effectiveUserScriptGrants(script).length===0||effectiveUserScriptGrants(script).includes('none');if(pageContext){dependencies.forEach((code,index)=>injectInlinePageScript(code,`${script.name} @require ${index+1}`));injectInlinePageScript(effectiveUserScriptUnwrap(script)?script.code:`(function(){\n${script.code}\n}).call(window)`,script.name)}else{dependencies.forEach((code,index)=>injectInlinePageScriptWithApi(code,api,names,`${script.name} @require ${index+1}`));injectInlinePageScriptWithApi(script.code,api,names,script.name)}}
function executeConsoleViaCSPFallback(code,context=getConsoleContext()){try{const target=context||getFrameContext('main');injectInlinePageScript(code,'console command',target.document,target.window);addLog('success',[`Command dispatched in ${target.label} through the page script fallback; expression results are unavailable under this page CSP.`]);return true}catch(error){addLog('error',[formatException(error,'CSP-safe execution failed')]);return false}}
function executionPolicyReason(error){const message=String(error&&error.message||error||'');if(/content security policy|unsafe-eval|csp/i.test(message))return'JavaScript evaluation was blocked by this page’s Content Security Policy, usually because unsafe-eval is not allowed.';if(/not allowed|securityerror|blocked|permission/i.test(message))return'JavaScript evaluation was blocked by a browser, Safari, or device policy.';return'JavaScript evaluation is unavailable in this browser or restricted page.'}
function isExecutionPolicyError(error){return/content security policy|unsafe-eval|not allowed|securityerror|blocked by.*policy|permission/i.test(String(error&&error.message||error||''))}
function detectExecutionAvailability(){if(!settings.pageScripts){executionAvailable=false;executionReason='Console execution is disabled in Settings.'}else{executionAvailable=true;executionReason=''}renderExecutionStatus()}
function applySettings(){applyTheme(settings.theme);syncSettingsUI();detectExecutionAvailability();renderVirtualKeyHelpers()}
function exportSettingsData(){const payload={version:1,exportedAt:new Date().toISOString(),settings,scripts:getSavedScripts(),userScripts,networkRules};download('ipad-devtools-settings-'+Date.now()+'.json',JSON.stringify(payload,null,2));addLog('success',['Settings and saved scripts exported'])}
function eraseSavedData(){if(!confirm('Erase saved DevTools settings, state, and scripts for this site?'))return;try{[SETTINGS_KEY,STATE_KEY,NETWORK_RULE_KEY,SCRIPT_KEY,PRELOAD_KEY,USER_SCRIPT_KEY].forEach(key=>localStorage.removeItem(key))}catch(e){}settings={...DEFAULT_SETTINGS};userScripts=[];networkRules=[];selectedUserScriptId='';persistSettings();renderScriptList();renderUserScriptList();renderNetworkRules();applySettings();addLog('success',['Saved DevTools data erased'])}
function runCompatibilityCheck(){const checks=[];checks.push(['Document mount',!!(document.body||document.documentElement),'The page exposes a place for the panel']);checks.push(['Shadow DOM',!!(root.shadowRoot),'The panel can isolate its UI from page CSS']);let storage=false;try{const key='__ipad_devtools_probe__';localStorage.setItem(key,'1');localStorage.removeItem(key);storage=true}catch(e){}checks.push(['Local storage',storage,'Settings and scripts can persist']);const execution=!settings.pageScripts?'Disabled in Settings':true;checks.push(['Script execution',execution===true,execution==='Disabled in Settings'?'Disabled by the page-script setting':'The console will use page evaluation or a CSP-safe script fallback']);checks.push(['Network API',typeof window.fetch==='function'||typeof window.XMLHttpRequest==='function','At least one request API is available']);checks.push(['Clipboard',!!(navigator.clipboard||document.queryCommandSupported&&document.queryCommandSupported('copy')),'Copy actions may be available']);let metadata=false,grantFilter=false,promiseApi=false;try{const probe=parseUserScript('// ==UserScript==\n// @name Compatibility probe\n// @namespace ipad-devtools\n// @version 1\n// @match *://*/*\n// @grant GM_setValue\n// ==/UserScript==\n');metadata=probe.name==='Compatibility probe';const probeApi=createUserScriptApi(probe);grantFilter=typeof probeApi.GM_setValue==='function'&&!Object.prototype.hasOwnProperty.call(probeApi,'GM_getValue')&&!Object.prototype.hasOwnProperty.call(probeApi,'unsafeWindow');const modern=normalizeUserScript({metadata:{name:['Promise probe'],namespace:['ipad-devtools'],version:['1'],grant:['GM.getValue']},code:''});const modernApi=createUserScriptApi(modern);promiseApi=!!(modernApi.GM&&modernApi.GM.getValue('probe') instanceof Promise)}catch(e){}checks.push(['Userscript metadata',metadata,'A valid metadata block can be parsed']);checks.push(['Grant filtering',grantFilter,'Undeclared legacy APIs and unsafeWindow are not injected']);checks.push(['Promise GM API',promiseApi,'Modern GM methods return real Promises']);checks.push(['SPA observer',typeof history.pushState==='function'&&typeof history.replaceState==='function','URL changes can be observed for re-matching']);checks.push(['Network rule store',Array.isArray(networkRules),'Site-persistent block and redirect rules are available']);const report=$('#compat-report');if(report)report.innerHTML=checks.map(([label,ok,note])=>`<span style="display:block;color:${ok===true?'#76d99b':'#e3c469'}">${ok===true?'OK':'WARN'} ${esc(label)} — ${esc(note)}</span>`).join('')+'<span style="display:block;margin-top:6px">MDM controls, Safari content filters, pre-page document-start timing, and privileged CORS cannot be overridden by a bookmarklet.</span>';addLog(checks.every(x=>x[1]===true)?'success':'warn',['Compatibility check completed'])}
function importSettingsFile(file){if(!file)return;const reader=new FileReader;reader.onload=()=>{try{const payload=JSON.parse(reader.result);if(!payload||typeof payload!=='object')throw Error('The file is not a settings object');settings={...DEFAULT_SETTINGS,...(payload.settings||{})};if(!THEMES[settings.theme])settings.theme=DEFAULT_SETTINGS.theme;settings.syntax=settings.syntax!==false;settings.timestamps=settings.timestamps!==false;settings.autocomplete=settings.autocomplete!==false;settings.experimentalPersistence=true;settings.networkCapture=settings.networkCapture!==false;settings.pageScripts=settings.pageScripts!==false;settings.userScriptAutoUpdates=['off','trusted-auto'].includes(settings.userScriptAutoUpdates)?settings.userScriptAutoUpdates:DEFAULT_SETTINGS.userScriptAutoUpdates;persistSettings();if(payload.scripts&&typeof payload.scripts==='object'&&!Array.isArray(payload.scripts))writeSavedScripts(payload.scripts);if(Array.isArray(payload.userScripts)){userScripts=payload.userScripts.map((item,index)=>normalizeUserScript(item,'Imported user script '+(index+1)));writeUserScripts(userScripts);selectedUserScriptId=userScripts[0]?.id||''}if(Array.isArray(payload.networkRules)){networkRules=payload.networkRules.filter(rule=>rule&&typeof rule.pattern==='string'&&rule.pattern.trim()).map(rule=>({id:String(rule.id||userScriptId()),pattern:String(rule.pattern),action:rule.action==='redirect'?'redirect':'block',redirect:String(rule.redirect||''),enabled:rule.enabled!==false}));writeNetworkRules()}renderScriptList();renderUserScriptList();renderNetworkRules();applySettings();addLog('success',['Settings imported'])}catch(e){addLog('error',[formatException(e,'Settings import failed')])}};reader.readAsText(file)}
function getElementPath(el){if(!el||!el.isConnected)return'';const path=[],doc=el.ownerDocument,rootElement=doc&&doc.documentElement;while(el&&el!==rootElement){let index=0;for(let sibling=el.previousElementSibling;sibling;sibling=sibling.previousElementSibling)index++;path.unshift(index);el=el.parentElement}return path.join('.')}
function findElementPath(path){if(!path)return null;let el=document.documentElement;for(const part of String(path).split('.')){const index=Number(part);if(!el||!el.children[index])return null;el=el.children[index]}return el}
function loadPreviousState(){try{const value=JSON.parse(localStorage.getItem(STATE_KEY)||'null');if(!value||typeof value!=='object'||!Number.isFinite(Number(value.panelH)))return null;return value}catch(e){return null}}
function previousStateSnapshot(){const input=$('#console-input'),clip=(value,size)=>String(value??'').slice(0,size),compactLog=consoleLog.slice(-150).map(item=>({...item,text:clip(item.text,4000),detail:item.detail===undefined?undefined:clip(item.detail,12000)})),compactNetwork=networkLog.slice(-80).map(item=>({...item,url:clip(item.url,2000),preview:clip(item.preview,3000),requestBody:clip(item.requestBody,3000)}));return{version:2,pageURL:location.href,activeTab,panelH,collapsed,elementSearch:clip(elementSearch,500),styleSearch:clip(styleSearch,500),networkSearch:clip(networkSearch,500),networkFilter,storageSearch:clip(storageSearch,500),selectedPath:inspectorContextId==='main'?getElementPath(selectedEl):'',inputValue:clip(input&&input.value,20000),commandHistory:commandHistory.slice(-100).map(value=>clip(value,5000)),consoleLog:compactLog,networkLog:compactNetwork}}
function savePreviousStateNow(){if(!settings.experimentalPersistence)return;try{const state=previousStateSnapshot(),signature=JSON.stringify(state);if(signature===previousStateSignature)return;state.time=new Date().toISOString();let serialized=JSON.stringify(state);try{localStorage.setItem(STATE_KEY,serialized)}catch(e){state.consoleLog=state.consoleLog.slice(-40);state.networkLog=state.networkLog.slice(-30);state.commandHistory=state.commandHistory.slice(-40);state.inputValue=state.inputValue.slice(0,8000);serialized=JSON.stringify(state);try{localStorage.setItem(STATE_KEY,serialized)}catch(e2){return}}previousStateSignature=JSON.stringify({...state,time:undefined})}catch(e){}}
function savePreviousState(){if(!settings.experimentalPersistence)return;clearTimeout(previousStateTimer);previousStateTimer=setTimeout(savePreviousStateNow,250)}
function flushPreviousState(){clearTimeout(previousStateTimer);previousStateTimer=0;savePreviousStateNow()}
function restorePreviousState(){if(!persistedState)return;panelH=Math.max(isTabletViewport?Math.floor(innerHeight*.68):PANEL_MIN+40,Math.min(innerHeight-60,Number(persistedState.panelH)||panelH));collapsed=false;elementSearch=String(persistedState.elementSearch||'');styleSearch=String(persistedState.styleSearch||'');networkSearch=String(persistedState.networkSearch||'');networkFilter=['all','2xx','3xx','4xx','5xx','failed'].includes(persistedState.networkFilter)?persistedState.networkFilter:'all';storageSearch=String(persistedState.storageSearch||'');commandHistory=Array.isArray(persistedState.commandHistory)?persistedState.commandHistory.filter(x=>typeof x==='string').slice(-100):[];historyIndex=commandHistory.length;consoleLog=Array.isArray(persistedState.consoleLog)?persistedState.consoleLog.filter(x=>x&&typeof x==='object').slice(-150):[];networkLog=Array.isArray(persistedState.networkLog)?persistedState.networkLog.filter(x=>x&&typeof x==='object').slice(-80):[];const input=$('#console-input');if(input){input.value=String(persistedState.inputValue||'');renderSyntax()}renderConsoleLog();renderNetwork();const nf=$('#network-status-filter');if(nf)nf.value=networkFilter;const wanted=['console','elements','frames','network','storage','styles','sources','performance','userscripts','extensions'].includes(persistedState.activeTab)?persistedState.activeTab:'console';switchTab(wanted);if(persistedState.pageURL===location.href&&persistedState.selectedPath){selectedEl=findElementPath(persistedState.selectedPath);if(selectedEl){renderDom();highlightElement(selectedEl);updateElementTools();if(wanted==='styles')renderStyles()}}wrap.style.setProperty('--ph',panelH+'px');$('#rerun-compact-btn').hidden=true;$('#collapse-btn').innerHTML=ICONS.collapse+'<span>Collapse</span>'}
settings=loadStoredSettings();userScripts=loadUserScripts();networkRules=loadNetworkRules();installUserScriptStorageListener();if(userScripts.length)installUserScriptNavigationObserver();persistedState=loadPreviousState();
// SAFE_CONSOLE_OUTPUT_TEST_START
function inspect(v){return safeInspectValue(v,0,new WeakSet,true)}
function safeInspectProperty(value,key){try{return value==null?undefined:value[key]}catch(error){return undefined}}
function safeInspectValue(value,depth,seen,top=false){const type=typeof value;if(value===undefined)return'undefined';if(value===null)return'null';if(type==='string')return top?value:JSON.stringify(value);if(type==='number')return Number.isFinite(value)?String(value):String(value);if(type==='boolean'||type==='bigint')return String(value);if(type==='symbol'){try{return String(value)}catch(error){return'Symbol(?)'}}if(type==='function'){let name='';try{name=value.name||''}catch(error){}try{return Function.prototype.toString.call(value).slice(0,8000)}catch(error){return`[Function${name?': '+name:''}]`}}if(type!=='object')try{return String(value)}catch(error){return'[Unprintable value]'}if(seen.has(value))return'[Circular]';if(depth>=4)return`[${valueType(value)}]`;seen.add(value);let descriptors;try{descriptors=Object.getOwnPropertyDescriptors(value)}catch(error){return'[Uninspectable object: property access threw]'}let isArray=false;try{isArray=Array.isArray(value)}catch(error){}const keys=Reflect.ownKeys(descriptors).filter(key=>!(isArray&&key==='length'));const limit=60,parts=[];for(const key of keys.slice(0,limit)){const descriptor=descriptors[key],label=typeof key==='symbol'?`[${String(key)}]`:JSON.stringify(key);let rendered;if(descriptor.get||descriptor.set)rendered=descriptor.get&&descriptor.set?'[Getter/Setter]':descriptor.get?'[Getter]':'[Setter]';else rendered=safeInspectValue(descriptor.value,depth+1,seen,false);parts.push(`${label}: ${rendered}`)}if(keys.length>limit)parts.push(`… ${keys.length-limit} more`);seen.delete(value);return isArray?`Array [${parts.map(part=>part.slice(part.indexOf(': ')+2)).join(', ')}]`:`${valueType(value)} {${parts.length?'\n  '+parts.join(',\n  ')+'\n':''}}` }
function valueType(v){if(v===null)return'null';if(v===undefined)return'undefined';const type=typeof v;if(type!=='object'&&type!=='function')return type;try{if(Array.isArray(v))return'Array'}catch(error){}try{const prototype=Object.getPrototypeOf(v),descriptor=prototype&&Object.getOwnPropertyDescriptor(prototype,'constructor'),constructor=descriptor&&descriptor.value,name=constructor&&Object.getOwnPropertyDescriptor(constructor,'name');if(name&&typeof name.value==='string'&&name.value)return name.value}catch(error){}return type==='function'?'Function':'Object'}
function formatException(error,context='Execution failed'){let name='Error',message='Unknown error',rawStack='';try{name=String(safeInspectProperty(error,'name')||'Error')}catch(e){}try{message=String(safeInspectProperty(error,'message')||error)}catch(e){message='[Error message unavailable]'}try{rawStack=safeInspectProperty(error,'stack')?String(safeInspectProperty(error,'stack')):''}catch(e){}const stack=rawStack.split('\n').slice(1,21).join('\n');return`${context} — ${name}: ${message}${stack?'\n'+stack:''}`}
function formatResult(value,elapsed,asyncResult=false){return`Execution succeeded${asyncResult?' asynchronously':''} in ${elapsed}ms · result type: ${valueType(value)}\n${inspect(value)}`}
// SAFE_CONSOLE_OUTPUT_TEST_END
function rememberCommand(code){if(commandHistory[commandHistory.length-1]!==code)commandHistory.push(code);if(commandHistory.length>100)commandHistory.shift();historyIndex=commandHistory.length}
function setInputValue(value){const input=$('#console-input');if(!input)return;input.value=value;renderSyntax();input.focus();input.selectionStart=input.selectionEnd=input.value.length}
function historyPrevious(){if(!commandHistory.length){addLog('info',['History is empty.']);return}historyIndex=Math.max(0,historyIndex-1);setInputValue(commandHistory[historyIndex])}
function historyNext(){if(!commandHistory.length){addLog('info',['History is empty.']);return}historyIndex=Math.min(commandHistory.length,historyIndex+1);setInputValue(historyIndex===commandHistory.length?'':commandHistory[historyIndex])}
function rerunLastCommand(){if(!commandHistory.length){addLog('info',['Nothing to rerun yet.']);return}const input=$('#console-input');input.value=commandHistory[commandHistory.length-1];renderSyntax();execJS()}
function insertNewline(){const input=$('#console-input');if(!input)return;const start=input.selectionStart,end=input.selectionEnd;input.value=input.value.slice(0,start)+'\n'+input.value.slice(end);input.selectionStart=input.selectionEnd=start+1;renderSyntax();input.focus()}
function copyConsoleLog(){const text=consoleLog.map(x=>`[${x.time}] ${x.type.toUpperCase()}\n${x.text}`).join('\n\n');if(!text){addLog('info',['Console log is empty.']);return}copyText(text).then(()=>addLog('success',[`Copied ${consoleLog.length} console entr${consoleLog.length===1?'y':'ies'}`]),e=>addLog('error',[formatException(e,'Copy failed')]))}
function getSavedScripts(){try{let value=JSON.parse(localStorage.getItem(SCRIPT_KEY)||'{}');if(!value||typeof value!=='object'||Array.isArray(value))value={};if(localStorage.getItem(PRELOAD_KEY)!=='1'){Object.keys(DEFAULT_SCRIPTS).forEach(name=>{if(!Object.prototype.hasOwnProperty.call(value,name))value[name]=DEFAULT_SCRIPTS[name]});localStorage.setItem(SCRIPT_KEY,JSON.stringify(value));localStorage.setItem(PRELOAD_KEY,'1')}return value}catch(e){return{...DEFAULT_SCRIPTS}}}
function writeSavedScripts(scripts){try{localStorage.setItem(SCRIPT_KEY,JSON.stringify(scripts));return true}catch(e){addLog('error',[`Script storage failed: ${e.name||'Error'}: ${e.message||e}`]);return false}}
function renderScriptList(){const select=$('#script-select');if(!select)return;const current=select.value,scripts=getSavedScripts();select.innerHTML='<option value="">Choose script...</option>';Object.keys(scripts).sort((a,b)=>a.localeCompare(b)).forEach(name=>{const option=document.createElement('option');option.value=name;option.textContent=name;select.appendChild(option)});if(Object.prototype.hasOwnProperty.call(scripts,current))select.value=current}
function saveCurrentScript(){const input=$('#console-input'),code=input&&input.value.trim();if(!code){addLog('warn',['Script not saved: the editor is empty.']);return}const select=$('#script-select'),suggested=select&&select.value||'Script '+new Date().toLocaleString();const name=prompt('Name this script:',suggested);if(name===null)return;const clean=name.trim();if(!clean){addLog('warn',['Script not saved: a name is required.']);return}const scripts=getSavedScripts();scripts[clean]=input.value;if(writeSavedScripts(scripts)){renderScriptList();if(select)select.value=clean;addLog('success',[`Script saved: “${clean}” · ${input.value.length} characters`])}}
function loadSelectedScript(){const select=$('#script-select'),name=select&&select.value;if(!name){addLog('warn',['Choose a saved script to load.']);return}const scripts=getSavedScripts(),input=$('#console-input');if(!Object.prototype.hasOwnProperty.call(scripts,name)){renderScriptList();addLog('error',[`Script load failed: “${name}” no longer exists.`]);return}input.value=scripts[name];renderSyntax();input.focus();addLog('success',[`Script loaded: “${name}” · ready to run`])}
function deleteSelectedScript(){const select=$('#script-select'),name=select&&select.value;if(!name){addLog('warn',['Choose a saved script to delete.']);return}if(!confirm(`Delete saved script “${name}”?`))return;const scripts=getSavedScripts();delete scripts[name];if(writeSavedScripts(scripts)){renderScriptList();addLog('success',[`Script deleted: “${name}”`])}}
function runSelectedScript(){const select=$('#script-select'),name=select&&select.value;if(!name){addLog('warn',['Choose a saved script to run.']);return}const scripts=getSavedScripts(),input=$('#console-input');if(!Object.prototype.hasOwnProperty.call(scripts,name)){renderScriptList();addLog('error',[`Script run failed: “${name}” no longer exists.`]);return}input.value=scripts[name];execJS()}
function renameSelectedScript(){const select=$('#script-select'),oldName=select&&select.value;if(!oldName){addLog('warn',['Choose a saved script to rename.']);return}const newName=prompt('New script name:',oldName);if(newName===null||!newName.trim()||newName.trim()===oldName)return;const scripts=getSavedScripts(),name=newName.trim();if(Object.prototype.hasOwnProperty.call(scripts,name)&&!confirm(`Replace existing script “${name}”?`))return;scripts[name]=scripts[oldName];delete scripts[oldName];if(writeSavedScripts(scripts)){renderScriptList();select.value=name;addLog('success',[`Script renamed: “${oldName}” to “${name}”`])}}
function duplicateSelectedScript(){const select=$('#script-select'),name=select&&select.value;if(!name){addLog('warn',['Choose a saved script to duplicate.']);return}const scripts=getSavedScripts(),newName=prompt('Name for the duplicate:',name+' copy');if(newName===null||!newName.trim())return;scripts[newName.trim()]=scripts[name];if(writeSavedScripts(scripts)){renderScriptList();select.value=newName.trim();addLog('success',[`Script duplicated as “${newName.trim()}”`])}}
function exportSnippets(){download('ipad-devtools-scripts-'+Date.now()+'.json',JSON.stringify({version:1,scripts:getSavedScripts()},null,2));addLog('success',['Saved scripts exported'])}
function importSnippetsFile(file){if(!file)return;const reader=new FileReader;reader.onload=()=>{try{const data=JSON.parse(reader.result),incoming=data&&data.scripts&&typeof data.scripts==='object'?data.scripts:data;if(!incoming||typeof incoming!=='object'||Array.isArray(incoming))throw Error('No scripts found');const scripts=getSavedScripts();Object.entries(incoming).forEach(([name,code])=>{if(typeof code==='string')scripts[name]=code});writeSavedScripts(scripts);renderScriptList();addLog('success',[`Imported ${Object.keys(incoming).length} saved script${Object.keys(incoming).length===1?'':'s'}`])}catch(e){addLog('error',[formatException(e,'Script import failed')])}};reader.readAsText(file)}
function userScriptId(){return'userscript-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)}
function userScriptList(value){return Array.isArray(value)?value.filter(x=>typeof x==='string').map(x=>String(x).trim()).filter(Boolean):[]}
function normalizeUserScript(raw,fallback='Imported script.user.js'){const source=raw&&typeof raw==='object'?raw:{},metadata=source.metadata&&typeof source.metadata==='object'?source.metadata:source,first=(key,defaultValue='')=>{const language=typeof navigator==='object'&&navigator.language?String(navigator.language).toLowerCase():'';const value=metadata[key]||metadata[key+':'+language]||metadata[key+':'+language.split('-')[0]]||metadata[key+':en'];return Array.isArray(value)?String(value[0]??defaultValue):value==null?defaultValue:String(value)},list=(key)=>userScriptList(metadata[key]);return{id:String(source.id||userScriptId()),name:first('name',fallback).trim()||fallback,namespace:first('namespace','ipad-devtools'),version:first('version','1.0.0'),description:first('description',''),author:first('author',''),copyright:first('copyright',''),homepage:first('homepage',first('homepageURL',first('website',first('source','')))),supportURL:first('supportURL',''),antifeature:list('antifeature'),tag:list('tag'),match:list('match'),include:list('include'),exclude:list('exclude'),excludeMatch:Array.isArray(source.excludeMatch)?source.excludeMatch:list('exclude-match'),require:list('require'),resource:list('resource'),connect:list('connect'),webRequest:list('webRequest'),runAt:source.runAt||first('run-at','document-end'),runIn:list('run-in'),injectInto:source.injectInto||first('inject-into','page'),sandbox:first('sandbox',''),grant:list('grant'),keybind:list('keybind'),icon:first('icon',''),icon64:first('icon64',first('icon64URL','')),compatible:list('compatible'),downloadURL:first('downloadURL',''),updateURL:first('updateURL',''),noframes:typeof source.noframes==='boolean'?source.noframes:(Object.prototype.hasOwnProperty.call(metadata,'noframes')&&first('noframes','true').toLowerCase()!=='false'),unwrap:typeof source.unwrap==='boolean'?source.unwrap:(Object.prototype.hasOwnProperty.call(metadata,'unwrap')&&first('unwrap','true').toLowerCase()!=='false'),code:String(source.code||''),enabled:source.enabled!==false,values:source.values&&typeof source.values==='object'&&!Array.isArray(source.values)?source.values:{},history:Array.isArray(source.history)?source.history.filter(item=>item&&typeof item==='object'&&typeof item.code==='string').slice(0,5):[],userMatches:Array.isArray(source.userMatches)?source.userMatches.map(String).map(s=>s.trim()).filter(Boolean):[],userExcludes:Array.isArray(source.userExcludes)?source.userExcludes.map(String).map(s=>s.trim()).filter(Boolean):[],userConnects:Array.isArray(source.userConnects)?source.userConnects.map(String).map(s=>s.trim()).filter(Boolean):[],userGrants:Array.isArray(source.userGrants)?source.userGrants.map(String).map(s=>s.trim()).filter(Boolean):[],runAtOverride:typeof source.runAtOverride==='string'?source.runAtOverride:'',unwrapOverride:source.unwrapOverride===true||source.unwrapOverride===false?source.unwrapOverride:null,sandboxOverride:typeof source.sandboxOverride==='string'?source.sandboxOverride:''}}
function parseUserScript(source,fallback='Imported script.user.js'){const text=String(source||''),header=text.match(/==UserScript==([\s\S]*?)==\/UserScript==/);if(!header)throw Error('No Tampermonkey metadata block found');const metadata={};header[1].split(/\r?\n/).forEach(line=>{const match=line.match(/^\s*\/\/\s*@([^\s]+)(?:\s+(.*?))?\s*$/);if(match){const key=match[1],value=String(match[2]||'').trim();(metadata[key]||(metadata[key]=[])).push(value)}});if(!metadata.name||!metadata.name.some(value=>String(value).trim()))throw Error('Userscript metadata is missing a non-empty @name');return normalizeUserScript({metadata,code:text},fallback)}
function rawUserScriptName(url){try{const path=new URL(url,location.href).pathname.split('/').filter(Boolean).pop()||'raw-imported-script',name=decodeURIComponent(path).replace(/\.(?:user\.)?js$/i,'').replace(/[^a-z0-9._ -]+/gi,' ').trim();return name||'Raw imported script'}catch(e){return'Raw imported script'}}
function parseUserScriptOrRaw(source,url){const text=String(source||''),name=rawUserScriptName(url),fallback=name+'.user.js';try{return parseUserScript(text,fallback)}catch(error){const match=location.origin&&location.origin!=='null'?location.origin+'/*':'*://*/*',script=normalizeUserScript({metadata:{name:[name],namespace:['ipad-devtools:raw-url'],version:['1.0.0'],description:[`Raw text imported from ${url}`],match:[match],grant:['none']},code:text},fallback);script.sourceURL=String(url);script.rawImport=true;return script}}
function installUserScriptStorageListener(){if(userScriptStorageListenerInstalled)return;userScriptStorageListenerInstalled=true;window.addEventListener('storage',event=>{if(event.key!==USER_SCRIPT_KEY||!event.newValue)return;try{const remote=JSON.parse(event.newValue),list=Array.isArray(remote)?remote:remote.userScripts||[];list.forEach(raw=>{const incoming=normalizeUserScript(raw),current=userScripts.find(script=>script.id===incoming.id);if(!current)return;const listeners=userScriptValueListeners.get(current.id);if(!listeners)return;const oldValues=current.values||{},newValues=incoming.values||{};current.values=newValues;const changedKeys=new Set([...Object.keys(oldValues),...Object.keys(newValues)]);listeners.forEach(listener=>{if(changedKeys.has(listener.key)&&oldValues[listener.key]!==newValues[listener.key])try{listener.callback(listener.key,oldValues[listener.key],Object.prototype.hasOwnProperty.call(newValues,listener.key)?newValues[listener.key]:undefined,true)}catch(error){addLog('error',[formatException(error,'Remote user script value listener failed')])}})})}catch(error){}})}
function loadUserScripts(){try{const value=JSON.parse(localStorage.getItem(USER_SCRIPT_KEY)||'[]');const list=Array.isArray(value)?value:value&&Array.isArray(value.userScripts)?value.userScripts:[];return list.map((item,index)=>normalizeUserScript(item,'User script '+(index+1)))}catch(e){return[]}}
function loadNetworkRules(){try{const value=JSON.parse(localStorage.getItem(NETWORK_RULE_KEY)||'[]');return Array.isArray(value)?value.filter(rule=>rule&&typeof rule.pattern==='string'&&rule.pattern.trim()).map(rule=>({id:String(rule.id||userScriptId()),pattern:String(rule.pattern),action:rule.action==='redirect'?'redirect':'block',redirect:String(rule.redirect||''),enabled:rule.enabled!==false})):[]}catch(e){return[]}}
function writeNetworkRules(){try{localStorage.setItem(NETWORK_RULE_KEY,JSON.stringify(networkRules));return true}catch(e){addLog('error',[formatException(e,'Network rule storage failed')]);return false}}
function writeUserScripts(value){try{localStorage.setItem(USER_SCRIPT_KEY,JSON.stringify(value));return true}catch(e){addLog('error',[formatException(e,'User script storage failed')]);return false}}
function uniqueUserScriptId(){let id=userScriptId();while(userScripts.some(script=>script.id===id))id=userScriptId();return id}
function selectedUserScript(){return userScripts.find(script=>script.id===selectedUserScriptId)||null}
function effectiveUserScriptRunAt(script){return script&&script.runAtOverride||script&&script.runAt||'document-end'}
function effectiveUserScriptUnwrap(script){return script&&(script.unwrapOverride===true||script.unwrapOverride===false?script.unwrapOverride:!!script.unwrap)}
function effectiveUserScriptGrants(script){if(!script)return['none'];const combined=[...(script.grant||[]),...(script.userGrants||[])];return combined.length?[...new Set(combined)]:['none']}
function effectiveUserScriptMatches(script){return script?[...(script.match||[]),...(script.include||[]),...(script.userMatches||[])]:[]}
function effectiveUserScriptExcludes(script){return script?[...(script.exclude||[]),...(script.excludeMatch||[]),...(script.userExcludes||[])]:[]}
function effectiveUserScriptConnects(script){return script?[...(script.connect||[]),...(script.userConnects||[])]:[]}
function userScriptPatternMatches(url,pattern){const value=String(pattern||'').trim();if(!value)return false;if(value==='<all_urls>')return/^(?:https?|file|ftp):\/\//i.test(url);if(value[0]==='/'&&value.lastIndexOf('/')>0){const end=value.lastIndexOf('/');try{return new RegExp(value.slice(1,end),value.slice(end+1)).test(url)}catch(e){return false}}const match=value.match(/^(\*|https?|file|ftp):\/\/(\*|(?:\*\.)?[^/*]+)(\/.*)$/i);if(match){const scheme=match[1]==='*'?'https?':match[1];let host=match[2];const path=match[3];let hostRegex;if(host==='*'){hostRegex='[^/]+'}else if(host.startsWith('*.')){const baseHost=host.slice(2).replace(/[.+?^${}()|[\]\\]/g,'\\$&');hostRegex='(?:[^/]+\\.)?'+baseHost}else{hostRegex=host.replace(/[.+?^${}()|[\]\\]/g,'\\$&')}const pathRegex=path.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*');try{return new RegExp('^'+scheme+':\\/\\/'+hostRegex+pathRegex+'$','i').test(url)}catch(e){return false}}const escaped=value.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*');try{return new RegExp('^'+escaped+'$','i').test(url)}catch(e){return false}}
function userScriptMatchesPage(script){if(script.noframes&&window.top!==window)return false;const url=location.href;const excludes=effectiveUserScriptExcludes(script);if(excludes.some(pattern=>userScriptPatternMatches(url,pattern)))return false;const includes=effectiveUserScriptMatches(script);return!includes.length||includes.some(pattern=>userScriptPatternMatches(url,pattern))}
function userScriptConnectAllowed(script,url){const target=new URL(url,location.href);if(target.origin===location.origin)return true;const host=target.hostname.toLowerCase(),targetHost=target.host.toLowerCase(),patterns=effectiveUserScriptConnects(script).map(value=>String(value).trim().toLowerCase().replace(/^https?:\/\//,'').split('/')[0]);return patterns.some(pattern=>pattern==='*'||pattern===host||pattern===targetHost||pattern.startsWith('*.')&&(host===pattern.slice(2)||host.endsWith(pattern.slice(1))))}
// USERSCRIPT_FETCH_TEST_START
const USER_SCRIPT_FETCH_MAX_BYTES = 8 * 1024 * 1024;
const USER_SCRIPT_FETCH_TIMEOUT_MS = 20000;

function userScriptResourceMap(script) {
  if (!userScriptResources.has(script.id)) userScriptResources.set(script.id, new Map);
  return userScriptResources.get(script.id);
}

function userScriptResourceEntry(script, value) {
  const parts = String(value || '').trim().split(/\s+/);
  const name = parts.shift() || '';
  return { name, url: parts.join(' ') };
}

function userScriptFetchIsNetworkError(error) {
  const message = String(error && (error.message || error) || '').toLowerCase();
  return !!error && (error.name === 'TypeError' || error.name === 'TimeoutError' || /failed to fetch|networkerror|load failed|network request|cors|cross-origin.*(?:blocked|fail)|network connection/.test(message));
}

function userScriptFetchMimeType(contentType, url) {
  const declared = String(contentType || '').split(';')[0].trim().toLowerCase();
  if (/^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/.test(declared)) return declared;
  let pathname = '';
  try { pathname = new URL(url, location.href).pathname.toLowerCase(); } catch (error) {}
  const extension = pathname.match(/\.([a-z0-9]+)$/)?.[1] || '';
  const types = {
    js: 'text/javascript', mjs: 'text/javascript', cjs: 'text/javascript', json: 'application/json',
    css: 'text/css', html: 'text/html', htm: 'text/html', txt: 'text/plain', xml: 'application/xml',
    svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
    webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon', woff: 'font/woff', woff2: 'font/woff2',
    ttf: 'font/ttf', otf: 'font/otf', wasm: 'application/wasm', pdf: 'application/pdf'
  };
  return types[extension] || 'application/octet-stream';
}

function userScriptDecodeBytes(buffer, contentType = '') {
  const match = String(contentType || '').match(/charset\s*=\s*["']?([^;"']+)/i);
  const charset = match && match[1] ? match[1].trim() : 'utf-8';
  const bytes = buffer instanceof ArrayBuffer ? new Uint8Array(buffer) : ArrayBuffer.isView(buffer)
    ? new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength)
    : new Uint8Array(buffer || 0);
  if (typeof TextDecoder === 'function') {
    try { return new TextDecoder(charset).decode(bytes); }
    catch (error) { return new TextDecoder().decode(bytes); }
  }
  let text = '';
  for (let index = 0; index < bytes.length; index += 8192) text += String.fromCharCode(...bytes.subarray(index, index + 8192));
  try { return decodeURIComponent(escape(text)); } catch (error) { return text; }
}

function validateUserScriptText(text) {
  const clean = String(text || '').replace(/^\uFEFF/, '').trimStart();
  if (!clean) throw new Error('The URL returned an empty response.');
  if (/^(?:<!doctype\s+html|<html(?:\s|>)|<head(?:\s|>)|<body(?:\s|>))/i.test(clean)) {
    throw new Error('The URL returned an HTML page instead of raw JavaScript; use its raw or download URL.');
  }
  return text;
}

function userScriptIntegrityFromUrl(url) {
  const hash = String(url && url.hash || '').replace(/^#/, '');
  const match = hash.match(/^(sha256|sha384|sha512)=([^#]+)$/i);
  if (match) return { algorithm: `SHA-${match[1].slice(3)}`, expected: match[2].replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') };
  if (/^sha\d*(?:=|$)/i.test(hash)) throw new Error('The userscript integrity fragment is malformed.');
  return null;
}

async function verifyUserScriptIntegrity(bytes, integrity, url) {
  if (!integrity) return;
  if (typeof crypto === 'undefined' || !crypto.subtle || typeof TextEncoder !== 'function') {
    throw new Error('Subresource integrity cannot be verified in this browser.');
  }
  const data = bytes instanceof ArrayBuffer ? bytes : ArrayBuffer.isView(bytes)
    ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
    : new Uint8Array(bytes || 0).buffer;
  const digest = await crypto.subtle.digest(integrity.algorithm, data);
  let binary = '';
  new Uint8Array(digest).forEach(byte => { binary += String.fromCharCode(byte); });
  const actual = btoa(binary).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  if (actual !== integrity.expected) throw new Error(`Subresource integrity check failed for ${url}`);
}

function userScriptFetchHeaders(headers) {
  const entries = [];
  try {
    if (headers && typeof headers.forEach === 'function') headers.forEach((value, key) => entries.push(`${key}: ${value}`));
    else if (headers && typeof headers.entries === 'function') for (const [key, value] of headers.entries()) entries.push(`${key}: ${value}`);
  } catch (error) {}
  return entries.join('\r\n');
}

function userScriptPromiseWithTimeout(promise, timeoutMs, message, onTimeout) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeoutId = setTimeout(() => {
      if (settled) return;
      settled = true;
      try { onTimeout?.(); } catch (error) {}
      const timeoutError = new Error(message);
      timeoutError.name = 'TimeoutError';
      reject(timeoutError);
    }, Math.max(1, Number(timeoutMs) || 1));
    Promise.resolve(promise).then(value => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      resolve(value);
    }, error => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      reject(error);
    });
  });
}

async function userScriptReadResponse(response, maxBytes, sourceLabel) {
  const status = Number(response && response.status) || 0;
  const ok = typeof (response && response.ok) === 'boolean' ? response.ok : status >= 200 && status < 300;
  let declaredType = '';
  try { declaredType = response && response.headers && typeof response.headers.get === 'function' ? response.headers.get('content-type') : ''; } catch (error) {}
  const contentType = userScriptFetchMimeType(declaredType, response && response.url || sourceLabel);
  const responseHeaders = userScriptFetchHeaders(response && response.headers);
  if (!response) throw new Error('The request returned no response.');
  let finalUrl = String(response.url || sourceLabel);
  if (response.url) {
    const original = new URL(sourceLabel, location.href);
    const final = new URL(response.url);
    const isHttp = /^https?:$/.test(final.protocol);
    const isSameLocalScheme = ['data:', 'blob:'].includes(original.protocol) && final.protocol === original.protocol;
    if ((!isHttp && !isSameLocalScheme) || (original.protocol === 'https:' && final.protocol !== 'https:') || final.username || final.password) {
      throw new Error('The resource redirected to an unsafe URL.');
    }
    finalUrl = final.href;
  }
  let contentLength = 0;
  try { contentLength = Number(response && response.headers && response.headers.get('content-length')) || 0; } catch (error) {}
  if (contentLength > maxBytes) {
    const error = new Error(`The resource exceeds the ${Math.round(maxBytes / 1024 / 1024)} MiB size limit.`);
    error.code = 'USER_SCRIPT_SIZE_LIMIT';
    throw error;
  }
  let body = null;
  try { body = response && response.body; } catch (error) {}
  let bytes;
  if (body && typeof body.getReader === 'function') {
    const reader = body.getReader();
    const chunks = [];
    let size = 0;
    try {
      while (true) {
        const result = await reader.read();
        if (!result || result.done) break;
        const chunk = result.value instanceof Uint8Array ? result.value : new Uint8Array(result.value);
        size += chunk.byteLength;
        if (size > maxBytes) {
          try { await reader.cancel(); } catch (error) {}
          const limitError = new Error(`The resource exceeds the ${Math.round(maxBytes / 1024 / 1024)} MiB size limit.`);
          limitError.code = 'USER_SCRIPT_SIZE_LIMIT';
          throw limitError;
        }
        chunks.push(chunk);
      }
    } finally {
      try { reader.releaseLock(); } catch (error) {}
    }
    const combined = new Uint8Array(size);
    let offset = 0;
    chunks.forEach(chunk => { combined.set(chunk, offset); offset += chunk.byteLength; });
    bytes = combined.buffer;
  } else {
    bytes = await response.arrayBuffer();
    if (bytes.byteLength > maxBytes) {
      const error = new Error(`The resource exceeds the ${Math.round(maxBytes / 1024 / 1024)} MiB size limit.`);
      error.code = 'USER_SCRIPT_SIZE_LIMIT';
      throw error;
    }
  }
  return { bytes, contentType, finalUrl, status, statusText: String(response && response.statusText || ''), ok, responseHeaders };
}

async function fetchUserScriptPayload(script, url, responseType = 'text', requestInit = {}, runtime = {}) {
  requestInit = requestInit && typeof requestInit === 'object' ? requestInit : {};
  runtime = runtime && typeof runtime === 'object' ? runtime : {};
  let requested;
  try {
    const cleaned = String(url || '').trim().replace(/^<|>$/g, '').replace(/^(?:['"])(.*)\1$/, '$1');
    requested = new URL(cleaned, location.href);
  } catch (error) {
    throw new Error(`Invalid user script URL: ${String(url || '')}`);
  }
  if (!/^(?:https?|data|blob):$/i.test(requested.protocol)) throw new Error('User script URLs must use http, https, data, or blob.');
  if (requested.username || requested.password) throw new Error('Credentialed user script URLs are not allowed.');
  const integrity = requestInit.ignoreIntegrity === true ? null : userScriptIntegrityFromUrl(requested);
  requested.hash = '';
  const absolute = requested.href;
  const isHttp = /^https?:$/.test(requested.protocol);
  const cross = isHttp && requested.origin !== location.origin;
  const method = String(requestInit.method || 'GET').toUpperCase();
  const allowHttpErrors = requestInit.allowHttpErrors === true || runtime.allowHttpErrors === true;
  const proxyFirst = runtime.proxyFirst === true;
  const maxBytes = Math.max(1, Number(runtime.maxBytes) || USER_SCRIPT_FETCH_MAX_BYTES);
  const timeoutMs = Math.max(1, Number(runtime.timeoutMs) || USER_SCRIPT_FETCH_TIMEOUT_MS);
  const requestFetch = runtime.fetch || (typeof fetch === 'function' ? fetch : null);
  const input = { ...(requestInit || {}) };
  delete input.allowHttpErrors;
  delete input.proxyFirst;
  delete input.ignoreIntegrity;

  const callerSignal = input.signal;
  const requestController = typeof AbortController === 'function' ? new AbortController() : null;
  let callerAbortListener = null;
  if (requestController && callerSignal) {
    if (callerSignal.aborted) requestController.abort();
    else if (typeof callerSignal.addEventListener === 'function') {
      callerAbortListener = () => requestController.abort();
      callerSignal.addEventListener('abort', callerAbortListener, { once: true });
    }
  }
  const requestSignal = requestController ? requestController.signal : callerSignal;
  if (requestSignal && requestSignal.aborted) {
    const error = new Error('User script request aborted.');
    error.name = 'AbortError';
    throw error;
  }
  let transportAbortListener = null;
  let abortPromise = null;
  if (requestSignal && typeof requestSignal.addEventListener === 'function') {
    abortPromise = new Promise((resolve, reject) => {
      const rejectAbort = () => {
        const error = new Error('User script request aborted.');
        error.name = 'AbortError';
        reject(error);
      };
      if (requestSignal.aborted) rejectAbort();
      else {
        transportAbortListener = rejectAbort;
        requestSignal.addEventListener('abort', rejectAbort, { once: true });
      }
    });
  }

  const options = {
    ...input,
    mode: cross ? 'cors' : 'same-origin',
    credentials: cross ? 'omit' : (input.credentials || 'same-origin'),
    cache: input.cache || 'no-store',
    redirect: ['follow', 'error', 'manual'].includes(input.redirect) ? input.redirect : 'follow'
  };
  const startedAt = Date.now();
  const remainingTimeout = () => Math.max(1, timeoutMs - (Date.now() - startedAt));

  const nativeRequest = async () => {
    if (typeof requestFetch !== 'function') throw new Error('Fetch is unavailable in this browser.');
    const localController = typeof AbortController === 'function' ? new AbortController() : null;
    let localAbortListener = null;
    const nativeOptions = { ...options };
    if (localController) {
      nativeOptions.signal = localController.signal;
      if (requestSignal) {
        if (requestSignal.aborted) localController.abort();
        else if (typeof requestSignal.addEventListener === 'function') {
          localAbortListener = () => localController.abort();
          requestSignal.addEventListener('abort', localAbortListener, { once: true });
        }
      }
    } else {
      nativeOptions.signal = requestSignal;
    }
    try {
      const response = await userScriptPromiseWithTimeout(
        Promise.resolve().then(() => requestFetch(absolute, nativeOptions)),
        remainingTimeout(),
        `The request timed out after ${Math.ceil(timeoutMs / 1000)} seconds.`,
        () => localController && localController.abort()
      );
      const status = Number(response && response.status) || 0;
      const ok = typeof (response && response.ok) === 'boolean' ? response.ok : status >= 200 && status < 300;
      if (!response || (!ok && !allowHttpErrors)) throw new Error(`Request failed: ${status} ${response && response.statusText || 'HTTP error'}`);
      const result = await userScriptPromiseWithTimeout(
        userScriptReadResponse(response, maxBytes, absolute),
        remainingTimeout(),
        `The request timed out while reading the response after ${Math.ceil(timeoutMs / 1000)} seconds.`,
        () => localController && localController.abort()
      );
      return { ...result, transport: 'browser' };
    } finally {
      if (localAbortListener && requestSignal && typeof requestSignal.removeEventListener === 'function') {
        try { requestSignal.removeEventListener('abort', localAbortListener); } catch (error) {}
      }
    }
  };

  const wispRequest = async () => {
    if (typeof runtime.fetchViaWisp === 'function') {
      return runtime.fetchViaWisp(absolute, { ...options, signal: requestSignal }, maxBytes, remainingTimeout(), allowHttpErrors);
    }
    if (typeof fetchExtensionStoreResource !== 'function') throw new Error('The WISP request transport is unavailable.');
    const safeMethod = method === 'GET' || method === 'HEAD';
    const wispRuntime = {
      ...(runtime.wispRuntime || {}),
      requestInit: { ...options, signal: requestSignal },
      allowHttpErrors,
      totalTimeoutMs: remainingTimeout(),
      ...(safeMethod ? {} : { maxRelays: 1 })
    };
    const validate = responseType === 'text' ? (bytes, metadata = {}) => {
      validateUserScriptText(userScriptDecodeBytes(bytes, metadata.contentType || 'text/plain'));
      return bytes;
    } : null;
    const response = await fetchExtensionStoreResource(
      absolute,
      'arrayBuffer',
      maxBytes,
      null,
      `User script resource${script && script.name ? ` for ${script.name}` : ''}`,
      validate,
      wispRuntime
    );
    return {
      bytes: response.data,
      contentType: userScriptFetchMimeType(response.contentType, response.finalUrl || absolute),
      finalUrl: response.finalUrl || absolute,
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      responseHeaders: response.responseHeaders,
      transport: 'WISP'
    };
  };

  const performRequest = async () => {
    let result;
    const safeMethod = method === 'GET' || method === 'HEAD';
    if (proxyFirst && cross && requested.protocol === 'https:') {
      try { result = await wispRequest(); }
      catch (proxyError) {
        if (requestSignal && requestSignal.aborted) throw proxyError;
        if (!safeMethod) {
          throw new Error(`The cross-origin ${method} request could not use WISP. It was not retried directly to avoid sending a non-idempotent request twice. ${proxyError && (proxyError.message || proxyError) || proxyError}`);
        }
        try { result = await nativeRequest(); }
        catch (nativeError) {
          throw new Error(`The cross-origin request failed through WISP and browser fetch. WISP: ${proxyError && (proxyError.message || proxyError) || proxyError}; browser: ${nativeError && (nativeError.message || nativeError) || nativeError}`);
        }
      }
    } else {
      try { result = await nativeRequest(); }
      catch (nativeError) {
        const canRetryThroughWisp = safeMethod && cross && requested.protocol === 'https:' && userScriptFetchIsNetworkError(nativeError);
        if (!canRetryThroughWisp) throw nativeError;
        try { result = await wispRequest(); }
        catch (proxyError) {
          throw new Error(`Could not fetch ${absolute} from the browser or WISP. Browser: ${nativeError && (nativeError.message || nativeError) || nativeError}; WISP: ${proxyError && (proxyError.message || proxyError) || proxyError}`);
        }
      }
    }

    if (!allowHttpErrors && result.ok === false) throw new Error(`Request failed: ${result.status} ${result.statusText || 'HTTP error'}`);
    await verifyUserScriptIntegrity(result.bytes, integrity, absolute);
    const bytes = result.bytes instanceof ArrayBuffer ? result.bytes : ArrayBuffer.isView(result.bytes)
      ? result.bytes.buffer.slice(result.bytes.byteOffset, result.bytes.byteOffset + result.bytes.byteLength)
      : new Uint8Array(result.bytes || 0).buffer;
    const contentType = userScriptFetchMimeType(result.contentType, result.finalUrl || absolute);
    const data = responseType === 'arrayBuffer' || responseType === 'arraybuffer' ? bytes : userScriptDecodeBytes(bytes, contentType);
    return { ...result, bytes, data, contentType, integrity, requestedUrl: absolute };
  };

  try {
    const operation = abortPromise ? Promise.race([performRequest(), abortPromise]) : performRequest();
    return await userScriptPromiseWithTimeout(
      operation,
      timeoutMs,
      `The request timed out after ${Math.ceil(timeoutMs / 1000)} seconds.`,
      () => requestController && requestController.abort()
    );
  } finally {
    if (callerAbortListener && callerSignal && typeof callerSignal.removeEventListener === 'function') {
      try { callerSignal.removeEventListener('abort', callerAbortListener); } catch (error) {}
    }
    if (transportAbortListener && requestSignal && typeof requestSignal.removeEventListener === 'function') {
      try { requestSignal.removeEventListener('abort', transportAbortListener); } catch (error) {}
    }
  }
}

async function fetchUserScriptText(script, url, runtime = {}) {
  const result = await fetchUserScriptPayload(script, url, 'text', {}, runtime);
  validateUserScriptText(result.data);
  return result.data;
}

async function prepareUserScriptDependencies(script) {
  const requiredPromise = Promise.all(script.require.map(url => fetchUserScriptText(script, url)));
  const resourcePromise = Promise.all(script.resource.map(async value => {
    const entry = userScriptResourceEntry(script, value);
    if (!entry.name || !entry.url) return null;
    const result = await fetchUserScriptPayload(script, entry.url, 'arrayBuffer');
    return { name: entry.name, url: result.finalUrl || new URL(entry.url, location.href).href, bytes: result.bytes, text: userScriptDecodeBytes(result.bytes, result.contentType), contentType: result.contentType };
  }));
  const [required, resourceResults] = await Promise.all([requiredPromise, resourcePromise]);
  const nextResources = new Map();
  try {
    resourceResults.filter(Boolean).forEach(resource => {
      const blobURL = URL.createObjectURL(new Blob([resource.bytes], { type: resource.contentType || 'application/octet-stream' }));
      const previous = nextResources.get(resource.name);
      if (previous && previous.blobURL) try { URL.revokeObjectURL(previous.blobURL); } catch (error) {}
      nextResources.set(resource.name, { url: resource.url, text: resource.text, contentType: resource.contentType, blobURL });
    });
  } catch (error) {
    nextResources.forEach(resource => { if (resource.blobURL) try { URL.revokeObjectURL(resource.blobURL); } catch (revokeError) {} });
    throw error;
  }
  const previousResources = userScriptResources.get(script.id);
  if (previousResources) previousResources.forEach(resource => { if (resource && resource.blobURL) try { URL.revokeObjectURL(resource.blobURL); } catch (error) {} });
  userScriptResources.set(script.id, nextResources);
  return { required, resources: resourceResults.filter(Boolean) };
}
// USERSCRIPT_FETCH_TEST_END
function emitUserScriptNavigationChange(){const next=location.href;if(next===lastObservedURL)return;const oldURL=lastObservedURL;lastObservedURL=next;const event=new CustomEvent('urlchange',{detail:{url:next,oldURL}});window.dispatchEvent(event);if(typeof userScriptURLChangeHandler==='function')try{userScriptURLChangeHandler.call(window,event)}catch(error){addLog('error',[formatException(error,'window.onurlchange handler failed')])}userScriptAutoRunKeys=new Set([...userScriptAutoRunKeys].filter(key=>!key.endsWith('|'+oldURL)));userScripts.filter(script=>script.enabled&&script.runAt!=='context-menu'&&userScriptMatchesPage(script)).forEach(script=>scheduleAutomaticUserScript(script))}
function installUserScriptNavigationObserver(){if(userScriptNavigationInstalled)return;userScriptNavigationInstalled=true;lastObservedURL=location.href;userScriptNavigationOriginals={};['pushState','replaceState'].forEach(method=>{const original=history[method];userScriptNavigationOriginals[method]=original;history[method]=function(){const result=original.apply(this,arguments);emitUserScriptNavigationChange();return result}});window.addEventListener('popstate',emitUserScriptNavigationChange);window.addEventListener('hashchange',emitUserScriptNavigationChange)}
function uninstallUserScriptNavigationObserver(){if(!userScriptNavigationInstalled)return;const originals=userScriptNavigationOriginals||{};Object.keys(originals).forEach(method=>{try{history[method]=originals[method]}catch(e){}});window.removeEventListener('popstate',emitUserScriptNavigationChange);window.removeEventListener('hashchange',emitUserScriptNavigationChange);if(urlChangeSupportInstalled){try{if(userScriptURLChangePreviousDescriptor)Object.defineProperty(window,'onurlchange',userScriptURLChangePreviousDescriptor);else delete window.onurlchange}catch(e){}urlChangeSupportInstalled=false;userScriptURLChangeHandler=null;userScriptURLChangePreviousDescriptor=null}userScriptNavigationOriginals=null;userScriptNavigationInstalled=false}
function installUserScriptURLChangeSupport(){if(urlChangeSupportInstalled)return;urlChangeSupportInstalled=true;installUserScriptNavigationObserver();try{userScriptURLChangePreviousDescriptor=Object.getOwnPropertyDescriptor(window,'onurlchange')||null;Object.defineProperty(window,'onurlchange',{configurable:true,get:()=>userScriptURLChangeHandler,set:value=>{userScriptURLChangeHandler=typeof value==='function'?value:null}})}catch(e){}}
const SUPPORTED_USER_SCRIPT_GRANTS=['GM_getValue','GM_setValue','GM_deleteValue','GM_listValues','GM_getValues','GM_setValues','GM_deleteValues','GM_addValueChangeListener','GM_removeValueChangeListener','GM_addStyle','GM_addElement','GM_removeElement','GM_openInTab','GM_setClipboard','GM_notification','GM_log','GM_registerMenuCommand','GM_unregisterMenuCommand','GM_download','GM_xmlhttpRequest','GM_webRequest','GM_getResourceURL','GM_getTab','GM_saveTab','GM_getTabs','GM_getBrowserInfo','GM_cookie','GM_audio','GM_getResourceText','window.close','window.focus','GM_info','unsafeWindow','GM','GM.getValue','GM.setValue','GM.deleteValue','GM.listValues','GM.getValues','GM.setValues','GM.deleteValues','GM.addValueChangeListener','GM.removeValueChangeListener','GM.addStyle','GM.addElement','GM.removeElement','GM.openInTab','GM.setClipboard','GM.notification','GM.download','GM.xmlHttpRequest','GM.webRequest','GM.getResourceURL','GM.getResourceText','GM.getTab','window.onurlchange','GM.saveTab','GM.getTabs','GM.getBrowserInfo','GM.info','GM.cookie','GM.audio','window.close','window.focus'];
function unsupportedUserScriptGrants(script){return effectiveUserScriptGrants(script).filter(grant=>grant&&grant!=='none'&&!SUPPORTED_USER_SCRIPT_GRANTS.includes(grant))}
function setUserScriptRuntime(script,status,error){if(!script)return;const previous=userScriptRuntime.get(script.id)||{};userScriptRuntime.set(script.id,{status,startedAt:previous.startedAt||Date.now(),updatedAt:Date.now(),error:error?String(error.message||error):''});renderUserScriptRuntime()}
function clearUserScriptRuntime(script){if(!script)return;userScriptRuntime.delete(script.id);renderUserScriptRuntime()}
function cleanupUserScriptHooks(script){if(!script)return;userScriptCommands.delete(script.id);userScriptValueListeners.delete(script.id);userScriptAudioListeners.delete(script.id);userScriptWebRequestRules=userScriptWebRequestRules.filter(rule=>rule.scriptId!==script.id);const resources=userScriptResources.get(script.id);if(resources){resources.forEach(item=>{if(item&&item.blobURL)try{URL.revokeObjectURL(item.blobURL)}catch(e){}});userScriptResources.delete(script.id)}const styles=userScriptStyles.get(script.id);if(styles){styles.forEach(node=>{try{node.remove()}catch(e){}});userScriptStyles.delete(script.id)}const elements=userScriptElements.get(script.id);if(elements){elements.forEach(node=>{try{node.remove()}catch(e){}});userScriptElements.delete(script.id)}userScriptAutoRunKeys=new Set([...userScriptAutoRunKeys].filter(key=>!key.startsWith(script.id+'|')));renderUserScriptCommands()}
function disableUserScriptById(id){const script=userScripts.find(item=>item.id===id);if(!script)return;script.enabled=false;cleanupUserScriptHooks(script);setUserScriptRuntime(script,'disabled');writeUserScripts(userScripts);renderUserScriptList();addLog('info',[`Disabled running user script: ${script.name}`])}
function disableAllRunningUserScripts(){const ids=[...userScriptRuntime.entries()].filter(([,runtime])=>runtime.status==='starting'||runtime.status==='running').map(([id])=>id);ids.forEach(disableUserScriptById);if(ids.length)addLog('info',[`Disabled ${ids.length} running user script${ids.length===1?'':'s'}`])}
function renderUserScriptRuntime(){const list=$('#user-script-runtime-list');if(!list)return;list.innerHTML='';const running=userScripts.map(script=>({script,runtime:userScriptRuntime.get(script.id)})).filter(item=>item.runtime&&(item.runtime.status==='starting'||item.runtime.status==='running'||item.runtime.status==='failed'));if(!running.length){list.innerHTML='<div class="user-script-runtime-empty">No userscripts are currently running.</div>';return}running.forEach(({script,runtime})=>{const row=document.createElement('div');row.className='user-script-runtime-row';const nameWrap=document.createElement('div');nameWrap.style.cssText='flex:1;min-width:0;display:flex;flex-direction:column;gap:2px';const name=document.createElement('span');name.className='user-script-runtime-name';name.textContent=script.name;name.title=runtime.error||script.name;nameWrap.appendChild(name);if(runtime.error){const error=document.createElement('span');error.style.cssText='color:#e06b75;font-size:9px;line-height:1.25;white-space:normal;word-break:break-word';error.textContent=runtime.error;nameWrap.appendChild(error)}const status=document.createElement('span');status.className='user-script-runtime-status '+runtime.status;status.textContent=runtime.status==='starting'?'Starting':runtime.status==='failed'?'Failed':'Running';const disable=document.createElement('button');disable.className='mini';disable.type='button';disable.textContent='Disable';disable.dataset.userscriptRuntimeAction='disable';disable.dataset.userScriptId=script.id;row.append(nameWrap,status,disable);list.appendChild(row)})}
function renderUserScriptCommands(){const list=$('#user-script-commands'),script=selectedUserScript();if(!list)return;const commands=script&&userScriptCommands.get(script.id)?[...userScriptCommands.get(script.id).values()]:[];list.innerHTML=commands.length?`<div class="user-script-command-label">Menu commands</div>${commands.map(command=>`<button class="mini" data-userscript-command="${esc(command.id)}">${esc(command.name)}</button>`).join('')}`:''}
function webRequestList(value){if(Array.isArray(value))return value.flatMap(item=>typeof item==='string'?webRequestList(item):[item]);try{const parsed=typeof value==='string'?JSON.parse(value):value;return Array.isArray(parsed)?parsed:[parsed]}catch(e){return[]}}
function webRequestSelectorMatches(selector,url){if(typeof selector==='string')return userScriptPatternMatches(url,selector);const rule=selector&&typeof selector==='object'?selector:{},include=rule.include||rule.match,includes=Array.isArray(include)?include:include?[include]:[],excludes=Array.isArray(rule.exclude)?rule.exclude:rule.exclude?[rule.exclude]:[];return(!includes.length||includes.some(pattern=>userScriptPatternMatches(url,pattern)))&&!excludes.some(pattern=>userScriptPatternMatches(url,pattern))}
function registerUserScriptWebRequest(script,rules,callback){userScriptWebRequestRules=userScriptWebRequestRules.filter(rule=>rule.scriptId!==script.id);webRequestList(rules).filter(Boolean).forEach(rule=>userScriptWebRequestRules.push({scriptId:script.id,selector:rule.selector||rule.include||rule.match||'*',action:rule.action||'cancel',callback}));return true}
function applyUserScriptWebRequest(url,details={}){let currentUrl=String(url),cancel=false;const rules=[...networkRules.filter(rule=>rule.enabled).map(rule=>({scriptId:'manual',selector:rule.pattern,action:rule.action==='redirect'?{redirect:rule.redirect}:'cancel'})),...userScriptWebRequestRules];for(const rule of rules){if(!webRequestSelectorMatches(rule.selector,currentUrl))continue;let action=rule.action;if(typeof action==='string'&&action==='cancel')cancel=true;else if(action&&typeof action==='object'){if(action.cancel)cancel=true;const redirect=action.redirect;if(redirect){try{if(typeof redirect==='string')currentUrl=new URL(redirect,currentUrl).href;else if(redirect.url)currentUrl=new URL(redirect.url,currentUrl).href;else if(redirect.from)currentUrl=currentUrl.replace(new RegExp(redirect.from),redirect.to||'')}catch(e){}}}if(typeof rule.callback==='function')try{rule.callback(cancel?'cancel':'match',cancel?'Request cancelled':'Request matched',{url:currentUrl,originalUrl:url,method:details.method||'GET',type:details.type||'xhr'})}catch(error){addLog('error',[formatException(error,'User script webRequest callback failed')])}if(cancel)break}return{cancel,url:currentUrl}}
function renderNetworkRules(){const list=$('#network-rules-list'),cnt=$('#net-rules-count');if(cnt)cnt.textContent=networkRules.length;if(!list)return;if(!networkRules.length){list.innerHTML='<div class="user-script-runtime-empty">No persistent request rules for this site.</div>';return}list.innerHTML=networkRules.map(rule=>`<div class="user-script-runtime-row"><span class="user-script-runtime-name" title="${esc(rule.pattern)}">${esc(rule.pattern)}${rule.action==='redirect'?` → ${esc(rule.redirect)}`:''}</span><span class="user-script-runtime-status ${rule.enabled?'':'failed'}">${rule.enabled?(rule.action==='redirect'?'Redirect':'Blocked'):'Disabled'}</span><button class="mini" data-network-rule-action="toggle" data-network-rule-id="${esc(rule.id)}">${rule.enabled?'Disable':'Enable'}</button><button class="mini" data-network-rule-action="delete" data-network-rule-id="${esc(rule.id)}">Delete</button></div>`).join('')}
function addNetworkRule(){const patternInput=$('#network-rule-pattern'),actionInput=$('#network-rule-action'),targetInput=$('#network-rule-target'),pattern=String(patternInput&&patternInput.value||'').trim(),action=actionInput&&actionInput.value==='redirect'?'redirect':'block',redirect=String(targetInput&&targetInput.value||'').trim();if(!pattern){addLog('warn',['Enter a URL pattern for the network rule']);return}if(action==='redirect'){try{new URL(redirect,location.href)}catch(e){addLog('warn',['Enter a valid redirect URL']);return}}if(!confirm(`${action==='redirect'?'Redirect':'Block'} future requests matching ${pattern} on this site?`))return;networkRules.push({id:userScriptId(),pattern,action,redirect,enabled:true});writeNetworkRules();renderNetworkRules();if(patternInput)patternInput.value='';if(targetInput)targetInput.value='';addLog('success',[`Saved ${action} network rule for this site: ${pattern}`])}
function handleNetworkRuleAction(event){const button=event.target.closest('[data-network-rule-action]');if(!button)return;const action=button.dataset.networkRuleAction;if(action==='add'){addNetworkRule();return}const id=button.dataset.networkRuleId,rule=networkRules.find(item=>item.id===id);if(!rule)return;if(action==='toggle')rule.enabled=!rule.enabled;if(action==='delete')networkRules=networkRules.filter(item=>item.id!==id);writeNetworkRules();renderNetworkRules();addLog('info',[action==='delete'?'Removed network rule':`${rule.enabled?'Enabled':'Disabled'} network rule: ${rule.pattern}`])}
function showUserScriptNotification(text,title,onclick){let host=userNotificationRoot;if(!host||!host.isConnected){host=document.createElement('div');host.id='__ipad_devtools_user_notifications__';host.style.cssText='position:fixed;top:12px;right:12px;z-index:2147483646;display:flex;flex-direction:column;gap:8px;width:min(360px,calc(100vw - 24px));font:13px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;pointer-events:none';(document.body||document.documentElement).appendChild(host);userNotificationRoot=host}const card=document.createElement('div');card.style.cssText='position:relative;padding:10px 32px 10px 12px;background:#151a21;color:#e7ebf2;border:1px solid #7188ff;border-radius:6px;box-shadow:0 5px 18px #000b;pointer-events:auto;cursor:pointer;line-height:1.35';const heading=document.createElement('strong');heading.textContent=String(title||'User script');heading.style.display='block';const body=document.createElement('span');body.textContent=String(text||'');const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Close notification');close.style.cssText='position:absolute;top:4px;right:6px;border:0;background:transparent;color:#cbd5e1;font-size:18px;line-height:20px;cursor:pointer';close.addEventListener('click',event=>{event.stopPropagation();card.remove()});card.append(heading,body,close);card.addEventListener('click',event=>{if(event.target!==close&&typeof onclick==='function')try{onclick.call(card,event)}catch(error){addLog('error',[formatException(error,'User notification action failed')])}});host.appendChild(card);const timer=setTimeout(()=>card.remove(),8000);return{close(){clearTimeout(timer);card.remove()},get closed(){return!card.isConnected}}}
function createUserScriptXmlHttpRequest(script) {
  return details => {
    const request = details && typeof details === 'object' ? details : {};
    const finish = (type, payload) => {
      if (typeof request[type] !== 'function') return;
      try { request[type](payload); }
      catch (error) { addLog('error', [formatException(error, 'User script request callback failed')]); }
    };
    let target;
    try { target = new URL(request.url, location.href); }
    catch (error) {
      const payload = { error, readyState: 4 };
      finish('onerror', payload);
      finish('onloadend', payload);
      return { abort() {} };
    }
    if (!/^https?:$/.test(target.protocol)) {
      const payload = { error: new Error('GM_xmlhttpRequest supports only HTTP and HTTPS URLs.'), readyState: 4 };
      finish('onerror', payload);
      finish('onloadend', payload);
      return { abort() {} };
    }
    const crossOrigin = target.origin !== location.origin;
    if (crossOrigin && !userScriptConnectAllowed(script, target.href)) {
      const payload = { error: new Error(`Cross-origin GM_xmlhttpRequest blocked: add @connect ${target.hostname}.`), readyState: 4 };
      finish('onerror', payload);
      finish('onloadend', payload);
      return { abort() {} };
    }
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const method = String(request.method || 'GET').toUpperCase();
    const responseType = String(request.responseType || '').toLowerCase();
    const fetchType = responseType === 'blob' || responseType === 'arraybuffer' ? 'arrayBuffer' : 'text';
    const timeoutValue = Number(request.timeout);
    const timeoutMs = Number.isFinite(timeoutValue) && timeoutValue > 0 ? timeoutValue : USER_SCRIPT_FETCH_TIMEOUT_MS;
    const limitValue = Number(request.maxBytes);
    const maxBytes = Number.isFinite(limitValue) && limitValue > 0 ? Math.min(limitValue, 32 * 1024 * 1024) : USER_SCRIPT_FETCH_MAX_BYTES;
    let settled = false;
    let timeoutId = 0;
    const complete = (type, payload) => {
      if (settled) return false;
      settled = true;
      if (timeoutId) clearTimeout(timeoutId);
      finish(type, payload);
      finish('onloadend', payload);
      return true;
    };
    const abort = () => {
      if (settled) return;
      if (controller) try { controller.abort(); } catch (error) {}
      const payload = { readyState: 4, error: new Error('User script request aborted.') };
      finish('onreadystatechange', payload);
      complete('onabort', payload);
    };
    finish('onreadystatechange', { readyState: 1 });
    finish('onloadstart', { readyState: 1 });
    timeoutId = setTimeout(() => {
      if (controller) try { controller.abort(); } catch (error) {}
      const timeoutError = new Error(`User script request timed out after ${Math.ceil(timeoutMs / 1000)} seconds.`);
      timeoutError.name = 'TimeoutError';
      const payload = { readyState: 4, error: timeoutError };
      finish('onreadystatechange', payload);
      complete('ontimeout', payload);
    }, timeoutMs);
    fetchUserScriptPayload(script, target.href, fetchType, {
      method,
      headers: request.headers || {},
      body: request.data,
      credentials: crossOrigin || request.anonymous ? 'omit' : 'same-origin',
      redirect: request.redirect === 'error' || request.redirect === 'manual' ? request.redirect : 'follow',
      signal: controller && controller.signal,
      allowHttpErrors: true,
      ignoreIntegrity: true
    }, {
      timeoutMs,
      maxBytes,
      allowHttpErrors: true,
      proxyFirst: crossOrigin && target.protocol === 'https:'
    }).then(result => {
      if (settled) return;
      const text = typeof result.data === 'string' ? result.data : '';
      let response = result.data;
      if (responseType === 'blob') response = new Blob([result.bytes], { type: result.contentType || 'application/octet-stream' });
      else if (responseType === 'arraybuffer') response = result.bytes;
      else if (responseType === 'json') {
        try { response = JSON.parse(text || 'null'); }
        catch (error) { response = null; }
      }
      const payload = {
        readyState: 4,
        status: result.status,
        statusText: result.statusText,
        responseText: responseType === 'blob' || responseType === 'arraybuffer' ? '' : text,
        response,
        responseHeaders: result.responseHeaders || '',
        finalUrl: result.finalUrl || target.href,
        context: request.context
      };
      const total = Number((result.responseHeaders || '').match(/(?:^|\r?\n)content-length:\s*(\d+)/i)?.[1]) || result.bytes.byteLength;
      finish('onprogress', { loaded: result.bytes.byteLength, total, lengthComputable: total > 0 });
      finish('onreadystatechange', payload);
      complete('onload', payload);
    }).catch(error => {
      if (settled) return;
      const payload = { error, readyState: 4 };
      finish('onreadystatechange', payload);
      if (error && error.name === 'TimeoutError') complete('ontimeout', payload);
      else if (error && error.name === 'AbortError') complete('onabort', payload);
      else complete('onerror', payload);
    });
    return { abort };
  };
}

function createUserScriptApi(script){const values=script.values&&typeof script.values==='object'&&!Array.isArray(script.values)?script.values:(script.values={}),persist=()=>{const index=userScripts.findIndex(item=>item.id===script.id);if(index>=0){userScripts[index]=script;writeUserScripts(userScripts)}},runtime=()=>{if(!userScriptValueListeners.has(script.id))userScriptValueListeners.set(script.id,new Map);if(!userScriptCommands.has(script.id))userScriptCommands.set(script.id,new Map);return{listeners:userScriptValueListeners.get(script.id),commands:userScriptCommands.get(script.id)}},getValue=(key,defaultValue)=>Object.prototype.hasOwnProperty.call(values,key)?values[key]:defaultValue,setValue=(key,value)=>{const oldValue=getValue(key);values[key]=value;persist();try{renderUserScriptStorage();renderUserScriptStorageBadge()}catch(e){}runtime().listeners.forEach(listener=>{if(listener.key===String(key))try{listener.callback(String(key),oldValue,value,!!listener.remote)}catch(error){addLog('error',[formatException(error,'User script value listener failed')])}});return value},deleteValue=key=>{const oldValue=getValue(key);delete values[key];persist();try{renderUserScriptStorage();renderUserScriptStorageBadge()}catch(e){}runtime().listeners.forEach(listener=>{if(listener.key===String(key))try{listener.callback(String(key),oldValue,undefined,false)}catch(error){addLog('error',[formatException(error,'User script value listener failed')])}})},listValues=()=>Object.keys(values),getValues=keysOrDefaults=>{if(Array.isArray(keysOrDefaults))return Object.fromEntries(keysOrDefaults.map(key=>[key,getValue(key)]));if(keysOrDefaults&&typeof keysOrDefaults==='object')return Object.fromEntries(Object.keys(keysOrDefaults).map(key=>[key,getValue(key,keysOrDefaults[key])]));return Object.fromEntries(Object.keys(values).map(key=>[key,values[key]]))},setValues=next=>{if(next&&typeof next==='object')Object.entries(next).forEach(([key,value])=>setValue(key,value));return next},deleteValues=keys=>{(Array.isArray(keys)?keys:[keys]).filter(key=>key!==undefined).forEach(deleteValue);return true},addValueChangeListener=(key,callback)=>{if(typeof callback!=='function')return 0;const id=Date.now()+Math.random(),state=runtime();state.listeners.set(id,{key:String(key),callback,remote:false});return id},removeValueChangeListener=id=>runtime().listeners.delete(id),addStyle=css=>{const styleNode=document.createElement('style');styleNode.textContent=String(css||'');styleNode.setAttribute('data-ipad-userscript',script.id);(document.head||document.documentElement).appendChild(styleNode);if(!userScriptStyles.has(script.id))userScriptStyles.set(script.id,new Set);userScriptStyles.get(script.id).add(styleNode);return styleNode},addElement=(parentOrTag,tagOrAttributes,maybeAttributes)=>{let parent=document.head||document.documentElement,tag,attributes;if(typeof parentOrTag==='string'){tag=parentOrTag;attributes=tagOrAttributes}else{parent=parentOrTag||parent;tag=tagOrAttributes;attributes=maybeAttributes}if(!tag)throw Error('GM_addElement requires a tag name');const element=document.createElement(String(tag));Object.entries(attributes||{}).forEach(([key,value])=>{if(key==='textContent'||key==='text')element.textContent=String(value);else if(key==='style'&&value&&typeof value==='object')Object.assign(element.style,value);else try{if(/^on[a-z]+$/i.test(key)&&typeof value==='function')element.addEventListener(key.slice(2),value);else if(key in element)element[key]=value;else element.setAttribute(key,String(value))}catch(e){element.setAttribute(key,String(value))}});parent.appendChild(element);if(!userScriptElements.has(script.id))userScriptElements.set(script.id,new Set);userScriptElements.get(script.id).add(element);return element},removeElement=element=>{if(element&&element.remove)element.remove();if(userScriptElements.has(script.id))userScriptElements.get(script.id).delete(element);return true},openInTab=url=>{const target=String(url??'');const copied=copyText(target);copied.then(()=>{addLog('success',['User script link URL copied to the clipboard']);showUserScriptNotification('The generated link URL was copied.','User-script link copied')}).catch(error=>{addLog('error',[formatException(error,'Copying user-script link failed')]);showUserScriptNotification('The generated link could not be copied.','User-script link copy failed')});return{close:()=>{},focus:()=>{},get closed(){return true}}},setClipboard=(value,type,callback)=>{const result=copyText(String(value??''));if(typeof callback==='function')result.then(()=>callback(true),()=>callback(false));return result},notify=(text,title,icon,onclick)=>{let options={};if(text&&typeof text==='object'){options=text;text=options.text||options.body||'';title=options.title;icon=options.image||options.icon;onclick=options.onclick}addLog('info',[`User script notification${title?` — ${title}`:''}: ${text}`]);if(typeof Notification==='function'&&Notification.permission==='granted'){try{const notification=new Notification(String(title||'User script'),{body:String(text||''),icon});if(typeof onclick==='function')notification.onclick=onclick;return notification}catch(e){}}return showUserScriptNotification(text,title,onclick)},log=(...args)=>addLog('log',args),registerMenuCommand=(name,callback,accessKey)=>{const id=userScriptId(),state=runtime();state.commands.set(id,{id,name:String(name),callback,accessKey:String(accessKey||''),scriptId:script.id});renderUserScriptCommands();try{renderUserScriptSettings()}catch(e){}return id},unregisterMenuCommand=id=>{const removed=runtime().commands.delete(id);renderUserScriptCommands();try{renderUserScriptSettings()}catch(e){}return removed},resourceURL=name=>{const cached=userScriptResourceMap(script).get(String(name));if(cached)return cached.blobURL||cached.url;const entry=script.resource.map(value=>userScriptResourceEntry(script,value)).find(value=>value.name===String(name));return entry?new URL(entry.url,location.href).href:''},resourceText=name=>{const cached=userScriptResourceMap(script).get(String(name));return cached?cached.text:''},resourceTextAsync=name=>{const cached=userScriptResourceMap(script).get(String(name));if(cached)return Promise.resolve(cached.text);const entry=script.resource.map(value=>userScriptResourceEntry(script,value)).find(value=>value.name===String(name));if(!entry)return Promise.reject(new Error(`Resource not found: ${name}`));return fetchUserScriptPayload(script,entry.url,'arrayBuffer').then(result=>{const map=userScriptResourceMap(script),text=userScriptDecodeBytes(result.bytes,result.contentType);let blobURL='';try{blobURL=URL.createObjectURL(new Blob([result.bytes],{type:result.contentType||'application/octet-stream'}))}catch(error){}const previous=map.get(entry.name);if(previous&&previous.blobURL)try{URL.revokeObjectURL(previous.blobURL)}catch(error){}map.set(entry.name,{url:result.finalUrl||new URL(entry.url,location.href).href,text,contentType:result.contentType,blobURL});return text})},downloadFile=(details,name)=>{const options=typeof details==='string'?{url:details,name}:details||{},filename=name||options.name||'download',anchor=document.createElement('a');if(options.data!==undefined){anchor.href=URL.createObjectURL(new Blob([options.data],{type:options.type||'application/octet-stream'}));setTimeout(()=>URL.revokeObjectURL(anchor.href),1000)}else anchor.href=String(options.url||'');anchor.download=filename;anchor.rel='noopener';document.body.appendChild(anchor);try{anchor.click();if(typeof options.onload==='function')setTimeout(()=>options.onload({name:filename,url:anchor.href}),0)}catch(error){if(typeof options.onerror==='function')options.onerror({error:'not_succeeded',details:error})}setTimeout(()=>anchor.remove(),0);return{abort(){if(typeof options.onabort==='function')options.onabort({name:filename})}}},downloadPromise=(...args)=>{const handle=downloadFile(...args),promise=Promise.resolve(handle);promise.abort=()=>handle.abort();return promise},xmlHttpRequest=createUserScriptXmlHttpRequest(script),xmlHttpRequestPromise=details=>{let requestHandle;const promise=new Promise((resolve,reject)=>{const options=details&&typeof details==='object'?details:{},onload=options.onload,onerror=options.onerror,onabort=options.onabort;requestHandle=xmlHttpRequest(Object.assign({},options,{onload:response=>{if(typeof onload==='function')onload(response);resolve(response)},onerror:error=>{if(typeof onerror==='function')onerror(error);reject(error)},onabort:error=>{if(typeof onabort==='function')onabort(error);reject(error)}}))});promise.abort=()=>{if(requestHandle&&requestHandle.abort)requestHandle.abort()};return promise},webRequest=(rules,callback)=>{registerUserScriptWebRequest(script,rules,callback);addLog('info',[`Registered ${webRequestList(rules).length} page-side webRequest rule${webRequestList(rules).length===1?'':'s'} for ${script.name}`]);return true},cookieList=(details,callback)=>{const filter=details&&details.name,items=document.cookie.split(';').map(value=>value.trim()).filter(Boolean).map(value=>{const index=value.indexOf('=');return{name:index<0?value:value.slice(0,index),value:index<0?'':decodeURIComponent(value.slice(index+1)),domain:location.hostname,path:'/'}}).filter(item=>!filter||item.name===filter);if(typeof callback==='function')callback(items);return items},cookieSet=(details,callback)=>{const item=details||{},name=encodeURIComponent(item.name||''),value=encodeURIComponent(item.value||''),path=item.path||'/',expires=item.expirationDate?`; expires=${new Date(item.expirationDate*1000).toUTCString()}`:'';document.cookie=`${name}=${value}; path=${path}${expires}`;const result={name:item.name||'',value:item.value||'',domain:location.hostname,path};if(typeof callback==='function')callback(result);return result},cookieDelete=(details,callback)=>{const item=details||{};document.cookie=`${encodeURIComponent(item.name||'')}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${item.path||'/'}`;if(typeof callback==='function')callback(true);return true},audioState=()=>{const media=[...document.querySelectorAll('audio,video')];return{muted:media.length>0&&media.every(element=>element.muted),volume:media.length?media[0].volume:1,mediaCount:media.length}},audioNotify=state=>{const listeners=userScriptAudioListeners.get(script.id)||[];listeners.forEach(callback=>{try{callback(state)}catch(error){addLog('error',[formatException(error,'User script audio listener failed')])}})},audioSetMute=(details,callback)=>{const muted=typeof details==='boolean'?details:!!(details&&details.mute);document.querySelectorAll('audio,video').forEach(element=>{element.muted=muted});const state=audioState();audioNotify(state);if(typeof callback==='function')callback(state);return state},audioGetState=callback=>{const state=audioState();if(typeof callback==='function')callback(state);return state},audioAddListener=(listener,callback)=>{if(typeof listener!=='function')return 0;if(!userScriptAudioListeners.has(script.id))userScriptAudioListeners.set(script.id,[]);const id=Date.now()+Math.random(),items=userScriptAudioListeners.get(script.id);items.push(Object.assign(listener,{__id:id}));if(typeof callback==='function')callback(id);return id},audioRemoveListener=(listener,callback)=>{const items=userScriptAudioListeners.get(script.id)||[],index=items.findIndex(item=>item===listener||item.__id===listener);if(index>=0)items.splice(index,1);if(typeof callback==='function')callback(index>=0);return index>=0},getTab=callback=>{const tab=userScriptTabs.get(script.id)||{};if(typeof callback==='function')callback(tab);return tab},saveTab=tab=>{userScriptTabs.set(script.id,tab&&typeof tab==='object'?tab:{});return true},getTabs=callback=>{const tabs={[location.href]:userScriptTabs.get(script.id)||{}};if(typeof callback==='function')callback(tabs);return tabs},getBrowserInfo=()=>({browser:'Safari',version:navigator.userAgent}),info={script:{name:script.name,namespace:script.namespace,version:script.version,description:script.description,author:script.author||null,copyright:script.copyright||null,homepage:script.homepage||null,supportURL:script.supportURL||null,icon:script.icon||null,icon64:script.icon64||null,compatible:script.compatible,downloadURL:script.downloadURL||null,updateURL:script.updateURL||null,grant:script.grant,matches:script.match,includes:script.include,excludes:[...script.exclude,...script.excludeMatch],connects:script.connect,requires:script.require,resources:script.resource,'run-at':script.runAt,'run-in':script.runIn.length?script.runIn:null,noframes:script.noframes,unwrap:script.unwrap,sandbox:script.sandbox||null,antifeatures:script.antifeature,tags:script.tag,webRequest:script.webRequest},scriptMetaStr:script.code,scriptHandler:'iPad DevTools',version:'1.0',isIncognito:false,downloadMode:'native',sandboxMode:script.sandbox||script.injectInto,scriptUpdateURL:script.updateURL||null,scriptWillUpdate:false},api={GM_getValue:getValue,GM_setValue:setValue,GM_deleteValue:deleteValue,GM_listValues:listValues,GM_getValues:getValues,GM_setValues:setValues,GM_deleteValues:deleteValues,GM_addValueChangeListener:addValueChangeListener,GM_removeValueChangeListener:removeValueChangeListener,GM_addStyle:addStyle,GM_addElement:addElement,GM_removeElement:removeElement,GM_openInTab:openInTab,GM_setClipboard:setClipboard,GM_notification:notify,GM_log:log,GM_registerMenuCommand:registerMenuCommand,GM_unregisterMenuCommand:unregisterMenuCommand,GM_download:downloadFile,GM_xmlhttpRequest:xmlHttpRequest,GM_webRequest:webRequest,GM_getResourceURL:resourceURL,GM_getResourceText:resourceText,GM_getTab:getTab,GM_saveTab:saveTab,GM_getTabs:getTabs,GM_getBrowserInfo:getBrowserInfo,GM_cookie:{list:cookieList,set:cookieSet,delete:cookieDelete},GM_audio:{setMute:audioSetMute,getState:audioGetState,addStateChangeListener:audioAddListener,removeStateChangeListener:audioRemoveListener},GM_info:info,unsafeWindow:window};api.GM={getValue:(key,defaultValue)=>Promise.resolve(getValue(key,defaultValue)),setValue:(key,value)=>Promise.resolve(setValue(key,value)),deleteValue:key=>Promise.resolve(deleteValue(key)),listValues:()=>Promise.resolve(listValues()),getValues:keys=>Promise.resolve(getValues(keys)),setValues:values=>Promise.resolve(setValues(values)),deleteValues:keys=>Promise.resolve(deleteValues(keys)),addValueChangeListener:(key,callback)=>Promise.resolve(addValueChangeListener(key,callback)),removeValueChangeListener:id=>Promise.resolve(removeValueChangeListener(id)),addStyle:(css)=>Promise.resolve(addStyle(css)),addElement:(...args)=>Promise.resolve(addElement(...args)),removeElement:(element)=>Promise.resolve(removeElement(element)),openInTab:(url)=>Promise.resolve(openInTab(url)),setClipboard:(...args)=>setClipboard(...args),notification:(...args)=>Promise.resolve(notify(...args)),download:downloadPromise,xmlHttpRequest:xmlHttpRequestPromise,webRequest:webRequest,getResourceURL:(name)=>Promise.resolve(resourceURL(name)),getResourceText:(name)=>resourceTextAsync(name),getTab:(callback)=>Promise.resolve(getTab(callback)),saveTab:(tab)=>Promise.resolve(saveTab(tab)),getTabs:(callback)=>Promise.resolve(getTabs(callback)),getBrowserInfo:()=>Promise.resolve(getBrowserInfo()),info, cookie:{list:(details)=>Promise.resolve(cookieList(details)),set:(details)=>Promise.resolve(cookieSet(details)),delete:(details)=>Promise.resolve(cookieDelete(details))},audio:{setMute:(details)=>Promise.resolve(audioSetMute(details)),getState:()=>Promise.resolve(audioState()),addStateChangeListener:(listener)=>Promise.resolve(audioAddListener(listener)),removeStateChangeListener:(listener)=>Promise.resolve(audioRemoveListener(listener))},registerMenuCommand:(...args)=>Promise.resolve(registerMenuCommand(...args)),unregisterMenuCommand:(...args)=>Promise.resolve(unregisterMenuCommand(...args))};api.GM.xmlhttpRequest=api.GM.xmlHttpRequest;api.GM.info=info;const grants=new Set(effectiveUserScriptGrants(script).map(value=>String(value).trim())),implicitUnsafeWindow=/\bunsafeWindow\b/.test(String(script.code||'')),modernNames={GM_getValue:'GM.getValue',GM_setValue:'GM.setValue',GM_deleteValue:'GM.deleteValue',GM_listValues:'GM.listValues',GM_getValues:'GM.getValues',GM_setValues:'GM.setValues',GM_deleteValues:'GM.deleteValues',GM_addValueChangeListener:'GM.addValueChangeListener',GM_removeValueChangeListener:'GM.removeValueChangeListener',GM_addStyle:'GM.addStyle',GM_addElement:'GM.addElement',GM_removeElement:'GM.removeElement',GM_openInTab:'GM.openInTab',GM_setClipboard:'GM.setClipboard',GM_notification:'GM.notification',GM_download:'GM.download',GM_xmlhttpRequest:'GM.xmlHttpRequest',GM_webRequest:'GM.webRequest',GM_getResourceURL:'GM.getResourceURL',GM_getResourceText:'GM.getResourceText',GM_getTab:'GM.getTab',GM_saveTab:'GM.saveTab',GM_getTabs:'GM.getTabs',GM_getBrowserInfo:'GM.getBrowserInfo',GM_cookie:'GM.cookie',GM_audio:'GM.audio',GM_registerMenuCommand:'GM.registerMenuCommand',GM_unregisterMenuCommand:'GM.unregisterMenuCommand',GM_info:'GM.info'};const safeJSON={parse(text,reviver){if(typeof text==='string'){const trimmed=text.trim();if(!trimmed||trimmed==='undefined'||trimmed==='null')return null;try{return JSON.parse(trimmed,reviver)}catch(err){if(/unexpected eof|unexpected end/i.test(err&&err.message||'')){try{return JSON.parse(trimmed+'"',reviver)}catch(_){}try{return JSON.parse(trimmed+'}',reviver)}catch(__){}return null}throw err}}return JSON.parse(text,reviver)},stringify:JSON.stringify};const grantAllows=(legacy,modern)=>grants.has('GM')||grants.has(legacy)||grants.has(modern);const filtered={JSON:safeJSON};Object.keys(api).forEach(key=>{if(key==='GM'){if(!grants.has('GM')&&![...grants].some(grant=>grant.startsWith('GM.')))return;const gm={};Object.keys(api.GM).forEach(method=>{if(grants.has('GM')||grants.has(`GM.${method}`))gm[method]=api.GM[method]});if(Object.keys(gm).length)filtered.GM=gm;return}const modern=modernNames[key];if(key==='unsafeWindow'&&(grants.has('unsafeWindow')||implicitUnsafeWindow||grants.has('GM')))filtered[key]=api[key];else if(grantAllows(key,modern))filtered[key]=api[key]});return filtered}
function compileScriptRunner(names,code){const paramList=names?names.join(','):'',codeStr=String(code||'');try{return(0,eval)(`(function(${paramList}){\n${codeStr}\n})`)}catch(err){if(/unexpected (?:eof|token|end)|unterminated|illegal/i.test(err&&err.message||'')){let repaired=codeStr;if(repaired.includes('/*')&&!repaired.includes('*/'))repaired+='\n*/';const openBraces=(repaired.match(/\{/g)||[]).length,closeBraces=(repaired.match(/\}/g)||[]).length;if(openBraces>closeBraces)repaired+='\n'+'}'.repeat(openBraces-closeBraces);const openParens=(repaired.match(/\(/g)||[]).length,closeParens=(repaired.match(/\)/g)||[]).length;if(openParens>closeParens)repaired+='\n'+')'.repeat(openParens-closeParens);try{const fixed=(0,eval)(`(function(${paramList}){\n${repaired}\n})`);addLog('warn',['Repaired incomplete userscript tokens at end of file (unexpected EOF)']);return fixed}catch(_){}}throw err}}
try{if(typeof window==='object'&&window.JSON&&typeof window.JSON.parse==='function'&&!window.JSON.__safeWrapped){const _origJsonParse=window.JSON.parse;window.JSON.parse=function(text,reviver){if(text===undefined||text===null)return null;if(typeof text==='string'){const trimmed=text.trim();if(!trimmed||trimmed==='undefined'||trimmed==='null')return null;try{return _origJsonParse.call(window.JSON,trimmed,reviver)}catch(err){if(/unexpected (?:eof|end)|unterminated|json parse error/i.test(err&&err.message||'')){try{return _origJsonParse.call(window.JSON,trimmed+'"',reviver)}catch(_){}try{return _origJsonParse.call(window.JSON,trimmed+'}',reviver)}catch(__){}return null}return null}}return _origJsonParse.call(window.JSON,text,reviver)};window.JSON.__safeWrapped=true}}catch(e){}
function executeUserScript(script,dependencyCode){if(!script.enabled){setUserScriptRuntime(script,'disabled');return}const grants=effectiveUserScriptGrants(script),unwrap=effectiveUserScriptUnwrap(script),dependencies=Array.isArray(dependencyCode)?dependencyCode:dependencyCode?[dependencyCode]:[];if(grants.includes('window.onurlchange'))installUserScriptURLChangeSupport();const started=performance.now();let api,names,values;try{if(!(unwrap||grants.includes('none'))){api=createUserScriptApi(script);names=Object.keys(api);values=names.map(name=>api[name])}if(pageEvalUnavailable){executeUserScriptViaCSPFallback(script,dependencies,api,names||[]);setUserScriptRuntime(script,'running');setUserScriptActionStatus(`Completed ${script.name}.`,'success');addLog('success',[`User script completed through the CSP-safe page script fallback: ${script.name}`]);return}let result;if(unwrap){for(let index=0;index<dependencies.length;index++)compileScriptRunner([],dependencies[index])();result=compileScriptRunner([],script.code).call(window)}else if(grants.includes('none')){for(let index=0;index<dependencies.length;index++)compileScriptRunner([],dependencies[index])();result=compileScriptRunner([],script.code).call(window)}else{for(let index=0;index<dependencies.length;index++){const requiredRunner=compileScriptRunner(names,dependencies[index]);requiredRunner.apply(window,values||[])}const runner=compileScriptRunner(names,script.code);result=runner.apply(window,values||[])}setUserScriptRuntime(script,'running');if(result&&typeof result.then==='function')result.then(value=>{setUserScriptActionStatus(`Completed ${script.name}.`,'success');addLog('success',[`User script completed: ${script.name} (${Math.round(performance.now()-started)}ms)`,inspect(value)])},error=>{setUserScriptActionStatus(`Failed ${script.name}: ${error&&error.message||error}`,'error');setUserScriptRuntime(script,'failed',error);addLog('error',[formatException(error,`User script failed: ${script.name}`)])});else{setUserScriptActionStatus(`Completed ${script.name}.`,'success');addLog('success',[`User script completed: ${script.name} (${Math.round(performance.now()-started)}ms)`])}}catch(error){if(isExecutionPolicyError(error)){pageEvalUnavailable=true;try{executeUserScriptViaCSPFallback(script,dependencies,api,names||[]);executionAvailable=true;executionReason='';renderExecutionStatus();setUserScriptRuntime(script,'running');setUserScriptActionStatus(`Completed ${script.name}.`,'success');addLog('success',[`User script completed through the CSP-safe page script fallback: ${script.name}`]);return}catch(fallbackError){error=fallbackError;executionAvailable=false;executionReason=executionPolicyReason(fallbackError);renderExecutionStatus()}}setUserScriptActionStatus(`Failed ${script.name}: ${error&&error.message||error}`,'error');setUserScriptRuntime(script,'failed',error);addLog('error',[formatException(error,`User script failed: ${script.name}`)])}}
function runUserScript(script,automatic=false,force=false){if(!script){setUserScriptActionStatus('Select a userscript first.','error');return}setUserScriptActionStatus(`Starting ${script.name}…`);if(!settings.pageScripts||!executionAvailable){renderExecutionStatus();setUserScriptActionStatus(`Could not run ${script.name}: page script execution is unavailable.`,'error');addLog('warn',[`User script not run: JavaScript execution is unavailable (${script.name})`]);return}if(!script.enabled&&!automatic){setUserScriptActionStatus(`${script.name} is disabled.`,'error');addLog('warn',[`User script is disabled: ${script.name}`]);return}if(!userScriptMatchesPage(script)&&!force){setUserScriptActionStatus(`${script.name} does not match this page.`,'error');addLog('info',[`User script does not match this page: ${script.name}`]);return}if(force&&!userScriptMatchesPage(script)){setUserScriptActionStatus(`Running ${script.name} manually despite its match rules.`);addLog('warn',[`Running ${script.name} manually even though its match rules do not include this page`]);}setUserScriptRuntime(script,'starting');if(!script.grant.includes('unsafeWindow')&&/\bunsafeWindow\s*(?:[.\[]|[=;,)])/.test(String(script.code||'')))addLog('warn',[`${script.name}: implicit unsafeWindow compatibility enabled because the script uses unsafeWindow without declaring @grant unsafeWindow`]);cleanupUserScriptHooks(script);userScriptAutoRunKeys.add(script.id+'|'+location.href);if(script.webRequest.length)registerUserScriptWebRequest(script,script.webRequest);renderUserScriptCommands();const unsupported=unsupportedUserScriptGrants(script);if(unsupported.length)addLog('warn',[`${script.name}: unsupported grants will remain unavailable: ${unsupported.join(', ')}`]);if(script.require.length)addLog('info',[`${script.name}: preparing ${script.require.length} @require file${script.require.length===1?'':'s'}`]);if(script.resource.length)addLog('info',[`${script.name}: preparing ${script.resource.length} @resource entr${script.resource.length===1?'y':'ies'}`]);prepareUserScriptDependencies(script).then(dependencies=>executeUserScript(script,dependencies.required),error=>{setUserScriptActionStatus(`Failed ${script.name}: ${error&&error.message||error}`,'error');setUserScriptRuntime(script,'failed',error);addLog('error',[formatException(error,`User script dependencies failed: ${script.name}`)])})}
const VIRTUAL_KEY_ALIASES={shift:{key:'Shift',code:'ShiftLeft',keyCode:16},shiftleft:{key:'Shift',code:'ShiftLeft',keyCode:16},shiftright:{key:'Shift',code:'ShiftRight',keyCode:16},ctrl:{key:'Control',code:'ControlLeft',keyCode:17},control:{key:'Control',code:'ControlLeft',keyCode:17},ctrlleft:{key:'Control',code:'ControlLeft',keyCode:17},ctrlright:{key:'Control',code:'ControlRight',keyCode:17},alt:{key:'Alt',code:'AltLeft',keyCode:18},option:{key:'Alt',code:'AltLeft',keyCode:18},altleft:{key:'Alt',code:'AltLeft',keyCode:18},altright:{key:'Alt',code:'AltRight',keyCode:18},meta:{key:'Meta',code:'MetaLeft',keyCode:91},cmd:{key:'Meta',code:'MetaLeft',keyCode:91},command:{key:'Meta',code:'MetaLeft',keyCode:91},escape:{key:'Escape',code:'Escape',keyCode:27},esc:{key:'Escape',code:'Escape',keyCode:27},space:{key:' ',code:'Space',keyCode:32},enter:{key:'Enter',code:'Enter',keyCode:13},return:{key:'Enter',code:'Enter',keyCode:13},tab:{key:'Tab',code:'Tab',keyCode:9},backspace:{key:'Backspace',code:'Backspace',keyCode:8},delete:{key:'Delete',code:'Delete',keyCode:46},arrowup:{key:'ArrowUp',code:'ArrowUp',keyCode:38},arrowdown:{key:'ArrowDown',code:'ArrowDown',keyCode:40},arrowleft:{key:'ArrowLeft',code:'ArrowLeft',keyCode:37},arrowright:{key:'ArrowRight',code:'ArrowRight',keyCode:39},rightclick:{key:'__right_click__',code:'MouseRight',keyCode:3,label:'Right click',mouse:true},'right-click':{key:'__right_click__',code:'MouseRight',keyCode:3,label:'Right click',mouse:true},contextmenu:{key:'__right_click__',code:'MouseRight',keyCode:3,label:'Right click',mouse:true},mouse2:{key:'__right_click__',code:'MouseRight',keyCode:3,label:'Right click',mouse:true},button2:{key:'__right_click__',code:'MouseRight',keyCode:3,label:'Right click',mouse:true}};
const VIRTUAL_KEY_ORDER=['Shift','Control','Alt','Meta','Escape','Tab','Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','__right_click__'];
function virtualKeySpec(value){let raw=String(value||'').trim().replace(/^['"`]|['"`]$/g,'');if(!raw)return null;const lower=raw.toLowerCase(),alias=VIRTUAL_KEY_ALIASES[lower];if(alias)return{...alias,label:alias.label||(alias.key==='Control'?'Ctrl':alias.key===' '?'Space':alias.key)};if(/^key[a-z]$/i.test(raw)){const key=raw.slice(-1).toUpperCase();return{key,code:'Key'+key,keyCode:key.charCodeAt(0)+64,label:key}}if(/^digit[0-9]$/i.test(raw)){const key=raw.slice(-1);return{key,code:'Digit'+key,keyCode:48+Number(key),label:key}}if(/^f(?:[1-9]|1[0-2])$/i.test(raw)){const key=raw.toUpperCase();return{key,code:key,keyCode:111+Number(key.slice(1)),label:key}}if(/^arrow(?:up|down|left|right)$/i.test(raw)){const key=raw[0].toUpperCase()+raw.slice(1).toLowerCase();return{key,code:key,keyCode:VIRTUAL_KEY_ALIASES[key.toLowerCase()].keyCode,label:key}}if(raw.length===1){const key=raw.toUpperCase(),code=/[A-Z]/.test(key)?'Key'+key:/[0-9]/.test(key)?'Digit'+key:'';return{key,code,keyCode:key.charCodeAt(0),label:key}}return null}
function addVirtualKeyCandidate(found,value){String(value||'').split(/\s*(?:\+|,)\s*/).map(part=>part.trim()).filter(Boolean).forEach(part=>{const spec=virtualKeySpec(part);if(spec&&!found.has(spec.key))found.set(spec.key,spec)})}
function detectUserScriptKeyBinds(script){const code=String(script&&script.code||''),found=new Map;const keyboard=/keydown|keyup|keypress|KeyboardEvent|onkey(?:down|up|press)|Mousetrap|hotkey|keybind|shortcut/i,mouse=/contextmenu|oncontextmenu|mousedown|mouseup|pointerdown|pointerup|MouseEvent/i;if(!keyboard.test(code)&&!mouse.test(code)&&!(script&&script.keybind&&script.keybind.length))return[];(script&&script.keybind||[]).forEach(value=>addVirtualKeyCandidate(found,value));if(/\bshiftKey\b/i.test(code))addVirtualKeyCandidate(found,'Shift');if(/\bctrlKey\b/i.test(code))addVirtualKeyCandidate(found,'Control');if(/\baltKey\b/i.test(code))addVirtualKeyCandidate(found,'Alt');if(/\bmetaKey\b/i.test(code))addVirtualKeyCandidate(found,'Meta');const numeric=/\b(?:keyCode|which)\s*(?:===|==|!==|!=|:)\s*(\d{1,3})/gi;for(const match of code.matchAll(numeric)){const number=Number(match[1]),name={16:'Shift',17:'Control',18:'Alt',91:'Meta',13:'Enter',32:'Space',27:'Escape',9:'Tab',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'}[number];if(name)addVirtualKeyCandidate(found,name);else if(number>=65&&number<=90)addVirtualKeyCandidate(found,String.fromCharCode(number));else if(number>=48&&number<=57)addVirtualKeyCandidate(found,String(number-48))}const mouseSignal=/contextmenu|oncontextmenu|mousedown|mouseup|pointerdown|pointerup|MouseEvent/i;if(mouseSignal.test(code)&&(/contextmenu|oncontextmenu/i.test(code)||/\b(?:button|which|buttons)\b\s*(?:===|==|!==|!=|:)\s*[23]\b/i.test(code)||/\b(?:button|which|buttons)\b[^;\n]{0,40}(?:2|3)\b/i.test(code)))addVirtualKeyCandidate(found,'rightclick');const literal=/\b(?:key|code)\b\s*(?:===|==|!==|!=|:)\s*['"`]([^'"`]{1,24})['"`]/gi;for(const match of code.matchAll(literal))addVirtualKeyCandidate(found,match[1]);const binding=/\b(?:Mousetrap|hotkeys?|keybind|shortcut)\b[^;\n]{0,120}['"`]([^'"`]{1,60})['"`]/gi;for(const match of code.matchAll(binding))addVirtualKeyCandidate(found,match[1]);return[...found.values()].sort((a,b)=>{const ai=VIRTUAL_KEY_ORDER.indexOf(a.key),bi=VIRTUAL_KEY_ORDER.indexOf(b.key);return(ai<0?99:ai)-(bi<0?99:bi)||a.label.localeCompare(b.label)})}
function virtualKeyEventTarget(){const active=document.activeElement;if(active&&active!==document.body&&active!==document.documentElement&&active!==root&&!(virtualKeyRoot&&virtualKeyRoot.contains(active)))return active;return document.body||document.documentElement||document}
function dispatchVirtualKey(spec,type){const target=virtualKeyEventTarget();if(spec.mouse){const options={bubbles:true,cancelable:true,composed:true,button:2,buttons:type==='keyup'?0:2,clientX:Math.round(innerWidth/2),clientY:Math.round(innerHeight/2),view:window};if(type==='keydown')target.dispatchEvent(new MouseEvent('mousedown',options));else{target.dispatchEvent(new MouseEvent('mouseup',options));target.dispatchEvent(new MouseEvent('contextmenu',{...options,buttons:0}))}return}const held=new Set(virtualKeyStates.keys());if(type==='keyup')held.delete(spec.key);const event=new KeyboardEvent(type,{key:spec.key,code:spec.code,location:/Right$/.test(spec.code)?2:/Left$/.test(spec.code)?1:0,bubbles:true,cancelable:true,composed:true,repeat:false,shiftKey:held.has('Shift'),ctrlKey:held.has('Control'),altKey:held.has('Alt'),metaKey:held.has('Meta'),view:window});try{Object.defineProperty(event,'keyCode',{value:spec.keyCode});Object.defineProperty(event,'which',{value:spec.keyCode})}catch(e){}target.dispatchEvent(event)}
function releaseAllVirtualKeys(){[...virtualKeyStates.values()].forEach(state=>releaseVirtualKey(state));virtualKeyStates.clear()}
function pressVirtualKey(spec,button){if(virtualKeyStates.has(spec.key))return;virtualKeyStates.set(spec.key,{spec,button});button.classList.add('held');dispatchVirtualKey(spec,'keydown')}
function releaseVirtualKey(state){if(!state||!virtualKeyStates.has(state.spec.key))return;virtualKeyStates.delete(state.spec.key);state.button.classList.remove('held');dispatchVirtualKey(state.spec,'keyup')}
function virtualKeyDockPosition(){try{const value=JSON.parse(localStorage.getItem('__ipad_devtools_virtual_key_dock_position__')||'null');return value&&Number.isFinite(Number(value.left))&&Number.isFinite(Number(value.top))?{left:Number(value.left),top:Number(value.top)}:null}catch(e){return null}}
function clampVirtualKeyDock(){if(!virtualKeyRoot||!virtualKeyRoot.isConnected||!virtualKeyRoot.style.left)return;const width=virtualKeyRoot.offsetWidth,height=virtualKeyRoot.offsetHeight,maxLeft=Math.max(4,innerWidth-width-4),maxTop=Math.max(4,innerHeight-height-4),left=Math.max(4,Math.min(maxLeft,parseFloat(virtualKeyRoot.style.left)||0)),top=Math.max(4,Math.min(maxTop,parseFloat(virtualKeyRoot.style.top)||0));virtualKeyRoot.style.left=left+'px';virtualKeyRoot.style.top=top+'px'}
function saveVirtualKeyDockPosition(){if(!virtualKeyRoot)return;try{const rect=virtualKeyRoot.getBoundingClientRect();localStorage.setItem('__ipad_devtools_virtual_key_dock_position__',JSON.stringify({left:Math.round(rect.left),top:Math.round(rect.top)}))}catch(e){}}
function applyVirtualKeyDockPosition(){const position=virtualKeyDockPosition();if(!virtualKeyRoot)return;if(position){virtualKeyRoot.style.left=position.left+'px';virtualKeyRoot.style.top=position.top+'px';virtualKeyRoot.style.right='auto';virtualKeyRoot.style.bottom='auto'}setTimeout(clampVirtualKeyDock,0)}
function startVirtualKeyDockDrag(event,handle){if(!virtualKeyRoot)return;event.preventDefault();const rect=virtualKeyRoot.getBoundingClientRect();virtualKeyRoot.style.left=rect.left+'px';virtualKeyRoot.style.top=rect.top+'px';virtualKeyRoot.style.right='auto';virtualKeyRoot.style.bottom='auto';virtualKeyDrag={pointerId:event.pointerId,offsetX:event.clientX-rect.left,offsetY:event.clientY-rect.top};if(handle.setPointerCapture&&event.pointerId!==undefined)try{handle.setPointerCapture(event.pointerId)}catch(e){}}
function moveVirtualKeyDock(event){if(!virtualKeyDrag||event.pointerId!==virtualKeyDrag.pointerId||!virtualKeyRoot)return;event.preventDefault();const maxLeft=Math.max(4,innerWidth-virtualKeyRoot.offsetWidth-4),maxTop=Math.max(4,innerHeight-virtualKeyRoot.offsetHeight-4);virtualKeyRoot.style.left=Math.max(4,Math.min(maxLeft,event.clientX-virtualKeyDrag.offsetX))+'px';virtualKeyRoot.style.top=Math.max(4,Math.min(maxTop,event.clientY-virtualKeyDrag.offsetY))+'px'}
function endVirtualKeyDockDrag(event,handle){if(!virtualKeyDrag||event.pointerId!==virtualKeyDrag.pointerId)return;virtualKeyDrag=null;saveVirtualKeyDockPosition();if(handle.releasePointerCapture&&event.pointerId!==undefined)try{handle.releasePointerCapture(event.pointerId)}catch(e){}}
function ensureVirtualKeyRoot(){if(virtualKeyRoot&&virtualKeyRoot.isConnected)return virtualKeyRoot;const styleId='__ipad_devtools_virtual_key_style__';if(!document.getElementById(styleId)){const sheet=document.createElement('style');sheet.id=styleId;sheet.textContent='#__ipad_devtools_virtual_keys__{position:fixed;top:8px;right:8px;z-index:2147483646;max-width:calc(100vw - 16px);padding:3px;background:#11151bf2;color:#e7ebf2;border:1px solid #7188ff;border-radius:6px;box-shadow:0 5px 16px #000b;font:11px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;user-select:none;-webkit-user-select:none;touch-action:none}#__ipad_devtools_virtual_keys__[hidden]{display:none}#__ipad_devtools_virtual_keys__ .vk-drag{display:block;width:10px;height:26px;flex:0 0 10px;border-radius:3px;background:#28344d;cursor:move;touch-action:none}#__ipad_devtools_virtual_keys__ .vk-list{display:flex;gap:3px;flex-wrap:wrap;max-width:calc(100vw - 34px)}#__ipad_devtools_virtual_keys__ .vk-key{min-width:40px;min-height:32px;padding:4px 6px;border:1px solid #6e7fae;border-bottom:3px solid #4d5d87;border-radius:5px;background:#202837;color:#fff;touch-action:none;cursor:pointer;text-align:center;font:600 11px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}#__ipad_devtools_virtual_keys__ .vk-mouse{min-width:78px}#__ipad_devtools_virtual_keys__ .vk-key:active,#__ipad_devtools_virtual_keys__ .vk-key.held{transform:translateY(1px);border-bottom-width:2px;background:#7188ff}';(document.head||document.documentElement).appendChild(sheet)}virtualKeyRoot=document.createElement('div');virtualKeyRoot.id='__ipad_devtools_virtual_keys__';(document.body||document.documentElement).appendChild(virtualKeyRoot);applyVirtualKeyDockPosition();if(!virtualKeyRoot.__handlers){virtualKeyRoot.__handlers=true;window.addEventListener('blur',releaseAllVirtualKeys);window.addEventListener('pagehide',releaseAllVirtualKeys);window.addEventListener('resize',clampVirtualKeyDock);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')releaseAllVirtualKeys()})}return virtualKeyRoot}
function renderVirtualKeyHelpers(){if(!settings.virtualKeyHelpers){releaseAllVirtualKeys();if(virtualKeyRoot){virtualKeyRoot.remove();virtualKeyRoot=null}return}const detected=new Map;userScripts.filter(script=>script.enabled&&userScriptMatchesPage(script)).forEach(script=>detectUserScriptKeyBinds(script).forEach(spec=>{const item=detected.get(spec.key)||{spec,names:[]};if(!item.names.includes(script.name))item.names.push(script.name);detected.set(spec.key,item)}));if(!detected.size){if(virtualKeyRoot){virtualKeyRoot.remove();virtualKeyRoot=null}return}const host=ensureVirtualKeyRoot();releaseAllVirtualKeys();host.innerHTML='';const drag=document.createElement('span');drag.className='vk-drag';drag.setAttribute('role','button');drag.setAttribute('aria-label','Move user-script key dock');drag.addEventListener('pointerdown',event=>startVirtualKeyDockDrag(event,drag));drag.addEventListener('pointermove',moveVirtualKeyDock);drag.addEventListener('pointerup',event=>endVirtualKeyDockDrag(event,drag));drag.addEventListener('pointercancel',event=>endVirtualKeyDockDrag(event,drag));drag.addEventListener('lostpointercapture',event=>endVirtualKeyDockDrag(event,drag));host.appendChild(drag);const list=document.createElement('div');list.className='vk-list';host.appendChild(list);[...detected.values()].sort((a,b)=>{const ai=VIRTUAL_KEY_ORDER.indexOf(a.spec.key),bi=VIRTUAL_KEY_ORDER.indexOf(b.spec.key);return(ai<0?99:ai)-(bi<0?99:bi)}).forEach(({spec,names})=>{const button=document.createElement('button');button.type='button';button.className='vk-key'+(spec.mouse?' vk-mouse':'');button.setAttribute('aria-label',(spec.mouse?'Simulate ':'Press and hold ')+spec.label+' for '+names.join(', '));button.title=names.join(', ');button.textContent=spec.label;const press=e=>{e.preventDefault();if(button.setPointerCapture&&e.pointerId!==undefined)try{button.setPointerCapture(e.pointerId)}catch(error){}pressVirtualKey(spec,button)};const release=e=>{e.preventDefault();releaseVirtualKey(virtualKeyStates.get(spec.key))};button.addEventListener('pointerdown',press);button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',()=>releaseVirtualKey(virtualKeyStates.get(spec.key)));list.appendChild(button)});setTimeout(clampVirtualKeyDock,0)}

function scheduleAutomaticUserScript(script){const key=script.id+'|'+location.href;if(userScriptAutoRunKeys.has(key))return;userScriptAutoRunKeys.add(key);const run=()=>{if(script.enabled&&userScriptMatchesPage(script))runUserScript(script,true)},idle=()=>{if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:1000});else setTimeout(run,250)};const runAt=effectiveUserScriptRunAt(script);if(runAt==='document-start'){run();return}if(runAt==='document-body'){if(document.body){run();return}const observer=new MutationObserver(()=>{if(document.body){observer.disconnect();run()}});observer.observe(document.documentElement||document,{childList:true,subtree:true});return}if(runAt==='document-idle'){if(document.readyState==='complete')idle();else window.addEventListener('load',idle,{once:true});return}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else setTimeout(run,0)}
function runMatchingEnabledUserScripts(){renderVirtualKeyHelpers();userScripts.filter(script=>script.enabled&&effectiveUserScriptRunAt(script)!=='context-menu'&&userScriptMatchesPage(script)).forEach(scheduleAutomaticUserScript)}
function setUserScriptActionStatus(message,type=''){const status=$('#user-script-action-status');if(status){status.textContent=String(message||'');status.className='url-import-status'+(type?' '+type:'')}}
function switchUserScriptSubTab(tabName){userScriptSubTab=['all','editor','settings','storage'].includes(tabName)?tabName:'editor';shadow.querySelectorAll('.tab-sub[data-us-tab]').forEach(btn=>btn.classList.toggle('active',btn.dataset.usTab===userScriptSubTab));const ev=$('#us-view-editor'),sv=$('#us-view-settings'),tv=$('#us-view-storage'),av=$('#us-view-all');if(ev)ev.hidden=userScriptSubTab!=='editor';if(sv)sv.hidden=userScriptSubTab!=='settings';if(tv)tv.hidden=userScriptSubTab!=='storage';if(av)av.hidden=userScriptSubTab!=='all';if(userScriptSubTab==='settings')renderUserScriptSettings();if(userScriptSubTab==='storage')renderUserScriptStorage();if(userScriptSubTab==='all')renderAllScriptsView();renderUserScriptTabsBar()}
function renderUserScriptTabsBar(){const bar=$('#user-script-tabs-bar');if(!bar)return;const allActive=userScriptSubTab==='all';let html=`<button class="tab-sub ${allActive?'active':''}" data-us-tab="all" style="font-weight:700;">${ICONS.folder}<span>All Scripts (${userScripts.length})</span></button>`;userScripts.forEach(script=>{const isSelected=script.id===selectedUserScriptId&&!allActive;html+=`<button class="tab-sub ${isSelected?'active':''}" data-us-select-script="${esc(script.id)}" title="${esc(script.name)}"><span class="script-tab-dot" style="background:${script.enabled?'#3fb950':'#8d98a8'};"></span><span>${esc(script.name)}</span></button>`});html+=`<button class="tab-sub" data-userscript-action="new" style="margin-left:auto;color:#58a6ff;">+ New</button>`;bar.innerHTML=html}
function renderAllScriptsView(){const container=$('#us-view-all-list'),summary=$('#us-all-summary');if(summary){const enabledCount=userScripts.filter(s=>s.enabled).length;summary.textContent=`All installed userscripts (${userScripts.length} total, ${enabledCount} enabled)`}const globalUpdates=$('#us-global-update-mode');if(globalUpdates)globalUpdates.value=settings.userScriptAutoUpdates||'trusted-auto';const globalKeyHelper=$('#us-global-keyhelper');if(globalKeyHelper)globalKeyHelper.checked=!!settings.virtualKeyHelpers;const globalPageScripts=$('#us-global-pagescripts');if(globalPageScripts)globalPageScripts.checked=!!settings.pageScripts;if(!container)return;if(!userScripts.length){container.innerHTML='<div class="user-script-note" style="padding:16px;text-align:center;">No user scripts installed yet. Tap "+ New" or "Import" to get started.</div>';return}let html='';userScripts.forEach(script=>{const isMatching=userScriptMatchesPage(script),valCount=script.values&&typeof script.values==='object'?Object.keys(script.values).length:0,runAt=effectiveUserScriptRunAt(script),patterns=effectiveUserScriptMatches(script);html+=`<div class="user-script-card" data-script-id="${esc(script.id)}"><div class="user-script-card-header"><label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:600;font-size:12px;"><input type="checkbox" data-us-card-action="toggle-enable" data-script-id="${esc(script.id)}" ${script.enabled?'checked':''}><span>${esc(script.name)}</span></label><span class="user-script-state ${script.enabled?'':'disabled'}" style="margin-left:auto;">${script.enabled?'Enabled':'Disabled'}</span><span class="us-badge" style="background:${isMatching?'#238636':'#262b34'};color:#fff;">${isMatching?'Matches page':'No match'}</span></div><div class="user-script-card-meta"><span>v${esc(script.version||'1.0')}</span>${script.author?`<span>by ${esc(script.author)}</span>`:''}<span>Run-at: ${esc(runAt)}${script.runAtOverride?' (overridden)':''}</span><span>Match: ${esc(patterns.length?patterns.slice(0,2).join(', ')+(patterns.length>2?'…':''):'all')}</span></div><div class="user-script-card-actions"><button class="mini" data-us-card-action="settings" data-script-id="${esc(script.id)}">${ICONS.gear}<span>Settings</span></button><button class="mini" data-us-card-action="storage" data-script-id="${esc(script.id)}">${ICONS.storage}<span>Storage <span class="us-badge">${valCount}</span></button><button class="mini" data-us-card-action="editor" data-script-id="${esc(script.id)}">${ICONS.edit}<span>Edit</span></button><button class="mini" data-us-card-action="run" data-script-id="${esc(script.id)}" ${script.enabled?'':'disabled'}>${ICONS.play}<span>Run</span></button><button class="mini" data-us-card-action="delete" data-script-id="${esc(script.id)}" style="margin-left:auto;color:#f85149;">${ICONS.trash}<span>Delete</span></button></div></div>`});container.innerHTML=html}

function renderUserScriptSettings(){const script=selectedUserScript(),enabledBox=$('#us-setting-enabled'),runAtSelect=$('#us-setting-runat'),unwrapSelect=$('#us-setting-unwrap'),metaMatches=$('#us-meta-matches'),metaExcludes=$('#us-meta-excludes'),metaConnects=$('#us-meta-connects'),metaGrants=$('#us-meta-grants'),matchesBox=$('#us-setting-matches'),excludesBox=$('#us-setting-excludes'),connectsBox=$('#us-setting-connects'),grantsBox=$('#us-setting-grants'),commandsList=$('#us-settings-commands-list'),saveBtn=$('[data-userscript-settings-action="save"]'),resetBtn=$('[data-userscript-settings-action="reset"]');if(!script){[saveBtn,resetBtn].forEach(b=>{if(b)b.disabled=true});return}[saveBtn,resetBtn].forEach(b=>{if(b)b.disabled=false});if(enabledBox)enabledBox.checked=!!script.enabled;if(runAtSelect)runAtSelect.value=script.runAtOverride||'';if(unwrapSelect)unwrapSelect.value=script.unwrapOverride===true?'unwrap':script.unwrapOverride===false?'sandbox':'';const origMatches=[...script.match,...script.include];if(metaMatches)metaMatches.textContent=origMatches.length?origMatches.join(', '):'none (all URLs)';const origExcludes=[...script.exclude,...script.excludeMatch];if(metaExcludes)metaExcludes.textContent=origExcludes.length?origExcludes.join(', '):'none';if(metaConnects)metaConnects.textContent=script.connect.length?script.connect.join(', '):'none';if(metaGrants)metaGrants.textContent=script.grant.length?script.grant.join(', '):'none';if(matchesBox)matchesBox.value=(script.userMatches||[]).join('\n');if(excludesBox)excludesBox.value=(script.userExcludes||[]).join('\n');if(connectsBox)connectsBox.value=(script.userConnects||[]).join('\n');if(grantsBox)grantsBox.value=(script.userGrants||[]).join('\n');if(commandsList){const commands=userScriptCommands.get(script.id)?[...userScriptCommands.get(script.id).values()]:[];commandsList.innerHTML=commands.length?commands.map(cmd=>`<button class="mini" data-userscript-command="${esc(cmd.id)}">${esc(cmd.name)}</button>`).join(''):'<span class="empty-msg" style="padding:4px 0;font-size:11px;">No menu commands registered by this script yet.</span>'}}
function saveUserScriptSettings(){const script=selectedUserScript();if(!script)return;const enabledBox=$('#us-setting-enabled'),runAtSelect=$('#us-setting-runat'),unwrapSelect=$('#us-setting-unwrap'),matchesBox=$('#us-setting-matches'),excludesBox=$('#us-setting-excludes'),connectsBox=$('#us-setting-connects'),grantsBox=$('#us-setting-grants');if(enabledBox)script.enabled=enabledBox.checked;if(runAtSelect)script.runAtOverride=runAtSelect.value;if(unwrapSelect){const v=unwrapSelect.value;script.unwrapOverride=v==='unwrap'?true:v==='sandbox'?false:null}if(matchesBox)script.userMatches=matchesBox.value.split('\n').map(s=>s.trim()).filter(Boolean);if(excludesBox)script.userExcludes=excludesBox.value.split('\n').map(s=>s.trim()).filter(Boolean);if(connectsBox)script.userConnects=connectsBox.value.split('\n').map(s=>s.trim()).filter(Boolean);if(grantsBox)script.userGrants=grantsBox.value.split('\n').map(s=>s.trim()).filter(Boolean);writeUserScripts(userScripts);renderUserScriptList();renderUserScriptSettings();setUserScriptActionStatus(`Saved settings for ${script.name}.`,'success');addLog('success',[`User script settings saved: ${script.name}`])}
function resetUserScriptSettings(){const script=selectedUserScript();if(!script)return;script.runAtOverride='';script.unwrapOverride=null;script.userMatches=[];script.userExcludes=[];script.userConnects=[];script.userGrants=[];writeUserScripts(userScripts);renderUserScriptList();renderUserScriptSettings();setUserScriptActionStatus(`Reset settings to defaults for ${script.name}.`,'info');addLog('info',[`User script settings reset to defaults: ${script.name}`])}
function renderUserScriptStorageBadge(){const badge=$('#us-storage-badge'),script=selectedUserScript();if(!badge)return;const count=script&&script.values&&typeof script.values==='object'&&!Array.isArray(script.values)?Object.keys(script.values).length:0;badge.textContent=String(count)}
function renderUserScriptStorage(){const list=$('#us-storage-list'),script=selectedUserScript();if(!list)return;renderUserScriptStorageBadge();const addBtn=$('[data-userscript-storage-action="add"]'),clearBtn=$('[data-userscript-storage-action="clear"]'),exportBtn=$('[data-userscript-storage-action="export"]'),importBtn=$('[data-userscript-storage-action="import"]'),refreshBtn=$('[data-userscript-storage-action="refresh"]');[addBtn,clearBtn,exportBtn,importBtn,refreshBtn].forEach(b=>{if(b)b.disabled=!script});if(!script){list.innerHTML='<div class="empty-msg">Select a user script to inspect its storage.</div>';return}const values=script.values&&typeof script.values==='object'&&!Array.isArray(script.values)?script.values:(script.values={}),entries=Object.entries(values),q=(userScriptStorageSearch||'').trim().toLowerCase();if(clearBtn)clearBtn.disabled=!entries.length;if(exportBtn)exportBtn.disabled=!entries.length;const filtered=entries.filter(([k,v])=>{if(!q)return true;const strV=typeof v==='object'&&v!==null?JSON.stringify(v):String(v??'');return k.toLowerCase().includes(q)||strV.toLowerCase().includes(q)});if(!entries.length){list.innerHTML='<div class="empty-msg">No stored values for this user script.<br><span style="font-size:10px;color:#8d98a8;">Values saved via GM_setValue will appear here.</span></div>';return}if(!filtered.length){list.innerHTML=`<div class="empty-msg">No stored values matching “${esc(q)}”.</div>`;return}list.innerHTML=filtered.map(([k,v])=>{let type='string';if(v===null)type='null';else if(Array.isArray(v))type='object';else if(typeof v==='object')type='object';else if(typeof v==='boolean')type='boolean';else if(typeof v==='number')type='number';const displayVal=typeof v==='object'&&v!==null?JSON.stringify(v):String(v??'');return`<div class="us-storage-row"><span class="us-storage-key">${esc(k)}</span><span class="us-type-pill us-type-${type}">${type}</span><span class="us-storage-val" title="${esc(displayVal)}">${esc(displayVal)}</span><span class="row-actions"><button class="mini" data-us-storage-row-action="edit" data-key="${esc(k)}">Edit</button><button class="mini" data-us-storage-row-action="copy" data-key="${esc(k)}">Copy</button><button class="mini" data-us-storage-row-action="delete" data-key="${esc(k)}">Delete</button></span></div>`}).join('')}
function openUserScriptStorageModal(mode,key=''){const script=selectedUserScript();if(!script)return;const modal=$('#us-storage-editor'),title=$('#us-storage-editor-title'),keyInput=$('#us-storage-editor-key'),valInput=$('#us-storage-editor-value'),typeLabel=$('#us-storage-editor-type');if(!modal||!keyInput||!valInput)return;currentEditingStorageKey=mode==='edit'?key:null;if(mode==='edit'){title.textContent=`Edit value: ${key}`;keyInput.value=key;keyInput.disabled=true;const v=script.values[key];valInput.value=typeof v==='object'&&v!==null?JSON.stringify(v,null,2):String(v??'');if(typeLabel)typeLabel.textContent=typeof v==='object'?(Array.isArray(v)?'Array':'Object'):typeof v}else{title.textContent='Add stored value';keyInput.value='';keyInput.disabled=false;valInput.value='';if(typeLabel)typeLabel.textContent=''}modal.hidden=false;(mode==='edit'?valInput:keyInput).focus()}
function closeUserScriptStorageModal(){const modal=$('#us-storage-editor');if(modal)modal.hidden=true;currentEditingStorageKey=null}
function saveUserScriptStorageModal(){const script=selectedUserScript();if(!script)return;const keyInput=$('#us-storage-editor-key'),valInput=$('#us-storage-editor-value');if(!keyInput||!valInput)return;const key=(currentEditingStorageKey||keyInput.value).trim();if(!key){alert('Storage key cannot be empty');return}const rawText=valInput.value;let parsedValue;const trimmed=rawText.trim();if(trimmed.startsWith('{')||trimmed.startsWith('[')){try{parsedValue=JSON.parse(trimmed)}catch(e){parsedValue=rawText}}else if(trimmed==='true'){parsedValue=true}else if(trimmed==='false'){parsedValue=false}else if(trimmed==='null'){parsedValue=null}else if(!isNaN(Number(trimmed))&&trimmed!==''){parsedValue=Number(trimmed)}else{parsedValue=rawText}if(!script.values||typeof script.values!=='object')script.values={};script.values[key]=parsedValue;writeUserScripts(userScripts);closeUserScriptStorageModal();renderUserScriptStorage();addLog('success',[`Storage key saved for ${script.name}: ${key}`])}
function deleteUserScriptStorageKey(key){const script=selectedUserScript();if(!script||!script.values)return;if(!confirm(`Delete stored value for key “${key}”?`))return;delete script.values[key];writeUserScripts(userScripts);renderUserScriptStorage();addLog('info',[`Storage key deleted from ${script.name}: ${key}`])}
function clearAllUserScriptStorage(){const script=selectedUserScript();if(!script||!script.values)return;const count=Object.keys(script.values).length;if(!count){alert('Storage is already empty.');return}if(!confirm(`Clear all ${count} stored value${count===1?'':'s'} for “${script.name}”?`))return;script.values={};writeUserScripts(userScripts);renderUserScriptStorage();addLog('warn',[`Cleared all stored values for ${script.name}`])}
function exportUserScriptStorage(){const script=selectedUserScript();if(!script)return;const values=script.values||{},safeName=(script.name||'script').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'')||'script';download(`${safeName}-storage.json`,JSON.stringify(values,null,2),'application/json');addLog('success',[`Exported ${Object.keys(values).length} storage values for ${script.name}`])}
function importUserScriptStorageFile(file){const script=selectedUserScript();if(!script||!file)return;const reader=new FileReader;reader.onload=()=>{try{const data=JSON.parse(String(reader.result||'{}'));if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Imported JSON must be a key-value object');if(!script.values||typeof script.values!=='object')script.values={};Object.assign(script.values,data);writeUserScripts(userScripts);renderUserScriptStorage();addLog('success',[`Imported ${Object.keys(data).length} storage values for ${script.name}`])}catch(e){addLog('error',[formatException(e,'Storage import failed')])}};reader.readAsText(file)}
function formatUserScriptStorageEditorJSON(){const valInput=$('#us-storage-editor-value'),typeLabel=$('#us-storage-editor-type');if(!valInput)return;try{const parsed=JSON.parse(valInput.value);valInput.value=JSON.stringify(parsed,null,2);if(typeLabel)typeLabel.textContent=typeof parsed==='object'?(Array.isArray(parsed)?'Array':'Object'):typeof parsed}catch(e){alert('Invalid JSON: '+(e&&e.message||e))}}
function renderUserScriptEditor(){const script=selectedUserScript(),editor=$('#user-script-editor'),info=$('#user-script-info'),save=$('[data-userscript-action="save"]'),run=$('[data-userscript-action="run"]'),toggle=$('[data-userscript-action="toggle"]'),del=$('[data-userscript-action="delete"]'),exportButton=$('[data-userscript-action="export-selected"]'),updateButton=$('[data-userscript-action="check-update"]'),rollbackButton=$('[data-userscript-action="rollback"]');if(editor)editor.disabled=!script;if(script){if(editor&&editor.value!==script.code)editor.value=script.code;const patterns=effectiveUserScriptMatches(script),compat=[],runAt=effectiveUserScriptRunAt(script);if(runAt==='document-start'||runAt==='document-body')compat.push('@run-at is late because a bookmarklet runs after page injection');if(runAt==='context-menu')compat.push('context-menu scripts run manually');if(script.require.length)compat.push('@require depends on browser-permitted fetch');if(script.resource.length)compat.push('@resource depends on browser-permitted fetch');if(script.injectInto!=='page')compat.push(`@inject-into ${script.injectInto} is not isolated`);if(script.sandbox)compat.push(`@sandbox ${script.sandbox} is not isolated`);if(script.webRequest.length||effectiveUserScriptGrants(script).includes('GM_webRequest'))compat.push('@webRequest only affects future page-side fetch/XHR requests');if(effectiveUserScriptGrants(script).includes('GM_audio'))compat.push('GM_audio controls page media only');if(script.runIn.length)compat.push('@run-in is informational');const unwrap=effectiveUserScriptUnwrap(script);if(unwrap&&effectiveUserScriptGrants(script).some(grant=>grant&&grant!=='none'))compat.push('@unwrap runs in page context; privileged GM APIs are not injected');if(unsupportedUserScriptGrants(script).length)compat.push('some @grant APIs are unavailable');if(info)info.innerHTML=`<strong>${esc(script.name)}</strong> <span class="user-script-state">${script.enabled?'Enabled':'Disabled'}</span><br>Version ${esc(script.version)} · Namespace ${esc(script.namespace)}<br>${esc(script.description||'No description')}${script.author?`<br>Author: ${esc(script.author)}`:''}${script.homepage?`<br>Homepage: ${esc(script.homepage)}`:''}${script.supportURL?`<br>Support: ${esc(script.supportURL)}`:''}${script.antifeature.length?`<br>Antifeatures: ${esc(script.antifeature.join(', '))}`:''}<br>Run at: ${esc(runAt)}${script.runAtOverride?' (overridden)':''}${script.runIn.length?` · Run in: ${esc(script.runIn.join(', '))}`:''} · Current page: ${userScriptMatchesPage(script)?'matches':'does not match'}<br>Match rules: ${esc(patterns.length?patterns.join(', '):'all pages')}<br>Grants: ${esc(effectiveUserScriptGrants(script).join(', '))}<br>Connect: ${esc(effectiveUserScriptConnects(script).length?effectiveUserScriptConnects(script).join(', '):'none')}<br>Requires: ${esc(script.require.length?script.require.join(', '):'none')} · Resources: ${esc(script.resource.length?script.resource.join(', '):'none')}<br>Injection: ${unwrap?'@unwrap page context':'sandbox'}${compat.length?`<br><span class="user-script-warning">Compatibility notes: ${esc(compat.join('; '))}</span>`:''}`;if(toggle)toggle.textContent=script.enabled?'Disable':'Enable'}else{if(editor)editor.value='';if(info)info.textContent='Import a Tampermonkey .user.js file or create a new user script.';if(toggle)toggle.textContent='Enable'}[save,run,toggle,del,exportButton].forEach(button=>{if(button)button.disabled=!script});if(updateButton)updateButton.disabled=!script||!(script.updateURL||script.downloadURL);if(rollbackButton)rollbackButton.disabled=!script||!script.history.length;renderUserScriptCommands();renderUserScriptSettings();renderUserScriptStorage();renderUserScriptStorageBadge();switchUserScriptSubTab(userScriptSubTab)}
function renderUserScriptList(){const select=$('#user-script-select');if(!select)return;const current=selectedUserScriptId;select.innerHTML='<option value="">Choose a user script...</option>';userScripts.slice().sort((a,b)=>a.name.localeCompare(b.name)).forEach(script=>{const option=document.createElement('option');option.value=script.id;option.textContent=(script.enabled?'':'[Disabled] ')+script.name;select.appendChild(option)});selectedUserScriptId=userScripts.some(script=>script.id===current)?current:userScripts[0]?.id||'';select.value=selectedUserScriptId;renderUserScriptEditor();renderUserScriptRuntime();renderVirtualKeyHelpers();renderUserScriptTabsBar();if(userScriptSubTab==='all')renderAllScriptsView()}
function newUserScript(){const name=prompt('User script name:','New user script');if(name===null||!name.trim())return;const match=location.origin&&location.origin!=='null'?location.origin+'/*':'*://*/*',source=`// ==UserScript==\n// @name         ${name.trim()}\n// @namespace    ipad-devtools\n// @version      1.0.0\n// @description  Created in iPad DevTools\n// @match        ${match}\n// @grant        none\n// ==/UserScript==\n\n`;try{const script=parseUserScript(source,name.trim()+'.user.js');script.id=uniqueUserScriptId();userScripts.push(script);selectedUserScriptId=script.id;if(writeUserScripts(userScripts)){renderUserScriptList();switchTab('userscripts');addLog('success',[`User script created: ${script.name}`])}}catch(error){addLog('error',[formatException(error,'User script creation failed')])}}
function saveSelectedUserScript(){const current=selectedUserScript(),editor=$('#user-script-editor');if(!current||!editor)return;try{const next=parseUserScript(editor.value,current.name+'.user.js');next.id=current.id;next.enabled=current.enabled;next.values=current.values;next.history=current.history||[];next.userMatches=current.userMatches||[];next.userExcludes=current.userExcludes||[];next.userConnects=current.userConnects||[];next.userGrants=current.userGrants||[];next.runAtOverride=current.runAtOverride||'';next.unwrapOverride=current.unwrapOverride;next.sandboxOverride=current.sandboxOverride||'';const index=userScripts.findIndex(script=>script.id===current.id);if(index<0)throw Error('The selected user script no longer exists');userScripts[index]=next;if(writeUserScripts(userScripts)){renderUserScriptList();addLog('success',[`User script saved: ${next.name}`])}}catch(error){addLog('error',[formatException(error,'User script save failed')])}}
function deleteSelectedUserScript(){const current=selectedUserScript();if(!current)return;if(!confirm(`Delete user script “${current.name}”?`))return;cleanupUserScriptHooks(current);userScriptRuntime.delete(current.id);userScripts=userScripts.filter(script=>script.id!==current.id);selectedUserScriptId='';if(writeUserScripts(userScripts)){renderUserScriptList();addLog('success',[`User script deleted: ${current.name}`])}}
function toggleSelectedUserScript(){const current=selectedUserScript();if(!current)return;current.enabled=!current.enabled;if(!current.enabled)cleanupUserScriptHooks(current);writeUserScripts(userScripts);renderUserScriptList();addLog('info',[`User script ${current.enabled?'enabled':'disabled'}: ${current.name}`])}
function exportSelectedUserScript(){const current=selectedUserScript();if(!current)return;const name=(current.name||'user-script').replace(/[^a-z0-9._-]+/gi,'-').replace(/^-+|-+$/g,'')||'user-script';download(name+'.user.js',current.code,'text/javascript');addLog('success',[`User script exported: ${current.name}`])}
function exportUserScripts(){download('ipad-devtools-userscripts-'+Date.now()+'.json',JSON.stringify({version:1,exportedAt:new Date().toISOString(),userScripts},null,2),'application/json');addLog('success',[`Exported ${userScripts.length} user script${userScripts.length===1?'':'s'}`])}
function compareUserScriptVersions(a,b){const left=String(a||'0').split(/[.\-_]/).map(part=>Number(part.replace(/[^0-9].*$/,''))||0),right=String(b||'0').split(/[.\-_]/).map(part=>Number(part.replace(/[^0-9].*$/,''))||0),length=Math.max(left.length,right.length);for(let index=0;index<length;index++){if((left[index]||0)!==(right[index]||0))return(left[index]||0)>(right[index]||0)?1:-1}return 0}
function userScriptHasExecutableBody(text){const source=String(text||''),header=source.match(/==UserScript==[\s\S]*?==\/UserScript==/),body=header?source.slice(header.index+header[0].length):source;return body.replace(/^\s*\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'').trim().length>0}
function installUserScriptUpdate(script,remote,automatic=false){const backup={...script,history:[]};remote.id=script.id;remote.enabled=script.enabled;remote.values=script.values;remote.history=[backup,...(script.history||[])].slice(0,5);remote.userMatches=script.userMatches||[];remote.userExcludes=script.userExcludes||[];remote.userConnects=script.userConnects||[];remote.userGrants=script.userGrants||[];remote.runAtOverride=script.runAtOverride||'';remote.unwrapOverride=script.unwrapOverride;remote.sandboxOverride=script.sandboxOverride||'';cleanupUserScriptHooks(script);userScriptRuntime.delete(script.id);const index=userScripts.findIndex(item=>item.id===script.id);if(index<0)return false;userScripts[index]=remote;writeUserScripts(userScripts);renderUserScriptList();addLog('success',[`${automatic?'Automatically ':''}updated ${remote.name} from ${script.version} to ${remote.version}; rollback copy saved`]);if(automatic&&remote.enabled&&userScriptMatchesPage(remote)&&remote.runAt!=='context-menu')scheduleAutomaticUserScript(remote);return true}
function rollbackSelectedUserScript(){const script=selectedUserScript(),backup=script&&script.history&&script.history[0];if(!script||!backup)return;if(!confirm(`Roll back ${script.name} from ${script.version} to ${backup.version||'the previous version'}?`))return;const restored=normalizeUserScript(backup,script.name+'.user.js');restored.id=script.id;restored.enabled=script.enabled;restored.values=script.values;restored.history=(script.history||[]).slice(1);restored.userMatches=script.userMatches||[];restored.userExcludes=script.userExcludes||[];restored.userConnects=script.userConnects||[];restored.userGrants=script.userGrants||[];restored.runAtOverride=script.runAtOverride||'';restored.unwrapOverride=script.unwrapOverride;restored.sandboxOverride=script.sandboxOverride||'';cleanupUserScriptHooks(script);const index=userScripts.findIndex(item=>item.id===script.id);if(index>=0){userScripts[index]=restored;writeUserScripts(userScripts);renderUserScriptList();addLog('success',[`Rolled back ${restored.name} to ${restored.version}`])}}
function checkUserScriptUpdate(script,automatic=false){if(!script)return Promise.resolve(false);const metadataURL=script.updateURL||script.downloadURL;if(!metadataURL){if(!automatic)addLog('info',[`No update URL for ${script.name}`]);return Promise.resolve(false)}addLog('info',[`Checking for updates: ${script.name}`]);return fetchUserScriptText(script,metadataURL).then(metadataText=>{const metadataScript=parseUserScript(metadataText,script.name+'.meta.js');if(metadataScript.name!==script.name||metadataScript.namespace!==script.namespace)throw Error(`Update identity mismatch: expected ${script.name} (${script.namespace}), received ${metadataScript.name} (${metadataScript.namespace})`);const comparison=compareUserScriptVersions(metadataScript.version,script.version);if(comparison<=0){addLog('success',[`${script.name} is up to date (${script.version})`]);return false}const trusted=automatic&&(metadataURL===script.updateURL||metadataURL===script.downloadURL);if(!trusted&&!confirm(`Update ${script.name} from ${script.version} to ${metadataScript.version}?`))return false;const installURL=script.downloadURL||metadataURL,loadFull=installURL===metadataURL&&userScriptHasExecutableBody(metadataText)?Promise.resolve(metadataText):fetchUserScriptText(script,installURL);return loadFull.then(fullText=>{const remote=parseUserScript(fullText,script.name+'.user.js');if(remote.name!==script.name||remote.namespace!==script.namespace)throw Error(`Update identity mismatch: expected ${script.name} (${script.namespace}), received ${remote.name} (${remote.namespace})`);if(!userScriptHasExecutableBody(fullText))throw Error(`Update for ${script.name} contains metadata but no executable userscript body`);if(compareUserScriptVersions(remote.version,script.version)<=0)throw Error(`Update body for ${script.name} does not contain the advertised newer version`);return installUserScriptUpdate(script,remote,automatic)})}).catch(error=>{addLog('error',[formatException(error,`Update check failed: ${script.name}`)]);return false})}
function checkSelectedUserScriptUpdate(){checkUserScriptUpdate(selectedUserScript())}
function checkAllUserScriptUpdates(){const candidates=userScripts.filter(script=>script.updateURL||script.downloadURL);if(!candidates.length){addLog('info',['No user scripts have an update URL']);return Promise.resolve([])}return Promise.all(candidates.map(script=>checkUserScriptUpdate(script,false)))}
function checkAutomaticUserScriptUpdates(){if(settings.userScriptAutoUpdates!=='trusted-auto')return Promise.resolve([]);const candidates=userScripts.filter(script=>script.enabled&&(script.updateURL||script.downloadURL));return Promise.all(candidates.map(script=>checkUserScriptUpdate(script,true)))}
function importUserScriptFile(file){if(!file)return;const reader=new FileReader;reader.onload=()=>{try{const text=String(reader.result||'');let payload=null;if(text.trim().startsWith('{')){try{payload=JSON.parse(text)}catch(e){payload=null}}const incoming=payload&&Array.isArray(payload.userScripts)?payload.userScripts:[parseUserScript(text,file.name||'Imported script.user.js')];if(!incoming.length)throw Error('No user scripts found');const imported=incoming.map((item,index)=>{const script=item&&item.code?normalizeUserScript(item,'Imported script '+(index+1)):parseUserScript(String(item),file.name||'Imported script.user.js');script.id=uniqueUserScriptId();return script});userScripts.push(...imported);selectedUserScriptId=imported[0].id;if(writeUserScripts(userScripts)){renderUserScriptList();switchTab('userscripts');addLog('success',[`Imported ${imported.length} Tampermonkey user script${imported.length===1?'':'s'}`])}}catch(error){addLog('error',[formatException(error,'User script import failed')])}};reader.readAsText(file)}
function setUserScriptURLStatus(message,type=''){const status=$('#user-script-url-status');if(status){status.textContent=message;status.className='url-import-status'+(type?' '+type:'')}}
function openUserScriptURLImport(){const form=$('#user-script-url-import'),input=$('#user-script-url-input');if(!form||!input)return;form.hidden=false;input.value='';setUserScriptURLStatus('Paste a CORS-readable raw text or .user.js URL.');input.focus()}
function closeUserScriptURLImport(){const form=$('#user-script-url-import');if(form)form.hidden=true;setUserScriptURLStatus('')}
function importUserScriptFromURL(urlValue){const input=$('#user-script-url-input'),form=$('#user-script-url-import'),importButton=$('[data-userscript-url-action="import"]');const requestedURL=String(urlValue||input&&input.value||'').trim();if(!requestedURL){setUserScriptURLStatus('Enter a URL first.','error');if(input)input.focus();return}if(importButton)importButton.disabled=true;setUserScriptURLStatus('Fetching script…');addLog('info',[`Fetching user script text: ${requestedURL}`]);fetchUserScriptText({connect:[]},requestedURL).then(text=>{const hasMetadata=/==UserScript==[\s\S]*==\/UserScript==/.test(text),script=parseUserScriptOrRaw(text,requestedURL);script.id=uniqueUserScriptId();const next=[...userScripts,script];if(!writeUserScripts(next))throw Error('The script was fetched but could not be saved to this site');userScripts=next;selectedUserScriptId=script.id;renderUserScriptList();setUserScriptURLStatus(`Imported ${script.name}.`,'success');switchTab('userscripts');addLog('success',[hasMetadata?`Imported user script from URL: ${script.name}`:`Imported raw text from URL as ${script.name}; generated a current-site @match and @grant none`]);setTimeout(closeUserScriptURLImport,700)}).catch(error=>{const message=String(error&&error.message||error);setUserScriptURLStatus(message,'error');addLog('error',[formatException(error,'User script URL import failed')])}).finally(()=>{if(importButton)importButton.disabled=false})}
function appendLogRecord(record){consoleLog.push(record);if(consoleLog.length>1000)consoleLog.shift();const list=$('#log-list');if(list){if(list.childElementCount>1000&&list.firstElementChild)list.firstElementChild.remove();list.appendChild(renderLogEntry(record,consoleLog.length-1));list.scrollTop=list.scrollHeight}}
function addLog(type,args){appendLogRecord({type,text:args.map(inspect).join(' '),time:new Date().toISOString()})}
function addResultLog(value,elapsed,asyncResult=false){appendLogRecord({type:'success',text:`Execution succeeded${asyncResult?' asynchronously':''} in ${elapsed}ms · result type: ${valueType(value)}`,detail:inspect(value),resultType:valueType(value),time:new Date().toISOString()})}
['log','warn','error','info','debug'].forEach(m=>{originalConsole[m]=console[m].bind(console);console[m]=function(){originalConsole[m](...arguments);addLog(m,[...arguments])}});
pageErrorHandler=e=>{if(inspectorClosed)return;const message=String(e.message||'Script error.');const source=e.filename?`\nSource: ${e.filename}:${e.lineno||'?'}:${e.colno||'?'}`:message==='Script error.'?'\nSafari did not expose the originating script or line.':'';addLog('error',[`Page error — ${e.error&&e.error.name||'Error'}: ${message}${source}`])};unhandledRejectionHandler=e=>{if(inspectorClosed)return;addLog('error',[formatException(e.reason,'Unhandled promise rejection')])};window.addEventListener('error',pageErrorHandler);window.addEventListener('unhandledrejection',unhandledRejectionHandler);
function frameIdentityForElement(element){if(!element||typeof element!=='object')return'frame-'+(++frameIdentityNext);let id=frameIdentityMap.get(element);if(!id){id='frame-'+(++frameIdentityNext);frameIdentityMap.set(element,id)}return id}
function getFrameContext(id){return frameContexts.find(context=>context.id===id)||null}
function getInspectorContext(){const context=getFrameContext(inspectorContextId);return context&&context.accessible?context:getFrameContext('main')}
function getConsoleContext(){const context=getFrameContext(consoleContextId);return context&&context.accessible?context:getFrameContext('main')}
function frameContextOptionLabel(context){if(context.id==='main')return document.title?`Main page · ${document.title}`:'Main page';return context.label+(context.title?'':' · '+context.url)}
function updateFrameSelectors(){const accessible=frameContexts.filter(context=>context.accessible),consoleSelect=$('#console-context-select'),inspectorSelect=$('#inspector-context-select'),networkSelect=$('#network-frame-filter');for(const select of [consoleSelect,inspectorSelect]){if(!select)continue;const wanted=select===consoleSelect?consoleContextId:inspectorContextId;select.innerHTML=accessible.map(context=>`<option value="${esc(context.id)}">${esc(frameContextOptionLabel(context))}</option>`).join('')||'<option value="main">Main page</option>';select.value=accessible.some(context=>context.id===wanted)?wanted:'main'}if(networkSelect){const wanted=networkFrameFilter,options=[{id:'all',label:'All frames'},...frameContexts.map(context=>({id:context.id,label:context.id==='main'?'Main page':context.label+(context.accessible?'':' · '+context.access.toLowerCase())}))];networkSelect.innerHTML=options.map(option=>`<option value="${esc(option.id)}">${esc(option.label)}</option>`).join('');networkFrameFilter=options.some(option=>option.id===wanted)?wanted:'all';networkSelect.value=networkFrameFilter}}
function frameCardMarkup(context){const main=context.id==='main',title=context.title||context.name||(main?'Main document':'Untitled frame'),accessClass=context.accessible?'':'inaccessible',loadingClass=!context.accessible&&context.access!=='Inaccessible'?'loading':'',dimensions=main?`${Math.round(Number(window.innerWidth)||0)} × ${Math.round(Number(window.innerHeight)||0)} px`:context.dimensions?`${context.dimensions.width} × ${context.dimensions.height} px`:'Unknown',access=context.accessible?'Accessible':context.access,warning=context.accessible?'':`This frame document cannot be inspected. ${context.reason||'The browser restricts document access.'}`,disabled=context.accessible?'':'disabled',url=context.url||'Unknown URL';return`<div class="frame-card${main?' frame-card-main':''}" style="--frame-depth:${context.depth||0};--frame-indent:${(context.depth||0)*14}px"><div class="frame-card-head"><span class="frame-card-title">${esc(main?'Main document':title)}</span><span class="frame-card-state ${accessClass} ${loadingClass}">${esc(access)}</span></div><div class="frame-card-details"><span><strong>Title:</strong> ${esc(context.title||'(no title)')}</span><span><strong>Dimensions:</strong> ${esc(dimensions)}</span><span><strong>Loading:</strong> ${esc(context.loading||'Unknown')}</span><span><strong>Parent:</strong> ${esc(context.parentId==='main'?'Main page':(getFrameContext(context.parentId)?.label||'Frame'))}</span></div><div class="frame-card-details"><span class="frame-card-url" title="${esc(url)}">${esc(url)}</span></div><div class="frame-card-actions"><button type="button" class="mini" data-frame-action="copy" data-frame-id="${esc(context.id)}">${ICONS.copy}<span>Copy URL</span></button><button type="button" class="mini" data-frame-action="open" data-frame-id="${esc(context.id)}" ${/^https?:/i.test(url)?'':'disabled'}>${ICONS.link}<span>Open</span></button><button type="button" class="mini" data-frame-action="inspect" data-frame-id="${esc(context.id)}" ${disabled}>${ICONS.inspect}<span>Inspect document</span></button>${main?'':'<button type="button" class="mini" data-frame-action="console" data-frame-id="'+esc(context.id)+'" '+disabled+'>'+ICONS.console+'<span>Use in Console</span></button>'}</div>${warning?`<div class="frame-card-warning">${esc(warning)}</div>`:''}</div>`}
function renderFrameList(){const list=$('#frames-list'),count=$('#frames-count');if(!list)return;const frames=frameContexts.filter(context=>context.id!=='main');if(count)count.textContent=`Main page and ${frames.length} frame${frames.length===1?'':'s'} · ${frames.filter(context=>context.accessible).length} accessible`;list.innerHTML=frameContexts.length?frameContexts.map(frameCardMarkup).join(''):'<div class="frame-empty">Frame information is not available in this document.</div>'}
function renderFrameContexts(){updateFrameSelectors();renderFrameList();if(activeTab==='network')renderNetwork()}
function clearFramePickerOverlays(){if(framePickerRefreshTimer){clearTimeout(framePickerRefreshTimer);framePickerRefreshTimer=0}for(const item of framePickerOverlays.values())if(item.button&&item.button.parentNode)item.button.parentNode.removeChild(item.button);framePickerOverlays.clear();if(framePickerLayer&&framePickerLayer.parentNode)framePickerLayer.parentNode.removeChild(framePickerLayer);framePickerLayer=null}
function handleFramePickerOverlay(event){const button=event.target.closest('[data-frame-picker-id]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();selectFrameElement(button.dataset.framePickerId)}
function syncFramePickerOverlays(){if(!pickerActive||pickerMode!=='frame'){clearFramePickerOverlays();return}const mount=getInspectorMountTarget()||document.documentElement||document.body;if(!framePickerLayer||!framePickerLayer.isConnected){clearFramePickerOverlays();framePickerLayer=document.createElement('div');framePickerLayer.setAttribute('data-ipad-devtools-frame-picker','');framePickerLayer.style.cssText='all:initial!important;position:fixed!important;top:0!important;right:0!important;bottom:0!important;left:0!important;z-index:2147483645!important;pointer-events:none!important;contain:strict!important';framePickerLayer.addEventListener('click',handleFramePickerOverlay,true);mount.appendChild(framePickerLayer)}else if(framePickerLayer.parentNode!==mount)mount.appendChild(framePickerLayer);const frames=frameContexts.filter(context=>context.element),desired=new Set(frames.map(context=>context.id));for(const[id,item]of framePickerOverlays){if(desired.has(id))continue;if(item.button&&item.button.parentNode)item.button.parentNode.removeChild(item.button);framePickerOverlays.delete(id)}for(const context of frames){let item=framePickerOverlays.get(context.id);if(!item){const button=document.createElement('button'),label=document.createElement('span');button.type='button';button.dataset.framePickerId=context.id;button.style.cssText='all:initial!important;position:fixed!important;box-sizing:border-box!important;display:flex!important;align-items:flex-start!important;justify-content:flex-start!important;overflow:hidden!important;touch-action:manipulation!important;cursor:crosshair!important;pointer-events:auto!important;background:rgba(99,122,255,.13)!important;border:2px dashed rgba(130,150,255,.98)!important;border-radius:3px!important';label.style.cssText='display:block!important;max-width:calc(100% - 8px)!important;margin:3px!important;padding:3px 6px!important;border-radius:4px!important;background:#111d!important;color:#fff!important;font:600 10px -apple-system,BlinkMacSystemFont,sans-serif!important;line-height:1.3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;pointer-events:none!important';button.appendChild(label);framePickerLayer.appendChild(button);item={button,label};framePickerOverlays.set(context.id,item)}const rect=elementRectInMainViewport(context.element),hidden=!rect||rect.width<1||rect.height<1;item.button.hidden=hidden;item.button.style.setProperty('display',hidden?'none':'flex','important');if(hidden)continue;const left=Math.round(rect.left),top=Math.round(rect.top),width=Math.max(1,Math.round(rect.width)),height=Math.max(1,Math.round(rect.height));item.button.style.setProperty('left',left+'px','important');item.button.style.setProperty('top',top+'px','important');item.button.style.setProperty('width',width+'px','important');item.button.style.setProperty('height',height+'px','important');item.button.style.setProperty('z-index',String(10+(Number(context.depth)||0)),'important');item.button.setAttribute('aria-label',`Select iframe element for ${context.label}`);item.button.title=context.label;const labelText=context.label||'Iframe';if(item.label.textContent!==labelText)item.label.textContent=labelText}}
function scheduleFramePickerOverlayRefresh(){if(!pickerActive||pickerMode!=='frame'||framePickerRefreshTimer)return;framePickerRefreshTimer=setTimeout(()=>{framePickerRefreshTimer=0;syncFramePickerOverlays()},30)}
function onlyFramePickerMutationRecords(records){const mutations=Array.from(records||[]);return !!framePickerLayer&&mutations.length>0&&mutations.every(record=>{const target=record&&record.target;try{return target===framePickerLayer||framePickerLayer.contains(target)}catch(error){return false}})}
function syncPickerDocuments(){if(!pickerActive||pickerMode!=='element'){for(const[doc,cursor]of pickerDocuments){try{doc.removeEventListener('click',pickPageElement,true);if(doc.documentElement&&doc.documentElement.style)doc.documentElement.style.cursor=cursor}catch(error){}}pickerDocuments.clear();if(pickerActive&&pickerMode==='frame')syncFramePickerOverlays();else clearFramePickerOverlays();return}clearFramePickerOverlays();const desired=new Set(frameContexts.filter(context=>context.accessible&&context.document).map(context=>context.document));for(const[doc,cursor]of pickerDocuments){if(desired.has(doc))continue;try{doc.removeEventListener('click',pickPageElement,true);if(doc.documentElement&&doc.documentElement.style)doc.documentElement.style.cursor=cursor}catch(error){}pickerDocuments.delete(doc)}for(const doc of desired){if(pickerDocuments.has(doc))continue;let cursor='';try{cursor=doc.documentElement&&doc.documentElement.style?doc.documentElement.style.cursor:'';if(doc.documentElement&&doc.documentElement.style)doc.documentElement.style.cursor='crosshair';doc.addEventListener('click',pickPageElement,true);pickerDocuments.set(doc,cursor)}catch(error){}}}
function syncFrameLoadListeners(){const desired=new Set;for(const context of frameContexts){if(!context.element)continue;desired.add(context.element);if(frameLoadListeners.has(context.element))continue;const handler=()=>scheduleFrameRefresh();try{context.element.addEventListener('load',handler);frameLoadListeners.set(context.element,handler)}catch(error){}}for(const[element,handler]of frameLoadListeners){if(desired.has(element))continue;try{element.removeEventListener('load',handler)}catch(error){}frameLoadListeners.delete(element)}}
function syncFrameObservers(){if(!frameMonitoring)return;const desired=new Set(frameContexts.filter(context=>context.accessible&&context.document).map(context=>context.document));for(const[doc,observer]of frameObservers){if(desired.has(doc))continue;try{observer.disconnect()}catch(error){}frameObservers.delete(doc)}if(typeof MutationObserver!=='function'){if(!frameRefreshInterval)frameRefreshInterval=setInterval(scheduleFrameRefresh,1500);return}for(const context of frameContexts){const doc=context.document;if(!context.accessible||!doc||frameObservers.has(doc))continue;try{const Observer=frameSafeRead(context.window,'MutationObserver',MutationObserver),observer=new Observer(records=>{if(!onlyFramePickerMutationRecords(records))scheduleFrameRefresh()}),target=doc.documentElement||doc;observer.observe(target,{childList:true,subtree:true,attributes:true,attributeFilter:['src','title','name','loading','sandbox']});frameObservers.set(doc,observer)}catch(error){}}}
function syncFrameResizeObservers(){const desired=new Set(frameContexts.filter(context=>context.element).map(context=>context.element));for(const[element,observer]of frameResizeObservers){if(desired.has(element))continue;try{observer.disconnect()}catch(error){}frameResizeObservers.delete(element)}if(typeof ResizeObserver!=='function')return;for(const element of desired){if(frameResizeObservers.has(element))continue;try{const observer=new ResizeObserver(()=>scheduleFrameRefresh());observer.observe(element);frameResizeObservers.set(element,observer)}catch(error){}}}
function syncFrameWindowListeners(){const desired=new Map(frameContexts.filter(context=>context.accessible&&context.window&&context.id!=='main').map(context=>[context.window,context]));for(const[frameWindow,item]of frameWindowListeners){const context=desired.get(frameWindow);if(context&&item.document===context.document)continue;const handler=item.handler||item;try{frameWindow.removeEventListener('scroll',handler,true);frameWindow.removeEventListener('resize',handler);frameWindow.removeEventListener('popstate',handler);frameWindow.removeEventListener('hashchange',handler)}catch(error){}frameWindowListeners.delete(frameWindow)}for(const[frameWindow,context]of desired){if(frameWindowListeners.has(frameWindow))continue;const handler=event=>{highlightElement(selectedEl);if(event&&['resize','popstate','hashchange'].includes(event.type))scheduleFrameRefresh();scheduleFramePickerOverlayRefresh()};try{frameWindow.addEventListener('scroll',handler,true);frameWindow.addEventListener('resize',handler);frameWindow.addEventListener('popstate',handler);frameWindow.addEventListener('hashchange',handler);frameWindowListeners.set(frameWindow,{handler,document:context.document})}catch(error){}}}
function restoreFrameConsoleHook(item){if(!item)return;for(const[method,record]of Object.entries(item.methods||{}))try{if(item.console[method]===record.wrapper)item.console[method]=record.original}catch(error){}}
function syncFrameConsoleHooks(){const desired=new Map(frameContexts.filter(context=>context.accessible&&context.window&&context.id!=='main').map(context=>[context.window,context]));for(const[frameWindow,item]of frameConsoleHooks){const context=desired.get(frameWindow),currentConsole=context&&frameSafeRead(frameWindow,'console',null);if(context&&currentConsole===item.console)continue;restoreFrameConsoleHook(item);frameConsoleHooks.delete(frameWindow)}for(const[frameWindow,context]of desired){if(frameConsoleHooks.has(frameWindow))continue;const frameConsole=frameSafeRead(frameWindow,'console',null);if(!frameConsole||frameConsole===console)continue;const methods={};for(const method of ['log','warn','error','info','debug'])try{const original=frameConsole[method];if(typeof original!=='function'||original===console[method])continue;const wrapper=function(){try{original.apply(frameConsole,arguments)}catch(error){}const label=frameContexts.find(item=>item.window===frameWindow)?.label||context.label;addLog(method,[`[${label}]`,...Array.from(arguments)])};frameConsole[method]=wrapper;if(frameConsole[method]===wrapper)methods[method]={original,wrapper}}catch(error){}if(Object.keys(methods).length)frameConsoleHooks.set(frameWindow,{console:frameConsole,methods})}}
function syncFrameErrorListeners(){const desired=new Map(frameContexts.filter(context=>context.accessible&&context.window&&context.id!=='main').map(context=>[context.window,context]));for(const[frameWindow,listeners]of frameErrorListeners){const context=desired.get(frameWindow);if(context&&listeners.document===context.document)continue;try{frameWindow.removeEventListener('error',listeners.error);frameWindow.removeEventListener('unhandledrejection',listeners.rejection)}catch(error){}frameErrorListeners.delete(frameWindow)}for(const[frameWindow,context]of desired){if(frameErrorListeners.has(frameWindow))continue;const label=()=>frameContexts.find(item=>item.window===frameWindow)?.label||context.label,error=event=>{const message=String(frameSafeRead(event,'message','Script error.'));const detail=frameSafeRead(event,'error',null);addLog('error',[detail?formatException(detail,`Frame error · ${label()}`):`Frame error · ${label()}: ${message}`])},rejection=event=>addLog('error',[formatException(frameSafeRead(event,'reason',undefined),`Unhandled rejection · ${label()}`)]);try{frameWindow.addEventListener('error',error);frameWindow.addEventListener('unhandledrejection',rejection);frameErrorListeners.set(frameWindow,{error,rejection,document:context.document})}catch(error){}}}
function syncFramePerformanceObservers(){if(!settings.networkCapture||!frameMonitoring){for(const item of framePerformanceObservers.values())try{item.observer.disconnect()}catch(error){}framePerformanceObservers.clear();return}const desired=new Map(frameContexts.filter(context=>context.accessible&&context.window&&context.document).map(context=>[context.id,context]));for(const[id,item]of framePerformanceObservers){const context=desired.get(id),timeOrigin=context&&frameSafeRead(frameSafeRead(context.window,'performance',null),'timeOrigin',0);if(context&&item.window===context.window&&item.document===context.document&&Number(item.timeOrigin)===Number(timeOrigin))continue;try{item.observer.disconnect()}catch(error){}framePerformanceObservers.delete(id)}for(const[id,context]of desired){if(framePerformanceObservers.has(id))continue;try{const perf=frameSafeRead(context.window,'performance',null),Observer=frameSafeRead(context.window,'PerformanceObserver',null)||window.PerformanceObserver;if(!perf||typeof Observer!=='function')continue;const observer=new Observer(list=>{const current=frameContexts.find(item=>item.id===id&&item.window===context.window&&item.document===context.document);if(current)importFramePerformanceEntries(list.getEntries(),current,perf)});try{observer.observe({type:'resource',buffered:true})}catch(error){try{observer.observe({entryTypes:['resource']})}catch(secondError){observer.disconnect();continue}}framePerformanceObservers.set(id,{observer,window:context.window,document:context.document,timeOrigin:frameSafeRead(perf,'timeOrigin',0)})}catch(error){}}}
function refreshFrameContexts(){let next=[];try{next=collectFrameContexts(document,window,frameIdentityForElement)}catch(error){next=[{id:'main',kind:'main',parentId:'',depth:0,path:'',label:'Main page',title:'',url:location.href,loading:'Unknown',access:'Accessible',accessible:true,document,window,element:null}]}const oldConsole=consoleContextId,oldInspector=inspectorContextId;frameContexts=next;for(const row of networkLog){if(row&&row.fromPerformance&&row.initiatorType)attributeFrameResourceTiming(row,next);const current=next.find(context=>context.id===(row&&row.frameId||'main'));if(current)row.frameLabel=current.id==='main'?'Main page':current.label}if(dynamicReplacement&&dynamicReplacement.document&&!frameContexts.some(context=>context.document===dynamicReplacement.document&&context.accessible)){stopDynamicElementReplacement();addLog('warn',['Dynamic replacement stopped because its observed document navigated or was removed.'])}if(!frameContexts.some(context=>context.id===consoleContextId&&context.accessible)){consoleContextId='main';if(oldConsole!=='main')addLog('warn',['Console context returned to Main page because the selected frame is no longer accessible.'])}if(!frameContexts.some(context=>context.id===inspectorContextId&&context.accessible)){inspectorContextId='main';selectedEl=null;if(oldInspector!=='main')clearHighlight()}else{const inspector=getInspectorContext();if(selectedEl&&(!selectedEl.isConnected||selectedEl.ownerDocument!==inspector.document)){selectedEl=null;clearHighlight()}}syncFrameLoadListeners();syncFrameObservers();syncFrameResizeObservers();syncFrameWindowListeners();syncFrameConsoleHooks();syncFrameErrorListeners();syncPickerDocuments();syncFramePerformanceObservers();renderFrameContexts();if(activeTab==='elements'){renderDom();updateElementTools()}if(activeTab==='styles')renderStyles()}
function scheduleFrameRefresh(){if(inspectorClosed||frameRefreshTimer)return;frameRefreshTimer=setTimeout(()=>{frameRefreshTimer=0;refreshFrameContexts()},60)}
function startFrameMonitoring(){if(inspectorClosed)return;frameMonitoring=true;refreshFrameContexts();syncFrameObservers();if(!frameURLWatchInterval)frameURLWatchInterval=setInterval(()=>{if(!frameMonitoring)return;const changed=frameContexts.some(context=>{const parent=frameContexts.find(item=>item.id===context.parentId),current=context.id==='main'?String(location.href):frameResolvedUrl(context.element,context.window,parent?.baseUrl||parent?.url||'');return current!==context.url});if(changed)scheduleFrameRefresh()},1000)}
function cleanupFrameMonitoring(){frameMonitoring=false;if(dynamicReplacementObserver)stopDynamicElementReplacement();if(frameRefreshTimer){clearTimeout(frameRefreshTimer);frameRefreshTimer=0}if(frameRefreshInterval){clearInterval(frameRefreshInterval);frameRefreshInterval=0}if(frameURLWatchInterval){clearInterval(frameURLWatchInterval);frameURLWatchInterval=0}for(const observer of frameObservers.values())try{observer.disconnect()}catch(error){}frameObservers.clear();for(const[element,handler]of frameLoadListeners)try{element.removeEventListener('load',handler)}catch(error){}frameLoadListeners.clear();for(const observer of frameResizeObservers.values())try{observer.disconnect()}catch(error){}frameResizeObservers.clear();for(const[frameWindow,item]of frameWindowListeners){const handler=item.handler||item;try{frameWindow.removeEventListener('scroll',handler,true);frameWindow.removeEventListener('resize',handler);frameWindow.removeEventListener('popstate',handler);frameWindow.removeEventListener('hashchange',handler)}catch(error){}}frameWindowListeners.clear();for(const item of frameConsoleHooks.values())restoreFrameConsoleHook(item);frameConsoleHooks.clear();for(const[frameWindow,listeners]of frameErrorListeners){try{frameWindow.removeEventListener('error',listeners.error);frameWindow.removeEventListener('unhandledrejection',listeners.rejection)}catch(error){}}frameErrorListeners.clear();for(const item of framePerformanceObservers.values())try{item.observer.disconnect()}catch(error){}framePerformanceObservers.clear();if(pickerActive)stopElementPicker();else syncPickerDocuments()}
function selectConsoleContext(id,logChange=true){const context=getFrameContext(id);if(!context||!context.accessible){consoleContextId='main';const select=$('#console-context-select');if(select)select.value='main';addLog('warn',['That frame is not accessible; the console remains in the Main page context.']);return false}consoleContextId=context.id;const select=$('#console-context-select');if(select)select.value=context.id;if(logChange)addLog('info',[`Console context: ${context.label}`]);return true}
function selectInspectorContext(id,selectRoot=true){const context=getFrameContext(id);if(!context||!context.accessible){inspectorContextId='main';addLog('warn',['That frame is not accessible; Elements remains on the Main page.']);return false}inspectorContextId=context.id;selectedEl=selectRoot?context.document.documentElement:null;const select=$('#inspector-context-select');if(select)select.value=context.id;renderDom();if(selectedEl){const entry=[...nodeMap.entries()].find(([,element])=>element===selectedEl),row=entry?$('#dom-tree [data-node-id="'+entry[0]+'"]'):null;if(row)row.classList.add('selected');highlightElement(selectedEl)}else clearHighlight();updateElementTools();if(activeTab==='styles')renderStyles();return true}
function inspectFrameDocument(id){if(!selectInspectorContext(id,true))return;switchTab('elements');addLog('success',[`Inspecting ${getInspectorContext().label}`])}
function openFrameURL(id){const context=getFrameContext(id);if(!context||!context.url)return;try{const url=new URL(context.url,location.href);if(url.protocol!=='http:'&&url.protocol!=='https:')throw Error('Only HTTP and HTTPS frame URLs can be opened in a new tab.');window.open(url.href,'_blank','noopener,noreferrer')}catch(error){addLog('warn',[`Frame URL was not opened: ${error.message||error}`])}}
function handleFrameAction(event){const button=event.target.closest('[data-frame-action]');if(!button)return;const context=getFrameContext(button.dataset.frameId);if(!context)return;const action=button.dataset.frameAction;if(action==='copy')copyText(context.url||'').then(()=>addLog('success',['Frame URL copied'])).catch(error=>addLog('error',[formatException(error,'Copy frame URL failed')]));else if(action==='open')openFrameURL(context.id);else if(action==='inspect')inspectFrameDocument(context.id);else if(action==='console'){selectConsoleContext(context.id);switchTab('console')}}
function importFramePerformanceEntries(entries,context,performanceObject){let rows=collectResourceTimingRows(entries,performanceObject,context,networkLog,formatBytes);rows.forEach(row=>attributeFrameResourceTiming(row,frameContexts));const candidateRows=networkLog.concat(rows);rows=rows.filter(row=>!hasMatchingFrameNavigation(row,candidateRows));if(context&&context.id!=='main'){try{const navigation=(performanceObject.getEntriesByType('navigation')||[])[0],row=createFrameNavigationRow(navigation,performanceObject,context,networkLog.concat(rows),formatBytes);if(row)rows.push(row)}catch(error){}}if(rows.length){networkLog.push(...rows);networkLog.sort((a,b)=>a.start-b.start);if(activeTab==='network')renderNetwork()}}
function handleFramePageHide(){cleanupFrameMonitoring()}
function handleFramePageShow(event){if(event&&event.persisted&&!inspectorClosed)startFrameMonitoring()}
let frameRefreshInterval=0,frameURLWatchInterval=0;
const formatBytes=b=>{b=Number(b)||0;if(b<1024)return b+'B';if(b<1048576)return(b/1024).toFixed(1)+'KB';return(b/1048576).toFixed(1)+'MB'};
// FRAME_DISCOVERY_TEST_START
function frameSafeRead(target,key,fallback){try{const value=target&&target[key];return value===undefined||value===null?fallback:value}catch(error){return fallback}}
function frameReadAttribute(element,name){try{const value=element&&element.getAttribute&&element.getAttribute(name);return value==null?'':String(value)}catch(error){return''}}
function frameDimensions(element){let width=0,height=0;try{const rect=element.getBoundingClientRect&&element.getBoundingClientRect();if(rect){width=Number(rect.width)||0;height=Number(rect.height)||0}}catch(error){}if(!width)width=Number(frameSafeRead(element,'offsetWidth',0))||0;if(!height)height=Number(frameSafeRead(element,'offsetHeight',0))||0;return{width:Math.round(width),height:Math.round(height)}}
function frameDocumentAccess(frameWindow){if(!frameWindow)return{document:null,accessible:false,state:'Waiting for browsing context',reason:'The frame has not created a browsing context yet.'};try{const frameDocument=frameWindow.document;if(!frameDocument)return{document:null,accessible:false,state:'Loading',reason:'The frame document is not available yet.'};if(!frameDocument.documentElement)return{document:null,accessible:false,state:'Loading',reason:'The frame document has not finished creating its root element.'};const readyState=String(frameSafeRead(frameDocument,'readyState',''));return{document:frameDocument,accessible:true,state:readyState==='loading'?'Loading':readyState==='interactive'?'Interactive':'Complete',reason:''}}catch(error){return{document:null,accessible:false,state:'Inaccessible',reason:'Document access is blocked by the browser same-origin policy or frame sandbox.'}}}
function frameResolvedUrl(frame,frameWindow,baseUrl=''){let href='';try{href=String(frameWindow&&frameWindow.location&&frameWindow.location.href||'')}catch(error){}if(href&&href!=='about:blank'&&href!=='about:srcdoc')return href;if(href==='about:srcdoc')return href;let src=frameReadAttribute(frame,'src');if(!src)src=String(frameSafeRead(frame,'src','')||'');if(src){try{return new URL(src,baseUrl||undefined).href}catch(error){return src}}return href||'about:blank'}
function collectFrameContexts(mainDocument,mainWindow,identityForFrame){const mainTitle=String(frameSafeRead(mainDocument,'title','')||'').trim(),mainUrl=String(frameSafeRead(frameWindowLocation(mainWindow),'href','')||''),mainBaseUrl=String(frameSafeRead(mainDocument,'baseURI',mainUrl)||mainUrl);const contexts=[{id:'main',kind:'main',parentId:'',depth:0,path:'',label:'Main page',title:mainTitle,url:mainUrl,baseUrl:mainBaseUrl,dimensions:null,loading:String(frameSafeRead(mainDocument,'readyState','unknown')||'unknown'),access:'Accessible',accessible:true,reason:'',window:mainWindow,document:mainDocument,element:null}];const seenDocuments=new Set;try{if(mainDocument)seenDocuments.add(mainDocument)}catch(error){}let ordinal=0;function visit(parentDocument,parentContext,depth){if(depth>=12||contexts.length>=200)return;let frames=[];try{frames=Array.from(parentDocument.querySelectorAll('iframe,frame')||[])}catch(error){return}for(let index=0;index<frames.length&&contexts.length<200;index++){const element=frames[index];ordinal++;let id='';try{id=identityForFrame?String(identityForFrame(element)):''}catch(error){}if(!id)id='frame-'+(parentContext.id==='main'?'':parentContext.id+'-')+(index+1);const childWindow=frameSafeRead(element,'contentWindow',null),access=frameDocumentAccess(childWindow),attributeTitle=frameReadAttribute(element,'title'),name=frameReadAttribute(element,'name'),title=attributeTitle||(access.document?String(frameSafeRead(access.document,'title','')||'').trim():'');const parentBaseUrl=String(frameSafeRead(parentDocument,'baseURI',parentContext.baseUrl||parentContext.url)||parentContext.baseUrl||parentContext.url||''),url=frameResolvedUrl(element,childWindow,parentBaseUrl),childBaseUrl=String(frameSafeRead(access.document,'baseURI',url)||url),shortName=title||name||`Frame ${ordinal}`,label=parentContext.id==='main'?shortName:`${parentContext.label} › ${shortName}`,dimensions=frameDimensions(element);let loading=access.accessible?access.state:access.state==='Inaccessible'?'Unknown · document access blocked':'Loading';const loadingMode=frameReadAttribute(element,'loading').toLowerCase();if(loadingMode==='lazy'&&access.state==='Loading')loading='Lazy · loading';else if(loadingMode==='lazy'&&!access.accessible)loading='Lazy · document state unavailable';const record={id,kind:'frame',parentId:parentContext.id,depth:depth+1,path:(parentContext.path?parentContext.path+'.':'')+(index+1),label,title,name,url,baseUrl:childBaseUrl,dimensions,width:dimensions.width,height:dimensions.height,loading,access:access.accessible?'Accessible':access.state==='Inaccessible'?'Inaccessible':'Waiting',accessible:access.accessible,reason:access.reason,window:childWindow,document:access.document,element};contexts.push(record);if(access.accessible&&!seenDocuments.has(access.document)){seenDocuments.add(access.document);visit(access.document,record,depth+1)}}}if(mainDocument)visit(mainDocument,contexts[0],0);return contexts}
function frameWindowLocation(frameWindow){return frameSafeRead(frameWindow,'location',null)}
const framePerformanceFallbackOrigins=new WeakMap;
function framePerformanceOrigin(performanceObject){let origin=Number(frameSafeRead(performanceObject,'timeOrigin',0));if(Number.isFinite(origin)&&origin>0)return origin;const timing=frameSafeRead(performanceObject,'timing',null),navigationStart=Number(frameSafeRead(timing,'navigationStart',0));if(Number.isFinite(navigationStart)&&navigationStart>0)return navigationStart;if(performanceObject&&(typeof performanceObject==='object'||typeof performanceObject==='function'))try{let fallback=framePerformanceFallbackOrigins.get(performanceObject);if(!fallback){fallback=Date.now();framePerformanceFallbackOrigins.set(performanceObject,fallback)}return fallback}catch(error){}return Date.now()}
function performanceEntrySize(entry){for(const key of ['transferSize','encodedBodySize','decodedBodySize']){let value;try{value=Number(entry&&entry[key])}catch(error){value=NaN}if(Number.isFinite(value)&&value>0)return value}return null}
function collectResourceTimingRows(entries,performanceObject,context,existingRows,formatResourceBytes,createId){const rows=[],frameId=context&&context.id||'main',frameLabel=context&&context.label||'Main page';const origin=framePerformanceOrigin(performanceObject);for(const entry of Array.from(entries||[])){let url='';try{url=String(entry&&entry.name||'')}catch(error){}if(!url||url.startsWith('blob:')||url.startsWith('data:'))continue;let relativeStart=Number(frameSafeRead(entry,'startTime',0));if(!Number.isFinite(relativeStart))relativeStart=0;const start=Math.round(origin+relativeStart),initiatorType=String(frameSafeRead(entry,'initiatorType','')||'');let duration=Number(frameSafeRead(entry,'duration',0));if(!Number.isFinite(duration))duration=0;const roundedDuration=Math.round(duration),allRows=(existingRows||[]).concat(rows);if(allRows.some(row=>{if(!row||row.url!==url||(row.initiatorFrameId||row.frameId||'main')!==frameId)return false;const delta=Math.abs((Number(row.start)||0)-start);return row.entryType==='navigation'&&row.type==='frame-navigation'&&(initiatorType==='iframe'||initiatorType==='frame')&&delta<500?true:row.fromPerformance?row.initiatorType===initiatorType&&delta<1&&Math.abs((Number(row.duration)||0)-roundedDuration)<1:delta<250}))continue;let type=initiatorType||'other';if(type==='iframe'||type==='frame')type='frame-navigation';else if(type==='xmlhttprequest')type='xhr';else if(type==='img')type='image';else if(type==='css')type='stylesheet';else if(type==='script')type='script';else if(type==='link'){if(/\.css(?:$|[?#])/i.test(url))type='stylesheet';else if(/\.js(?:$|[?#])/i.test(url))type='script';else type='link'}const sizeBytes=performanceEntrySize(entry);const id=createId?createId(entry,start,frameId):'perf_'+frameId+'_'+Math.round(relativeStart)+'_'+Math.random().toString(36).slice(2,6);rows.push({id,method:'—',url,status:'—',statusText:'HTTP status is not exposed by Performance Resource Timing.',type,size:sizeBytes===null?'—':formatResourceBytes(sizeBytes),bytes:sizeBytes,start,duration:roundedDuration,requestHeaders:{},responseHeaders:{},requestBody:'',preview:'Performance timing only. HTTP status, response headers, and response body are not exposed by this API.',fromPerformance:true,responseAvailable:false,frameId,frameLabel,initiatorType:String(frameSafeRead(entry,'initiatorType','')||''),initiatorFrameId:frameId,entryType:'resource',transferSize:sizeBytes})}return rows}
function frameContextForResourceTiming(entry,parentContext,contexts){if(!entry||!parentContext)return null;const initiator=String(frameSafeRead(entry,'initiatorType','')||'').toLowerCase();if(initiator!=='iframe'&&initiator!=='frame')return null;let resourceUrl=String(frameSafeRead(entry,'url',frameSafeRead(entry,'name',''))||'');if(!resourceUrl)return null;try{resourceUrl=new URL(resourceUrl,parentContext.baseUrl||parentContext.url||undefined).href}catch(error){}const matches=[];for(const child of Array.from(contexts||[])){if(!child||child.id==='main'||child.parentId!==parentContext.id)continue;let childUrl=String(child.url||'');if(!childUrl)continue;try{childUrl=new URL(childUrl,parentContext.baseUrl||parentContext.url||undefined).href}catch(error){}if(childUrl===resourceUrl)matches.push(child)}return matches.length===1?matches[0]:null}
function attributeFrameResourceTiming(row,contexts){if(!row||!row.fromPerformance)return null;const sourceId=row.initiatorFrameId||row.frameId||'main',parent=(contexts||[]).find(context=>context.id===sourceId),child=frameContextForResourceTiming(row,parent,contexts);if(!child)return null;row.frameId=child.id;row.frameLabel=child.label;row.type='frame-navigation';return child}
function hasMatchingFrameNavigation(row,rows){if(!row||row.entryType!=='resource'||row.type!=='frame-navigation')return false;return Array.from(rows||[]).some(other=>other&&other!==row&&other.entryType==='navigation'&&other.type==='frame-navigation'&&other.frameId===row.frameId&&other.url===row.url&&Math.abs((Number(other.start)||0)-(Number(row.start)||0))<500)}
function createFrameNavigationRow(entry,performanceObject,context,existingRows,formatResourceBytes){if(!context||context.id==='main'||!entry)return null;const origin=framePerformanceOrigin(performanceObject);const url=context.url||'';const id='frame_nav_'+String(context.id).replace(/[^\w-]/g,'_')+'_'+Math.round(origin);if((existingRows||[]).some(row=>row&&(row.id===id||row.entryType==='resource'&&row.type==='frame-navigation'&&row.frameId===context.id&&row.url===url&&Math.abs((Number(row.start)||0)-Math.round(origin))<500)))return null;const sizeBytes=performanceEntrySize(entry);let duration=Number(frameSafeRead(entry,'duration',0));if(!Number.isFinite(duration))duration=0;return{id,method:'—',url,status:'—',statusText:'Navigation timing does not expose an HTTP status.',type:'frame-navigation',size:sizeBytes===null?'—':formatResourceBytes(sizeBytes),bytes:sizeBytes,start:Math.round(origin),duration:Math.round(duration),requestHeaders:{},responseHeaders:{},requestBody:'',preview:'Iframe navigation timing only. HTTP status, response headers, and response body are not exposed by this API.',fromPerformance:true,responseAvailable:false,frameId:context.id,frameLabel:context.label,transferSize:sizeBytes,entryType:'navigation'}}
// FRAME_DISCOVERY_TEST_END
function restoreNetworkInterception(){try{if(networkOriginalXHR&&networkHookedXHR&&window.XMLHttpRequest===networkHookedXHR)window.XMLHttpRequest=networkOriginalXHR;if(networkOriginalFetch&&networkHookedFetch&&window.fetch===networkHookedFetch)window.fetch=networkOriginalFetch;if(networkOriginalWS&&networkHookedWS&&window.WebSocket===networkHookedWS)window.WebSocket=networkOriginalWS;if(networkOriginalBeacon&&networkHookedBeacon&&typeof navigator==='object'&&navigator.sendBeacon===networkHookedBeacon)navigator.sendBeacon=networkOriginalBeacon;if(networkPerformanceObserver){try{networkPerformanceObserver.disconnect()}catch(e){}networkPerformanceObserver=null}for(const item of framePerformanceObservers.values())try{item.observer.disconnect()}catch(e){}framePerformanceObservers.clear()}catch(e){}networkOriginalXHR=null;networkHookedXHR=null;networkOriginalFetch=null;networkHookedFetch=null;networkOriginalWS=null;networkHookedWS=null;networkOriginalBeacon=null;networkHookedBeacon=null}
function renderNetworkThrottled(){if(renderNetworkTimer)return;renderNetworkTimer=setTimeout(()=>{renderNetworkTimer=0;if(activeTab==='network')renderNetwork()},100)}
function importPerformanceResources(){if(!frameContexts.length)try{frameContexts=collectFrameContexts(document,window,frameIdentityForElement)}catch(error){}let changed=false;const contexts=frameContexts.length?frameContexts:[{id:'main',label:'Main page',window,document,accessible:true}];contexts.forEach(context=>{if(!context.accessible||!context.window)return;try{const perf=frameSafeRead(context.window,'performance',context.id==='main'?performance:null);if(!perf||typeof perf.getEntriesByType!=='function')return;const resources=perf.getEntriesByType('resource')||[],before=networkLog.length;importFramePerformanceEntries(resources,context,perf);if(networkLog.length>before)changed=true;if(context.id!=='main'){const navigation=(perf.getEntriesByType('navigation')||[])[0],row=createFrameNavigationRow(navigation,perf,context,networkLog,formatBytes);if(row){networkLog.push(row);changed=true}}}catch(error){}});if(changed){networkLog.sort((a,b)=>a.start-b.start);renderNetwork()}}
function interceptNetwork(){restoreNetworkInterception();try{const OrigXHR=window.XMLHttpRequest;if(typeof OrigXHR==='function'){const HookedXHR=function(){const xhr=new OrigXHR,row={id:'xhr_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),method:'GET',url:'?',status:'...',statusText:'',type:'xhr',frameId:'main',frameLabel:'Main page',size:'?',bytes:0,start:Date.now(),duration:0,requestHeaders:{},responseHeaders:{},preview:'',requestBody:''};networkLog.push(row);renderNetworkThrottled();try{const open=xhr.open;xhr.open=function(m,u,async,user,password){row.method=String(m||'GET').toUpperCase();try{row.url=new URL(u,location.href).href}catch(_){row.url=String(u||'')}const decision=applyUserScriptWebRequest(row.url,{method:row.method,type:'xhr'});if(decision.url!==row.url)row.url=decision.url;row.webRequestCancelled=decision.cancel;if(async===undefined)return open.call(xhr,row.method,decision.url);return open.call(xhr,row.method,decision.url,async,user,password)};const setHeader=xhr.setRequestHeader;xhr.setRequestHeader=function(k,v){row.requestHeaders[k]=String(v);return setHeader.call(xhr,k,v)};const send=xhr.send;xhr.send=function(body){row.requestBody=body==null?'':typeof body==='string'?body.slice(0,5000):body instanceof Blob?`[Blob ${body.size} B ${body.type}]`:body instanceof FormData?'[FormData]':body instanceof ArrayBuffer?`[ArrayBuffer ${body.byteLength} B]`:String(body).slice(0,5000);if(row.webRequestCancelled){row.status='CANCELLED';row.statusText='Blocked by rule';row.duration=Date.now()-row.start;renderNetworkThrottled();return}return send.call(xhr,body)};const finish=()=>{row.status=xhr.status||0;row.responseAvailable=Number(xhr.status)>0;row.statusText=xhr.statusText||'';row.duration=Date.now()-row.start;try{const cl=xhr.getResponseHeader&&xhr.getResponseHeader('content-length'),raw=xhr.getAllResponseHeaders&&xhr.getAllResponseHeaders();if(raw)raw.trim().split(/[\r\n]+/).forEach(line=>{const n=line.indexOf(':');if(n>0)row.responseHeaders[line.slice(0,n).trim()]=line.slice(n+1).trim()});if(xhr.responseType===''||xhr.responseType==='text'){row.preview=String(xhr.responseText||'').slice(0,10000);row.bytes=row.preview.length}else if(xhr.responseType==='json'){row.preview=JSON.stringify(xhr.response,null,2).slice(0,10000)}else if(xhr.responseType==='blob'){row.preview=`[Blob ${xhr.response.size} B ${xhr.response.type}]`;if(xhr.response.type&&xhr.response.type.startsWith('image/')&&typeof URL!=='undefined'&&URL.createObjectURL)row.responseBlobURL=URL.createObjectURL(xhr.response)}else if(xhr.responseType==='arraybuffer'){row.preview=`[ArrayBuffer ${xhr.response.byteLength} B]`}row.size=cl?formatBytes(Number(cl)):row.bytes?formatBytes(row.bytes):formatBytes(row.preview.length)}catch(e){row.size='?'}renderNetworkThrottled()};if(xhr.addEventListener){xhr.addEventListener('loadend',finish);xhr.addEventListener('error',()=>{row.status='ERR';row.statusText='Network Error';row.duration=Date.now()-row.start;renderNetworkThrottled()});xhr.addEventListener('timeout',()=>{row.status='TIMEOUT';row.statusText='Request Timed Out';row.duration=Date.now()-row.start;renderNetworkThrottled()});xhr.addEventListener('abort',()=>{row.status='ABORTED';row.statusText='Request Aborted';row.duration=Date.now()-row.start;renderNetworkThrottled()})}else xhr.onloadend=finish}catch(e){row.status='ERR';row.preview=String(e.message||e);renderNetworkThrottled()}return xhr};try{HookedXHR.prototype=OrigXHR.prototype;HookedXHR.UNSENT=OrigXHR.UNSENT;HookedXHR.OPENED=OrigXHR.OPENED;HookedXHR.HEADERS_RECEIVED=OrigXHR.HEADERS_RECEIVED;HookedXHR.LOADING=OrigXHR.LOADING;HookedXHR.DONE=OrigXHR.DONE;window.XMLHttpRequest=HookedXHR;networkOriginalXHR=OrigXHR;networkHookedXHR=HookedXHR}catch(e){addLog('warn',['Network capture unavailable in this restricted page — XHR left untouched'])}}else addLog('warn',['Network capture unavailable: XMLHttpRequest is restricted'])}catch(e){addLog('warn',['Network capture unavailable in this restricted page — '+(e.message||e)])}try{const origFetch=window.fetch;if(typeof origFetch==='function'){const hookedFetch=function(input,init){let reqUrl='',reqMethod='GET';if(typeof input==='string')reqUrl=input;else if(input instanceof URL)reqUrl=input.href;else if(input&&typeof input.url==='string'){reqUrl=input.url;reqMethod=input.method||'GET'}else reqUrl=String(input||'');if(init&&init.method)reqMethod=String(init.method).toUpperCase();let headers=init&&init.headers||input&&input.headers;const row={id:'fetch_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),method:reqMethod,url:reqUrl,status:'...',statusText:'',type:'fetch',frameId:'main',frameLabel:'Main page',size:'?',bytes:0,start:Date.now(),duration:0,requestHeaders:{},responseHeaders:{},preview:'',requestBody:''};if(init&&init.body!=null){row.requestBody=typeof init.body==='string'?init.body.slice(0,5000):init.body instanceof Blob?`[Blob ${init.body.size} B ${init.body.type}]`:init.body instanceof FormData?'[FormData]':init.body instanceof URLSearchParams?init.body.toString():init.body instanceof ArrayBuffer?`[ArrayBuffer ${init.body.byteLength} B]`:String(init.body).slice(0,5000)}const requestDecision=applyUserScriptWebRequest(row.url,{method:row.method,type:'fetch'});if(requestDecision.cancel){row.status='CANCELLED';row.statusText='Blocked by rule';row.duration=Date.now()-row.start;networkLog.push(row);renderNetworkThrottled();return Promise.reject(Error('Request cancelled by rule'))}const fetchTarget=requestDecision.url,originalFetchUrl=row.url;if(requestDecision.url!==row.url)row.url=requestDecision.url;try{if(headers&&headers.forEach)headers.forEach((v,k)=>row.requestHeaders[k]=v);else if(Array.isArray(headers))headers.forEach(([k,v])=>row.requestHeaders[k]=String(v));else if(headers)Object.entries(headers).forEach(([k,v])=>row.requestHeaders[k]=String(v))}catch(e){}networkLog.push(row);renderNetworkThrottled();let fetchInput=input,fetchInit=init;if(requestDecision.url!==originalFetchUrl){try{fetchInput=input instanceof Request?new Request(fetchTarget,input):fetchTarget}catch(e){fetchInput=fetchTarget;fetchInit=init}}return origFetch.call(this,fetchInput,fetchInit).then(r=>{row.status=r.status;row.responseAvailable=true;row.statusText=r.statusText||'';row.duration=Date.now()-row.start;try{if(r.headers&&r.headers.forEach)r.headers.forEach((v,k)=>row.responseHeaders[k]=v)}catch(e){}const ct=String(row.responseHeaders['content-type']||'').toLowerCase();try{const copy=r.clone();copy.text().then(t=>{row.preview=t.slice(0,10000);row.bytes=t.length;row.size=formatBytes(t.length);if(ct.includes('image/')&&typeof URL!=='undefined'&&URL.createObjectURL){try{r.clone().blob().then(b=>{row.responseBlobURL=URL.createObjectURL(b);renderNetworkThrottled()}).catch(()=>{})}catch(_){}}renderNetworkThrottled()},()=>renderNetworkThrottled())}catch(e){renderNetworkThrottled()}return r}).catch(e=>{row.status='ERR';row.statusText='Network Error';row.duration=Date.now()-row.start;row.preview=String(e.message||e);renderNetworkThrottled();throw e})};try{window.fetch=hookedFetch;networkOriginalFetch=origFetch;networkHookedFetch=hookedFetch}catch(e){addLog('warn',['Network capture unavailable in this restricted page — fetch left untouched'])}}else addLog('warn',['Network capture unavailable: fetch is restricted'])}catch(e){addLog('warn',['Network capture unavailable in this restricted page — '+(e.message||e)])}try{const OrigWS=window.WebSocket;if(typeof OrigWS==='function'){const HookedWS=function(url,protocols){const ws=protocols!==undefined?new OrigWS(url,protocols):new OrigWS(url);const fullUrl=String(url||'');const row={id:'ws_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),method:'WS',url:fullUrl,status:'CONNECTING',statusText:'',type:'websocket',statusLabel:'Connection state',frameId:'main',frameLabel:'Main page',responseAvailable:false,size:'0 B',bytes:0,start:Date.now(),duration:0,requestHeaders:{'Upgrade':'websocket','Connection':'Upgrade'},responseHeaders:{},requestBody:'',preview:'WebSocket connected to '+fullUrl,responseType:'websocket',webMessages:[]};networkLog.push(row);renderNetworkThrottled();const origSend=ws.send.bind(ws);ws.send=function(data){try{const text=typeof data==='string'?data:data instanceof ArrayBuffer?`[Binary ArrayBuffer ${data.byteLength} B]`:data instanceof Blob?`[Blob ${data.size} B]`:String(data);const size=typeof data==='string'?data.length:data&&data.byteLength?data.byteLength:data&&data.size?data.size:0;row.bytes+=size;row.size=formatBytes(row.bytes);if(row.webMessages.length<250){row.webMessages.push({time:Date.now(),direction:'sent',data:text.slice(0,5000),size})}renderNetworkThrottled()}catch(e){}return origSend(data)};ws.addEventListener('open',()=>{row.status='OPEN';row.duration=Date.now()-row.start;renderNetworkThrottled()});ws.addEventListener('message',event=>{try{const data=event.data;const text=typeof data==='string'?data:data instanceof ArrayBuffer?`[Binary ArrayBuffer ${data.byteLength} B]`:data instanceof Blob?`[Blob ${data.size} B]`:String(data);const size=typeof data==='string'?data.length:data&&data.byteLength?data.byteLength:data&&data.size?data.size:0;row.bytes+=size;row.size=formatBytes(row.bytes);row.duration=Date.now()-row.start;if(row.webMessages.length<250){row.webMessages.push({time:Date.now(),direction:'received',data:text.slice(0,5000),size})}renderNetworkThrottled()}catch(e){}});ws.addEventListener('close',event=>{row.status='CLOSED';row.duration=Date.now()-row.start;row.statusText=`Code ${event.code}${event.reason?' ('+event.reason+')':''}`;renderNetworkThrottled()});ws.addEventListener('error',()=>{row.status='ERR';row.duration=Date.now()-row.start;renderNetworkThrottled()});return ws};HookedWS.prototype=OrigWS.prototype;HookedWS.CONNECTING=OrigWS.CONNECTING;HookedWS.OPEN=OrigWS.OPEN;HookedWS.CLOSING=OrigWS.CLOSING;HookedWS.CLOSED=OrigWS.CLOSED;HookedWS.prototype=OrigWS.prototype;window.WebSocket=HookedWS;networkOriginalWS=OrigWS;networkHookedWS=HookedWS}}catch(e){}try{if(typeof navigator==='object'&&typeof navigator.sendBeacon==='function'){const origBeacon=navigator.sendBeacon.bind(navigator);const hookedBeacon=function(url,data){const fullUrl=String(url||''),started=Date.now(),size=data?typeof data==='string'?data.length:data.size||data.byteLength||0:0;let queued=false,thrown=null;try{queued=origBeacon(url,data)}catch(error){thrown=error}const row={id:'bcn_'+started+'_'+Math.random().toString(36).slice(2,6),method:'POST',url:fullUrl,status:thrown?'ERR':queued?'QUEUED':'NOT_QUEUED',statusText:thrown?String(thrown.message||thrown):queued?'Queued by browser; no response status is exposed':'Browser did not queue the beacon',type:'beacon',statusLabel:'Queue result',frameId:'main',frameLabel:'Main page',responseAvailable:false,size:size?formatBytes(size):'—',bytes:size||null,start:started,duration:0,requestHeaders:{'Content-Type':typeof data==='string'?'text/plain;charset=UTF-8':data&&data.type||'application/octet-stream'},responseHeaders:{},requestBody:typeof data==='string'?data.slice(0,5000):data instanceof Blob?`[Blob ${data.size} B ${data.type}]`:data instanceof FormData?'[FormData]':String(data||''),preview:thrown?'Beacon submission failed before a browser queue result was returned.':'Beacon queue result only. The browser does not expose an HTTP response for sendBeacon.'};networkLog.push(row);renderNetworkThrottled();if(thrown)throw thrown;return queued};navigator.sendBeacon=hookedBeacon;networkOriginalBeacon=origBeacon;networkHookedBeacon=hookedBeacon}}catch(e){}syncFramePerformanceObservers();importPerformanceResources()}
function parseUrlDetails(urlStr){try{if(!urlStr)return{filename:'(empty)',host:'',pathname:'',search:'',searchParams:new URLSearchParams};const u=new URL(urlStr,location.href);const filename=u.pathname.split('/').filter(Boolean).pop()||u.pathname||'/';return{filename,host:u.host,pathname:u.pathname,search:u.search,searchParams:u.searchParams}}catch(e){return{filename:String(urlStr||'').slice(0,40),host:'',pathname:'',search:'',searchParams:new URLSearchParams}}}
function formatJsonCode(str){if(typeof str==='object'&&str!==null){try{return JSON.stringify(str,null,2)}catch(_){return String(str)}}if(typeof str!=='string')return String(str||'');try{return JSON.stringify(JSON.parse(str),null,2)}catch(_){return str}}
function renderNetwork(){const list=$('#net-list');if(!list)return;const q=networkSearch.trim().toLowerCase(),filter=networkFilter,typeFilter=networkTypeFilter,frameFilter=networkFrameFilter,maxDuration=networkLog.reduce((m,r)=>Math.max(m,Number(r.duration)||0),1);let totalBytes=0,matchCount=0;networkLog.forEach(r=>{if(r.bytes)totalBytes+=r.bytes});const countEl=$('#net-count'),bytesEl=$('#net-bytes'),timeEl=$('#net-time'),filteredInfoEl=$('#net-filtered-info');if(countEl)countEl.textContent=networkLog.length;if(bytesEl)bytesEl.textContent=formatBytes(totalBytes);if(timeEl)timeEl.textContent=maxDuration+' ms';const visible=networkLog.map((r,index)=>({r,index})).filter(({r})=>{const n=Number(r.status);const matchesSearch=!q||[r.method,r.status,r.statusText,r.url,r.type,r.size].join(' ').toLowerCase().includes(q);const matchesStatus=filter==='all'||filter==='2xx'&&n>=200&&n<300||filter==='3xx'&&n>=300&&n<400||filter==='4xx'&&n>=400&&n<500||filter==='5xx'&&n>=500&&n<600||filter==='failed'&&(r.status==='ERR'||r.status==='TIMEOUT'||r.status==='CANCELLED'||r.status==='...'||!r.status);let matchesType=true;if(typeFilter==='fetch-xhr')matchesType=r.type==='fetch'||r.type==='xhr'||r.type==='gm_xhr';else if(typeFilter==='frame-navigation')matchesType=r.type==='frame-navigation';else if(typeFilter==='websocket')matchesType=r.type==='websocket';else if(typeFilter==='script')matchesType=r.type==='script';else if(typeFilter==='stylesheet')matchesType=r.type==='stylesheet';else if(typeFilter==='image')matchesType=r.type==='image'||r.type==='img';else if(typeFilter==='media')matchesType=r.type==='media'||r.type==='audio'||r.type==='video';else if(typeFilter==='beacon')matchesType=r.type==='beacon';else if(typeFilter==='other')matchesType=!['fetch','xhr','gm_xhr','frame-navigation','websocket','script','stylesheet','image','img','media','audio','video','beacon'].includes(r.type);const matchesFrame=frameFilter==='all'||(r.frameId||'main')===frameFilter;return matchesSearch&&matchesStatus&&matchesType&&matchesFrame});if(filteredInfoEl)filteredInfoEl.textContent=visible.length!==networkLog.length?`Filtered: ${visible.length} of ${networkLog.length}`:'';if(!visible.length){list.innerHTML='<div class="net-empty"><span style="display:inline-flex;align-items:center;gap:6px">${ICONS.network}<span>No network requests match the current filters.</span></span><button class="mini" data-network-tool="rescan">Scan page resources</button></div>';return}list.innerHTML=visible.map(({r,index})=>{const n=Number(r.status);const sc=r.fromPerformance?'unknown':r.status==='ERR'||r.status==='TIMEOUT'||r.status==='CANCELLED'?'ERR':r.status==='OPEN'||r.status==='CONNECTING'||r.status==='CLOSED'?'WS':n>=200&&n<300?'200':n>=300&&n<400?'3xx':n>=400?'4xx':'pending';const methodCls=['GET','POST','PUT','PATCH','DELETE','WS','BEACON'].includes(r.method)?'method-'+r.method:'method-OTHER';const{filename,host}=parseUrlDetails(r.url);const duration=Number(r.duration)||0,width=Math.max(3,Math.min(100,Math.round(duration/maxDuration*100)));const isSelected=selectedNetworkIndex===index?' selected':'';return`<div class="net-row${isSelected}" data-net-index="${index}"><span><span class="method-badge ${methodCls}">${esc(r.method)}</span></span><span class="status-badge net-${sc}"><span class="status-dot"></span>${esc(r.status)}</span><span class="net-name-cell" title="${esc(r.url)}"><span class="net-filename">${esc(filename)}</span><span class="net-domain">${esc(host)}</span><span class="net-frame-label">${esc(r.frameLabel||'Main page')}</span></span><span><span class="type-badge">${esc(r.type)}</span></span><span>${esc(r.size)}</span><span class="waterfall-cell"><span class="waterfall-track"><span class="waterfall-bar" style="width:${width}%"></span></span><small>${duration?duration+'ms':'—'}</small></span></div>`}).join('')}
function requestAsFetch(r){const headers=Object.entries(r.requestHeaders||{}).map(([k,v])=>`'${k.replace(/'/g,"\\\'")}': '${String(v).replace(/'/g,"\\\'")}'`).join(', '),method=String(r.method||'GET').toUpperCase(),body=r.requestBody?`, {method: '${method}', headers: {${headers}}, body: ${JSON.stringify(r.requestBody)}}`:method==='GET'?'':`, {method: '${method}', headers: {${headers}}}`;return`fetch(${JSON.stringify(r.url)}${body})`}
function shellQuote(value){return`'${String(value??'').replace(/'/g,"'\\''")}'`}
function requestAsCurl(r){const parts=['curl','-X',shellQuote(String(r.method||'GET')),shellQuote(r.url)];Object.entries(r.requestHeaders||{}).forEach(([k,v])=>parts.push('-H',shellQuote(`${k}: ${v}`)));if(r.requestBody)parts.push('--data-raw',shellQuote(r.requestBody));return parts.join(' ')}
function replayNetworkRequest(index){const r=networkLog[index];if(!r)return;const init={method:String(r.method||'GET').toUpperCase(),headers:r.requestHeaders||{}};if(r.requestBody&&init.method!=='GET'&&init.method!=='HEAD'&&typeof r.requestBody==='string'&&!/^\[(FormData|Blob|ArrayBuffer)/.test(r.requestBody))init.body=r.requestBody;addLog('info',[`Replaying ${init.method} ${r.url}`]);if(typeof fetch!=='function'){addLog('error',['Replay failed: fetch is unavailable in this page']);return}fetch(r.url,init).then(response=>addLog('success',[`Replay completed — ${response.status} ${response.statusText||''}`])).catch(error=>addLog('error',[formatException(error,'Replay failed')]))}
function clearNetworkLog(){networkLog=[];selectedNetworkIndex=-1;renderNetwork();const detail=$('#network-detail');if(detail)detail.hidden=true;addLog('info',['Network log cleared'])}
function exportNetworkHAR(){const entries=networkLog.map(r=>{const reqHeaders=Object.entries(r.requestHeaders||{}).map(([name,value])=>({name,value:String(value)})),resHeaders=Object.entries(r.responseHeaders||{}).map(([name,value])=>({name,value:String(value)})),mimeType=(r.responseHeaders&&(r.responseHeaders['content-type']||r.responseHeaders['Content-Type']))||(r.type==='websocket'?'application/x-websocket':''),hasKnownStatus=Number.isFinite(Number(r.status))&&r.responseAvailable===true,hasKnownSize=r.responseAvailable===true&&r.bytes!==null&&r.bytes!==undefined&&Number.isFinite(Number(r.bytes));let postData;if(r.requestBody)postData={mimeType:(r.requestHeaders&&(r.requestHeaders['content-type']||r.requestHeaders['Content-Type']))||'',text:typeof r.requestBody==='string'?r.requestBody:JSON.stringify(r.requestBody)};const responseContent={size:hasKnownSize?Number(r.bytes):-1,mimeType:r.fromPerformance?'':mimeType,text:r.responseAvailable===true?typeof r.preview==='string'?r.preview:(r.preview?JSON.stringify(r.preview):''):''};if(r.fromPerformance)responseContent.comment='Resource Timing metadata only; response body and HTTP status are not exposed.';return{startedDateTime:new Date(r.start||Date.now()).toISOString(),time:Math.max(0,Math.round(r.duration||0)),request:{method:r.fromPerformance?'':r.method||'',url:r.url,httpVersion:'',cookies:[],headers:reqHeaders,queryString:[],postData,headersSize:-1,bodySize:r.fromPerformance?-1:r.requestBody?(typeof r.requestBody==='string'?r.requestBody.length:JSON.stringify(r.requestBody).length):0},response:{status:hasKnownStatus?Number(r.status):-1,statusText:hasKnownStatus?(r.statusText||''):'',httpVersion:'',cookies:[],headers:resHeaders,content:responseContent,redirectURL:'',headersSize:-1,bodySize:hasKnownSize?Number(r.bytes):-1},cache:{},timings:r.fromPerformance?{blocked:-1,dns:-1,connect:-1,send:-1,wait:-1,receive:-1}:{blocked:-1,dns:-1,connect:-1,send:0,wait:Math.max(0,Math.round(r.duration||0)),receive:0},_resourceType:r.type,_frameId:r.frameId||'main',_frameLabel:r.frameLabel||'Main page',_captureSource:r.fromPerformance?'performance-resource-timing':'instrumented-request',_captureNote:r.fromPerformance?'Request method, headers, body, and HTTP response status, headers, and body unavailable; Performance Resource Timing provides timing metadata only.':r.responseAvailable===true?undefined:'No HTTP response data is exposed for this capture',_webSocketMessages:r.webMessages}});const har={log:{version:'1.2',creator:{name:'iPad DevTools',version:'1.0'},pages:[{startedDateTime:new Date().toISOString(),id:'page_1',title:document.title||location.href,pageTimings:{onContentLoad:-1,onLoad:-1}}],entries}};download('ipad-devtools-network-'+Date.now()+'.har',JSON.stringify(har,null,2),'application/json');addLog('success',[`Exported ${networkLog.length} requests as standard HAR 1.2 archive`])}
function showNetworkDetail(index,explicitSubTab){selectedNetworkIndex=index;const row=networkLog[index],detail=$('#network-detail');if(!row||!detail)return;if(explicitSubTab)networkDetailSubTab=explicitSubTab;shadow.querySelectorAll('.net-row').forEach(el=>el.classList.toggle('selected',Number(el.dataset.netIndex)===index));const methodCls=['GET','POST','PUT','PATCH','DELETE','WS','BEACON'].includes(row.method)?'method-'+row.method:'method-OTHER';const isWS=row.type==='websocket';if(!networkDetailSubTab)networkDetailSubTab=isWS?'messages':'headers';if(!isWS&&networkDetailSubTab==='messages')networkDetailSubTab='headers';const sub=networkDetailSubTab;let tabNav=`<div class="net-modal-tabs"><div class="net-modal-tab${sub==='headers'?' active':''}" data-net-subtab="headers">Headers</div><div class="net-modal-tab${sub==='preview'?' active':''}" data-net-subtab="preview">Preview</div><div class="net-modal-tab${sub==='response'?' active':''}" data-net-subtab="response">Response</div>${row.requestBody||row.url.includes('?')?`<div class="net-modal-tab${sub==='payload'?' active':''}" data-net-subtab="payload">Payload</div>`:''}${isWS?`<div class="net-modal-tab${sub==='messages'?' active':''}" data-net-subtab="messages">Messages (${row.webMessages?row.webMessages.length:0})</div>`:''}<div class="net-modal-tab${sub==='timing'?' active':''}" data-net-subtab="timing">Timing</div></div>`;let tabContent='';if(sub==='headers'){const reqHeadersRows=Object.entries(row.requestHeaders||{}).map(([k,v])=>`<tr><td class="net-kv-key">${esc(k)}</td><td class="net-kv-val">${esc(v)}</td></tr>`).join('')||'<tr><td colspan="2" style="color:#8d98a8">(no request headers captured)</td></tr>';const resHeadersRows=Object.entries(row.responseHeaders||{}).map(([k,v])=>`<tr><td class="net-kv-key">${esc(k)}</td><td class="net-kv-val">${esc(v)}</td></tr>`).join('')||'<tr><td colspan="2" style="color:#8d98a8">(no response headers captured)</td></tr>';tabContent=`<h4 style="margin:8px 0 6px;color:#77a9ff;font-size:11px">General</h4><table class="net-kv-table"><tr><td class="net-kv-key">Request URL</td><td class="net-kv-val">${esc(row.url)}</td></tr><tr><td class="net-kv-key">Request Method</td><td class="net-kv-val">${esc(row.method)}</td></tr><tr><td class="net-kv-key">${esc(row.statusLabel||'Status Code')}</td><td class="net-kv-val">${esc(row.status)} ${esc(row.statusText||'')}</td></tr><tr><td class="net-kv-key">Resource Type</td><td class="net-kv-val">${esc(row.type)}</td></tr><tr><td class="net-kv-key">Duration</td><td class="net-kv-val">${esc(row.duration)} ms</td></tr><tr><td class="net-kv-key">Size</td><td class="net-kv-val">${esc(row.size)} (${row.bytes==null?'unknown':row.bytes} bytes)</td></tr></table><h4 style="margin:14px 0 6px;color:#77a9ff;font-size:11px">Response Headers</h4><table class="net-kv-table">${resHeadersRows}</table><h4 style="margin:14px 0 6px;color:#77a9ff;font-size:11px">Request Headers</h4><table class="net-kv-table">${reqHeadersRows}</table>`}else if(sub==='preview'){if(row.responseBlobURL){tabContent=`<div style="text-align:center;padding:12px"><img src="${esc(row.responseBlobURL)}" style="max-width:100%;max-height:240px;border-radius:4px;border:1px solid #28303a" alt="Response image preview"><div style="margin-top:8px;font-size:10.5px;color:#8d98a8">${esc(row.responseHeaders['content-type']||'Image')} · ${esc(row.size)}</div></div>`}else{const formatted=formatJsonCode(row.preview||'');tabContent=`<pre class="net-pre">${esc(formatted||'(empty response preview)')}</pre>`}}else if(sub==='response'){tabContent=row.responseAvailable!==true?`<div class="net-pre">${esc(row.fromPerformance?'Response body was not captured. Performance Resource Timing exposes timing metadata only.':'No HTTP response body is available for this request record.')}</div>`:`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span style="font-size:10.5px;color:#8d98a8">${(row.preview||'').length} characters</span><button class="mini" data-network-action="copy-response" data-net-index="${index}">Copy raw response</button></div><pre class="net-pre">${esc(row.preview||'(empty response)')}</pre>`}else if(sub==='payload'){const u=parseUrlDetails(row.url);const queryRows=[...u.searchParams.entries()].map(([k,v])=>`<tr><td class="net-kv-key">${esc(k)}</td><td class="net-kv-val">${esc(v)}</td></tr>`).join('');let querySection=queryRows?`<h4 style="margin:8px 0 6px;color:#77a9ff;font-size:11px">Query String Parameters</h4><table class="net-kv-table">${queryRows}</table>`:'';let bodySection=row.requestBody?`<h4 style="margin:12px 0 6px;color:#77a9ff;font-size:11px">Request Payload / Body</h4><pre class="net-pre">${esc(formatJsonCode(row.requestBody))}</pre>`:'';tabContent=querySection+bodySection||'<div style="color:#8d98a8;padding:16px;text-align:center">No payload or query parameters for this request.</div>'}else if(sub==='messages'&&isWS){const msgs=row.webMessages||[];tabContent=`<div style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;color:#8d98a8">${msgs.length} messages</span><span style="font-size:10.5px;color:#8d98a8"><span style="color:#38bdf8">↑ Sent</span> · <span style="color:#10b981">↓ Received</span></span></div><div class="net-ws-msg-list">${msgs.length?msgs.map(m=>`<div class="net-ws-msg ${m.direction}"><span class="net-ws-time">${new Date(m.time).toLocaleTimeString()} ${m.direction==='sent'?'↑':'↓'}</span><span class="net-ws-data">${esc(m.data)}</span><span style="color:#8d98a8;font-size:9.5px;flex-shrink:0">${m.size?formatBytes(m.size):''}</span></div>`).join(''):'<div style="color:#8d98a8;padding:24px;text-align:center">No WebSocket frames captured yet.</div>'}</div>`}else if(sub==='timing'){tabContent=`<table class="net-kv-table"><tr><td class="net-kv-key">Started At</td><td class="net-kv-val">${new Date(row.start).toLocaleString()}</td></tr><tr><td class="net-kv-key">Total Duration</td><td class="net-kv-val">${row.duration} ms</td></tr><tr><td class="net-kv-key">Transferred Size</td><td class="net-kv-val">${esc(row.size)} (${row.bytes==null?'unknown':row.bytes} bytes)</td></tr></table>`}detail.innerHTML=`<div class="net-modal-head"><div class="net-modal-title"><span class="method-badge ${methodCls}">${esc(row.method)}</span><span class="net-modal-url" title="${esc(row.url)}">${esc(row.url)}</span></div><button class="mini" data-network-action="close" style="flex-shrink:0">${ICONS.close}</button></div>${tabNav}<div class="net-modal-body"><div class="net-detail-actions">${row.fromPerformance?'':`<button class="mini" data-network-action="copy-fetch" data-net-index="${index}">${ICONS.copy}<span>Copy as fetch</span></button><button class="mini" data-network-action="copy-curl" data-net-index="${index}">${ICONS.copy}<span>Copy as cURL</span></button>`}<button class="mini" data-network-action="copy-url" data-net-index="${index}">${ICONS.link}<span>Copy URL</span></button>${!row.fromPerformance&&(row.type==='fetch'||row.type==='xhr')?`<button class="mini" data-network-action="replay" data-net-index="${index}">${ICONS.refresh}<span>Replay</span></button>`:''}</div>${tabContent}</div>`;detail.hidden=false}
let sourceEntries=[];
function renderSources(){const list=$('#sources-list');if(!list)return;const q=String($('#sources-search')?.value||'').toLowerCase().trim();sourceEntries=[];try{[...document.scripts].forEach((script,index)=>sourceEntries.push({type:'JS',label:script.src||`Inline script ${index+1}`,value:script.src||script.textContent||''}));[...document.querySelectorAll('link[rel="stylesheet"],style')].forEach((node,index)=>sourceEntries.push({type:node.tagName.toLowerCase()==='style'?'CSS':'CSS link',label:node.href||`Inline style ${index+1}`,value:node.href||node.textContent||''}))}catch(e){}const matches=sourceEntries.map((entry,index)=>({entry,index})).filter(({entry})=>!q||`${entry.type} ${entry.label}`.toLowerCase().includes(q));list.innerHTML=matches.length?matches.map(({entry,index})=>`<div class="source-row"><span class="source-type">${esc(entry.type)}</span><span class="source-url" title="${esc(entry.label)}">${esc(entry.label)}</span><span class="source-size">${entry.value.length?formatBytes(entry.value.length):''}<button class="style-action" data-source-copy="${index}">Copy</button></span></div>`).join(''):'<div class="empty-msg">No matching sources</div>'}
function renderPerformance(){const list=$('#performance-list');if(!list)return;let nav=null,resources=[];try{nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];resources=performance.getEntriesByType?performance.getEntriesByType('resource'):[]}catch(e){}const metrics=[['DOM nodes',document.querySelectorAll('*').length],['Scripts',document.scripts.length],['Stylesheets',document.querySelectorAll('link[rel="stylesheet"],style').length],['Resources',resources.length],['DOM interactive',nav?Math.round(nav.domInteractive)+' ms':'—'],['DOM content loaded',nav?Math.round(nav.domContentLoadedEventEnd)+' ms':'—'],['Load event',nav?Math.round(nav.loadEventEnd)+' ms':'—'],['Transferred',resources.length?formatBytes(resources.reduce((sum,r)=>sum+(Number(r.transferSize)||0),0)):'—']];if(performance.memory)metrics.push(['JS heap',formatBytes(performance.memory.usedJSHeapSize)]);list.innerHTML=`<div class="metric-grid">${metrics.map(([label,value])=>`<div class="metric-card"><span class="metric-label">${esc(label)}</span><span class="metric-value">${esc(value)}</span></div>`).join('')}</div><div class="empty-msg">Metrics are read-only and depend on browser availability.</div>`}
function buildDomNode(el,depth){if(el===root||el===marker||el===framePickerLayer)return'';if(el.nodeType===3){const t=el.textContent.trim();return t?`<div class="node-line"><span class="node-text">${esc(t.slice(0,100))}</span></div>`:''}if(el.nodeType!==1)return'';const id=String(++nodeId),tag=el.tagName.toLowerCase(),kids=el.childNodes.length>0,childBox='children-'+id;nodeMap.set(id,el);const attrs=[...el.attributes].slice(0,8).map(a=>` <span class="node-attr-name">${esc(a.name)}</span>=<span class="node-attr-val">"${esc(a.value.slice(0,40))}"</span>`).join('');let inner='';if(kids&&depth<5)inner=[...el.childNodes].map(c=>buildDomNode(c,depth+1)).join('');return`<div class="node-line" data-node-id="${id}" style="padding-left:${depth*16+8}px">${kids&&depth<5?`<span class="node-toggle" data-toggle="${childBox}">+</span>`:'<span class="node-toggle"></span>'}<span class="node-tag">&lt;${tag}</span>${attrs}<span class="node-tag">&gt;</span></div>${kids&&depth<5?`<div class="node-children" id="${childBox}">${inner}<div class="node-line" style="padding-left:${depth*16+8}px"><span class="node-tag">&lt;/${tag}&gt;</span></div></div>`:''}`}
function startElementPicker(mode='element'){const nextMode=mode==='frame'?'frame':'element';if(pickerActive&&pickerMode===nextMode)return;pickerActive=true;pickerMode=nextMode;const elementButton=shadow.querySelector('[data-element-action="pick"]'),frameButton=shadow.querySelector('[data-element-action="pick-frame"]');if(elementButton)elementButton.innerHTML=ICONS.inspect+(nextMode==='element'?'<span>Tap an element...</span>':'<span>Pick element</span>');if(frameButton)frameButton.innerHTML=ICONS.frames+(nextMode==='frame'?'<span>Tap an iframe...</span>':'<span>Pick iframe</span>');syncPickerDocuments();addLog('info',[nextMode==='frame'?'Iframe picker active — tap a highlighted frame boundary':'Element picker active — tap an element in an accessible document'])}
function stopElementPicker(){if(!pickerActive)return;pickerActive=false;pickerMode='element';const elementButton=shadow.querySelector('[data-element-action="pick"]'),frameButton=shadow.querySelector('[data-element-action="pick-frame"]');if(elementButton)elementButton.innerHTML=ICONS.inspect+'<span>Pick element</span>';if(frameButton)frameButton.innerHTML=ICONS.frames+'<span>Pick iframe</span>';syncPickerDocuments()}
function pickPageElement(event){const path=event.composedPath?event.composedPath():[],target=event.target;if(path.includes(root)||path.includes(marker)||!target||target.nodeType!==1)return;const context=frameContexts.find(item=>item.document===target.ownerDocument&&item.accessible);if(!context)return;event.preventDefault();event.stopImmediatePropagation();stopElementPicker();inspectorContextId=context.id;switchTab('elements');const entry=[...nodeMap.entries()].find(([,element])=>element===target),row=entry?$('#dom-tree [data-node-id="'+entry[0]+'"]'):null;selectElement(target,row);addLog('success',[`Selected <${target.tagName.toLowerCase()}> from ${context.label}`])}
function selectFrameElement(id){const context=getFrameContext(id),parent=context&&getFrameContext(context.parentId);if(!context||!context.element||!parent||!parent.accessible||context.element.ownerDocument!==parent.document||!context.element.isConnected){addLog('warn',['This frame element is not available in an accessible parent document.']);return false}stopElementPicker();inspectorContextId=parent.id;switchTab('elements');const entry=[...nodeMap.entries()].find(([,element])=>element===context.element),row=entry?$('#dom-tree [data-node-id="'+entry[0]+'"]'):null;selectElement(context.element,row);addLog('success',[`Selected <${context.element.tagName.toLowerCase()}> frame element for ${context.label}`]);return true}
function runAccessibilityCheck(){const context=getInspectorContext(),doc=context&&context.document;if(!doc){addLog('warn',['Accessibility check unavailable: the selected frame is not accessible.']);return}const issues=[];doc.querySelectorAll('img').forEach(el=>{if(!el.hasAttribute('alt'))issues.push(`<img> is missing an alt attribute`)});doc.querySelectorAll('button,a,[role="button"]').forEach(el=>{const name=(el.getAttribute('aria-label')||el.getAttribute('title')||el.textContent||'').trim();if(!name)issues.push(`<${el.tagName.toLowerCase()}> has no accessible name`)});doc.querySelectorAll('input,select,textarea').forEach(el=>{if(el.type==='hidden')return;const doc=el.ownerDocument,labelled=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||(el.id&&[...doc.querySelectorAll('label')].some(label=>label.htmlFor===el.id))||el.closest('label');if(!labelled)issues.push(`<${el.tagName.toLowerCase()}> is missing a label`)});let previous=0;doc.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(el=>{const level=Number(el.tagName.slice(1));if(previous&&level>previous+1)issues.push(`Heading level jumps from h${previous} to h${level}`);previous=level});const report=$('#a11y-report');if(report){report.hidden=false;report.innerHTML=issues.length?`<h4 class="inspection-issue">${issues.length} accessibility issue${issues.length===1?'':'s'} found</h4><ul>${issues.map(esc).map(x=>`<li>${x}</li>`).join('')}</ul>`:'<h4 class="inspection-ok">OK No basic accessibility issues found</h4><p>Checked images, controls, form labels, and heading order.</p>'}switchTab('elements');addLog(issues.length?'warn':'success',[issues.length?`Accessibility check found ${issues.length} issue${issues.length===1?'':'s'}`:'Accessibility check passed basic checks'])}
function replacementTextNodeAllowed(node){const parent=node&&node.parentElement;return !!parent&&!root.contains(node)&&!(marker&&marker.contains(node))&&!(framePickerLayer&&framePickerLayer.contains(node))&&!parent.closest('#__ipad_devtools__')&&!parent.closest('#__ipad_devtools_highlight__')}
function replaceOneElementTextNode(node,find,replacement,changes,run){if(run&&run.selfChangedNodes.has(node)){run.selfChangedNodes.delete(node);return 0}if(!replacementTextNodeAllowed(node)||typeof node.nodeValue!=='string'||!node.nodeValue.includes(find))return 0;const before=node.nodeValue,after=before.split(find).join(replacement);if(before===after)return 0;node.nodeValue=after;changes.push({node,before,after});if(run)run.selfChangedNodes.add(node);return 1}
function replaceTextInElementTree(container,find,replacement,changes,run){if(!container)return 0;if(container.nodeType===3)return replaceOneElementTextNode(container,find,replacement,changes,run);const ownerDocument=container.ownerDocument||container,ownerWindow=ownerDocument.defaultView||window,walker=ownerDocument.createTreeWalker(container,(ownerWindow.NodeFilter&&ownerWindow.NodeFilter.SHOW_TEXT)||4);let count=0,node;while(node=walker.nextNode())count+=replaceOneElementTextNode(node,find,replacement,changes,run);return count}
function renderElementReplacementStatus(){const button=shadow.querySelector('[data-element-action="replace-all-text"],[data-element-action="stop-replace-text"]'),status=$('#element-replace-status');if(dynamicReplacement&&dynamicReplacement.active){if(button){button.dataset.elementAction='stop-replace-text';button.innerHTML=ICONS.refresh+'<span>Stop watching</span>'}if(status){status.textContent=`Watching all page elements for “${dynamicReplacement.find}”`;status.classList.add('active')}}else{if(button){button.dataset.elementAction='replace-all-text';button.innerHTML=ICONS.refresh+'<span>Replace all + watch</span>'}if(status){status.textContent='';status.classList.remove('active')}}}
function stopDynamicElementReplacement(){if(dynamicReplacementObserver)dynamicReplacementObserver.disconnect();if(dynamicReplacement)dynamicReplacement.active=false;dynamicReplacementObserver=null;dynamicReplacement=null;renderElementReplacementStatus()}
function startDynamicElementReplacement(run){if(typeof MutationObserver!=='function'){addLog('warn',['Dynamic replacement is unavailable: MutationObserver is not supported in this browser.']);return false}stopDynamicElementReplacement();run.active=true;run.selfChangedNodes=new WeakSet;const target=run.document||document,observer=new MutationObserver(records=>{if(!run.active||dynamicReplacementBusy)return;dynamicReplacementBusy=true;let count=0;try{records.forEach(record=>{if(record.type==='characterData'){if(run.selfChangedNodes.has(record.target))run.selfChangedNodes.delete(record.target);else count+=replaceOneElementTextNode(record.target,run.find,run.replacement,run.changes,run)}else record.addedNodes.forEach(node=>{count+=replaceTextInElementTree(node,run.find,run.replacement,run.changes,run)})})}finally{dynamicReplacementBusy=false}if(count){renderDom();if(selectedEl)highlightElement(selectedEl);addLog('success',[`Dynamically replaced ${count} text node${count===1?'':'s'} in new page content`])}});observer.observe(target,{subtree:true,childList:true,characterData:true});run.observer=observer;dynamicReplacement=run;dynamicReplacementObserver=observer;renderElementReplacementStatus();return true}
function replaceAllElementText(){const findInput=$('#elements-search'),replaceInput=$('#elements-replace'),find=String(findInput&&findInput.value||'');if(!find){addLog('warn',['Replace skipped: enter text in Find in elements.']);return}const replacement=String(replaceInput&&replaceInput.value||'');if(find===replacement){addLog('warn',['Replace skipped: Find and Replace with are identical.']);return}const context=getInspectorContext(),targetDocument=context&&context.document;if(!targetDocument){addLog('warn',['Replace skipped: the selected frame document is not accessible.']);return}const run={find,replacement,changes:[],active:false,observer:null,selfChangedNodes:new WeakSet,document:targetDocument},target=targetDocument.documentElement||targetDocument;replaceTextInElementTree(target,find,replacement,run.changes);startDynamicElementReplacement(run);const undo=()=>{stopDynamicElementReplacement();[...run.changes].reverse().forEach(change=>{if(change.node.isConnected&&change.node.nodeValue===change.after)change.node.nodeValue=change.before});refreshInspectorSelection(selectedEl)},redo=()=>{[...run.changes].forEach(change=>{if(change.node.isConnected&&change.node.nodeValue===change.before)change.node.nodeValue=change.after});startDynamicElementReplacement(run);refreshInspectorSelection(selectedEl)};recordMutation(`Replace text “${find}” with “${replacement}”`,undo,redo);renderDom();if(selectedEl)highlightElement(selectedEl);addLog('success',[run.changes.length?`Replaced ${run.changes.length} text node${run.changes.length===1?'':'s'} throughout the selected document and watching for new elements`:`No current matches; watching this document for future matches`])}
function filterDomContainer(container,query){let any=false;[...container.children].forEach(row=>{if(!row.dataset.nodeId)return;const child=row.nextElementSibling&&row.nextElementSibling.classList.contains('node-children')?row.nextElementSibling:null,el=nodeMap.get(row.dataset.nodeId),own=!query||!!(el&&el.outerHTML.toLowerCase().includes(query)),childMatch=child?filterDomContainer(child,query):false,show=own||childMatch||!query;row.style.display=show?'':'none';if(child)child.style.display=show?'':'none';if(show)any=true});return any}
function filterDomTree(query){const tree=$('#dom-tree');if(tree)filterDomContainer(tree,query.toLowerCase())}
function renderDom(){nodeMap=new Map;nodeId=0;const tree=$('#dom-tree'),context=getInspectorContext(),doc=context&&context.document;if(tree){tree.innerHTML=doc&&doc.documentElement?buildDomNode(doc.documentElement,0):'<div class="frame-empty">This frame document is not currently accessible.</div>';filterDomTree(elementSearch.trim())}}
function clearHighlight(){if(marker)marker.hidden=true}
function elementRectInMainViewport(el){let rect=el.getBoundingClientRect(),left=rect.left,top=rect.top,width=rect.width,height=rect.height,view=el.ownerDocument&&el.ownerDocument.defaultView,steps=0;while(view&&view!==window&&steps++<12){let frame;try{frame=view.frameElement}catch(error){return null}if(!frame)return null;const frameRect=frame.getBoundingClientRect(),scaleX=(Number(frame.offsetWidth)||frameRect.width)?frameRect.width/(Number(frame.offsetWidth)||frameRect.width):1,scaleY=(Number(frame.offsetHeight)||frameRect.height)?frameRect.height/(Number(frame.offsetHeight)||frameRect.height):1;left=frameRect.left+(Number(frame.clientLeft)||0)*scaleX+left*scaleX;top=frameRect.top+(Number(frame.clientTop)||0)*scaleY+top*scaleY;width*=scaleX;height*=scaleY;view=frame.ownerDocument&&frame.ownerDocument.defaultView}return{left,top,width,height}}
function highlightElement(el){if(!marker)return;if(!el||!el.isConnected){clearHighlight();return}try{const r=elementRectInMainViewport(el);if(!r){clearHighlight();return}const width=Math.max(5,r.width),height=Math.max(5,r.height);marker.hidden=false;marker.style.top=Math.max(0,r.top-2)+'px';marker.style.left=Math.max(0,r.left-2)+'px';marker.style.width=width+4+'px';marker.style.height=height+4+'px';const label=marker.querySelector('span');if(label){label.textContent='<'+el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+(el.classList&&el.classList.length?' .'+[...el.classList].slice(0,2).join('.'):'')+'>';label.style.top=r.top<30?height+6+'px':'-27px'}}catch(error){clearHighlight()}}
function selectElement(el,row){if(el&&el.ownerDocument){const context=frameContexts.find(item=>item.document===el.ownerDocument&&item.accessible);if(context){inspectorContextId=context.id;const select=$('#inspector-context-select');if(select)select.value=context.id}}selectedEl=el||null;shadow.querySelectorAll('[data-node-id]').forEach(x=>x.classList.toggle('selected',x===row));highlightElement(selectedEl);updateElementTools();if(activeTab==='styles')renderStyles() }
function clearElementSelection(){if(pickerActive)stopElementPicker();selectElement(null,null)}
function updateElementTools(){const label=$('#selected-label'),edit=$('#edit-element-btn'),del=$('#delete-element-btn'),undo=$('#undo-element-btn'),redo=$('#redo-element-btn'),context=getInspectorContext(),doc=context&&context.document;if(label)label.textContent=selectedEl?'<'+selectedEl.tagName.toLowerCase()+(selectedEl.id?'#'+selectedEl.id:'')+'> · '+(context&&context.id!=='main'?context.label:'Main page'):'No element selected';const editLocked=!selectedEl||selectedEl===root,deleteLocked=editLocked||selectedEl===doc?.documentElement||selectedEl===doc?.body;if(edit)edit.disabled=editLocked;if(del)del.disabled=deleteLocked;if(undo)undo.disabled=!undoStack.length;if(redo)redo.disabled=!redoStack.length}
function editableInnerHTML(el){const clone=el.cloneNode(true),panel=clone.querySelector('#__ipad_devtools__'),mark=clone.querySelector('#__ipad_devtools_highlight__'),framePicker=clone.querySelector('[data-ipad-devtools-frame-picker]');if(panel)panel.remove();if(mark)mark.remove();if(framePicker)framePicker.remove();return clone.innerHTML}
function getInspectorMountTarget(){const fs=document.fullscreenElement||document.webkitFullscreenElement;if(fs&&fs.tagName!=='CANVAS'&&fs.nodeType===1)return fs;return document.documentElement||document.body}
function ensureInspectorMounted(){if(inspectorClosed)return;const mount=getInspectorMountTarget();if(!mount)return;if(root.parentNode!==mount||!root.isConnected)mount.appendChild(root);if(launcherPill&&(launcherPill.parentNode!==mount||!launcherPill.isConnected))mount.appendChild(launcherPill);if(marker&&(marker.parentNode!==mount||!marker.isConnected))mount.appendChild(marker);if(framePickerLayer&&pickerActive&&pickerMode==='frame'&&(framePickerLayer.parentNode!==mount||!framePickerLayer.isConnected))mount.appendChild(framePickerLayer);if(virtualKeyRoot&&(virtualKeyRoot.parentNode!==mount||!virtualKeyRoot.isConnected))mount.appendChild(virtualKeyRoot);if(!root.hidden){root.style.setProperty('display','block','important');root.style.setProperty('visibility','visible','important');root.style.setProperty('opacity','1','important');root.style.setProperty('z-index','2147483647','important');root.style.setProperty('position','fixed','important');root.style.setProperty('left','0','important');root.style.setProperty('right','0','important');root.style.setProperty('bottom','0','important');root.style.setProperty('top','auto','important');root.style.setProperty('width','100%','important');root.style.setProperty('max-width','100vw','important');root.style.setProperty('transform','none','important');root.style.setProperty('pointer-events','auto','important')}}
function openHtmlEditor(){if(!selectedEl)return;const modal=$('#html-editor'),area=$('#html-textarea');if(!modal||!area)return;const doc=selectedEl.ownerDocument,inner=selectedEl===doc.documentElement||selectedEl===doc.body;htmlEdit={target:selectedEl,inner};area.value=inner?editableInnerHTML(selectedEl):selectedEl.outerHTML;const title=modal.querySelector('.editor-head span');if(title)title.textContent=inner?'Edit inner HTML':'Edit as HTML';const find=$('#html-find'),replace=$('#html-replace');if(find)find.value='';if(replace)replace.value='';modal.hidden=false;setTimeout(()=>area.focus(),0)}
function refreshInspectorSelection(el){if(el&&el.ownerDocument){const context=frameContexts.find(item=>item.document===el.ownerDocument&&item.accessible);if(context){inspectorContextId=context.id;const select=$('#inspector-context-select');if(select)select.value=context.id}}selectedEl=el&&el.isConnected&&el.ownerDocument===getInspectorContext()?.document?el:null;renderDom();if(selectedEl)highlightElement(selectedEl);else clearHighlight();updateElementTools();if(activeTab==='styles')renderStyles()}
function recordMutation(label,undo,redo){undoStack.push({label,undo,redo});if(undoStack.length>100)undoStack.shift();redoStack=[];updateElementTools()}
function undoMutation(){const action=undoStack.pop();if(!action){addLog('info',['Nothing to undo']);return}try{action.undo();redoStack.push(action);updateElementTools();addLog('success',[`Undid: ${action.label}`])}catch(e){addLog('error',[formatException(e,'Undo failed')])}}
function redoMutation(){const action=redoStack.pop();if(!action){addLog('info',['Nothing to redo']);return}try{action.redo();undoStack.push(action);updateElementTools();addLog('success',[`Redid: ${action.label}`])}catch(e){addLog('error',[formatException(e,'Redo failed')])}}
function recordStyleMutation(el,before,after,label){recordMutation(label,()=>{if(before===null)el.removeAttribute('style');else el.setAttribute('style',before);refreshInspectorSelection(el)},()=>{if(after===null)el.removeAttribute('style');else el.setAttribute('style',after);refreshInspectorSelection(el)})}
function closeHtmlEditor(){htmlEdit=null;const modal=$('#html-editor');if(modal)modal.hidden=true}
function findNextInArea(area,findText){if(!area||!findText){addLog('warn',['Find skipped: enter text to search for.']);return false}let index=area.value.indexOf(findText,area.selectionEnd);if(index<0)index=area.value.indexOf(findText,0);if(index<0){addLog('info',[`Find: “${findText}” not found`]);return false}area.focus();area.setSelectionRange(index,index+findText.length);return true}
function replaceOnceInArea(area,findText,replacement){if(!area||!findText){addLog('warn',['Replace skipped: enter text to search for.']);return false}const selected=area.value.slice(area.selectionStart,area.selectionEnd);if(selected!==findText&&!findNextInArea(area,findText))return false;const start=area.selectionStart;area.value=area.value.slice(0,start)+replacement+area.value.slice(start+findText.length);area.focus();area.setSelectionRange(start,start+replacement.length);return true}
function replaceAllInArea(area,findText,replacement){if(!area||!findText){addLog('warn',['Replace all skipped: enter text to search for.']);return 0}const parts=area.value.split(findText);if(parts.length===1){addLog('info',[`Replace all: “${findText}” not found`]);return 0}area.value=parts.join(replacement);return parts.length-1}
function htmlSearchValue(){const area=$('#html-textarea'),find=$('#html-find');return{area,find:String(find&&find.value||'')}}
function findNextHtml(){const{area,find}=htmlSearchValue();return findNextInArea(area,find)}
function replaceHtmlOnce(){const{area,find}=htmlSearchValue(),replace=$('#html-replace');if(replaceOnceInArea(area,find,String(replace&&replace.value||'')))addLog('success',['Replaced one HTML match'])}
function replaceAllHtml(){const{area,find}=htmlSearchValue(),replace=$('#html-replace'),count=replaceAllInArea(area,find,String(replace&&replace.value||''));if(count)addLog('success',[`Replaced ${count} HTML match${count===1?'':'es'}`])}
function storageSearchValue(){const area=$('#storage-editor-value'),find=$('#storage-find');return{area,find:String(find&&find.value||'')}}
function findNextStorage(){const{area,find}=storageSearchValue();findNextInArea(area,find)}
function replaceStorageOnce(){const{area,find}=storageSearchValue(),replace=$('#storage-replace');if(replaceOnceInArea(area,find,String(replace&&replace.value||'')))addLog('success',['Replaced one storage-value match'])}
function replaceAllStorage(){const{area,find}=storageSearchValue(),replace=$('#storage-replace'),count=replaceAllInArea(area,find,String(replace&&replace.value||''));if(count)addLog('success',[`Replaced ${count} storage-value match${count===1?'':'es'}`])}
function consoleSearchValue(){const area=$('#console-input'),find=$('#console-find');return{area,find:String(find&&find.value||'')}}
function findNextConsole(){const{area,find}=consoleSearchValue();findNextInArea(area,find)}
function replaceConsoleOnce(){const{area,find}=consoleSearchValue(),replace=$('#console-replace');if(replaceOnceInArea(area,find,String(replace&&replace.value||''))){renderSyntax();addLog('success',['Replaced one console-code match'])}}
function replaceAllConsole(){const{area,find}=consoleSearchValue(),replace=$('#console-replace'),count=replaceAllInArea(area,find,String(replace&&replace.value||''));if(count){renderSyntax();addLog('success',[`Replaced ${count} console-code match${count===1?'':'es'}`])}}
function styleSearchValue(){ const area=$('#style-editor-value'),find=$('#style-find');return{area,find:String(find&&find.value||'')}}
function findNextStyle(){const{area,find}=styleSearchValue();findNextInArea(area,find)}
function replaceStyleOnce(){const{area,find}=styleSearchValue(),replace=$('#style-replace');if(replaceOnceInArea(area,find,String(replace&&replace.value||'')))addLog('success',['Replaced one style-value match'])}
function replaceAllStyle(){const{area,find}=styleSearchValue(),replace=$('#style-replace'),count=replaceAllInArea(area,find,String(replace&&replace.value||''));if(count)addLog('success',[`Replaced ${count} style-value match${count===1?'':'es'}`])}
function saveHtmlEditor(){const edit=htmlEdit,target=edit&&edit.target||selectedEl,area=$('#html-textarea');if(!target||!target.isConnected){addLog('error',['Edit as HTML failed: the selected element is no longer in the page.']);closeHtmlEditor();return}if(!area)return;try{if(edit&&edit.inner){const before=editableInnerHTML(target),html=area.value;target.innerHTML=html;ensureInspectorMounted();const after=editableInnerHTML(target);recordMutation('Edit inner HTML',()=>{target.innerHTML=before;ensureInspectorMounted();refreshInspectorSelection(target)},()=>{target.innerHTML=after;ensureInspectorMounted();refreshInspectorSelection(target)});closeHtmlEditor();refreshInspectorSelection(target);addLog('success',[`Inner HTML updated — <${target.tagName.toLowerCase()}>`]);return}const original=target,parent=target.parentNode;if(!parent)throw Error('The selected element has no parent');const range=target.ownerDocument.createRange();range.selectNode(original);const fragment=range.createContextualFragment(area.value.trim()),nodes=[...fragment.childNodes].filter(node=>node.nodeType===1||(node.nodeType===3&&node.textContent.trim()));if(nodes.length!==1||nodes[0].nodeType!==1)throw Error('HTML must contain exactly one root element');const replacement=nodes[0];parent.replaceChild(replacement,original);recordMutation('Edit HTML',()=>{if(replacement.parentNode===parent)parent.replaceChild(original,replacement);refreshInspectorSelection(original)},()=>{if(original.parentNode===parent)parent.replaceChild(replacement,original);refreshInspectorSelection(replacement)});closeHtmlEditor();refreshInspectorSelection(replacement);addLog('success',[`Element HTML updated — <${replacement.tagName.toLowerCase()}>`])}catch(e){addLog('error',[formatException(e,'Edit as HTML failed')])}}
function storeObject(store){const o={};try{for(let i=0;i<store.length;i++){const k=store.key(i);o[k]=store.getItem(k)}}catch(e){}return o}
function cookieObject(){const o={};try{document.cookie.split(';').map(x=>x.trim()).filter(Boolean).forEach(x=>{const i=x.indexOf('=');o[i<0?x:x.slice(0,i)]=i<0?'':x.slice(i+1)})}catch(e){}return o}
function renderStorage(){const list=$('#storage-list');if(!list)return;const q=storageSearch.trim().toLowerCase();function rows(scope,store){let html='';try{for(let i=0;i<store.length;i++){const k=store.key(i),v=store.getItem(k);if(q&&!`${k} ${v}`.toLowerCase().includes(q))continue;html+=`<div class="storage-kv"><span class="sk">${esc(k)}</span><span class="sv">${esc(v)}</span><span class="row-actions"><button class="mini" data-action="edit" data-scope="${scope}" data-key="${esc(k)}">Edit</button><button class="mini" data-action="delete" data-scope="${scope}" data-key="${esc(k)}">Delete</button></span></div>`}}catch(e){return'<div class="empty-msg">Unavailable in this page</div>'}return html||`<div class="empty-msg">${q?'No matching entries':'Empty'}</div>`}function section(scope,label,store){let count=0;try{count=store.length}catch(e){}return`<div class="storage-section"><div class="storage-head"><span>${label} (${count})</span><button class="mini" data-action="add" data-scope="${scope}">Add</button><button class="mini" data-action="clear-store" data-scope="${scope}">Clear</button></div>${rows(scope,store)}</div>`}let html='';try{html+=section('local','localStorage',localStorage)}catch(e){html+='<div class="storage-section"><div class="storage-head"><span>localStorage</span></div><div class="empty-msg">Unavailable</div></div>'}try{html+=section('session','sessionStorage',sessionStorage)}catch(e){html+='<div class="storage-section"><div class="storage-head"><span>sessionStorage</span></div><div class="empty-msg">Unavailable</div></div>'}const cs=Object.entries(cookieObject()).filter(([k,v])=>!q||`${k} ${v}`.toLowerCase().includes(q));html+=`<div class="storage-section"><div class="storage-head"><span>Cookies (${cs.length})</span><button class="mini" data-action="add-cookie">Add</button></div>${cs.length?cs.map(([k,v])=>`<div class="storage-kv"><span class="sk">${esc(k)}</span><span class="sv">${esc(v)}</span><span class="row-actions"><button class="mini" data-action="edit-cookie" data-key="${esc(k)}">Edit</button><button class="mini" data-action="delete-cookie" data-key="${esc(k)}">Delete</button></span></div>`).join(''):`<div class="empty-msg">${q?'No matching entries':'No readable cookies'}</div>`}</div>`;list.innerHTML=html}
function openStorageEditor(mode,scope,key,cookie=false){storageEdit={mode,scope,oldKey:key||'',cookie};const title=$('#storage-editor-title'),keyInput=$('#storage-editor-key'),valueInput=$('#storage-editor-value'),modal=$('#storage-editor');if(!modal||!keyInput||!valueInput)return;let value='';try{value=cookie?(cookieObject()[key]||''):(key?((scope==='local'?localStorage:sessionStorage).getItem(key)||''):'')}catch(e){}if(title)title.textContent=cookie?(mode==='add'?'Add cookie':'Edit cookie'):(mode==='add'?'Add ':'Edit ')+(scope?scope+'Storage':'storage');keyInput.value=key||'';valueInput.value=value;modal.hidden=false;setTimeout(()=>{(mode==='add'?keyInput:valueInput).focus()},0)}
function closeStorageEditor(){storageEdit=null;const modal=$('#storage-editor');if(modal)modal.hidden=true}
function saveStorageEditor(){if(!storageEdit)return;const keyInput=$('#storage-editor-key'),valueInput=$('#storage-editor-value'),newKey=keyInput.value.trim(),value=valueInput.value;if(!newKey){addLog('warn',['Storage changes not saved: a key is required.']);return}try{if(storageEdit.cookie){if(storageEdit.oldKey&&storageEdit.oldKey!==newKey)deleteCookie(storageEdit.oldKey);document.cookie=encodeURIComponent(newKey)+'='+encodeURIComponent(value)+'; path=/'}else{const store=storageEdit.scope==='local'?localStorage:sessionStorage;store.setItem(newKey,value);if(storageEdit.oldKey&&storageEdit.oldKey!==newKey)store.removeItem(storageEdit.oldKey)}closeStorageEditor();renderStorage();addLog('success',[`Storage saved: ${newKey}`])}catch(e){addLog('error',[formatException(e,'Storage save failed')])}}
function openStyleEditor(action,prop='',value=''){if(!selectedEl)return;styleEdit={action,oldProp:prop,target:selectedEl};const modal=$('#style-editor'),title=$('#style-editor-title'),property=$('#style-editor-property'),valueInput=$('#style-editor-value');if(!modal||!property||!valueInput)return;property.value=prop;valueInput.value=value||'';if(title)title.textContent=action==='add'?'Add inline style':action==='apply'?'Apply computed style':'Edit inline style';modal.hidden=false;setTimeout(()=>{(prop?valueInput:property).focus()},0)}
function closeStyleEditor(){styleEdit=null;const modal=$('#style-editor');if(modal)modal.hidden=true}
function saveStyleEditor(){if(!styleEdit)return;const property=$('#style-editor-property').value.trim(),value=$('#style-editor-value').value;if(!property){addLog('warn',['Style changes not saved: a property is required.']);return}const target=styleEdit.target;if(!target||!target.isConnected){addLog('error',['Style edit cancelled: the selected element is no longer available.']);closeStyleEditor();return}const before=target.getAttribute('style');try{if(styleEdit.oldProp&&styleEdit.oldProp!==property)target.style.removeProperty(styleEdit.oldProp);target.style.setProperty(property,value);recordStyleMutation(target,before,target.getAttribute('style'),'Edit style '+property);closeStyleEditor();refreshInspectorSelection(target);if(activeTab==='styles')renderStyles();addLog('success',[`Style saved: ${property}`])}catch(e){addLog('error',[formatException(e,'Style save failed')])}}
function snapshot(){return{time:new Date().toISOString(),title:document.title,url:location.href,localStorage:storeObject(localStorage),sessionStorage:storeObject(sessionStorage),cookies:cookieObject(),console:consoleLog,network:networkLog}}
function download(name,text,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function copyText(text){function fallback(t){try{const ta=document.createElement('textarea');ta.value=String(t??'');ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';(document.body||document.documentElement).appendChild(ta);ta.focus();ta.select();const ok=document.execCommand('copy');ta.remove();return ok?Promise.resolve():Promise.reject(Error('Clipboard copy failed'))}catch(err){return Promise.reject(err)}}if(navigator.clipboard&&navigator.clipboard.writeText){return navigator.clipboard.writeText(text).catch(()=>fallback(text))}return fallback(text)}
function deleteCookie(k){document.cookie=encodeURIComponent(k)+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';document.cookie=encodeURIComponent(k)+'=; max-age=0; path=/'}
function captureScreenshot(){const w=innerWidth,h=innerHeight,clone=document.documentElement.cloneNode(true),dev=clone.querySelector('#__ipad_devtools__');if(dev)dev.remove();const b=clone.querySelector('body');if(!b)throw Error('No body');const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n').replace(/<\/style/gi,'<\\/style');const bg=getComputedStyle(document.body).backgroundColor||'#fff';const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px;overflow:hidden;background:${bg}"><style>${css}</style>${b.innerHTML}</div></foreignObject></svg>`;return new Promise((resolve,reject)=>{const im=new Image;im.onload=()=>{try{const c=document.createElement('canvas');c.width=w*devicePixelRatio;c.height=h*devicePixelRatio;const x=c.getContext('2d');x.scale(devicePixelRatio,devicePixelRatio);x.drawImage(im,0,0);c.toBlob(blob=>blob?resolve(blob):reject(Error('Screenshot is not supported here')),'image/png')}catch(e){reject(e)}};im.onerror=()=>reject(Error('Screenshot is not supported by this browser'));im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function renderStyles(){const pane=$('#styles-pane');if(!pane)return;if(!selectedEl){pane.innerHTML='<div class="empty-msg">Select an element in Elements to inspect its styles</div>';return}try{const context=getInspectorContext(),cs=(context&&context.window&&context.window.getComputedStyle?context.window.getComputedStyle(selectedEl):getComputedStyle(selectedEl)),props=['display','position','width','height','margin','padding','background','color','font-size','font-weight','font-family','border','border-radius','z-index','opacity','transform','flex','grid','overflow','box-shadow','cursor','line-height','text-align','top','left','right','bottom','white-space'],box=selectedEl.getBoundingClientRect(),q=styleSearch.trim().toLowerCase(),inlineAll=[...selectedEl.style].map(prop=>[prop,selectedEl.style.getPropertyValue(prop)]),inline=inlineAll.filter(([prop,value])=>!q||`${prop} ${value}`.toLowerCase().includes(q));let inlineRows=inline.length?inline.map(([prop,value])=>`<div class="style-row"><span class="sk2">${esc(prop)}</span><span class="sv2">${esc(value)}</span><span class="style-actions"><button class="style-action" data-style-action="edit" data-style-prop="${esc(prop)}">Edit</button><button class="style-action" data-style-action="delete" data-style-prop="${esc(prop)}">Delete</button></span></div>`).join(''):'<div class="empty-msg">No matching inline styles</div>';let h=`<div id="styles-tools" class="tool-row"><input id="styles-search" class="panel-search" type="search" value="${esc(styleSearch)}" placeholder="Search styles..." autocapitalize="off" autocorrect="off" spellcheck="false"><span class="tool-label">${esc(selectedEl.tagName.toLowerCase())} inline styles</span><button class="mini" data-style-action="add">Add property</button><button class="mini" data-style-action="clear">Clear inline</button><button class="mini" data-style-action="undo" ${undoStack.length?'':'disabled'}>Undo</button><button class="mini" data-style-action="redo" ${redoStack.length?'':'disabled'}>Redo</button></div><div class="styles-pane-inner"><div class="style-section"><h4>Box Model</h4>${[['top',box.top],['left',box.left],['width',box.width],['height',box.height]].map(([k,v])=>`<div class="style-row"><span class="sk2">${k}</span><span class="sv2">${Math.round(v)}px</span><span></span></div>`).join('')}</div><div class="style-section"><h4>Inline Styles (${inline.length}${q?' matching':''})</h4>${inlineRows}</div><div class="style-section"><h4>Computed Styles</h4>`;props.forEach(p=>{const v=cs.getPropertyValue(p);if(v&&v!=='none'&&v!=='normal'&&v!=='0px'&&v!=='auto'&&(!q||`${p} ${v}`.toLowerCase().includes(q)))h+=`<div class="style-row"><span class="sk2">${p}</span><span class="sv2">${esc(v)}</span><span class="style-actions"><button class="style-action" data-style-action="apply" data-style-prop="${esc(p)}" data-style-value="${esc(v)}">Set</button></span></div>`});pane.innerHTML=h+'</div></div>'}catch(e){pane.innerHTML='<div class="empty-msg">'+esc(e.message)+'</div>'}}
function switchTab(name){activeTab=name;shadow.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===name));['console','elements','frames','network','storage','styles','sources','performance','userscripts','extensions'].forEach(t=>{const p=shadow.getElementById(t+'-pane');if(p)p.classList.toggle('active',t===name)});if(name==='elements')renderDom();if(name==='frames')refreshFrameContexts();if(name==='network'){refreshFrameContexts();importPerformanceResources();renderNetwork()}if(name==='storage')renderStorage();if(name==='styles')renderStyles();if(name==='sources')renderSources();if(name==='performance')renderPerformance();if(name==='userscripts')renderUserScriptList();if(name==='extensions')renderExtensionsView()}
shadow.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>switchTab(t.dataset.tab)));
$('#console-context-select').addEventListener('change',e=>selectConsoleContext(e.target.value));$('#inspector-context-select').addEventListener('change',e=>selectInspectorContext(e.target.value,true));$('#network-frame-filter').addEventListener('change',e=>{networkFrameFilter=e.target.value;renderNetwork()});$('#frames-tools').addEventListener('click',e=>{if(e.target.closest('[data-frame-tool="refresh"]'))refreshFrameContexts()});$('#frames-list').addEventListener('click',handleFrameAction);
$('#elements-search').addEventListener('input',e=>{elementSearch=e.target.value;renderDom()});$('#styles-pane').addEventListener('input',e=>{if(e.target.id==='styles-search'){styleSearch=e.target.value;const pos=styleSearch.length;renderStyles();const next=$('#styles-search');if(next){next.focus();next.setSelectionRange(pos,pos)}}});$('#network-search').addEventListener('input',e=>{networkSearch=e.target.value;renderNetwork()});$('#network-status-filter').addEventListener('change',e=>{networkFilter=e.target.value;renderNetwork()});$('#network-rule-action').addEventListener('change',e=>{$('#network-rule-target').hidden=e.target.value!=='redirect'});$('#network-rule-tools').addEventListener('click',handleNetworkRuleAction);$('#network-rules-list').addEventListener('click',handleNetworkRuleAction);renderNetworkRules();shadow.querySelector('#network-pane').addEventListener('click',e=>{const filterPill=e.target.closest('[data-net-filter]');if(filterPill){networkTypeFilter=filterPill.dataset.netFilter;shadow.querySelectorAll('.net-pill').forEach(b=>b.classList.toggle('active',b===filterPill));renderNetwork();return}const toolBtn=e.target.closest('[data-network-tool]');if(toolBtn){const tool=toolBtn.dataset.networkTool;if(tool==='clear'){clearNetworkLog()}else if(tool==='rules'){const drawer=$('#network-rules-drawer');if(drawer)drawer.hidden=!drawer.hidden}else if(tool==='export')exportNetworkHAR();else if(tool==='rescan'){importPerformanceResources();renderNetwork();addLog('info',['Scanned page resources via Performance API'])}return}});$('#storage-search').addEventListener('input',e=>{storageSearch=e.target.value;renderStorage()});$('#sources-search').addEventListener('input',renderSources);$('#sources-tools').addEventListener('click',e=>{if(e.target.closest('[data-sources-action="refresh"]'))renderSources()});$('#sources-list').addEventListener('click',e=>{const b=e.target.closest('[data-source-copy]');if(!b)return;const entry=sourceEntries[Number(b.dataset.sourceCopy)];if(entry)copyText(entry.value).then(()=>addLog('success',['Source copied'])).catch(error=>addLog('error',[formatException(error,'Copy failed')]))});$('#performance-tools').addEventListener('click',e=>{if(e.target.closest('[data-performance-action="refresh"]'))renderPerformance()});
$('#clear-btn').addEventListener('click',()=>{if(activeTab==='console'){$('#log-list').innerHTML='';consoleLog=[]}else if(activeTab==='network'){networkLog=[];renderNetwork();const detail=$('#network-detail');if(detail)detail.hidden=true}else if(activeTab==='storage'){try{localStorage.clear();sessionStorage.clear();renderStorage();addLog('success',['Storage cleared'])}catch(e){addLog('error',[e.message])}}});
$('#collapse-btn').addEventListener('click',()=>{collapsed=!collapsed;wrap.style.setProperty('--ph',(collapsed?PANEL_MIN:panelH)+'px');$('#collapse-btn').innerHTML=(collapsed?ICONS.expand:ICONS.collapse)+`<span>${collapsed?'Expand':'Collapse'}</span>`;$('#rerun-compact-btn').hidden=!collapsed});
function closeDevTools(permanent=false){if(!permanent){minimizeDevTools();return}if(inspectorClosed)return;inspectorClosed=true;cleanupFrameMonitoring();if(mountHeartbeat)clearInterval(mountHeartbeat);if(mountObserver)mountObserver.disconnect();root.hidden=true;root.style.setProperty('display','none','important');if(launcherPill){launcherPill.hidden=true;launcherPill.style.setProperty('display','none','important');if(launcherPill.parentNode)launcherPill.parentNode.removeChild(launcherPill)}try{window.removeEventListener('error',pageErrorHandler);window.removeEventListener('unhandledrejection',unhandledRejectionHandler);window.removeEventListener('pagehide',handleFramePageHide);window.removeEventListener('pageshow',handleFramePageShow);flushPreviousState();clearInterval(previousStateInterval);['log','warn','error','info','debug'].forEach(m=>{if(originalConsole[m])console[m]=originalConsole[m]});stopElementPicker();clearHighlight();uninstallUserScriptNavigationObserver();restoreNetworkInterception();releaseAllVirtualKeys();if(virtualKeyRoot){if(virtualKeyRoot.parentNode)virtualKeyRoot.parentNode.removeChild(virtualKeyRoot);virtualKeyRoot=null}}catch(error){try{if(originalConsole.error)originalConsole.error('iPad DevTools close cleanup failed:',error)}catch(e){}}finally{if(marker&&marker.parentNode)marker.parentNode.removeChild(marker);if(userNotificationRoot){userNotificationRoot.remove();userNotificationRoot=null}if(root.parentNode)root.parentNode.removeChild(root);try{delete window.__ipad_devtools_instance__}catch(e){window.__ipad_devtools_instance__=undefined}}}let closeConfirmTimer=0;const closeButton=$('#close-btn');if(closeButton){closeButton.dataset.loaderCloseFallback="1";closeButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(!closeConfirmTimer){closeButton.innerHTML=ICONS.close+'<span>Confirm Close</span>';closeButton.style.setProperty('background','#e06b75','important');closeButton.style.setProperty('color','#fff','important');closeConfirmTimer=setTimeout(()=>{closeButton.innerHTML=ICONS.close+'<span>Close</span>';closeButton.style.removeProperty('background');closeButton.style.removeProperty('color');closeConfirmTimer=0},3000);return}clearTimeout(closeConfirmTimer);closeConfirmTimer=0;closeButton.textContent='Close';closeButton.style.removeProperty('background');closeButton.style.removeProperty('color');minimizeDevTools();addLog('info',['DevTools minimized to floating launcher pill. Tap DevTools pill to reopen.'])})}
const input=$('#console-input');function execJS(){const code=input.value.trim();if(!code){addLog('warn',['Nothing executed: the editor is empty.']);return}if(!settings.pageScripts||!executionAvailable){renderExecutionStatus();addLog('warn',[executionReason||'Console execution is unavailable in this page.']);return}const context=getConsoleContext()||getFrameContext('main');if(!context||!context.accessible){addLog('warn',['The selected frame is no longer accessible. Refresh Frames or return to the Main page.']);selectConsoleContext('main',false);return}rememberCommand(code);const started=performance.now();addLog('log',[`Run started · ${context.label} · ${code}`]);if(pageEvalUnavailable&&context.id==='main'){executeConsoleViaCSPFallback(code,context);input.value='';renderSyntax();hideCompletions();return}try{let result;if(context.id==='main')result=eval(code);else{const evaluator=frameSafeRead(context.window,'eval',null);if(typeof evaluator!=='function')throw Error('JavaScript evaluation is unavailable in this frame.');result=evaluator.call(context.window,code)}let thenable=false;try{thenable=!!result&&(typeof result==='object'||typeof result==='function')&&typeof result.then==='function'}catch(error){throw error}if(thenable){Promise.resolve(result).then(value=>addResultLog(value,Math.round(performance.now()-started),true),error=>addLog('error',[formatException(error,'Async execution failed')]))}else addLog('success',[formatResult(result,Math.round(performance.now()-started))])}catch(error){if(isExecutionPolicyError(error)){if(context.id==='main'){pageEvalUnavailable=true;executionAvailable=true;executionReason='';renderExecutionStatus()}executeConsoleViaCSPFallback(code,context)}else addLog('error',[formatException(error,`Execution failed in ${context.label}`)])}input.value='';renderSyntax();hideCompletions()}$('#run-btn').addEventListener('click',execJS);input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();execJS()}});input.addEventListener('input',()=>{renderSyntax();if(settings.autocomplete)showCompletions()});input.addEventListener('scroll',()=>{const layer=$('#syntax-layer');if(layer){layer.scrollTop=input.scrollTop;layer.scrollLeft=input.scrollLeft}});$('#completion-panel').addEventListener('click',e=>{const b=e.target.closest('[data-completion]');if(b)applyCompletion(b.dataset.completion)});shadow.querySelectorAll('#console-qol,#console-tools').forEach(toolbar=>toolbar.addEventListener('click',e=>{const b=e.target.closest('[data-console-action]');if(!b)return;const action=b.dataset.consoleAction;if(action==='clear-input'){input.value='';renderSyntax();hideCompletions();input.focus()}if(action==='newline')insertNewline();if(action==='previous')historyPrevious();if(action==='next')historyNext();if(action==='rerun')rerunLastCommand();if(action==='copy-log')copyConsoleLog();if(action==='find')findNextConsole();if(action==='replace')replaceConsoleOnce();if(action==='replace-all')replaceAllConsole();if(action==='suggest')showCompletions(true);if(action==='save')saveCurrentScript();if(action==='load')loadSelectedScript();if(action==='run')runSelectedScript();if(action==='rename')renameSelectedScript();if(action==='duplicate')duplicateSelectedScript();if(action==='delete')deleteSelectedScript();if(action==='export-snippets')exportSnippets();if(action==='import-snippets')$('#snippets-file').click()}));renderScriptList();renderUserScriptList();renderExtensionsView();applySettings();const userScriptSelect=$('#user-script-select');if(userScriptSelect)userScriptSelect.addEventListener('change',()=>{selectedUserScriptId=userScriptSelect.value;renderUserScriptEditor()});const globalUpdateSelect=$('#us-global-update-mode');if(globalUpdateSelect)globalUpdateSelect.addEventListener('change',()=>{settings.userScriptAutoUpdates=globalUpdateSelect.value;persistSettings();addLog('info',[`Userscript update mode set to ${globalUpdateSelect.value}`])});const globalKeyToggle=$('#us-global-keyhelper');if(globalKeyToggle)globalKeyToggle.addEventListener('change',()=>{settings.virtualKeyHelpers=globalKeyToggle.checked;persistSettings();renderVirtualKeyHelpers();addLog('info',[settings.virtualKeyHelpers?'Key controls enabled':'Key controls disabled'])});const globalPagescriptsToggle=$('#us-global-pagescripts');if(globalPagescriptsToggle)globalPagescriptsToggle.addEventListener('change',()=>{settings.pageScripts=globalPagescriptsToggle.checked;persistSettings();detectExecutionAvailability();addLog('info',[settings.pageScripts?'Page scripts enabled':'Page scripts disabled'])});$('#userscripts-pane').addEventListener('change',e=>{const cardToggle=e.target.closest('[data-us-card-action="toggle-enable"]');if(cardToggle){const id=cardToggle.dataset.scriptId,script=userScripts.find(s=>s.id===id);if(script){script.enabled=cardToggle.checked;if(!script.enabled)cleanupUserScriptHooks(script);writeUserScripts(userScripts);renderUserScriptList();renderAllScriptsView();addLog('info',[`User script ${script.enabled?'enabled':'disabled'}: ${script.name}`])}}});$('#userscripts-pane').addEventListener('click',e=>{const commandButton=e.target.closest('[data-userscript-command]');if(commandButton){const commandMap=userScriptCommands.get(selectedUserScriptId),command=commandMap&&commandMap.get(commandButton.dataset.userscriptCommand);if(command&&typeof command.callback==='function')try{command.callback({commandId:command.id,menuItemId:command.id,scriptId:selectedUserScriptId})}catch(error){addLog('error',[formatException(error,'User script menu command failed')])}return}const runtimeAction=e.target.closest('[data-userscript-runtime-action]');if(runtimeAction){if(runtimeAction.dataset.userscriptRuntimeAction==='disable')disableUserScriptById(runtimeAction.dataset.userScriptId);if(runtimeAction.dataset.userscriptRuntimeAction==='disable-all')disableAllRunningUserScripts();return}const urlAction=e.target.closest('[data-userscript-url-action]');if(urlAction){if(urlAction.dataset.userscriptUrlAction==='import')importUserScriptFromURL();if(urlAction.dataset.userscriptUrlAction==='cancel')closeUserScriptURLImport();return}const selectScriptBtn=e.target.closest('[data-us-select-script]');if(selectScriptBtn){const id=selectScriptBtn.dataset.usSelectScript;if(id&&userScripts.some(s=>s.id===id)){selectedUserScriptId=id;const sel=$('#user-script-select');if(sel)sel.value=id;if(userScriptSubTab==='all')userScriptSubTab='settings';renderUserScriptEditor()}return}const cardAction=e.target.closest('[data-us-card-action]');if(cardAction){const act=cardAction.dataset.usCardAction,id=cardAction.dataset.scriptId;if(id&&userScripts.some(s=>s.id===id)){selectedUserScriptId=id;const sel=$('#user-script-select');if(sel)sel.value=id;if(act==='settings')switchUserScriptSubTab('settings');else if(act==='storage')switchUserScriptSubTab('storage');else if(act==='editor')switchUserScriptSubTab('editor');else if(act==='run'){const script=userScripts.find(s=>s.id===id);if(script)runUserScript(script,false,true)}else if(act==='toggle-enable'){const script=userScripts.find(s=>s.id===id);if(script){script.enabled=cardAction.checked;if(!script.enabled)cleanupUserScriptHooks(script);writeUserScripts(userScripts);renderUserScriptList();renderAllScriptsView();addLog('info',[`User script ${script.enabled?'enabled':'disabled'}: ${script.name}`])}}else if(act==='delete'){const script=userScripts.find(s=>s.id===id);if(script&&confirm(`Delete user script “${script.name}”?`)){cleanupUserScriptHooks(script);userScriptRuntime.delete(script.id);userScripts=userScripts.filter(s=>s.id!==script.id);if(selectedUserScriptId===script.id)selectedUserScriptId=userScripts[0]?.id||'';writeUserScripts(userScripts);renderUserScriptList();renderAllScriptsView();addLog('success',[`User script deleted: ${script.name}`])}}}return}const subtabBtn=e.target.closest('[data-us-tab]');if(subtabBtn){switchUserScriptSubTab(subtabBtn.dataset.usTab);return}const settingsAction=e.target.closest('[data-userscript-settings-action]');if(settingsAction){const act=settingsAction.dataset.userscriptSettingsAction;if(act==='save')saveUserScriptSettings();if(act==='reset')resetUserScriptSettings();return}const storageAction=e.target.closest('[data-userscript-storage-action]');if(storageAction){const act=storageAction.dataset.userscriptStorageAction;if(act==='add')openUserScriptStorageModal('add');if(act==='clear')clearAllUserScriptStorage();if(act==='export')exportUserScriptStorage();if(act==='import')$('#us-storage-file').click();if(act==='refresh')renderUserScriptStorage();return}const storageRowBtn=e.target.closest('[data-us-storage-row-action]');if(storageRowBtn){const act=storageRowBtn.dataset.usStorageRowAction,key=storageRowBtn.dataset.key;if(act==='edit')openUserScriptStorageModal('edit',key);if(act==='delete')deleteUserScriptStorageKey(key);if(act==='copy'){const script=selectedUserScript();if(script&&script.values&&Object.prototype.hasOwnProperty.call(script.values,key)){const val=script.values[key],strVal=typeof val==='object'&&val!==null?JSON.stringify(val,null,2):String(val??'');copyText(strVal).then(()=>{addLog('success',[`Storage value copied for key: ${key}`]);setUserScriptActionStatus(`Copied value for ${key}.`,'success')}).catch(err=>{addLog('error',[formatException(err,'Copy failed')])})}}return}const button=e.target.closest('[data-userscript-action]');if(!button)return;const action=button.dataset.userscriptAction;if(action==='import')$('#userscript-file').click();if(action==='import-url')openUserScriptURLImport();if(action==='new')newUserScript();if(action==='export-all')exportUserScripts();if(action==='check-updates')checkAllUserScriptUpdates();if(action==='export-selected')exportSelectedUserScript();if(action==='check-update')checkSelectedUserScriptUpdate();if(action==='rollback')rollbackSelectedUserScript();if(action==='save')saveSelectedUserScript();if(action==='run')runUserScript(selectedUserScript(),false,true);if(action==='run-matching')runMatchingEnabledUserScripts();if(action==='toggle')toggleSelectedUserScript();if(action==='delete')deleteSelectedUserScript();if(action==='enable-all'){userScripts.forEach(s=>s.enabled=true);writeUserScripts(userScripts);renderUserScriptList();renderAllScriptsView();addLog('success',['All user scripts enabled'])}if(action==='disable-all'){userScripts.forEach(s=>{s.enabled=false;cleanupUserScriptHooks(s)});writeUserScripts(userScripts);renderUserScriptList();renderAllScriptsView();addLog('info',['All user scripts disabled'])}if(action==='erase-all'){if(confirm('Erase all installed user scripts? This cannot be undone.')){userScripts.forEach(s=>cleanupUserScriptHooks(s));userScripts=[];selectedUserScriptId='';writeUserScripts(userScripts);renderUserScriptList();renderAllScriptsView();addLog('warn',['All user scripts erased'])}}});
const storageEditorModal=$('#us-storage-editor');if(storageEditorModal){storageEditorModal.addEventListener('click',e=>{const cancelBtn=e.target.closest('[data-us-storage-editor="cancel"]');if(cancelBtn){closeUserScriptStorageModal();return}const saveBtn=e.target.closest('[data-us-storage-editor="save"]');if(saveBtn){saveUserScriptStorageModal();return}const formatBtn=e.target.closest('[data-us-storage-editor="format"]');if(formatBtn){formatUserScriptStorageEditorJSON();return}})}
const usStorageSearchInput=$('#us-storage-search');if(usStorageSearchInput)usStorageSearchInput.addEventListener('input',e=>{userScriptStorageSearch=e.target.value;renderUserScriptStorage()});
const usStorageFileInput=$('#us-storage-file');if(usStorageFileInput)usStorageFileInput.addEventListener('change',e=>{importUserScriptStorageFile(e.target.files[0]);e.target.value=''});$('#snippets-file').addEventListener('change',e=>{importSnippetsFile(e.target.files[0]);e.target.value=''});$('#userscript-file').addEventListener('change',e=>{importUserScriptFile(e.target.files[0]);e.target.value=''});$('#log-list').addEventListener('click',e=>{const b=e.target.closest('[data-log-copy]');if(!b)return;const record=consoleLog[Number(b.dataset.logCopy)];if(!record)return;copyText(record.detail!==undefined?record.detail:record.text).then(()=>addLog('success',['Log entry copied'])).catch(error=>addLog('error',[formatException(error,'Copy failed')]))});$('#net-list').addEventListener('click',e=>{const row=e.target.closest('[data-net-index]');if(!row)return;const index=Number(row.dataset.netIndex);showNetworkDetail(index)});$('#network-detail').addEventListener('click',e=>{const subTabBtn=e.target.closest('[data-net-subtab]');if(subTabBtn){networkDetailSubTab=subTabBtn.dataset.netSubtab;if(selectedNetworkIndex>=0)showNetworkDetail(selectedNetworkIndex);return}const b=e.target.closest('[data-network-action]');if(!b)return;const action=b.dataset.networkAction;if(action==='close'){const detail=$('#network-detail');if(detail)detail.hidden=true;selectedNetworkIndex=-1;shadow.querySelectorAll('.net-row.selected').forEach(el=>el.classList.remove('selected'));return}const index=Number(b.dataset.netIndex>=0?b.dataset.netIndex:selectedNetworkIndex),row=networkLog[index];if(!row)return;if(action==='copy-fetch'){copyText(requestAsFetch(row)).then(()=>addLog('success',['Fetch request copied'])).catch(error=>addLog('error',[formatException(error,'Copy failed')]))}else if(action==='copy-curl'){copyText(requestAsCurl(row)).then(()=>addLog('success',['cURL command copied'])).catch(error=>addLog('error',[formatException(error,'Copy failed')]))}else if(action==='copy-url'){copyText(row.url).then(()=>addLog('success',['URL copied'])).catch(error=>addLog('error',[formatException(error,'Copy failed')]))}else if(action==='copy-response'){copyText(row.preview||'').then(()=>addLog('success',['Response preview copied'])).catch(error=>addLog('error',[formatException(error,'Copy failed')]))}else if(action==='replay')replayNetworkRequest(index)});$('#rerun-compact-btn').addEventListener('click',rerunLastCommand);const settingsBtn=$('#settings-btn'),settingsDrawer=$('#settings-drawer'),themeSelect=$('#theme-select'),syntaxToggle=$('#syntax-toggle'),timestampsToggle=$('#timestamps-toggle'),autocompleteToggle=$('#autocomplete-toggle'),persistenceToggle=$('#persistence-toggle'),networkCaptureToggle=$('#network-capture-toggle'),pageScriptsToggle=$('#page-scripts-toggle'),virtualKeyToggle=$('#virtual-key-toggle'),updateMode=$('#userscript-update-mode'),settingsFile=$('#settings-file');settingsBtn.addEventListener('click',()=>{settingsDrawer.hidden=false});settingsDrawer.addEventListener('click',e=>{const b=e.target.closest('[data-settings-action]');if(!b)return;const action=b.dataset.settingsAction;if(action==='close')settingsDrawer.hidden=true;if(action==='export')exportSettingsData();if(action==='import')settingsFile.click();if(action==='erase')eraseSavedData();if(action==='unload'){if(confirm('Completely unload iPad DevTools from this page?'))closeDevTools(true)}if(action==='compat')runCompatibilityCheck()});themeSelect.addEventListener('change',()=>{settings.theme=themeSelect.value;persistSettings();applySettings();addLog('success',[`Theme changed to ${themeSelect.options[themeSelect.selectedIndex].text}`])});syntaxToggle.addEventListener('change',()=>{settings.syntax=syntaxToggle.checked;persistSettings();applySettings()});timestampsToggle.addEventListener('change',()=>{settings.timestamps=timestampsToggle.checked;persistSettings();applySettings()});autocompleteToggle.addEventListener('change',()=>{settings.autocomplete=autocompleteToggle.checked;persistSettings();applySettings()});persistenceToggle.addEventListener('change',()=>{settings.experimentalPersistence=true;persistenceToggle.checked=true;persistSettings();if(!previousStateInterval)previousStateInterval=setInterval(savePreviousState,5000);savePreviousState();addLog('info',['Previous state persistence is always enabled'])});networkCaptureToggle.addEventListener('change',()=>{settings.networkCapture=networkCaptureToggle.checked;persistSettings();addLog('info',['Network capture setting saved; relaunch the bookmarklet to apply it'])});pageScriptsToggle.addEventListener('change',()=>{settings.pageScripts=pageScriptsToggle.checked;persistSettings();detectExecutionAvailability();addLog('info',[settings.pageScripts?'Page script execution enabled':'Page script execution disabled'])});virtualKeyToggle.addEventListener('change',()=>{settings.virtualKeyHelpers=virtualKeyToggle.checked;persistSettings();renderVirtualKeyHelpers();addLog('info',[settings.virtualKeyHelpers?'User-script key controls enabled':'User-script key controls disabled'])});updateMode.addEventListener('change',()=>{settings.userScriptAutoUpdates=updateMode.value;persistSettings();addLog('info',[settings.userScriptAutoUpdates==='trusted-auto'?'Trusted userscript updates will be installed automatically after launch checks':'Userscript updates require manual checks'])});settingsFile.addEventListener('change',e=>{importSettingsFile(e.target.files[0]);e.target.value=''})
$('#storage-pane').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.action,scope=b.dataset.scope,key=b.dataset.key;try{const store=scope==='local'?localStorage:sessionStorage;if(a==='add')openStorageEditor('add',scope,'',false);else if(a==='edit')openStorageEditor('edit',scope,key,false);else if(a==='delete'){if(confirm('Delete '+key+'?')){store.removeItem(key);renderStorage()}}else if(a==='clear-store'){if(confirm('Clear '+scope+'Storage?')){store.clear();renderStorage()}}else if(a==='cookie-editor'){openCookieEditor();return}else if(a==='export-cookies'){exportCookiesJSON();return}else if(a==='import-cookies'){const jsonStr=prompt('Paste cookies JSON:');if(jsonStr)importCookiesJSON(jsonStr);return}else if(a==='add-cookie'){openCookieEditor();$('#cookie-tool-new')?.click();return}else if(a==='edit-cookie'){openCookieEditor(key);return}else if(a==='delete-cookie'){if(confirm('Delete cookie '+key+'?')){deleteCookie(key);renderStorage()}}else if(a==='copy-state'){await copyText(JSON.stringify(snapshot(),null,2));addLog('success',['Page state copied to clipboard'])}else if(a==='export-logs'){download('ipad-devtools-'+Date.now()+'.json',JSON.stringify(snapshot(),null,2));addLog('success',['State exported'])}else if(a==='copy-url'){await copyText(location.href);addLog('success',['URL copied'])}else if(a==='screenshot'){const blob=await captureScreenshot();download('page-screenshot-'+Date.now()+'.png',blob,'image/png');addLog('success',['Screenshot downloaded'])}}catch(x){addLog('error',[formatException(x,'Storage action failed')])}});
$('#dom-tree').addEventListener('click',e=>{const toggle=e.target.closest('[data-toggle]');if(toggle){const box=shadow.getElementById(toggle.dataset.toggle);if(box){box.hidden=!box.hidden;toggle.textContent=box.hidden?'▶':'▼'}return}const row=e.target.closest('[data-node-id]');if(row)selectElement(nodeMap.get(row.dataset.nodeId)||null,row)});
$('#element-tools').addEventListener('click',e=>{const b=e.target.closest('[data-element-action]');if(!b)return;const a=b.dataset.elementAction;if(a==='undo'){undoMutation();return}if(a==='redo'){redoMutation();return}if(a==='edit')openHtmlEditor();else if(a==='delete'&&selectedEl&&!b.disabled){if(confirm('Delete '+selectedEl.tagName.toLowerCase()+' from the page?')){const removed=selectedEl,parent=removed.parentNode,next=removed.nextSibling;removed.remove();recordMutation('Delete <'+removed.tagName.toLowerCase()+'>',()=>{if(parent)parent.insertBefore(removed,next&&next.parentNode===parent?next:null);refreshInspectorSelection(removed)},()=>{removed.remove();refreshInspectorSelection(null)});refreshInspectorSelection(null)}}else if(a==='clear-highlight')clearElementSelection();else if(a==='pick'){if(pickerActive&&pickerMode==='element')stopElementPicker();else startElementPicker('element')}else if(a==='pick-frame'){if(pickerActive&&pickerMode==='frame')stopElementPicker();else startElementPicker('frame')}else if(a==='a11y')runAccessibilityCheck();else if(a==='replace-all-text')replaceAllElementText();else if(a==='stop-replace-text'){stopDynamicElementReplacement();addLog('info',['Dynamic page replacement stopped'])}});
$('#styles-pane').addEventListener('click',e=>{const b=e.target.closest('[data-style-action]');if(!b)return;const action=b.dataset.styleAction;if(action==='undo'){undoMutation();return}if(action==='redo'){redoMutation();return}if(!selectedEl)return;const target=selectedEl,before=target.getAttribute('style'),prop=b.dataset.styleProp;try{if(action==='add'){openStyleEditor('add');return}else if(action==='edit'){openStyleEditor('edit',prop,target.style.getPropertyValue(prop));return}else if(action==='apply'){openStyleEditor('apply',prop,b.dataset.styleValue||'');return}else if(action==='delete'){if(!confirm(`Delete inline style ${prop}?`))return;target.style.removeProperty(prop);recordStyleMutation(target,before,target.getAttribute('style'),'Delete style '+prop);addLog('success',[`Style deleted: ${prop}`])}else if(action==='clear'){if(!confirm('Clear all inline styles on this element?'))return;target.removeAttribute('style');recordStyleMutation(target,before,target.getAttribute('style'),'Clear inline styles');addLog('success',['All inline styles cleared'])}renderStyles()}catch(error){addLog('error',[formatException(error,'Style edit failed')])}});
shadow.addEventListener('click',e=>{const a=e.target.closest('[data-editor-action]');if(!a)return;if(a.dataset.editorAction==='cancel')closeHtmlEditor();if(a.dataset.editorAction==='save')saveHtmlEditor()});shadow.addEventListener('click',e=>{const a=e.target.closest('[data-html-action]');if(!a)return;if(a.dataset.htmlAction==='find')findNextHtml();if(a.dataset.htmlAction==='replace')replaceHtmlOnce();if(a.dataset.htmlAction==='replace-all')replaceAllHtml()});shadow.addEventListener('click',e=>{const a=e.target.closest('[data-storage-editor]');if(a){if(a.dataset.storageEditor==='cancel')closeStorageEditor();if(a.dataset.storageEditor==='save')saveStorageEditor();if(a.dataset.storageEditor==='find')findNextStorage();if(a.dataset.storageEditor==='replace')replaceStorageOnce();if(a.dataset.storageEditor==='replace-all')replaceAllStorage();return}const b=e.target.closest('[data-style-editor]');if(b){if(b.dataset.styleEditor==='cancel')closeStyleEditor();if(b.dataset.styleEditor==='save')saveStyleEditor();if(b.dataset.styleEditor==='find')findNextStyle();if(b.dataset.styleEditor==='replace')replaceStyleOnce();if(b.dataset.styleEditor==='replace-all')replaceAllStyle()}});
let drag=false,startY=0,startH=0;const dragbar=$('#dragbar');function move(y){const dy=startY-y;panelH=Math.max(PANEL_MIN+10,Math.min(innerHeight-60,startH+dy));if(!collapsed)wrap.style.setProperty('--ph',panelH+'px')}dragbar.addEventListener('touchstart',e=>{drag=true;startY=e.touches[0].clientY;startH=panelH;e.preventDefault()},{passive:false});document.addEventListener('touchmove',e=>{if(drag){move(e.touches[0].clientY);e.preventDefault()}},{passive:false});document.addEventListener('touchend',()=>drag=false);dragbar.addEventListener('mousedown',e=>{drag=true;startY=e.clientY;startH=panelH});document.addEventListener('mousemove',e=>{if(drag)move(e.clientY)});document.addEventListener('mouseup',()=>drag=false);
const mount=getInspectorMountTarget();if(!mount)throw Error('This page does not expose a mountable document');mount.appendChild(root);mount.appendChild(launcherPill);if(settings.networkCapture)try{interceptNetwork()}catch(e){addLog('warn',['Network hooks disabled in this restricted page — '+(e.message||e)])}else addLog('info',['Network capture is disabled in Settings']);marker=document.createElement('div');marker.id='__ipad_devtools_highlight__';marker.hidden=true;marker.style.cssText='position:fixed;z-index:2147483646;pointer-events:none;border:3px solid #ffd43b;background:#ffd43b2e;border-radius:3px;box-shadow:0 0 0 2px #111,0 0 0 5px #ffd43b,0 0 28px #ffd43bcc;transition:top .08s,left .08s,width .08s,height .08s';marker.innerHTML='<span style="position:absolute;top:-27px;left:-3px;background:#ffd43b;color:#111;padding:4px 7px;border-radius:3px;box-shadow:0 2px 7px #000c;font:600 11px SF Mono,Fira Code,monospace;white-space:nowrap"></span>';mount.appendChild(marker);startFrameMonitoring();window.addEventListener('pagehide',handleFramePageHide);window.addEventListener('pageshow',handleFramePageShow);window.addEventListener('scroll',()=>{highlightElement(selectedEl);scheduleFramePickerOverlayRefresh()},true);window.addEventListener('resize',()=>{highlightElement(selectedEl);scheduleFrameRefresh();scheduleFramePickerOverlayRefresh()});if(settings.experimentalPersistence){restorePreviousState();previousStateInterval=setInterval(savePreviousState,5000)}window.addEventListener('pagehide',flushPreviousState);window.addEventListener('beforeunload',flushPreviousState);window.addEventListener('unload',flushPreviousState);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushPreviousState()});
let mountGuardianThrottled=false;function checkAndRestoreMount(){if(inspectorClosed||mountGuardianThrottled)return;mountGuardianThrottled=true;const m=getInspectorMountTarget();if(m&&(!root.isConnected||root.parentNode!==m||(launcherPill&&!launcherPill.isConnected)))ensureInspectorMounted();setTimeout(()=>{mountGuardianThrottled=false},60)}
let mountObserver=null;try{mountObserver=new MutationObserver(checkAndRestoreMount);mountObserver.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
const mountHeartbeat=setInterval(checkAndRestoreMount,500);
['DOMContentLoaded','load','pageshow','popstate','hashchange','visibilitychange','fullscreenchange','webkitfullscreenchange'].forEach(type=>{window.addEventListener(type,checkAndRestoreMount,true);document.addEventListener(type,checkAndRestoreMount,true)});
window.__ipad_devtools_instance__={restore:restoreDevTools,minimize:minimizeDevTools,toggle:toggleDevTools,close:closeDevTools,ensureMounted:ensureInspectorMounted,getNetworkLog:()=>networkLog,renderNetwork:renderNetwork,showNetworkDetail:showNetworkDetail,setNetworkTypeFilter:(t)=>{networkTypeFilter=t;renderNetwork();},clearNetworkLog:clearNetworkLog,exportNetworkHAR:exportNetworkHAR,importPerformanceResources:importPerformanceResources,getDetailedCookies:getDetailedCookies,setDetailedCookie:setDetailedCookie,deleteDetailedCookie:deleteDetailedCookie,openCookieEditor:openCookieEditor,loadExtensions:loadExtensions,registerParsedExtension:registerParsedExtension,runMatchingExtensions:runMatchingExtensions,extractExtensionId:extractExtensionId,tryDecodeJWT:tryDecodeJWT};

// ==========================================
// IN-BUILT COOKIE EDITOR ENGINE
// ==========================================
let selectedCookieName = null;

function getDetailedCookies() {
  const raw = document.cookie;
  if (!raw || !raw.trim()) return [];
  return raw.split(';').map(item => {
    const part = item.trim();
    if (!part) return null;
    const eq = part.indexOf('=');
    const name = eq >= 0 ? decodeURIComponent(part.slice(0, eq).trim()) : decodeURIComponent(part);
    const rawVal = eq >= 0 ? part.slice(eq + 1).trim() : '';
    let decodedVal = rawVal;
    try { decodedVal = decodeURIComponent(rawVal); } catch(e) {}
    const size = (name.length + rawVal.length);
    return {
      name,
      value: decodedVal,
      rawValue: rawVal,
      domain: location.hostname,
      path: '/',
      size,
      expires: 'Session',
      sameSite: 'Lax',
      secure: location.protocol === 'https:'
    };
  }).filter(Boolean);
}

function setDetailedCookie(cookie) {
  const name = encodeURIComponent(String(cookie.name || '').trim());
  if (!name) throw new Error('Cookie name cannot be empty');
  const value = encodeURIComponent(String(cookie.value ?? ''));
  let str = `${name}=${value}`;
  if (cookie.path) str += `; path=${cookie.path}`;
  else str += '; path=/';
  if (cookie.domain && cookie.domain !== 'localhost' && !cookie.domain.includes(':')) {
    str += `; domain=${cookie.domain}`;
  }
  if (cookie.expires && cookie.expires !== 'Session') {
    const expDate = new Date(cookie.expires);
    if (!isNaN(expDate.getTime())) {
      str += `; expires=${expDate.toUTCString()}`;
    }
  }
  if (cookie.sameSite && cookie.sameSite !== 'Default') {
    str += `; SameSite=${cookie.sameSite}`;
  }
  if (cookie.secure || (cookie.sameSite === 'None')) {
    str += '; Secure';
  }
  document.cookie = str;
  return str;
}

function deleteDetailedCookie(name, domain = '', path = '') {
  const encName = encodeURIComponent(name);
  const past = 'Thu, 01 Jan 1970 00:00:00 GMT';
  const paths = [path || '/', '/', location.pathname, ''];
  const domains = [domain, location.hostname, '.' + location.hostname, ''];
  paths.forEach(p => {
    domains.forEach(d => {
      let s = `${encName}=; expires=${past}; max-age=0`;
      if (p) s += `; path=${p}`;
      if (d && d !== 'localhost') s += `; domain=${d}`;
      document.cookie = s;
    });
  });
}

function tryDecodeJWT(val) {
  const parts = String(val || '').split('.');
  if (parts.length === 3) {
    try {
      const b64 = (s) => atob(s.replace(/-/g, '+').replace(/_/g, '/'));
      const header = JSON.parse(b64(parts[0]));
      const payload = JSON.parse(b64(parts[1]));
      return { header, payload };
    } catch(e) {}
  }
  return null;
}

function openCookieEditor(selectName) {
  const drawer = $('#cookie-editor-drawer');
  if (!drawer) return;
  drawer.hidden = false;
  renderCookieEditor(selectName);
}

function closeCookieEditor() {
  const drawer = $('#cookie-editor-drawer');
  if (drawer) drawer.hidden = true;
  renderStorage();
}

function renderCookieEditor(selectName) {
  const list = $('#cookie-items-list');
  const countPill = $('#cookie-count-pill');
  if (!list) return;
  const cookies = getDetailedCookies();
  if (countPill) countPill.textContent = `${cookies.length} cookie${cookies.length === 1 ? '' : 's'}`;
  
  const q = String($('#cookie-search-input')?.value || '').toLowerCase().trim();
  const filtered = cookies.filter(c => !q || c.name.toLowerCase().includes(q) || c.value.toLowerCase().includes(q));

  if (!filtered.length) {
    list.innerHTML = '<div style="padding:24px;text-align:center;color:#8d98a8;font-size:11px">No cookies found</div>';
    if (!selectName) {
      const empty = $('#cookie-form-empty');
      const content = $('#cookie-form-content');
      if (empty) empty.hidden = false;
      if (content) content.hidden = true;
    }
    return;
  }

  list.innerHTML = filtered.map(c => {
    const isSelected = selectedCookieName === c.name || selectName === c.name;
    return `<div class="cookie-item${isSelected ? ' active' : ''}" data-cookie-name="${esc(c.name)}"><span style="color:#f59e0b">${ICONS.cookie}</span><span class="cookie-item-name">${esc(c.name)}</span><span class="cookie-item-size">${c.size} B</span></div>`;
  }).join('');

  const targetName = selectName || selectedCookieName || (filtered[0] ? filtered[0].name : null);
  if (targetName) {
    selectCookieForEdit(targetName);
  }
}

function selectCookieForEdit(name) {
  selectedCookieName = name;
  shadow.querySelectorAll('.cookie-item').forEach(el => {
    el.classList.toggle('active', el.dataset.cookieName === name);
  });
  const empty = $('#cookie-form-empty');
  const content = $('#cookie-form-content');
  if (empty) empty.hidden = true;
  if (content) content.hidden = false;

  const cookies = getDetailedCookies();
  const c = cookies.find(item => item.name === name) || {
    name: name || '',
    value: '',
    domain: location.hostname,
    path: '/',
    expires: 'Session',
    sameSite: 'Lax',
    secure: location.protocol === 'https:'
  };

  const nameInput = $('#cookie-edit-name');
  const valInput = $('#cookie-edit-value');
  const domainInput = $('#cookie-edit-domain');
  const pathInput = $('#cookie-edit-path');
  const expInput = $('#cookie-edit-expires');
  const sameSiteSelect = $('#cookie-edit-samesite');
  const secureCheck = $('#cookie-edit-secure');
  const jwtBox = $('#cookie-jwt-box');

  if (nameInput) nameInput.value = c.name;
  if (valInput) valInput.value = c.value;
  if (domainInput) domainInput.value = c.domain || location.hostname;
  if (pathInput) pathInput.value = c.path || '/';
  if (expInput) expInput.value = c.expires || 'Session';
  if (sameSiteSelect) sameSiteSelect.value = c.sameSite || 'Lax';
  if (secureCheck) secureCheck.checked = Boolean(c.secure);

  // Check if value is JWT
  if (jwtBox) {
    const jwt = tryDecodeJWT(c.value);
    if (jwt) {
      jwtBox.style.display = 'block';
      jwtBox.innerHTML = `<strong style="color:#38bdf8">Decoded JWT Token:</strong><br><span style="color:#8d98a8">Header:</span> ${esc(JSON.stringify(jwt.header))}<br><span style="color:#8d98a8">Payload:</span> ${esc(JSON.stringify(jwt.payload))}`;
    } else {
      jwtBox.style.display = 'none';
      jwtBox.innerHTML = '';
    }
  }
}

function saveCookieFromEditor() {
  const name = String($('#cookie-edit-name')?.value || '').trim();
  const value = String($('#cookie-edit-value')?.value || '');
  const domain = String($('#cookie-edit-domain')?.value || '').trim();
  const path = String($('#cookie-edit-path')?.value || '/').trim();
  const expires = String($('#cookie-edit-expires')?.value || 'Session').trim();
  const sameSite = $('#cookie-edit-samesite')?.value || 'Lax';
  const secure = Boolean($('#cookie-edit-secure')?.checked);

  if (!name) {
    alert('Cookie name is required.');
    return;
  }

  // If renaming an existing cookie, delete old first
  if (selectedCookieName && selectedCookieName !== name) {
    deleteDetailedCookie(selectedCookieName, domain, path);
  }

  try {
    setDetailedCookie({ name, value, domain, path, expires, sameSite, secure });
    const msg = $('#cookie-status-msg');
    if (msg) {
      msg.textContent = 'Saved!';
      setTimeout(() => { msg.textContent = ''; }, 2000);
    }
    selectedCookieName = name;
    renderCookieEditor(name);
    addLog('success', [`Saved cookie: ${name}`]);
  } catch(e) {
    alert('Could not save cookie: ' + e.message);
  }
}

function deleteCookieFromEditor() {
  if (!selectedCookieName) return;
  if (!confirm(`Delete cookie "${selectedCookieName}"?`)) return;
  const domain = String($('#cookie-edit-domain')?.value || '').trim();
  const path = String($('#cookie-edit-path')?.value || '/').trim();
  deleteDetailedCookie(selectedCookieName, domain, path);
  addLog('success', [`Deleted cookie: ${selectedCookieName}`]);
  selectedCookieName = null;
  renderCookieEditor();
}

function exportCookiesJSON() {
  const cookies = getDetailedCookies();
  const jsonStr = JSON.stringify(cookies, null, 2);
  download(`cookies-${location.hostname}-${Date.now()}.json`, jsonStr, 'application/json');
  addLog('success', [`Exported ${cookies.length} cookies to JSON`]);
}

function importCookiesJSON(jsonStr) {
  try {
    const list = JSON.parse(jsonStr);
    if (!Array.isArray(list)) throw new Error('Expected JSON array of cookies');
    let imported = 0;
    list.forEach(item => {
      if (item && item.name) {
        setDetailedCookie(item);
        imported++;
      }
    });
    renderCookieEditor();
    renderStorage();
    addLog('success', [`Imported ${imported} cookies`]);
    alert(`Successfully imported ${imported} cookies!`);
  } catch(e) {
    alert('Failed to import cookies: ' + e.message);
  }
}

function clearAllCookies() {
  const cookies = getDetailedCookies();
  if (!cookies.length) {
    alert('No cookies to delete.');
    return;
  }
  if (!confirm(`Delete all ${cookies.length} readable cookies on ${location.hostname}?`)) return;
  cookies.forEach(c => deleteDetailedCookie(c.name));
  selectedCookieName = null;
  renderCookieEditor();
  renderStorage();
  addLog('success', [`Cleared all cookies on ${location.hostname}`]);
}


// ==========================================
// CHROME WEB STORE CONTENT-SCRIPT SUPPORT
// ==========================================
const EXTENSIONS_KEY = '__ipad_devtools_extensions_v1__';
const extensionRuntimeRuns = new Set();
const extensionStorageListenerMap = new Map();

// EXTENSION_PACKAGE_PARSER_START
const MAX_EXTENSION_ARCHIVE_BYTES = 32 * 1024 * 1024;
const MAX_EXTENSION_ENTRY_BYTES = 2 * 1024 * 1024;
const MAX_EXTENSION_TEXT_BYTES = 3 * 1024 * 1024;
const MAX_EXTENSION_ARCHIVE_ENTRIES = 10000;

function normalizeExtensionArchivePath(value) {
  const path = String(value || '').replace(/\\/g, '/');
  if (!path || path.indexOf('\0') !== -1 || path.startsWith('/') || /^[a-z]:/i.test(path)) return '';
  const parts = path.split('/').filter(part => part && part !== '.');
  if (!parts.length || parts.some(part => part === '..')) return '';
  return parts.join('/');
}

function extensionCrc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// Raw DEFLATE fallback derived from fflate 0.8.4 (MIT); see THIRD_PARTY_NOTICES.md.
const EXTENSION_FFLATE_MODULE=(()=>{var R=Object.defineProperty;var yr=Object.getOwnPropertyDescriptor;var wr=Object.getOwnPropertyNames;var mr=Object.prototype.hasOwnProperty;var xr=(r,t)=>{for(var n in t)R(r,n,{get:t[n],enumerable:!0})},zr=(r,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of wr(t))!mr.call(r,e)&&e!==n&&R(r,e,{get:()=>t[e],enumerable:!(a=yr(t,e))||a.enumerable});return r};var Ar=r=>zr(R({},"__esModule",{value:!0}),r);var qr={};xr(qr,{inflateSync:()=>ur});var h=Uint8Array,D=Uint16Array,Mr=Int32Array,er=new h([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ir=new h([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sr=new h([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ar=function(r,t){for(var n=new D(31),a=0;a<31;++a)n[a]=t+=1<<r[a-1];for(var e=new Mr(n[30]),a=1;a<30;++a)for(var c=n[a];c<n[a+1];++c)e[c]=c-n[a]<<5|a;return{b:n,r:e}},or=ar(er,2),fr=or.b,Dr=or.r;fr[28]=258,Dr[258]=28;var sr=ar(ir,0),Ur=sr.b,jr=sr.r,Y=new D(32768);for(o=0;o<32768;++o)g=(o&43690)>>1|(o&21845)<<1,g=(g&52428)>>2|(g&13107)<<2,g=(g&61680)>>4|(g&3855)<<4,Y[o]=((g&65280)>>8|(g&255)<<8)>>1;var g,o,I=(function(r,t,n){for(var a=r.length,e=0,c=new D(t);e<a;++e)r[e]&&++c[r[e]-1];var w=new D(t);for(e=1;e<t;++e)w[e]=w[e-1]+c[e-1]<<1;var v;if(n){v=new D(1<<t);var z=15-t;for(e=0;e<a;++e)if(r[e])for(var A=e<<4|r[e],p=t-r[e],i=w[r[e]-1]++<<p,f=i|(1<<p)-1;i<=f;++i)v[Y[i]>>z]=A}else for(v=new D(a),e=0;e<a;++e)r[e]&&(v[e]=Y[w[r[e]-1]++]>>15-r[e]);return v}),B=new h(288);for(o=0;o<144;++o)B[o]=8;var o;for(o=144;o<256;++o)B[o]=9;var o;for(o=256;o<280;++o)B[o]=7;var o;for(o=280;o<288;++o)B[o]=8;var o,hr=new h(32);for(o=0;o<32;++o)hr[o]=5;var o;var Cr=I(B,9,1);var Fr=I(hr,5,1),V=function(r){for(var t=r[0],n=1;n<r.length;++n)r[n]>t&&(t=r[n]);return t},l=function(r,t,n){var a=t/8|0;return(r[a]|r[a+1]<<8)>>(t&7)&n},W=function(r,t){var n=t/8|0;return(r[n]|r[n+1]<<8|r[n+2]<<16)>>(t&7)},Tr=function(r){return(r+7)/8|0},Ir=function(r,t,n){return(t==null||t<0)&&(t=0),(n==null||n>r.length)&&(n=r.length),new h(r.subarray(t,n))};var Br=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],y=function(r,t,n){var a=new Error(t||Br[r]);if(a.code=r,Error.captureStackTrace&&Error.captureStackTrace(a,y),!n)throw a;return a},Or=function(r,t,n,a){var e=r.length,c=a?a.length:0,w=e*8,v=!n,z=t.i,A=v||z!=2,p=t.f||0,i=t.p||0,f=t.b||0,m=t.l,O=t.d,U=t.m,C=t.n;if(!e||p&&!m)return v?new h(0):n.subarray(0,t.b||0);v&&(n=new h(e*3));var E=function(rr){var tr=n.length;if(rr>tr){var nr=new h(Math.max(tr*2,rr));nr.set(n),n=nr}};do{if(!m){p=l(r,i,1);var G=l(r,i+1,3);if(i+=3,G)if(G==1)m=Cr,O=Fr,U=9,C=5;else if(G==2){var j=l(r,i,31)+257,J=l(r,i+10,15)+4,K=j+l(r,i+5,31)+1;i+=14;for(var F=new h(K),L=new h(19),s=0;s<J;++s)L[Sr[s]]=l(r,i+s*3,7);i+=J*3;for(var Q=V(L),lr=(1<<Q)-1,vr=I(L,Q,1),s=0;s<K;){var X=vr[l(r,i,lr)];i+=X&15;var u=X>>4;if(u<16)F[s++]=u;else{var M=0,Z=0;for(u==16?(Z=3+l(r,i,3),i+=2,M=F[s-1]):u==17?(Z=3+l(r,i,7),i+=3):u==18&&(Z=11+l(r,i,127),i+=7);Z--;)F[s++]=M}}var d=F.subarray(0,j),x=F.subarray(j);U=V(d),C=V(x),m=I(d,U,1),O=I(x,C,1)}else y(1);else{var u=Tr(i)+4,q=r[u-4]|r[u-3]<<8,$=u+q;if($>e){z&&y(0);break}A&&E(f+q),n.set(r.subarray(u,Math.min($,u+n.length-f)),f),t.b=f+=q,t.p=i=$*8,t.f=p;continue}if(i>w){z&&y(0);break}}A&&E(f+131072);for(var cr=(1<<U)-1,pr=(1<<C)-1,P=i;;P=i){var M=m[W(r,i)&cr],S=M>>4;if(i+=M&15,i>w){z&&y(0);break}if(M||y(2),S<256)n[f++]=S;else if(S==256){P=i,m=null;break}else{var k=S-254;if(S>264){var s=S-257,T=er[s];k=l(r,i,(1<<T)-1)+fr[s],i+=T}var H=O[W(r,i)&pr],N=H>>4;H||y(3),i+=H&15;var x=Ur[N];if(N>3){var T=ir[N];x+=W(r,i)&(1<<T)-1,i+=T}if(i>w){z&&y(0);break}A&&E(f+131072);var b=f+k;if(f<x){var _=c-x,gr=Math.min(x,b);for(_+f<0&&y(3);f<gr;++f)n[f]=a[_+f]}for(;f<b;++f)n[f]=n[f-x]}}t.l=m,t.p=P,t.b=f,t.f=p,m&&(p=1,t.m=U,t.d=O,t.n=C)}while(!p&&(A||f<n.length));return f!=n.length&&v?Ir(n,0,f):n.subarray(0,f)};var Zr=new h(0);function ur(r,t){return Or(r,{i:2},t&&t.out,t&&t.dictionary)}var Er=typeof TextDecoder<"u"&&new TextDecoder,Gr=0;try{Er.decode(Zr,{stream:!0}),Gr=1}catch{}return Ar(qr);})();
const extensionInflateRaw = EXTENSION_FFLATE_MODULE.inflateSync;

async function parseZipOrCrx(arrayBuffer) {
  let bytes;
  if (arrayBuffer instanceof ArrayBuffer) bytes = new Uint8Array(arrayBuffer);
  else if (ArrayBuffer.isView(arrayBuffer)) bytes = new Uint8Array(arrayBuffer.buffer, arrayBuffer.byteOffset, arrayBuffer.byteLength);
  else throw new Error('The extension package is not a readable binary file.');
  if (!bytes.length || bytes.byteLength > MAX_EXTENSION_ARCHIVE_BYTES) {
    throw new Error(`Extension packages must be between 1 byte and ${Math.round(MAX_EXTENSION_ARCHIVE_BYTES / 1024 / 1024)} MiB.`);
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const readU16 = offset => {
    if (offset < 0 || offset + 2 > bytes.length) throw new Error('The extension package is truncated.');
    return view.getUint16(offset, true);
  };
  const readU32 = offset => {
    if (offset < 0 || offset + 4 > bytes.length) throw new Error('The extension package is truncated.');
    return view.getUint32(offset, true);
  };
  const signatureAt = (offset, signature) => offset >= 0 && offset + 4 <= bytes.length && readU32(offset) === signature;
  let zipOffset = 0;

  // CRX2: 16-byte header followed by public key, signature, and ZIP data.
  // CRX3: 12-byte prefix, protobuf header, then ZIP data.
  if (bytes.length >= 4 && bytes[0] === 0x43 && bytes[1] === 0x72 && bytes[2] === 0x32 && bytes[3] === 0x34) {
    if (bytes.length < 12) throw new Error('The CRX header is truncated.');
    const version = readU32(4);
    if (version === 2) {
      if (bytes.length < 16) throw new Error('The CRX2 header is truncated.');
      zipOffset = 16 + readU32(8) + readU32(12);
    } else if (version === 3) {
      zipOffset = 12 + readU32(8);
    } else {
      throw new Error(`CRX version ${version} is not supported. Use a CRX2/CRX3 or ZIP package.`);
    }
    if (zipOffset < 12 || zipOffset > bytes.length - 22) throw new Error('The CRX header points outside the package.');
  }

  // Read the central directory instead of walking local headers. ZIP entries may
  // use data descriptors, which leave the local header sizes empty.
  const eocdSearchStart = Math.max(zipOffset, bytes.length - 22 - 0xffff);
  let eocd = -1;
  for (let offset = bytes.length - 22; offset >= eocdSearchStart; offset--) {
    if (!signatureAt(offset, 0x06054b50)) continue;
    const commentLength = readU16(offset + 20);
    if (offset + 22 + commentLength === bytes.length) {
      eocd = offset;
      break;
    }
  }
  if (eocd < 0) throw new Error('No ZIP end-of-directory record was found. The file may not be a CRX/ZIP package.');

  const diskNumber = readU16(eocd + 4);
  const centralDirectoryDisk = readU16(eocd + 6);
  const entriesOnDisk = readU16(eocd + 8);
  const entryCount = readU16(eocd + 10);
  const centralDirectorySize = readU32(eocd + 12);
  const centralDirectoryOffset = readU32(eocd + 16);
  if (diskNumber !== 0 || centralDirectoryDisk !== 0 || entriesOnDisk !== entryCount) {
    throw new Error('Multi-disk ZIP packages are not supported.');
  }
  if (entryCount === 0xffff || centralDirectorySize === 0xffffffff || centralDirectoryOffset === 0xffffffff) {
    throw new Error('ZIP64 extension packages are not supported.');
  }
  if (entryCount > MAX_EXTENSION_ARCHIVE_ENTRIES) throw new Error('The package contains too many archive entries.');

  const centralStart = zipOffset + centralDirectoryOffset;
  const centralEnd = centralStart + centralDirectorySize;
  if (centralStart < zipOffset || centralEnd > eocd || centralEnd > bytes.length) {
    throw new Error('The ZIP central directory is invalid or truncated.');
  }

  const decoder = new TextDecoder();
  const files = Object.create(null);
  let cursor = centralStart;
  let extractedTextBytes = 0;
  for (let index = 0; index < entryCount; index++) {
    if (cursor + 46 > centralEnd || !signatureAt(cursor, 0x02014b50)) {
      throw new Error('The ZIP central directory contains an invalid entry.');
    }
    const flags = readU16(cursor + 8);
    const method = readU16(cursor + 10);
    const expectedCrc = readU32(cursor + 16);
    const compressedSize = readU32(cursor + 20);
    const uncompressedSize = readU32(cursor + 24);
    const nameLength = readU16(cursor + 28);
    const extraLength = readU16(cursor + 30);
    const commentLength = readU16(cursor + 32);
    const localHeaderOffset = readU32(cursor + 42);
    const entryEnd = cursor + 46 + nameLength + extraLength + commentLength;
    if (entryEnd > centralEnd) throw new Error('A ZIP directory entry is truncated.');
    const rawName = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLength));
    const fileName = normalizeExtensionArchivePath(rawName);
    cursor = entryEnd;

    if (!fileName || rawName.endsWith('/')) continue;
    const lowerName = fileName.toLowerCase();
    const relevant = lowerName === 'manifest.json' || lowerName.endsWith('/manifest.json') || /\.(?:js|css)$/i.test(fileName);
    if (!relevant) continue;
    if (flags & 1) throw new Error(`The package contains an encrypted file (${fileName}).`);
    if (compressedSize === 0xffffffff || uncompressedSize === 0xffffffff || localHeaderOffset === 0xffffffff) {
      throw new Error('ZIP64 extension entries are not supported.');
    }
    if (uncompressedSize > MAX_EXTENSION_ENTRY_BYTES) {
      throw new Error(`The extension file ${fileName} exceeds the ${Math.round(MAX_EXTENSION_ENTRY_BYTES / 1024 / 1024)} MiB per-file limit.`);
    }

    const localHeader = zipOffset + localHeaderOffset;
    if (!signatureAt(localHeader, 0x04034b50)) throw new Error(`The ZIP local header for ${fileName} is missing or invalid.`);
    const localNameLength = readU16(localHeader + 26);
    const localExtraLength = readU16(localHeader + 28);
    const localNameEnd = localHeader + 30 + localNameLength;
    if (localNameEnd > bytes.length || normalizeExtensionArchivePath(decoder.decode(bytes.subarray(localHeader + 30, localNameEnd))) !== fileName) {
      throw new Error(`The ZIP filename for ${fileName} does not match its directory entry.`);
    }
    const dataStart = localNameEnd + localExtraLength;
    const dataEnd = dataStart + compressedSize;
    if (dataStart < localHeader || dataEnd > bytes.length) throw new Error(`The ZIP data for ${fileName} is truncated.`);
    const compressedData = bytes.subarray(dataStart, dataEnd);
    let contentBytes;
    if (method === 0) {
      contentBytes = compressedData;
    } else if (method === 8) {
      if (typeof DecompressionStream === 'function' && typeof Blob === 'function' && typeof Response === 'function') {
        try {
          const decompressor = new DecompressionStream('deflate-raw');
          const stream = new Blob([compressedData]).stream().pipeThrough(decompressor);
          contentBytes = new Uint8Array(await new Response(stream).arrayBuffer());
        } catch (error) {}
      }
      if (!contentBytes) {
        try {
          contentBytes = new Uint8Array(extensionInflateRaw(compressedData, { out: new Uint8Array(uncompressedSize) }));
        } catch (error) {
          throw new Error(`Could not decompress ${fileName} with this browser's ZIP support: ${error && error.message || error}`);
        }
      }
    } else {
      throw new Error(`ZIP compression method ${method} is not supported (${fileName}).`);
    }
    if (contentBytes.byteLength !== uncompressedSize) throw new Error(`The unpacked size for ${fileName} does not match the ZIP directory.`);
    if (extensionCrc32(contentBytes) !== expectedCrc) throw new Error(`The package checksum failed for ${fileName}.`);
    extractedTextBytes += contentBytes.byteLength;
    if (extractedTextBytes > MAX_EXTENSION_TEXT_BYTES) {
      throw new Error(`The unpacked JavaScript, CSS, and manifest files exceed the ${Math.round(MAX_EXTENSION_TEXT_BYTES / 1024 / 1024)} MiB limit.`);
    }
    files[fileName] = decoder.decode(contentBytes);
  }
  return files;
}

async function readExtensionUploadFile(file) {
  if (!file) throw new Error('Choose a file to upload.');
  const fileName = String(file.name || '');
  const fileSize = Number(file.size);
  if (Number.isFinite(fileSize) && fileSize > MAX_EXTENSION_ARCHIVE_BYTES) {
    throw new Error(`Extension packages must not exceed ${Math.round(MAX_EXTENSION_ARCHIVE_BYTES / 1024 / 1024)} MiB.`);
  }
  let source;
  if (typeof file.arrayBuffer === 'function') {
    source = await file.arrayBuffer();
  } else if (typeof FileReader === 'function') {
    source = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error || new Error('The selected file could not be read.'));
      reader.onabort = () => reject(new Error('Reading the selected file was cancelled.'));
      reader.readAsArrayBuffer(file);
    });
  } else {
    throw new Error('This browser cannot read the selected file. Try a current Safari version.');
  }

  let bytes;
  if (source instanceof ArrayBuffer) bytes = new Uint8Array(source);
  else if (ArrayBuffer.isView(source)) bytes = new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
  else throw new Error('The selected file did not provide readable binary data.');
  if (!bytes.length || bytes.byteLength > MAX_EXTENSION_ARCHIVE_BYTES) {
    throw new Error(`Extension packages must be between 1 byte and ${Math.round(MAX_EXTENSION_ARCHIVE_BYTES / 1024 / 1024)} MiB.`);
  }

  const isCrx = bytes.length >= 4 && bytes[0] === 0x43 && bytes[1] === 0x72 && bytes[2] === 0x32 && bytes[3] === 0x34;
  const isZip = bytes.length >= 2 && bytes[0] === 0x50 && bytes[1] === 0x4b;
  if (!isCrx && !isZip) {
    const text = new TextDecoder().decode(bytes).replace(/^\uFEFF/, '');
    const trimmed = text.trim();
    if (/\.json$/i.test(fileName) || trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try { return { kind: 'json', data: JSON.parse(text), fileName }; }
      catch (error) { throw new Error(`The selected JSON file could not be parsed: ${error && error.message || error}`); }
    }
  }

  return { kind: 'archive', files: await parseZipOrCrx(bytes), fileName };
}

function extractExtensionId(input) {
  const value = String(input || '').trim();
  if (/^[a-p]{32}$/i.test(value)) return value.toLowerCase();
  let candidate = value;
  if (/^(?:chromewebstore\.google\.com|chrome\.google\.com)\//i.test(candidate)) candidate = 'https://' + candidate;
  let url;
  try { url = new URL(candidate); } catch (error) { return null; }
  if (url.protocol !== 'https:' || !['chromewebstore.google.com', 'chrome.google.com'].includes(url.hostname.toLowerCase())) return null;
  const segments = url.pathname.split('/').filter(Boolean).reverse();
  return segments.find(segment => /^[a-p]{32}$/i.test(segment))?.toLowerCase() || null;
}
// EXTENSION_PACKAGE_PARSER_END

// EXTENSION_DISCOVERY_TEST_START
function cleanExtensionSearchText(value) {
  return String(value || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\\u002f/gi, '/')
    .replace(/\\u0026/gi, '&')
    .replace(/\\u003a/gi, ':')
    .replace(/\\u003d/gi, '=')
    .replace(/\\\//g, '/')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, number) => String.fromCharCode(Number(number)))
    .replace(/&#x([\da-f]+);/gi, (_, number) => String.fromCharCode(parseInt(number, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveGoogleStoreResultLink(input) {
  let candidate = cleanExtensionSearchText(input).trim();
  for (let redirectDepth = 0; redirectDepth < 4; redirectDepth++) {
    let url;
    try { url = new URL(candidate, 'https://chromewebstore.google.com/'); }
    catch (error) { return null; }
    const host = url.hostname.toLowerCase();
    if (url.protocol === 'https:' && (host === 'chromewebstore.google.com' || host === 'chrome.google.com')) {
      const id = extractExtensionId(url.href);
      return id ? { id, url: `https://chromewebstore.google.com/detail/${id}` } : null;
    }
    if (url.protocol !== 'https:' || !['duckduckgo.com', 'www.duckduckgo.com', 'google.com', 'www.google.com'].includes(host)) return null;
    const next = url.searchParams.get('uddg') || url.searchParams.get('url') || url.searchParams.get('q');
    if (!next || next === candidate) return null;
    candidate = next;
  }
  return null;
}

function readEmbeddedJsonValue(source, start) {
  const opening = source[start];
  if (opening !== '{' && opening !== '[') return '';
  const stack = [];
  let quoted = false;
  let escaped = false;
  for (let index = start; index < source.length; index++) {
    const character = source[index];
    if (quoted) {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === '"') quoted = false;
      continue;
    }
    if (character === '"') { quoted = true; continue; }
    if (character === '{' || character === '[') stack.push(character);
    else if (character === '}' || character === ']') {
      const expected = character === '}' ? '{' : '[';
      if (stack.pop() !== expected) return '';
      if (!stack.length) return source.slice(start, index + 1);
    }
  }
  return '';
}

function collectGoogleStoreResultsFromJson(value, add, state = { nodes: 0 }) {
  if (!value || typeof value !== 'object' || state.nodes++ > 40000) return;
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index++) {
      const item = value[index];
      if (typeof item === 'string' && /^[a-p]{32}$/i.test(item)) {
        const nearby = [value[index - 1], value[index + 1]].find(candidate =>
          typeof candidate === 'string' && candidate.trim() && candidate.length <= 180 && !/^[a-p]{32}$/i.test(candidate) && !/^https?:\/\//i.test(candidate)
        );
        if (nearby) add(item.toLowerCase(), nearby);
      } else collectGoogleStoreResultsFromJson(item, add, state);
    }
    return;
  }
  const keys = Object.keys(value);
  const idKey = keys.find(key => /^(?:id|itemid|extensionid|extension_id|appid|app_id)$/i.test(key));
  const nameKey = keys.find(key => /^(?:name|title|displayname|display_name)$/i.test(key));
  if (idKey && nameKey && typeof value[idKey] === 'string' && /^[a-p]{32}$/i.test(value[idKey])) {
    const name = typeof value[nameKey] === 'string' ? value[nameKey] : '';
    add(value[idKey].toLowerCase(), name);
  }
  keys.forEach(key => collectGoogleStoreResultsFromJson(value[key], add, state));
}

function parseGoogleStoreSearchResults(html) {
  const markup = String(html || '');
  const results = [];
  const seen = new Set();
  const add = (id, name) => {
    id = String(id || '').toLowerCase();
    if (!/^[a-p]{32}$/.test(id) || seen.has(id) || results.length >= 24) return;
    seen.add(id);
    const cleanedName = cleanExtensionSearchText(name);
    results.push({
      store: 'google',
      id,
      name: cleanedName && cleanedName.length <= 180 && !/^(?:add to chrome|open|details|learn more|view in store)$/i.test(cleanedName)
        ? cleanedName
        : `Chrome extension ${id}`,
      summary: '',
      storeUrl: `https://chromewebstore.google.com/detail/${id}`
    });
  };

  const anchors = /<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi;
  let anchor;
  while ((anchor = anchors.exec(markup))) {
    const attributes = anchor[1] || '';
    const hrefMatch = attributes.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || '';
    const target = resolveGoogleStoreResultLink(href);
    if (!target) continue;
    const labelMatch = attributes.match(/\b(?:aria-label|title)\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const label = labelMatch ? (labelMatch[1] || labelMatch[2] || '') : '';
    add(target.id, label || anchor[2]);
  }

  const markdownLinks = /\[([^\]\n]{1,240})\]\((https?:\/\/[^\s)]+)\)/gi;
  let markdownLink;
  while ((markdownLink = markdownLinks.exec(markup))) {
    const target = resolveGoogleStoreResultLink(markdownLink[2]);
    if (target) add(target.id, markdownLink[1]);
  }

  const decodedMarkup = markup
    .replace(/\\u002f/gi, '/')
    .replace(/\\u0026/gi, '&')
    .replace(/\\u003a/gi, ':')
    .replace(/\\u003d/gi, '=')
    .replace(/\\\//g, '/')
    .replace(/&amp;/gi, '&');
  const detailPathPatterns = [
    /https?:\/\/(?:chromewebstore\.google\.com|chrome\.google\.com)\/(?:webstore\/)?detail\/[^"'<>\s?#]+\/([a-p]{32})(?=[/?#"'<>\s]|$)/gi,
    /["']\/(?:webstore\/)?detail\/[^"'<>\s?#]+\/([a-p]{32})(?=[/?#"'<>\s]|$)/gi
  ];
  detailPathPatterns.forEach(pattern => {
    let pathMatch;
    while ((pathMatch = pattern.exec(decodedMarkup))) add(pathMatch[1], '');
  });

  const scriptPattern = /<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi;
  let script;
  while ((script = scriptPattern.exec(markup))) {
    const body = script[1] || '';
    const candidates = [body.trim()];
    const dataPattern = /\bdata\s*:\s*/gi;
    let dataMatch;
    while ((dataMatch = dataPattern.exec(body))) {
      let start = dataMatch.index + dataMatch[0].length;
      while (/\s/.test(body[start] || '')) start++;
      const json = readEmbeddedJsonValue(body, start);
      if (json) candidates.push(json);
    }
    for (const candidate of candidates) {
      if (!candidate || (candidate[0] !== '{' && candidate[0] !== '[')) continue;
      try { collectGoogleStoreResultsFromJson(JSON.parse(candidate), add); }
      catch (error) {}
    }
  }
  return results;
}

function firefoxAddonStableId(slug) {
  const value = String(slug || '').trim().toLowerCase();
  return /^[a-z0-9][a-z0-9_-]{0,199}$/.test(value) ? `firefox-${value}` : '';
}

function parseFirefoxAddonSlug(input) {
  let value = String(input || '').trim();
  if (!value) return null;
  if (/^addons\.mozilla\.org\//i.test(value)) value = 'https://' + value;
  if (!/^[a-z][a-z\d+.-]*:\/\//i.test(value)) {
    return /^[a-z0-9][a-z0-9_-]{0,199}$/i.test(value) ? value.toLowerCase() : null;
  }
  let url;
  try { url = new URL(value); } catch (error) { return null; }
  if (url.protocol !== 'https:' || url.hostname.toLowerCase() !== 'addons.mozilla.org') return null;
  const segments = url.pathname.split('/').filter(Boolean);
  const addonIndex = segments.findIndex(segment => segment.toLowerCase() === 'addon');
  if (addonIndex < 0 || !segments[addonIndex + 1]) return null;
  let slug = segments[addonIndex + 1];
  try { slug = decodeURIComponent(slug); } catch (error) {}
  return /^[a-z0-9][a-z0-9_-]{0,199}$/i.test(slug) ? slug.toLowerCase() : null;
}

function normalizeFirefoxDownloadUrl(value) {
  let url;
  try { url = new URL(String(value || '')); } catch (error) { return ''; }
  if (url.protocol !== 'https:' || !['addons.mozilla.org', 'addons.cdn.mozilla.net'].includes(url.hostname.toLowerCase())) return '';
  if (!/\.xpi$/i.test(url.pathname)) return '';
  return url.href;
}

function firefoxLocalizedText(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  const preferred = value['en-US'] || value['en-us'] || value.en || value.default;
  if (typeof preferred === 'string') return preferred;
  const fallback = Object.values(value).find(item => typeof item === 'string');
  return typeof fallback === 'string' ? fallback : '';
}

function normalizeFirefoxAddonResult(addon) {
  if (!addon || typeof addon !== 'object') return null;
  const slug = parseFirefoxAddonSlug(addon.slug || addon.url || '');
  if (!slug) return null;
  const current = addon.current_version && typeof addon.current_version === 'object' ? addon.current_version : {};
  const file = current.file && typeof current.file === 'object' ? current.file : {};
  const authors = Array.isArray(addon.authors)
    ? addon.authors.map(author => firefoxLocalizedText(author && author.name)).filter(Boolean).slice(0, 4)
    : [];
  const average = Number(addon.ratings && addon.ratings.average);
  const users = Number(addon.average_daily_users);
  return {
    store: 'firefox',
    id: String(addon.id || ''),
    guid: String(addon.guid || ''),
    slug,
    stableId: firefoxAddonStableId(slug),
    name: firefoxLocalizedText(addon.name) || slug,
    summary: firefoxLocalizedText(addon.summary || addon.description),
    author: authors.join(', '),
    version: String(current.version || ''),
    rating: Number.isFinite(average) ? average : null,
    users: Number.isFinite(users) && users >= 0 ? users : null,
    storeUrl: `https://addons.mozilla.org/firefox/addon/${encodeURIComponent(slug)}/`,
    downloadUrl: normalizeFirefoxDownloadUrl(file.url)
  };
}

function firefoxAddonSearchUrl(query) {
  const url = new URL('https://addons.mozilla.org/api/v5/addons/search/');
  url.searchParams.set('q', String(query || '').slice(0, 100));
  url.searchParams.set('type', 'extension');
  url.searchParams.set('page_size', '12');
  url.searchParams.set('lang', 'en-US');
  url.searchParams.set('sort', 'users');
  return url.href;
}
// EXTENSION_DISCOVERY_TEST_END

function loadExtensions() {
  try {
    const value = JSON.parse(localStorage.getItem(EXTENSIONS_KEY) || '[]');
    if (!Array.isArray(value)) return [];
    return value.filter(ext => ext && typeof ext === 'object' && typeof ext.id === 'string' && ext.manifest && typeof ext.manifest === 'object')
      .map(ext => ({
        ...ext,
        enabled: ext.enabled !== false,
        contentScripts: Array.isArray(ext.contentScripts) ? ext.contentScripts.filter(script => script && typeof script === 'object') : [],
        scripts: ext.scripts && typeof ext.scripts === 'object' ? ext.scripts : {},
        styles: ext.styles && typeof ext.styles === 'object' ? ext.styles : {},
        requestedPermissions: Array.isArray(ext.requestedPermissions) ? ext.requestedPermissions : []
      }));
  } catch (error) {
    return [];
  }
}

function writeExtensions(list) {
  try {
    localStorage.setItem(EXTENSIONS_KEY, JSON.stringify(list || []));
    return true;
  } catch (error) {
    addLog('error', [formatException(error, 'Extension storage failed; the package may exceed this site’s local storage quota')]);
    return false;
  }
}

function stableLocalExtensionId(manifest, scripts, styles) {
  const data = JSON.stringify({ manifest, scripts, styles });
  let first = 2166136261;
  let second = 0x9e3779b9;
  for (let index = 0; index < data.length; index++) {
    const code = data.charCodeAt(index);
    first = Math.imul(first ^ code, 0x01000193);
    second = Math.imul(second ^ code, 0x85ebca6b);
  }
  return 'local-' + (first >>> 0).toString(16).padStart(8, '0') + (second >>> 0).toString(16).padStart(8, '0');
}

// EXTENSION_MATCHING_TEST_START
function extensionGlobMatches(url, glob) {
  const value = String(glob || '');
  if (!value) return false;
  const escaped = value.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  try { return new RegExp('^' + escaped + '$').test(String(url || '')); }
  catch (error) { return false; }
}

function extensionMatchPatternMatches(url, pattern) {
  const value = String(pattern || '').trim();
  if (value === '<all_urls>') return /^(?:https?|file|ftp):\/\//i.test(String(url || ''));
  const match = value.match(/^(\*|https?|file|ftp):\/\/([^/]*)(\/.*)$/i);
  if (!match) return false;
  let parsed;
  try { parsed = new URL(url); } catch (error) { return false; }
  const requestedScheme = parsed.protocol.replace(/:$/, '').toLowerCase();
  const declaredScheme = match[1].toLowerCase();
  if (declaredScheme === '*') {
    if (requestedScheme !== 'http' && requestedScheme !== 'https') return false;
  } else if (requestedScheme !== declaredScheme) return false;

  const declaredHost = match[2].toLowerCase();
  const host = parsed.hostname.toLowerCase();
  if (requestedScheme === 'file') {
    if (declaredHost && declaredHost !== '*') return false;
  } else if (declaredHost === '*') {
    if (!host) return false;
  } else if (declaredHost.startsWith('*.')) {
    const base = declaredHost.slice(2);
    if (!base || !(host === base || host.endsWith('.' + base))) return false;
  } else if (host !== declaredHost) return false;

  return extensionGlobMatches(parsed.pathname + parsed.search, match[3]);
}

function extensionContentScriptMatches(contentScript, url) {
  const matches = Array.isArray(contentScript.matches) ? contentScript.matches : [];
  if (!matches.some(pattern => extensionMatchPatternMatches(url, pattern))) return false;
  const excludes = Array.isArray(contentScript.exclude_matches) ? contentScript.exclude_matches : [];
  if (excludes.some(pattern => extensionMatchPatternMatches(url, pattern))) return false;
  const includeGlobs = Array.isArray(contentScript.include_globs) ? contentScript.include_globs : [];
  if (includeGlobs.length && !includeGlobs.some(pattern => extensionGlobMatches(url, pattern))) return false;
  const excludeGlobs = Array.isArray(contentScript.exclude_globs) ? contentScript.exclude_globs : [];
  if (excludeGlobs.some(pattern => extensionGlobMatches(url, pattern))) return false;
  return true;
}
// EXTENSION_MATCHING_TEST_END

function removeExtensionStyles(extensionId) {
  document.querySelectorAll('style[data-ipad-extension]').forEach(node => {
    if (node.getAttribute('data-ipad-extension') === extensionId) node.remove();
  });
}

function setExtensionInstallStatus(message, color = '#38bdf8') {
  const statusEl = $('#extension-install-status');
  if (!statusEl) return;
  statusEl.style.display = message ? 'block' : 'none';
  statusEl.style.color = color;
  statusEl.textContent = message || '';
}

// EXTENSION_WISP_TEST_START
const EXTENSION_WISP_MODULE_URLS = [
  'https://cdn.jsdelivr.net/npm/@mercuryworkshop/epoxy-tls@2.1.19-1/full/epoxy-bundled.js',
  'https://unpkg.com/@mercuryworkshop/epoxy-tls@2.1.19-1/full/epoxy-bundled.js'
];
const EXTENSION_WISP_MODULE_URL = EXTENSION_WISP_MODULE_URLS[0];
const EXTENSION_WISP_RELAYS = [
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
];
const EXTENSION_WISP_STORAGE_KEY = 'ipad-devtools-extension-wisp-relay';
const EXTENSION_WISP_INIT_TIMEOUT_MS = 35000;
const EXTENSION_WISP_MODULE_ATTEMPT_TIMEOUT_MS = 15000;
const EXTENSION_FETCH_TIMEOUT_MS = 40000;
const EXTENSION_FETCH_WISP_FIRST_TIMEOUT_MS = 5000;
const EXTENSION_FETCH_WISP_RETRY_TIMEOUT_MS = 3000;
let extensionWispModulePromise = null;

function extensionPromiseWithTimeout(promise, timeoutMs, message) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeoutId = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(message));
    }, Math.max(1, Number(timeoutMs) || 1));
    Promise.resolve(promise).then(
      value => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        resolve(value);
      },
      error => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        reject(error);
      }
    );
  });
}

async function loadExtensionWispApi(runtime = {}) {
  const load = runtime.loadModule || (moduleUrl => import(moduleUrl));
  const attemptTimeout = Number(runtime.moduleAttemptTimeoutMs) || EXTENSION_WISP_MODULE_ATTEMPT_TIMEOUT_MS;
  const initialize = async () => {
    const errors = [];
    for (const moduleUrl of EXTENSION_WISP_MODULE_URLS) {
      try {
        const api = await extensionPromiseWithTimeout(
          Promise.resolve().then(() => load(moduleUrl)),
          attemptTimeout,
          `Loading the WISP client from ${new URL(moduleUrl).host} timed out.`
        );
        if (!api || typeof api.EpoxyClient !== 'function' || typeof api.EpoxyClientOptions !== 'function') {
          throw new Error('The module did not expose EpoxyClient.');
        }
        if (typeof api.default === 'function') {
          await extensionPromiseWithTimeout(
            Promise.resolve().then(() => api.default()),
            attemptTimeout,
            `Initializing the WISP client from ${new URL(moduleUrl).host} timed out.`
          );
        }
        return api;
      } catch (error) {
        errors.push(`${new URL(moduleUrl).host}: ${String(error && (error.message || error) || 'load failed')}`);
      }
    }
    throw new Error(`Could not load the pinned WISP client from either CDN. ${errors.join(' · ')}`);
  };
  const initTimeout = Number(runtime.initTimeoutMs) || EXTENSION_WISP_INIT_TIMEOUT_MS;
  if (runtime.loadModule) {
    return extensionPromiseWithTimeout(
      initialize(),
      initTimeout,
      'The WISP client module took too long to initialize.'
    );
  }
  if (!extensionWispModulePromise) {
    const pending = extensionPromiseWithTimeout(
      initialize(),
      initTimeout,
      'The WISP client module took too long to initialize. Check that this page allows one of the pinned CDNs and WebAssembly.'
    );
    extensionWispModulePromise = pending;
    pending.catch(() => {
      if (extensionWispModulePromise === pending) extensionWispModulePromise = null;
    });
  }
  return extensionWispModulePromise;
}

function normalizeExtensionWispRelay(value) {
  try {
    const relay = new URL(String(value || ''));
    if (relay.protocol !== 'wss:' || !relay.hostname || relay.username || relay.password) return '';
    relay.hash = '';
    if (relay.pathname && !relay.pathname.endsWith('/')) relay.pathname += '/';
    return relay.href;
  } catch (error) {
    return '';
  }
}

function getExtensionWispRelayCandidates(runtime = {}) {
  const relays = Array.isArray(runtime.relays) ? runtime.relays : EXTENSION_WISP_RELAYS;
  const valid = Array.from(new Set(relays.map(normalizeExtensionWispRelay).filter(Boolean)));
  let preferred = '';
  if (typeof runtime.getLastRelay === 'function') {
    try { preferred = normalizeExtensionWispRelay(runtime.getLastRelay()); } catch (error) {}
  } else {
    try { preferred = normalizeExtensionWispRelay(localStorage.getItem(EXTENSION_WISP_STORAGE_KEY)); } catch (error) {}
  }
  if (valid.includes(preferred)) return [preferred, ...valid.filter(relay => relay !== preferred)];
  return valid;
}

function rememberExtensionWispRelay(relay, runtime = {}) {
  if (typeof runtime.setLastRelay === 'function') {
    try { runtime.setLastRelay(relay); } catch (error) {}
    return;
  }
  try { localStorage.setItem(EXTENSION_WISP_STORAGE_KEY, relay); } catch (error) {}
}

function createExtensionWispClient(api, relay, runtime = {}) {
  if (typeof runtime.createClient === 'function') return runtime.createClient(relay, api);
  const options = new api.EpoxyClientOptions();
  options.wisp_v2 = false;
  options.udp_extension_required = false;
  return new api.EpoxyClient(relay, options);
}

function extensionWispRelayLabel(relay) {
  try { return new URL(relay).host; }
  catch (error) { return String(relay || 'WISP relay'); }
}

function extensionResponseHeaders(headers) {
  const entries = [];
  try {
    if (headers && typeof headers.forEach === 'function') {
      headers.forEach((value, key) => entries.push(`${key}: ${value}`));
    } else if (headers && typeof headers.entries === 'function') {
      for (const [key, value] of headers.entries()) entries.push(`${key}: ${value}`);
    }
  } catch (error) {}
  return entries.join('\r\n');
}

function extensionSizeLimitError(sourceLabel, maxBytes) {
  const error = new Error(`${sourceLabel} response exceeds the ${Math.round(maxBytes / 1024 / 1024)} MiB size limit.`);
  error.code = 'EXTENSION_SIZE_LIMIT';
  return error;
}

async function readExtensionResponseBody(response, responseType, maxBytes, sourceLabel) {
  let stream = null;
  try { stream = response && response.body; } catch (error) {}
  if (stream && typeof stream.getReader === 'function') {
    const reader = stream.getReader();
    const chunks = [];
    let size = 0;
    try {
      while (true) {
        const result = await reader.read();
        if (!result || result.done) break;
        const chunk = result.value instanceof Uint8Array ? result.value : new Uint8Array(result.value);
        size += chunk.byteLength;
        if (size > maxBytes) {
          try { await reader.cancel(); } catch (error) {}
          throw extensionSizeLimitError(sourceLabel, maxBytes);
        }
        chunks.push(chunk);
      }
    } finally {
      try { reader.releaseLock(); } catch (error) {}
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    chunks.forEach(chunk => { bytes.set(chunk, offset); offset += chunk.byteLength; });
    if (responseType === 'text') {
      if (typeof TextDecoder === 'function') return new TextDecoder().decode(bytes);
      let text = '';
      for (let index = 0; index < bytes.length; index += 8192) text += String.fromCharCode(...bytes.subarray(index, index + 8192));
      try { return decodeURIComponent(escape(text)); } catch (error) { return text; }
    }
    return bytes.buffer;
  }
  const data = responseType === 'text' ? await response.text() : await response.arrayBuffer();
  const size = responseType === 'text' ? new Blob([data]).size : Number(data && data.byteLength) || 0;
  if (size > maxBytes) throw extensionSizeLimitError(sourceLabel, maxBytes);
  return data;
}

async function fetchExtensionResourceAttempt(url, responseType, maxBytes, sourceLabel, transport, timeout, validate, requestInit = {}, allowHttpErrors = false) {
  const attemptStartedAt = Date.now();
  let controller = null;
  let timeoutId = 0;
  let abortListener = null;
  const input = requestInit && typeof requestInit === 'object' ? requestInit : {};
  try {
    const options = { ...input, credentials: 'omit', cache: 'no-store' };
    options.redirect = ['follow', 'error', 'manual'].includes(input.redirect) ? input.redirect : 'follow';
    if (typeof AbortController === 'function') {
      controller = new AbortController();
      options.signal = controller.signal;
      const externalSignal = input.signal;
      if (externalSignal) {
        if (externalSignal.aborted) controller.abort();
        else if (typeof externalSignal.addEventListener === 'function') {
          abortListener = () => controller.abort();
          externalSignal.addEventListener('abort', abortListener, { once: true });
        }
      }
      timeoutId = setTimeout(() => controller.abort(), timeout);
    }
    const response = await extensionPromiseWithTimeout(
      transport(url, options),
      timeout,
      `${sourceLabel} timed out after ${Math.ceil(timeout / 1000)} seconds.`
    );
    const status = Number(response && response.status) || 0;
    const ok = typeof (response && response.ok) === 'boolean' ? response.ok : status >= 200 && status < 300;
    if (!response || (!ok && !allowHttpErrors)) throw new Error(`${sourceLabel} returned HTTP ${status || 'no response'}${response && response.statusText ? ` ${response.statusText}` : ''}.`);
    let finalUrl = url;
    if (response.url) {
      const parsedFinalUrl = new URL(response.url);
      if (parsedFinalUrl.protocol !== 'https:' || parsedFinalUrl.username || parsedFinalUrl.password) {
        throw new Error('The store redirected to a non-HTTPS or credentialed URL.');
      }
      finalUrl = parsedFinalUrl.href;
    }
    let contentLength = 0;
    let contentType = '';
    try {
      contentLength = Number(response.headers && response.headers.get('content-length')) || 0;
      contentType = String(response.headers && response.headers.get('content-type') || '');
    } catch (error) {}
    if (contentLength > maxBytes) throw extensionSizeLimitError(sourceLabel, maxBytes);
    const bodyTimeout = Math.max(1, timeout - (Date.now() - attemptStartedAt));
    const data = await extensionPromiseWithTimeout(
      readExtensionResponseBody(response, responseType, maxBytes, sourceLabel),
      bodyTimeout,
      `${sourceLabel} timed out while reading the response.`
    );
    if (timeoutId) { clearTimeout(timeoutId); timeoutId = 0; }
    let validated;
    try { validated = validate ? await validate(data, { contentType, finalUrl, status, statusText: String(response.statusText || ''), ok }) : undefined; }
    catch (error) {
      if (error && !error.code) error.code = 'EXTENSION_INVALID_CONTENT';
      throw error;
    }
    return {
      data,
      validated,
      contentType,
      finalUrl,
      status,
      statusText: String(response.statusText || ''),
      ok,
      responseHeaders: extensionResponseHeaders(response.headers)
    };
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    if (abortListener && input.signal && typeof input.signal.removeEventListener === 'function') {
      try { input.signal.removeEventListener('abort', abortListener); } catch (error) {}
    }
  }
}

async function fetchExtensionStoreResource(url, responseType, maxBytes, setStatus, sourceLabel, validate, runtime = {}) {
  let targetUrl;
  try { targetUrl = new URL(url); }
  catch (error) { throw new Error(`${sourceLabel} must use a valid HTTPS URL.`); }
  if (targetUrl.protocol !== 'https:' || targetUrl.username || targetUrl.password) {
    throw new Error('Only credential-free HTTPS store requests can use the WISP tunnel.');
  }
  const requestInit = runtime.requestInit && typeof runtime.requestInit === 'object' ? runtime.requestInit : {};
  if (requestInit.signal && requestInit.signal.aborted) {
    const error = new Error('The WISP request was aborted.');
    error.name = 'AbortError';
    throw error;
  }
  const totalTimeout = Math.max(1, Number(runtime.totalTimeoutMs) || EXTENSION_FETCH_TIMEOUT_MS);
  const startedAt = Date.now();

  let api;
  try {
    setStatus?.('Loading the pinned WISP-over-WebSocket transport…', '#dfb85c');
    api = await extensionPromiseWithTimeout(
      loadExtensionWispApi(runtime),
      Math.max(1, totalTimeout - (Date.now() - startedAt)),
      `${sourceLabel} timed out while loading the WISP tunnel client.`
    );
  } catch (error) {
    throw new Error(`${sourceLabel} needs the WISP tunnel client, but it could not be loaded. ${error && (error.message || error) || error}`);
  }

  if (requestInit.signal && requestInit.signal.aborted) {
    const error = new Error('The WISP request was aborted.');
    error.name = 'AbortError';
    throw error;
  }
  const relays = getExtensionWispRelayCandidates(runtime);
  if (!relays.length) throw new Error('No secure WISP relay endpoints are configured.');
  const errors = [];
  const allowHttpErrors = runtime.allowHttpErrors === true;
  const configuredRelayLimit = Number(runtime.maxRelays);
  const relayLimit = Number.isFinite(configuredRelayLimit)
    ? Math.min(relays.length, Math.max(1, Math.floor(configuredRelayLimit)))
    : relays.length;
  const firstRelayTimeout = Math.max(1, Number(runtime.firstRelayTimeoutMs) || EXTENSION_FETCH_WISP_FIRST_TIMEOUT_MS);
  const retryRelayTimeout = Math.max(1, Number(runtime.retryRelayTimeoutMs) || EXTENSION_FETCH_WISP_RETRY_TIMEOUT_MS);

  for (let index = 0; index < relayLimit; index++) {
    if (requestInit.signal && requestInit.signal.aborted) {
      const error = new Error('The WISP request was aborted.');
      error.name = 'AbortError';
      throw error;
    }
    const relay = relays[index];
    const remaining = totalTimeout - (Date.now() - startedAt);
    if (remaining <= 0) {
      errors.push('the WISP retry window expired');
      break;
    }
    const configuredTimeout = index === 0 ? firstRelayTimeout : retryRelayTimeout;
    const timeout = Math.max(1, Math.min(configuredTimeout, remaining));
    let client = null;
    try {
      const relayLabel = `WISP relay ${extensionWispRelayLabel(relay)}`;
      setStatus?.(`Fetching ${sourceLabel} through ${relayLabel}…`, '#dfb85c');
      client = createExtensionWispClient(api, relay, runtime);
      const response = await fetchExtensionResourceAttempt(
        targetUrl.href,
        responseType,
        maxBytes,
        relayLabel,
        (target, options) => client.fetch(target, options),
        timeout,
        validate,
        requestInit,
        allowHttpErrors
      );
      rememberExtensionWispRelay(relay, runtime);
      return { ...response, wispRelay: relay, transport: 'WISP' };
    } catch (error) {
      if (error && error.code === 'EXTENSION_SIZE_LIMIT') throw error;
      if (requestInit.signal && requestInit.signal.aborted) {
        const abortError = error && error.name === 'AbortError' ? error : new Error('The WISP request was aborted.');
        abortError.name = 'AbortError';
        throw abortError;
      }
      const detail = error && error.name === 'AbortError'
        ? `timed out after ${Math.ceil(timeout / 1000)} seconds`
        : String(error && (error.message || error) || 'unknown tunnel error');
      errors.push(`${extensionWispRelayLabel(relay)}: ${detail}`);
    } finally {
      try { client?.free?.(); } catch (error) {}
    }
  }
  throw new Error(`${sourceLabel} could not be fetched through WISP. ${errors.join(' · ')}. Check the network or try again later, or upload a local package.`);
}
// EXTENSION_WISP_TEST_END
// EXTENSION_STORE_SEARCH_TEST_START
function extensionStoreSearchUrl(store, query) {
  const value = String(query || '').trim();
  return store === 'firefox'
    ? `https://addons.mozilla.org/en-US/firefox/search/?q=${encodeURIComponent(value)}&type=extension`
    : `https://chromewebstore.google.com/search/${encodeURIComponent(value)}`;
}

async function searchGoogleStore(query, setStatus, fetchResource = fetchExtensionStoreResource) {
  const storeUrl = extensionStoreSearchUrl('google', query);
  let storeError;
  try {
    const response = await fetchResource(
      storeUrl,
      'text',
      8 * 1024 * 1024,
      setStatus,
      'Google Chrome Web Store search',
      html => {
        const results = parseGoogleStoreSearchResults(html);
        if (!results.length) throw new Error('The store response had no readable extension results.');
        return results;
      }
    );
    return { results: response.validated, wispRelay: response.wispRelay, searchSource: 'Google Chrome Web Store' };
  } catch (error) {
    storeError = error && (error.message || error) || 'no results returned';
  }

  const indexedQuery = `site:chromewebstore.google.com/detail ${String(query || '').trim()}`;
  const indexUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(indexedQuery)}`;
  setStatus?.('The Chrome Web Store did not expose readable results; retrying through a public search index…', '#dfb85c');
  try {
    const response = await fetchResource(
      indexUrl,
      'text',
      8 * 1024 * 1024,
      setStatus,
      'Chrome Web Store public-index search',
      html => {
        const results = parseGoogleStoreSearchResults(html);
        if (!results.length) throw new Error('The public index did not return any Chrome Web Store listings.');
        return results;
      }
    );
    return {
      results: response.validated,
      wispRelay: response.wispRelay,
      searchSource: 'public search index'
    };
  } catch (error) {
    throw new Error(`Chrome Web Store search failed (${storeError}). Public-index fallback failed (${error && (error.message || error) || error}).`);
  }
}

async function searchFirefoxAddons(query, setStatus, fetchResource = fetchExtensionStoreResource) {
  const url = firefoxAddonSearchUrl(query);
  const response = await fetchResource(
    url,
    'text',
    4 * 1024 * 1024,
    setStatus,
    'Firefox Add-ons search',
    data => {
      let payload;
      try { payload = JSON.parse(data); }
      catch (error) { throw new Error(`Firefox Add-ons returned unreadable search data: ${error && error.message || error}`); }
      if (!payload || !Array.isArray(payload.results)) throw new Error('Firefox Add-ons returned no result list.');
      return payload.results.map(normalizeFirefoxAddonResult).filter(Boolean).slice(0, 12);
    }
  );
  return { results: response.validated, wispRelay: response.wispRelay, searchSource: 'Firefox Add-ons' };
}

// EXTENSION_STORE_SEARCH_TEST_END
function setExtensionSearchStatus(message, state = '') {
  const status = $('#extension-search-status');
  if (!status) return;
  status.className = 'extension-search-status' + (state ? ' ' + state : '');
  status.textContent = String(message || '');
}

function renderExtensionSearchResults(store = extensionStore, results = extensionSearchResults, query = extensionSearchQuery) {
  const container = $('#extension-search-results');
  if (!container) return;
  if (!results || !results.length) {
    const searchUrl = extensionStoreSearchUrl(store, query);
    const storeName = store === 'firefox' ? 'Firefox Add-ons' : 'Google Chrome Web Store';
    container.innerHTML = `<div class="extension-results-empty">No matching results were returned in the panel. Search directly on <a href="${esc(searchUrl)}" target="_blank" rel="noopener noreferrer">${esc(storeName)}</a>, or quick-add a trusted store URL, extension ID, or add-on slug above.</div>`;
    return;
  }
  const installed = loadExtensions();
  container.innerHTML = results.map((result, index) => {
    const installedId = result.store === 'firefox' ? result.stableId : result.id;
    const alreadyInstalled = installed.some(extension => extension.id === installedId);
    const meta = [];
    if (result.author) meta.push(`By ${result.author}`);
    if (result.version) meta.push(`v${result.version}`);
    if (Number.isFinite(result.rating)) meta.push(`★ ${result.rating.toFixed(1)}`);
    if (Number.isFinite(result.users)) meta.push(`${result.users.toLocaleString()} users`);
    const storeName = result.store === 'firefox' ? 'Firefox Add-ons' : 'Google Chrome Web Store';
    return `<article class="extension-result-card">
      <div class="extension-result-head"><strong class="extension-result-title">${esc(result.name || (result.store === 'firefox' ? result.slug : result.id))}</strong><span class="ext-badge">${esc(storeName)}</span></div>
      ${result.summary ? `<div class="extension-result-summary">${esc(result.summary.slice(0, 360))}${result.summary.length > 360 ? '…' : ''}</div>` : ''}
      ${meta.length ? `<div class="extension-result-meta">${esc(meta.join(' · '))}</div>` : ''}
      <div class="extension-result-actions"><button class="mini" type="button" data-extension-result-index="${index}">${ICONS.plus}<span>${alreadyInstalled ? 'Update' : 'Quick add'}</span></button><a href="${esc(result.storeUrl)}" target="_blank" rel="noopener noreferrer">View in ${esc(storeName)}</a></div>
    </article>`;
  }).join('');
}

function setExtensionStore(store) {
  extensionStore = store === 'firefox' ? 'firefox' : 'google';
  extensionSearchRequest++;
  extensionSearchResults = [];
  extensionSearchQuery = '';
  const firefox = extensionStore === 'firefox';
  shadow.querySelectorAll('[data-extension-store]').forEach(button => {
    const active = button.dataset.extensionStore === extensionStore;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const searchButton = $('#extension-search-btn');
  if (searchButton) searchButton.disabled = false;
  const searchInput = $('#extension-search-input');
  if (searchInput) searchInput.placeholder = firefox ? 'Search Firefox Add-ons…' : 'Search Google Chrome Web Store…';
  const installInput = $('#extension-install-input');
  if (installInput) installInput.placeholder = firefox ? 'Firefox Add-ons URL or slug (for example, ublock-origin)' : 'Chrome Web Store URL or 32-character extension ID';
  setExtensionSearchStatus(firefox ? 'Search Firefox Add-ons or paste an AMO URL/slug to quick-add.' : 'Search the Google Chrome Web Store or paste a store URL/extension ID to quick-add.');
  const installStatus = $('#extension-install-status');
  if (installStatus) { installStatus.style.display = 'none'; installStatus.textContent = ''; }
  const results = $('#extension-search-results');
  if (results) results.innerHTML = '';
}

async function searchExtensionStore() {
  const input = $('#extension-search-input');
  const button = $('#extension-search-btn');
  const query = String(input && input.value || '').trim();
  if (!query) {
    setExtensionSearchStatus('Enter an extension name or keyword to search.', 'error');
    return;
  }
  const store = extensionStore;
  const requestId = ++extensionSearchRequest;
  extensionSearchQuery = query;
  extensionSearchResults = [];
  setExtensionInstallStatus('');
  if (button) button.disabled = true;
  setExtensionSearchStatus(`Searching ${store === 'firefox' ? 'Firefox Add-ons' : 'Google Chrome Web Store'}…`);
  const resultsElement = $('#extension-search-results');
  if (resultsElement) resultsElement.innerHTML = '';
  try {
    const response = store === 'firefox'
      ? await searchFirefoxAddons(query, setExtensionInstallStatus)
      : await searchGoogleStore(query, setExtensionInstallStatus);
    if (requestId !== extensionSearchRequest || store !== extensionStore) return;
    setExtensionInstallStatus('');
    extensionSearchResults = response.results || [];
    renderExtensionSearchResults(store, extensionSearchResults, query);
    const viaWisp = response.wispRelay ? ` via WISP relay ${extensionWispRelayLabel(response.wispRelay)}` : '';
    const source = response.searchSource === 'public search index' ? ' (Google-indexed Chrome Web Store listings)' : '';
    setExtensionSearchStatus(`Found ${extensionSearchResults.length} ${extensionSearchResults.length === 1 ? 'result' : 'results'}${source}${viaWisp}.`, 'success');
  } catch (error) {
    if (requestId !== extensionSearchRequest || store !== extensionStore) return;
    setExtensionInstallStatus('');
    extensionSearchResults = [];
    renderExtensionSearchResults(store, [], query);
    setExtensionSearchStatus(`Search failed: ${error && error.message || error}`, 'error');
  } finally {
    if (requestId === extensionSearchRequest && button) button.disabled = false;
  }
}

async function installExtensionFromWebStore(input) {
  const extensionId = extractExtensionId(input);
  if (!extensionId) {
    setExtensionInstallStatus('Enter a 32-character Chrome extension ID or a chromewebstore.google.com / chrome.google.com Web Store URL.', '#f43f5e');
    return;
  }
  const crxUrl = `https://clients2.google.com/service/update2/crx?response=redirect&prodversion=120.0.0.0&acceptformat=crx3,crx2&x=id%3D${extensionId}%26uc`;
  try {
    setExtensionInstallStatus(`Fetching ${extensionId} from the Google Chrome Web Store…`);
    const response = await fetchExtensionStoreResource(
      crxUrl,
      'arrayBuffer',
      MAX_EXTENSION_ARCHIVE_BYTES,
      setExtensionInstallStatus,
      'Google Chrome Web Store package download',
      packageBuffer => parseZipOrCrx(packageBuffer)
    );
    const files = response.validated;
    await registerParsedExtension(files, extensionId, { source: 'Google Chrome Web Store' });
    setExtensionInstallStatus(`Installed ${extensionId}${response.wispRelay ? ` through WISP relay ${extensionWispRelayLabel(response.wispRelay)}` : ''}. Review its requested permissions and content-script match rules below.`, '#10b981');
    if (extensionSearchQuery) renderExtensionSearchResults(extensionStore, extensionSearchResults, extensionSearchQuery);
  } catch (error) {
    setExtensionInstallStatus(`Extension install failed: ${error && error.message || error}`, '#f43f5e');
  }
}

async function fetchFirefoxAddonDetails(slug, setStatus) {
  const url = `https://addons.mozilla.org/api/v5/addons/addon/${encodeURIComponent(slug)}/?lang=en-US&app=firefox`;
  const response = await fetchExtensionStoreResource(
    url,
    'text',
    4 * 1024 * 1024,
    setStatus,
    'Firefox Add-ons details',
    data => {
      let payload;
      try { payload = JSON.parse(data); }
      catch (error) { throw new Error(`Firefox Add-ons returned unreadable add-on data: ${error && error.message || error}`); }
      const addon = normalizeFirefoxAddonResult(payload);
      if (!addon || !addon.downloadUrl) throw new Error('Firefox Add-ons did not return a supported extension listing and XPI URL.');
      return addon;
    }
  );
  return { ...response.validated, wispRelayForDetails: response.wispRelay };
}

async function installFirefoxAddonFromInput(input) {
  const slug = parseFirefoxAddonSlug(input);
  if (!slug) {
    setExtensionInstallStatus('Enter a Firefox Add-ons slug or a secure addons.mozilla.org/firefox/addon/ URL.', '#f43f5e');
    return;
  }
  await installFirefoxAddon({ slug });
}

async function installFirefoxAddon(result) {
  let addon = null;
  const suppliedSlug = parseFirefoxAddonSlug(result && result.slug || '');
  if (result && result.store === 'firefox' && suppliedSlug) {
    addon = {
      ...result,
      store: 'firefox',
      slug: suppliedSlug,
      stableId: firefoxAddonStableId(suppliedSlug),
      downloadUrl: normalizeFirefoxDownloadUrl(result.downloadUrl)
    };
  } else if (result && typeof result === 'object') {
    addon = normalizeFirefoxAddonResult(result);
  }
  const slug = suppliedSlug || parseFirefoxAddonSlug(result);
  if (!addon || !addon.downloadUrl) {
    if (!slug) {
      setExtensionInstallStatus('Could not identify this Firefox add-on. Use an addons.mozilla.org add-on URL or slug.', '#f43f5e');
      return;
    }
    try {
      setExtensionInstallStatus(`Loading Firefox Add-ons listing for ${slug}…`);
      addon = await fetchFirefoxAddonDetails(slug, setExtensionInstallStatus);
    } catch (error) {
      setExtensionInstallStatus(`Could not load Firefox add-on details: ${error && error.message || error}`, '#f43f5e');
      return;
    }
  }
  const downloadUrl = normalizeFirefoxDownloadUrl(addon.downloadUrl);
  if (!downloadUrl) {
    setExtensionInstallStatus('Firefox Add-ons did not provide a trusted Mozilla-hosted .xpi download.', '#f43f5e');
    return;
  }
  try {
    setExtensionInstallStatus(`Fetching ${addon.name || addon.slug} v${addon.version || 'latest'} from Firefox Add-ons…`);
    const response = await fetchExtensionStoreResource(
      downloadUrl,
      'arrayBuffer',
      MAX_EXTENSION_ARCHIVE_BYTES,
      setExtensionInstallStatus,
      'Firefox Add-ons package download',
      packageBuffer => parseZipOrCrx(packageBuffer)
    );
    const files = response.validated;
    await registerParsedExtension(files, '', {
      source: 'Firefox Add-ons',
      stableId: firefoxAddonStableId(addon.slug)
    });
    const wispRelay = response.wispRelay || addon.wispRelayForDetails;
    setExtensionInstallStatus(`Added ${addon.name || addon.slug} v${addon.version || ''} from Firefox Add-ons${wispRelay ? ` via WISP relay ${extensionWispRelayLabel(wispRelay)}` : ''}. Review the requested permissions and content-script match rules below.`, '#10b981');
    if (extensionSearchQuery) renderExtensionSearchResults(extensionStore, extensionSearchResults, extensionSearchQuery);
  } catch (error) {
    setExtensionInstallStatus(`Firefox extension install failed: ${error && error.message || error}`, '#f43f5e');
  }
}

// EXTENSION_REGISTRATION_TEST_START
async function registerParsedExtension(files, extensionId = '', options = {}) {
  if (!files || typeof files !== 'object') throw new Error('The extension package contains no readable files.');
  const packageFileKeys = Object.keys(files);
  if (packageFileKeys.length > MAX_EXTENSION_ARCHIVE_ENTRIES) throw new Error('The extension package contains too many files.');
  let packageTextBytes = 0;
  for (const key of packageFileKeys) {
    const normalized = normalizeExtensionArchivePath(key);
    const relevant = normalized && (normalized.toLowerCase() === 'manifest.json' || normalized.toLowerCase().endsWith('/manifest.json') || /\.(?:js|css)$/i.test(normalized));
    if (!relevant || typeof files[key] !== 'string') continue;
    const size = new Blob([files[key]]).size;
    if (size > MAX_EXTENSION_ENTRY_BYTES) throw new Error(`The extension file ${normalized} exceeds the ${Math.round(MAX_EXTENSION_ENTRY_BYTES / 1024 / 1024)} MiB per-file limit.`);
    packageTextBytes += size;
    if (packageTextBytes > MAX_EXTENSION_TEXT_BYTES) throw new Error(`The unpacked JavaScript, CSS, and manifest files exceed the ${Math.round(MAX_EXTENSION_TEXT_BYTES / 1024 / 1024)} MiB limit.`);
  }
  const manifestKeys = Object.keys(files).filter(key => {
    const normalized = normalizeExtensionArchivePath(key)?.toLowerCase();
    return normalized === 'manifest.json' || normalized?.endsWith('/manifest.json');
  }).sort((a, b) => {
    const aRoot = normalizeExtensionArchivePath(a).toLowerCase() === 'manifest.json' ? 0 : 1;
    const bRoot = normalizeExtensionArchivePath(b).toLowerCase() === 'manifest.json' ? 0 : 1;
    return aRoot - bRoot;
  });
  const manifestKey = manifestKeys[0];
  if (!manifestKey || typeof files[manifestKey] !== 'string') throw new Error('manifest.json was not found in the extension package.');

  let manifest;
  try { manifest = JSON.parse(files[manifestKey]); }
  catch (error) { throw new Error(`manifest.json could not be parsed: ${error.message || error}`); }
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) throw new Error('manifest.json must contain an object.');
  const manifestVersion = Number(manifest.manifest_version);
  if (manifestVersion !== 2 && manifestVersion !== 3) throw new Error('Only Manifest V2 and V3 extension packages are supported.');
  if (Array.isArray(manifest.content_scripts) && manifest.content_scripts.length > 100) throw new Error('The extension declares too many content-script groups.');

  const fileEntries = Object.keys(files).map(key => ({ original: key, normalized: normalizeExtensionArchivePath(key) })).filter(entry => entry.normalized);
  const findPackageFile = path => {
    const normalized = normalizeExtensionArchivePath(path);
    if (!normalized) return null;
    return fileEntries.find(entry => entry.normalized === normalized) || fileEntries.find(entry => entry.normalized.endsWith('/' + normalized)) || null;
  };
  const scripts = Object.create(null);
  const styles = Object.create(null);
  const missingFiles = [];
  const contentScripts = (Array.isArray(manifest.content_scripts) ? manifest.content_scripts : []).filter(item => item && typeof item === 'object').map(item => {
    const matches = Array.isArray(item.matches) ? item.matches.map(String).filter(Boolean) : [];
    const excludeMatches = Array.isArray(item.exclude_matches) ? item.exclude_matches.map(String).filter(Boolean) : [];
    const includeGlobs = Array.isArray(item.include_globs) ? item.include_globs.map(String).filter(Boolean) : [];
    const excludeGlobs = Array.isArray(item.exclude_globs) ? item.exclude_globs.map(String).filter(Boolean) : [];
    const js = Array.isArray(item.js) ? item.js.map(normalizeExtensionArchivePath).filter(Boolean) : [];
    const css = Array.isArray(item.css) ? item.css.map(normalizeExtensionArchivePath).filter(Boolean) : [];
    js.forEach(path => {
      const entry = findPackageFile(path);
      if (entry && typeof files[entry.original] === 'string') scripts[path] = files[entry.original];
      else missingFiles.push(path);
    });
    css.forEach(path => {
      const entry = findPackageFile(path);
      if (entry && typeof files[entry.original] === 'string') styles[path] = files[entry.original];
      else missingFiles.push(path);
    });
    return {
      matches,
      exclude_matches: excludeMatches,
      include_globs: includeGlobs,
      exclude_globs: excludeGlobs,
      js,
      css,
      run_at: ['document_start', 'document_end', 'document_idle'].includes(item.run_at) ? item.run_at : 'document_idle',
      all_frames: item.all_frames === true,
      world: item.world === 'MAIN' ? 'MAIN' : 'ISOLATED'
    };
  });

  const permissions = [
    ...(Array.isArray(manifest.permissions) ? manifest.permissions : []),
    ...(Array.isArray(manifest.host_permissions) ? manifest.host_permissions : []),
    ...(Array.isArray(manifest.optional_permissions) ? manifest.optional_permissions : [])
  ].filter(value => typeof value === 'string');
  const requestedPermissions = [...new Set(permissions)];
  const unsupportedFeatures = [];
  if (manifest.background) unsupportedFeatures.push('background page/service worker');
  if (manifest.action || manifest.browser_action || manifest.page_action) unsupportedFeatures.push('toolbar or popup action');
  if (manifest.side_panel) unsupportedFeatures.push('side panel');
  if (manifest.commands) unsupportedFeatures.push('browser commands');
  if (manifest.web_accessible_resources) unsupportedFeatures.push('extension resource URLs');

  const name = String(manifest.name || 'Extension package');
  const version = String(manifest.version || '0.0.0');
  const description = String(manifest.description || '');
  const cwsId = extractExtensionId(extensionId);
  const preservedLocalId = /^local-[a-f0-9]{16}$/i.test(String(extensionId || '')) ? String(extensionId).toLowerCase() : '';
  const stableStoreIdCandidate = options.stableId || extensionId;
  const stableStoreId = /^firefox-[a-z0-9][a-z0-9_-]{0,199}$/i.test(String(stableStoreIdCandidate || '')) ? String(stableStoreIdCandidate).toLowerCase() : '';
  const id = cwsId || preservedLocalId || stableStoreId || stableLocalExtensionId(manifest, scripts, styles);
  const extensions = loadExtensions();
  const existingIndex = extensions.findIndex(extension => extension.id === id);
  const existing = existingIndex >= 0 ? extensions[existingIndex] : null;
  const record = {
    id,
    name,
    version,
    description,
    manifestVersion,
    enabled: typeof options.enabled === 'boolean' ? options.enabled : existing ? existing.enabled !== false : true,
    source: String(options.source || (cwsId ? 'Google Chrome Web Store' : 'Local package')),
    manifest,
    contentScripts,
    scripts,
    styles,
    requestedPermissions,
    unsupportedFeatures,
    missingFiles: [...new Set(missingFiles)],
    installedAt: existing && existing.installedAt || Date.now(),
    updatedAt: Date.now()
  };
  if (existingIndex >= 0) extensions[existingIndex] = record;
  else extensions.unshift(record);
  if (!writeExtensions(extensions)) throw new Error('The package could not be saved. Clear space in this site’s storage and try again.');

  renderExtensionsView();
  addLog('success', [`Installed ${record.source} content-script package: ${name} v${version}`]);
  if (record.missingFiles.length) addLog('warn', [`${name}: package is missing ${record.missingFiles.length} file(s) declared by manifest.json.`]);
  if (!Object.keys(scripts).length && !Object.keys(styles).length) addLog('warn', [`${name}: no runnable content-script JavaScript or CSS was found. Background/service-worker-only extensions do not run in bookmarklet mode.`]);
  if (existing && existing.version !== version) addLog('warn', [`${name} was updated from v${existing.version} to v${version}; reload the page to remove effects from the previous version.`]);
  if (record.enabled && !existing) runMatchingExtensions(true, { extensionId: id, force: true });
  return record;
}

// EXTENSION_REGISTRATION_TEST_END

// EXTENSION_BUNDLE_TEST_START
function extensionBundleFiles(data) {
  if (!data || typeof data !== 'object' || !data.manifest || typeof data.manifest !== 'object') return null;
  const hasFiles = (data.scripts && typeof data.scripts === 'object') || (data.styles && typeof data.styles === 'object');
  if (!hasFiles) return { files: { 'manifest.json': JSON.stringify(data.manifest) }, manifestOnly: true, id: '', enabled: true };
  const files = Object.create(null);
  files['manifest.json'] = JSON.stringify(data.manifest);
  for (const [path, code] of Object.entries(data.scripts || {})) {
    const normalized = normalizeExtensionArchivePath(path);
    if (normalized && typeof code === 'string') files[normalized] = code;
  }
  for (const [path, code] of Object.entries(data.styles || {})) {
    const normalized = normalizeExtensionArchivePath(path);
    if (normalized && typeof code === 'string') files[normalized] = code;
  }
  return { files, manifestOnly: false, id: String(data.id || ''), enabled: data.enabled !== false };
}
// EXTENSION_BUNDLE_TEST_END

function renderExtensionsView() {
  const list = $('#extensions-list');
  const badge = $('#extension-count-badge');
  if (!list) return;
  const extensions = loadExtensions();
  if (badge) badge.textContent = String(extensions.length);
  if (!extensions.length) {
    list.innerHTML = `<div class="empty-msg" style="padding:32px 16px;text-align:center;color:${C.dim}">
      No extensions installed yet.<br><br>
      Search Google Chrome Web Store or Firefox Add-ons above, quick-add a trusted store URL/ID/slug, or upload a CRX, XPI/ZIP archive, manifest JSON, or exported JSON backup (recognized by file contents).
    </div>`;
    return;
  }

  list.innerHTML = extensions.map(extension => {
    const patterns = [...new Set(extension.contentScripts.flatMap(script => script.matches || []))];
    const matching = extension.contentScripts.some(script => extensionContentScriptMatches(script, location.href));
    const matchChips = patterns.slice(0, 5).map(pattern => `<span class="ext-match-chip">${esc(pattern)}</span>`).join(' ');
    const permissions = extension.requestedPermissions || [];
    const permissionChips = permissions.slice(0, 8).map(permission => `<span class="ext-match-chip">${esc(permission)}</span>`).join(' ');
    const hasCode = Object.keys(extension.scripts).length > 0 || Object.keys(extension.styles).length > 0;
    const unsupported = extension.unsupportedFeatures || [];
    const filesCount = Object.keys(extension.scripts).length + Object.keys(extension.styles).length;
    const noContentNote = !extension.contentScripts.length
      ? 'This package declares no content scripts; background and UI features are not run here.'
      : !hasCode
        ? 'No declared content-script files were found in this package.'
        : `${filesCount} declared JavaScript/CSS file${filesCount === 1 ? '' : 's'} available for page injection.`;
    return `
      <div class="ext-card" data-ext-id="${esc(extension.id)}">
        <div class="ext-card-head">
          <span style="color:${C.accent}">${ICONS.extensions}</span>
          <strong style="color:#f0f6fc;font-size:12px">${esc(extension.name)}</strong>
          <span class="ext-badge">v${esc(extension.version)}</span>
          <span class="ext-badge">${esc(extension.source || 'Local package')}</span>
          <span class="ext-badge">MV${esc(extension.manifestVersion || extension.manifest.manifest_version || '?')}</span>
          ${matching ? '<span class="ext-badge" style="background:rgba(16,185,129,0.16);color:#10b981">Matches this page</span>' : ''}
          <label style="margin-left:auto;display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px">
            <input type="checkbox" data-ext-toggle="${esc(extension.id)}" ${extension.enabled ? 'checked' : ''}>
            <span>${extension.enabled ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>
        ${extension.description ? `<div style="font-size:11px;color:${C.dim};line-height:1.4">${esc(extension.description)}</div>` : ''}
        <div style="font-size:10.5px;color:${C.dim};line-height:1.45">${esc(noContentNote)}${unsupported.length ? ` Unsupported here: ${esc(unsupported.join(', '))}.` : ''}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:2px">
          <span style="font-size:10px;font-weight:600;color:${C.dim}">MATCHES:</span>
          ${matchChips || '<span style="font-size:10px;color:#8d98a8">No valid match patterns declared</span>'}
          ${patterns.length > 5 ? `<span class="ext-match-chip">+${patterns.length - 5} more</span>` : ''}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:2px">
          <span style="font-size:10px;font-weight:600;color:${C.dim}">REQUESTED PERMISSIONS (not granted or enforced):</span>
          ${permissionChips || '<span style="font-size:10px;color:#8d98a8">None listed</span>'}
          ${permissions.length > 8 ? `<span class="ext-match-chip">+${permissions.length - 8} more</span>` : ''}
        </div>
        ${extension.missingFiles && extension.missingFiles.length ? `<div style="font-size:10px;color:#dfb85c">Missing package files: ${esc(extension.missingFiles.join(', '))}</div>` : ''}
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center">
          <button class="mini" data-ext-action="run" data-ext-id="${esc(extension.id)}" ${hasCode && matching ? '' : 'disabled'}>${ICONS.play}<span>Run on Page</span></button>
          <button class="mini" data-ext-action="files" data-ext-id="${esc(extension.id)}">${ICONS.elements}<span>View Files</span></button>
          <button class="mini" data-ext-action="export" data-ext-id="${esc(extension.id)}">${ICONS.download}<span>Export JSON</span></button>
          <button class="mini" data-ext-action="delete" data-ext-id="${esc(extension.id)}" style="margin-left:auto;color:#f43f5e">${ICONS.trash}<span>Delete</span></button>
        </div>
      </div>`;
  }).join('');
}

// EXTENSION_STORAGE_TEST_START
function extensionStorageEvent(extensionId) {
  let listeners = extensionStorageListenerMap.get(extensionId);
  if (!listeners) extensionStorageListenerMap.set(extensionId, listeners = new Set());
  return {
    addListener: listener => { if (typeof listener === 'function') listeners.add(listener); },
    removeListener: listener => listeners.delete(listener),
    hasListener: listener => listeners.has(listener),
    hasListeners: () => listeners.size > 0
  };
}

function createExtensionStorage(extensionId, areaName) {
  const storageKey = `__ipad_ext_storage_${extensionId}_${areaName}__`;
  const legacyStorageKey = `__ipad_ext_storage_${extensionId}__`;
  const read = () => {
    try {
      let stored = localStorage.getItem(storageKey);
      if (stored === null) {
        stored = localStorage.getItem(legacyStorageKey);
        if (stored !== null) {
          try { localStorage.setItem(storageKey, stored); } catch (error) {}
        }
      }
      const value = JSON.parse(stored || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch (error) { return {}; }
  };
  const callbackResult = (value, callback) => {
    if (typeof callback === 'function') {
      try { callback(value); } catch (error) {}
    }
    return Promise.resolve(value);
  };
  const api = {
    get(keys, callback) {
      if (typeof keys === 'function') {
        callback = keys;
        keys = undefined;
      }
      const all = read();
      let result;
      if (typeof keys === 'string') result = Object.prototype.hasOwnProperty.call(all, keys) ? { [keys]: all[keys] } : {};
      else if (Array.isArray(keys)) result = Object.fromEntries(keys.filter(key => Object.prototype.hasOwnProperty.call(all, key)).map(key => [key, all[key]]));
      else if (keys && typeof keys === 'object') result = { ...keys, ...all };
      else result = { ...all };
      return callbackResult(result, callback);
    },
    set(items, callback) {
      if (!items || typeof items !== 'object' || Array.isArray(items)) return Promise.reject(new Error('chrome.storage.set expects an object.'));
      const previous = read();
      const next = { ...previous, ...items };
      try { localStorage.setItem(storageKey, JSON.stringify(next)); }
      catch (error) { return Promise.reject(error); }
      const changes = {};
      for (const key of Object.keys(items)) changes[key] = { oldValue: previous[key], newValue: next[key] };
      notifyExtensionStorage(extensionId, changes, areaName);
      return callbackResult(undefined, callback);
    },
    remove(keys, callback) {
      const previous = read();
      const next = { ...previous };
      const list = Array.isArray(keys) ? keys : [keys];
      const changes = {};
      list.forEach(key => {
        if (Object.prototype.hasOwnProperty.call(next, key)) {
          changes[key] = { oldValue: next[key] };
          delete next[key];
        }
      });
      try { localStorage.setItem(storageKey, JSON.stringify(next)); }
      catch (error) { return Promise.reject(error); }
      notifyExtensionStorage(extensionId, changes, areaName);
      return callbackResult(undefined, callback);
    },
    clear(callback) {
      const previous = read();
      const changes = {};
      Object.keys(previous).forEach(key => { changes[key] = { oldValue: previous[key] }; });
      try { localStorage.removeItem(storageKey); }
      catch (error) { return Promise.reject(error); }
      notifyExtensionStorage(extensionId, changes, areaName);
      return callbackResult(undefined, callback);
    },
    getBytesInUse(keys, callback) {
      const all = read();
      const selected = keys == null ? all : Object.fromEntries((Array.isArray(keys) ? keys : [keys]).filter(key => Object.prototype.hasOwnProperty.call(all, key)).map(key => [key, all[key]]));
      let size = 0;
      try { size = new Blob([JSON.stringify(selected)]).size; } catch (error) {}
      return callbackResult(size, callback);
    }
  };
  return api;
}

function notifyExtensionStorage(extensionId, changes, areaName) {
  const listeners = extensionStorageListenerMap.get(extensionId);
  if (!listeners || !Object.keys(changes).length) return;
  listeners.forEach(listener => {
    try { listener(changes, areaName); } catch (error) { addLog('error', [formatException(error, 'Extension storage listener failed')]); }
  });
}

// EXTENSION_STORAGE_TEST_END

function makeExtensionRuntimeEvent() {
  const listeners = new Set();
  return {
    addListener: listener => { if (typeof listener === 'function') listeners.add(listener); },
    removeListener: listener => listeners.delete(listener),
    hasListener: listener => listeners.has(listener),
    hasListeners: () => listeners.size > 0
  };
}

function runMatchingExtensions(automatic = false, options = {}) {
  if (!settings.pageScripts) {
    if (!automatic) addLog('warn', ['Extension content scripts are disabled by the Page script execution setting.']);
    return;
  }
  const filterId = options && options.extensionId || '';
  const force = !!(options && options.force);
  const extensions = loadExtensions();
  extensions.forEach(extension => {
    if (!extension.enabled || filterId && extension.id !== filterId) return;
    (extension.contentScripts || []).forEach((contentScript, contentScriptIndex) => {
      if (!extensionContentScriptMatches(contentScript, location.href)) return;

      (contentScript.css || []).forEach(path => {
        const clean = normalizeExtensionArchivePath(path);
        const cssContent = clean && extension.styles && extension.styles[clean];
        if (typeof cssContent !== 'string') return;
        let styleNode = [...document.querySelectorAll('style[data-ipad-extension]')].find(node =>
          node.getAttribute('data-ipad-extension') === extension.id &&
          node.getAttribute('data-ipad-extension-file') === clean &&
          node.getAttribute('data-ipad-extension-group') === String(contentScriptIndex)
        );
        if (!styleNode) {
          styleNode = document.createElement('style');
          styleNode.setAttribute('data-ipad-extension', extension.id);
          styleNode.setAttribute('data-ipad-extension-file', clean);
          styleNode.setAttribute('data-ipad-extension-group', String(contentScriptIndex));
          (document.head || document.documentElement).appendChild(styleNode);
        }
        styleNode.textContent = cssContent;
      });

      (contentScript.js || []).forEach(path => {
        const clean = normalizeExtensionArchivePath(path);
        const jsCode = clean && extension.scripts && extension.scripts[clean];
        if (typeof jsCode !== 'string') return;
        const runKey = `${extension.id}|${extension.version}|${contentScriptIndex}|${clean}`;
        if (!force && extensionRuntimeRuns.has(runKey)) return;
        extensionRuntimeRuns.add(runKey);
        if (!executionAvailable) {
          addLog('warn', [`${extension.name}: page script execution is unavailable; content script ${clean} was not run.`]);
          return;
        }

        try {
          const chromeRuntimeEvent = makeExtensionRuntimeEvent();
          const chromeStorageLocal = createExtensionStorage(extension.id, 'local');
          const chromeStorageSync = createExtensionStorage(extension.id, 'sync');
          const chrome = {
            runtime: {
              id: extension.id,
              getURL: pathValue => `chrome-extension://${extension.id}/${String(pathValue || '').replace(/^\/+/, '')}`,
              getManifest: () => extension.manifest,
              sendMessage: (message, optionsOrCallback, maybeCallback) => {
                const callback = typeof optionsOrCallback === 'function' ? optionsOrCallback : maybeCallback;
                if (typeof callback === 'function') {
                  try { callback(undefined); } catch (error) {}
                }
                return Promise.resolve(undefined);
              },
              onMessage: chromeRuntimeEvent,
              onConnect: makeExtensionRuntimeEvent()
            },
            storage: {
              local: chromeStorageLocal,
              sync: chromeStorageSync,
              onChanged: extensionStorageEvent(extension.id)
            },
            i18n: { getMessage: key => String(key || '') },
            extension: {
              getURL: pathValue => `chrome-extension://${extension.id}/${String(pathValue || '').replace(/^\/+/, '')}`,
              getManifest: () => extension.manifest,
              onMessage: chromeRuntimeEvent
            }
          };
          const browser = chrome;
          new Function('chrome', 'browser', jsCode)(chrome, browser);
          addLog('success', [`Ran ${extension.name} content script: ${clean}`]);
        } catch (error) {
          addLog('error', [`Could not run ${extension.name} content script ${clean}: ${error && error.message || error}`]);
        }
      });
    });
  });
}

addLog('info',['DevTools iPad DevTools ready — '+new Date().toLocaleTimeString()]);addLog('log',['Page: '+document.title+' | '+location.href.slice(0,100)]);if(userScripts.length){setTimeout(runMatchingEnabledUserScripts,0);setTimeout(()=>checkAutomaticUserScriptUpdates(),0)}
setTimeout(()=>runMatchingExtensions(true),0);

// Cookie Drawer Listeners
$('#cookie-drawer-close')?.addEventListener('click', closeCookieEditor);
$('#cookie-search-input')?.addEventListener('input', () => renderCookieEditor(selectedCookieName));
$('#cookie-items-list')?.addEventListener('click', e => {
  const item = e.target.closest('[data-cookie-name]');
  if (item) selectCookieForEdit(item.dataset.cookieName);
});
$('#cookie-tool-new')?.addEventListener('click', () => {
  selectedCookieName = null;
  selectCookieForEdit('new_cookie');
  $('#cookie-edit-name')?.focus();
});
$('#cookie-tool-export')?.addEventListener('click', exportCookiesJSON);
$('#cookie-tool-import')?.addEventListener('click', () => {
  const jsonStr = prompt('Paste cookies JSON to import:');
  if (jsonStr) importCookiesJSON(jsonStr);
});
$('#cookie-tool-clear-all')?.addEventListener('click', clearAllCookies);
$('#cookie-save-btn')?.addEventListener('click', saveCookieFromEditor);
$('#cookie-delete-btn')?.addEventListener('click', deleteCookieFromEditor);
$('#cookie-copy-btn')?.addEventListener('click', () => {
  const val = $('#cookie-edit-value')?.value || '';
  copyText(val).then(() => addLog('success', ['Cookie value copied'])).catch(() => {});
});

// Cookie Value Helper Buttons
shadow.addEventListener('click', e => {
  const btn = e.target.closest('[data-cookie-fn]');
  if (!btn) return;
  const fn = btn.dataset.cookieFn;
  const valInput = $('#cookie-edit-value');
  if (!valInput) return;
  let val = valInput.value;
  try {
    if (fn === 'urldecode') val = decodeURIComponent(val);
    else if (fn === 'urlencode') val = encodeURIComponent(val);
    else if (fn === 'b64dec') val = atob(val);
    else if (fn === 'jsonfmt') val = JSON.stringify(JSON.parse(val), null, 2);
    else if (fn === 'jwtdump') {
      const jwt = tryDecodeJWT(val);
      if (jwt) {
        const box = $('#cookie-jwt-box');
        if (box) {
          box.style.display = 'block';
          box.innerHTML = `<strong style="color:#38bdf8">Decoded JWT Token:</strong><br><span style="color:#8d98a8">Header:</span> ${esc(JSON.stringify(jwt.header))}<br><span style="color:#8d98a8">Payload:</span> ${esc(JSON.stringify(jwt.payload))}`;
        }
      } else alert('Value is not a valid JWT (header.payload.signature)');
      return;
    }
    valInput.value = val;
  } catch(err) {
    alert('Transform failed: ' + err.message);
  }
});

// Cookie Expiry Helper Buttons
shadow.addEventListener('click', e => {
  const btn = e.target.closest('[data-cookie-exp]');
  if (!btn) return;
  const exp = btn.dataset.cookieExp;
  const expInput = $('#cookie-edit-expires');
  if (!expInput) return;
  if (exp === 'session') expInput.value = 'Session';
  else {
    const d = new Date();
    if (exp === '1h') d.setTime(d.getTime() + 3600 * 1000);
    else if (exp === '1d') d.setDate(d.getDate() + 1);
    else if (exp === '7d') d.setDate(d.getDate() + 7);
    else if (exp === '1y') d.setFullYear(d.getFullYear() + 1);
    expInput.value = d.toISOString();
  }
});

// Extension Manager Listeners
// EXTENSION_QUICK_ADD_TEST_START
function quickAddSelectedExtension() {
  const input = $('#extension-install-input');
  const value = String(input && input.value || '').trim();
  if (extractExtensionId(value)) return installExtensionFromWebStore(value);
  if (/^(?:https:\/\/)?addons\.mozilla\.org\//i.test(value)) return installFirefoxAddonFromInput(value);
  if (extensionStore === 'firefox') return installFirefoxAddonFromInput(value);
  return installExtensionFromWebStore(value);
}
// EXTENSION_QUICK_ADD_TEST_END
$('#extensions-pane')?.addEventListener('click', event => {
  const storeButton = event.target.closest('[data-extension-store]');
  if (storeButton) {
    setExtensionStore(storeButton.dataset.extensionStore);
    return;
  }
  const resultButton = event.target.closest('[data-extension-result-index]');
  if (!resultButton) return;
  const result = extensionSearchResults[Number(resultButton.dataset.extensionResultIndex)];
  if (!result) return;
  if (result.store === 'firefox') installFirefoxAddon(result);
  else installExtensionFromWebStore(result.id);
});
$('#extension-search-btn')?.addEventListener('click', searchExtensionStore);
$('#extension-search-input')?.addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); searchExtensionStore(); }
});
$('#extension-install-btn')?.addEventListener('click', quickAddSelectedExtension);
$('#extension-install-input')?.addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); quickAddSelectedExtension(); }
});
$('#extension-upload-btn')?.addEventListener('click', () => $('#extension-file-input')?.click());
setExtensionStore(extensionStore);
// EXTENSION_UPLOAD_HANDLER_TEST_START
$('#extension-file-input')?.addEventListener('change', async event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  event.target.value = '';
  try {
    const upload = await readExtensionUploadFile(file);
    let record;
    if (upload.kind === 'json') {
      let bundle = extensionBundleFiles(upload.data);
      if (!bundle) {
        const data = upload.data;
        const manifest = data && data.manifest_version ? data : data && data.manifest && data.manifest.manifest_version ? data.manifest : null;
        if (!manifest) throw new Error('JSON must be an exported extension backup or a manifest.json object.');
        bundle = { files: { 'manifest.json': JSON.stringify(manifest) }, manifestOnly: true, id: '', enabled: true };
      }
      record = await registerParsedExtension(bundle.files, bundle.id, {
        source: bundle.manifestOnly ? 'Manifest JSON' : 'JSON backup',
        enabled: bundle.enabled
      });
      if (bundle.manifestOnly) alert(`Imported the manifest for "${record.name}". Manifest-only JSON does not include content-script files, so this package will not run until you upload the complete archive.`);
    } else {
      record = await registerParsedExtension(upload.files, '', { source: 'Local package' });
    }
    if (!record || !record.name) throw new Error('The extension package could not be installed.');
    alert(`Extension "${record.name}" v${record.version} installed.`);
  } catch (error) {
    alert('Failed to install extension: ' + (error && error.message || error));
  }
});
// EXTENSION_UPLOAD_HANDLER_TEST_END
$('#extensions-list')?.addEventListener('change', event => {
  const toggle = event.target.closest('[data-ext-toggle]');
  if (!toggle) return;
  const extensions = loadExtensions();
  const extension = extensions.find(item => item.id === toggle.dataset.extToggle);
  if (!extension) return;
  const previousEnabled = extension.enabled;
  extension.enabled = toggle.checked;
  if (!writeExtensions(extensions)) {
    extension.enabled = previousEnabled;
    renderExtensionsView();
    return;
  }
  if (!extension.enabled) removeExtensionStyles(extension.id);
  renderExtensionsView();
  addLog('info', [`Extension ${extension.name} ${extension.enabled ? 'enabled' : 'disabled'}. ${extension.enabled ? '' : 'Already-running JavaScript cannot be undone; reload the page to fully stop it.'}`]);
  if (extension.enabled) runMatchingExtensions(true, { extensionId: extension.id, force: true });
});
$('#extensions-list')?.addEventListener('click', event => {
  const button = event.target.closest('[data-ext-action]');
  if (!button) return;
  const action = button.dataset.extAction;
  const extensionId = button.dataset.extId;
  const extensions = loadExtensions();
  const extension = extensions.find(item => item.id === extensionId);
  if (!extension) return;

  if (action === 'delete') {
    if (!confirm(`Delete extension "${extension.name}"? Page changes made by its scripts may remain until reload.`)) return;
    if (!writeExtensions(extensions.filter(item => item.id !== extensionId))) return;
    removeExtensionStyles(extensionId);
    extensionStorageListenerMap.delete(extensionId);
    for (const runKey of [...extensionRuntimeRuns]) if (runKey.startsWith(extensionId + '|')) extensionRuntimeRuns.delete(runKey);
    try {
      localStorage.removeItem(`__ipad_ext_storage_${extensionId}_local__`);
      localStorage.removeItem(`__ipad_ext_storage_${extensionId}_sync__`);
      localStorage.removeItem(`__ipad_ext_storage_${extensionId}__`);
    } catch (error) {}
    renderExtensionsView();
    addLog('success', [`Deleted extension: ${extension.name}. Reload the page to clear any effects from code that already ran.`]);
  } else if (action === 'run') {
    const previousEnabled = extension.enabled;
    extension.enabled = true;
    if (!writeExtensions(extensions)) {
      extension.enabled = previousEnabled;
      return;
    }
    renderExtensionsView();
    runMatchingExtensions(false, { extensionId: extension.id, force: true });
  } else if (action === 'export') {
    download(`extension-${extension.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${extension.version}.json`, JSON.stringify(extension, null, 2), 'application/json');
    addLog('success', [`Exported extension package: ${extension.name}`]);
  } else if (action === 'files') {
    const scripts = Object.keys(extension.scripts || {});
    const styles = Object.keys(extension.styles || {});
    alert(`Extension files for ${extension.name}\n\nManifest: manifest.json\nJavaScript: ${scripts.join(', ') || 'none'}\nCSS: ${styles.join(', ') || 'none'}\n\nThis lists packaged content-script files only.`);
  }
});

})();
