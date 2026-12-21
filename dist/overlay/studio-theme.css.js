import round from '@katagami/fonts/files/KatagamiRound.woff2';
// Scoped to the injected application. The host page owns its typography,
// layout and viewport; only explicit style previews may change its content.
export const STUDIO_CSS = `
@font-face { font-family:"Katagami Round"; src:url("${round}") format("woff2"); font-weight:100 900; font-display:swap; }
[data-design-ide="container"] {
  --metal: #202124;
  --well: #141518;
  --tile: #303136;
  --hover: #414349;
  --text: #f6f7fb;
  --muted: #c0c4cd;
  --quiet: #9b9faa;
  --accent: #2498ff;
  --tint: #8ac7ff;
  --select: #163859;
  --lit: linear-gradient(#369fff,#0873de);
  --key: linear-gradient(#414349,#303136);
  --lift: inset 0 1px #ffffff23, inset 0 -1px #0003, 0 2px 3px #0003;
  --enter: 180ms cubic-bezier(.16,1,.3,1);
  --spring: 255ms cubic-bezier(.19,.95,.28,1);
  --feedback: 140ms ease-out;
  --head: 46px;
  --float: 0 0 0 1px #0003, 0 4px 10px #0002, 0 12px 32px #0002, inset 0 1px #ffffff20;
  --z: 2147483640;
  color-scheme: dark;
  font: 500 13px/1.45 "Katagami Round",system-ui,sans-serif;
  font-synthesis: none;
  letter-spacing: -.015em;
  color: var(--text);
  text-align: left;
  -webkit-font-smoothing: antialiased;

  &, & * { box-sizing:border-box; }
  & :is(h2,h3,p,button,input,textarea,nav,section,main,article,header,time) {
    margin:0; padding:0; font:inherit; letter-spacing:inherit; color:inherit;
    background:none; border:none; text-transform:none; min-width:0;
  }
  & :is(img,svg) { display:block; flex:none; }
  & :is(h2,h3,b,strong) { font-weight:610; }
  & h2 { font-size:21px; line-height:1.2; letter-spacing:-.045em; overflow-wrap:anywhere; }
  & h3 { font-size:14px; }
  & p, & small { color:var(--muted); }
  & small { font-size:11.5px; }
  & a { color:var(--tint); }
  & button, & .dide-fixture a, & .dide-library-card a {
    display:inline-flex; align-items:center; justify-content:center; gap:6px; background:var(--tile);
    min-height:32px; min-width:32px; padding:0 10px; cursor:pointer; color:var(--text);
    font-size:12px; font-weight:560; border-radius:10px; white-space:nowrap;
    transition:background-color var(--feedback),color var(--feedback),box-shadow var(--feedback),filter var(--feedback),scale var(--enter);
  }
  & button > svg { transition:scale 100ms ease-out,rotate var(--spring); }
  & button:not(:disabled):hover { background-color:var(--hover); }
  & button:not(:disabled):active > svg { scale:.87; }
  & :is(.dide-btn,.dide-dock-row > button,.dide-pen-tools button):not(:disabled):active { scale:.94; transition-duration:65ms; }
  & .dide-loading { animation:dide-spin .7s linear infinite; }
  & button:disabled { color:var(--quiet); opacity:.65; cursor:default; }
  & :focus-visible { outline:2px solid var(--tint); outline-offset:2px; }
  & button[aria-pressed=true] { color:var(--tint); background:var(--select); }
  & button.dide-btn:not(:disabled) {
    background:var(--lit); color:white; box-shadow:var(--lift);
  }
  & button.dide-btn:not(:disabled):hover, & .dide-pick:hover { filter:brightness(1.09); }
  & :is(button.dide-btn,.dide-pick):not(:disabled):active { box-shadow:inset 0 2px 6px #05234b66; }
  & :is(.dide-input,textarea) {
    display:block; padding:9px 11px; width:100%; font-size:13px; background:var(--well); border-radius:10px;
    box-shadow:inset 0 1px 3px #0002,0 1px #ffffff08; resize:vertical;
  }
  & textarea { min-height:68px; }
  & :is(input,textarea)::placeholder { color:var(--quiet); }
  & input { accent-color:var(--accent); }
  & :is(.dide-meta,.dide-kicker,.dide-field>span,.dide-label) { color:var(--muted); font-size:12px; }
  & :is(.dide-btn-row,.dide-filter-row,.dide-version-actions,.dide-tags,.dide-receipt,.dide-message-artifacts) {
    display:flex; gap:6px; flex-wrap:wrap; align-items:center;
  }
  & .dide-btn-row button { flex:1; min-height:36px; }
  & :is(.dide-section-head,.dide-fixture-foot,.dide-card-row,.dide-library-head,.dide-view-title,.dide-context-line) {
    display:flex; align-items:center; justify-content:space-between; gap:8px;
  }
  & .dide-grid-2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }

  & .dide-rail { position:fixed; inset:0; z-index:var(--z); pointer-events:none; isolation:isolate; --occupied:0px; }
  & .dide-rail[data-sidebar-open=true] { --occupied:var(--panel); }
  & .dide-rail > * { transition-property:opacity; transition-duration:100ms; }
  & .dide-rail[data-peek=true] > :not(.dide-bottom),
  & .dide-rail[data-peek=true] .dide-bottom > :not(.dide-dock-row),
  & .dide-rail[data-peek=true] .dide-dock-row > :not(.dide-peek) {
    opacity:0; visibility:hidden; pointer-events:none;
  }
  & .dide-rail[data-peek=true] .dide-bottom { background:transparent; box-shadow:none; pointer-events:none; }
  & .dide-rail[data-peek=true] .dide-peek { pointer-events:auto; background:var(--metal); }
  & .dide-peek { user-select:none; }
  & .dide-outline { position:fixed; top:0; left:0; pointer-events:none; box-shadow:0 0 0 2px #45adff,0 0 0 3px #0015254a; }
  & .dide-outline.dide-hover { background:#2498ff12; box-shadow:0 0 0 1.5px #62bbff; }
  & .dide-context-actions {
    position:fixed; inset:0 auto auto 0; z-index:7; display:flex; align-items:center; gap:2px; padding:4px;
    background:#25272d; border-radius:13px; pointer-events:auto; box-shadow:var(--float); animation:dide-show var(--enter);
    max-width:calc(100vw - 28px); overflow:auto; max-height:calc(100dvh - 141px); overscroll-behavior:contain;
  }
  & .dide-context-actions button { padding:0 8px; min-width:28px; background:none; border-radius:9px; font-size:12px; }
  & .dide-context-actions .dide-ask { color:#b4dbff; background:#17416b; }
  & .dide-context-actions[data-menu=true] { width:202px; padding:6px; flex-direction:column; align-items:stretch; }
  & .dide-context-actions[data-menu=true] button { justify-content:flex-start; gap:10px; min-height:34px; }
  & .dide-context-actions strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; padding:6px 9px 9px; color:var(--muted); font-size:12px; }
  @media (max-width:380px) {
    & .dide-context-actions button { padding:0 5px; gap:3px; }
  }
  & .dide-header {
    position:absolute; top:0; left:0; right:0; height:var(--head); z-index:6; pointer-events:auto;
    display:grid; grid-template-columns:1fr auto 1fr; align-items:center;
    background:var(--metal); box-shadow:0 1px #0005; transition:background-color 120ms;
  }
  & .dide-header > div { display:flex; min-width:0; align-items:center; transition:opacity 120ms; }
  & .dide-header .dide-brand { padding-left:12px; gap:8px; }
  & .dide-header .dide-status-cluster { justify-self:end; grid-column:3; }
  & .dide-header .dide-ruler-button { background:none; color:var(--quiet); }
  & .dide-header .dide-ruler-button[aria-pressed=true] { color:var(--tint); background:var(--select); }
  & .dide-rulers { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
  & .dide-rulers > div {
    position:absolute; display:flex; height:16px; width:100%; overflow:hidden;
    background:#303136; font:500 9px/12px "Katagami Round", system-ui; font-variant-numeric:tabular-nums;
    letter-spacing:.02em; color:#cbccd2; box-shadow:0 1px #0003;
  }
  & .dide-rulers > div { touch-action:none; user-select:none; pointer-events:auto; }
  & .dide-rulers > div:focus-visible { outline-offset:-2px; }
  & .dide-x { top:var(--head); cursor:ew-resize; }
  & .dide-rulers b {
    position:absolute; inset:0 0 0 auto; width:21px; background:#44464e;
    display:grid; place-items:center; border-radius:4px 0 0 4px;
  }
  & .dide-rulers b::before { content:''; width:4px; height:8px; border-inline:2px solid var(--tint); }
  & .dide-rulers > div:hover b, & [data-drag=width] .dide-x b, & [data-drag=height] .dide-y b { background:var(--accent); }
  & .dide-rulers > div:hover b::before, & [data-drag] .dide-rulers b::before { border-color:white; }
  & .dide-y { cursor:ns-resize; rotate:90deg; transform-origin:0 0; left:16px; }
  & .dide-rulers span {
    flex:none; width:var(--interval); padding-left:4px;
    background:linear-gradient(#8e919b 0 0) left bottom/1px 12px no-repeat,
      linear-gradient(#888b94 0 0) center bottom/1px 7px no-repeat,
      repeating-linear-gradient(to right,#737680 0 1px,transparent 1px calc(var(--interval) / 10)) left bottom/100% 4px no-repeat;
  }
  & .dide-rulers i { position:absolute; height:100%; width:1px; background:var(--accent); transform:translateX(var(--x,-8px)); }
  & .dide-rulers .dide-y i { transform:translateX(var(--y,-8px)); }
  & .dide-rulers i:before { content:''; position:absolute; left:-4px; border:4.5px solid transparent; border-top:6px solid #55afff; }
  & .dide-logo { flex:none; width:32px; height:32px; padding:0; color:var(--text); background:transparent; }
  & .dide-logo .dide-monogram { width:27px; height:27px; }
  & .dide-monogram path { transition:translate var(--spring),color var(--feedback); }
  & .dide-logo:hover .dide-monogram path:last-child { color:var(--tint); translate:1px 0; }
  & .dide-project { min-width:0; color:var(--text); font-size:13px; font-weight:580; background:none; padding:0 5px; gap:5px; }
  & .dide-project { max-width:138px; white-space:nowrap; text-overflow:ellipsis; overflow:hidden; }
  & .dide-status-pill { font-size:11px; font-weight:500; display:flex; align-items:center; gap:6px; color:var(--muted); }
  & .dide-dot { width:6px; height:6px; border-radius:50%; background:#ffb29a; flex:none; }
  & .dide-dot[data-ok=true] { background:#70dca8; box-shadow:0 0 0 3px #70dca811; }
  & .dide-header .dide-frame-title { position:relative; grid-column:2; }
  & .dide-frame-title > span {
    position:absolute; left:calc(50% + 68px); white-space:nowrap;
  }
  & .dide-frame-title > span { font:500 11px ui-monospace,monospace; color:var(--muted); letter-spacing:-.04em; }
  & .dide-segments, & .dide-history {
    display:flex; gap:2px; background:var(--well); padding:3px; border-radius:9px; box-shadow:inset 0 1px 3px #0006,0 1px #ffffff0f;
  }
  & .dide-segments button, & .dide-history button {
    color:var(--muted); position:relative; background:transparent; padding:0; min-height:26px; min-width:29px; border-radius:6px;
  }
  & .dide-segments button[aria-pressed=true] { background:none; color:white; }
  & .dide-segments i { position:absolute; inset:0; border-radius:inherit; background:linear-gradient(#474a50,#35373d); box-shadow:var(--lift); }
  & .dide-segments svg { position:relative; }
  & .dide-devices button { width:33px; }
  & .dide-header .dide-status-cluster { right:0; padding-right:12px; gap:7px; }
  & .dide-status-cluster button { padding:0 6px; }
  & .dide-status-cluster .dide-command-key { min-width:41px; color:var(--muted); gap:3px; background:none; }
  & .dide-sidebar-toggle { background:transparent; }
  & .dide-header .dide-sidebar-toggle[aria-pressed=true] { color:var(--tint); }
  & .dide-history button:disabled { opacity:.58; }
  & .dide-status-cluster .dide-settings { padding:0 10px; }
  & .dide-peek:hover { background:var(--hover); }
  & .dide-peek [role=tooltip] {
    position:absolute; z-index:9; display:flex; gap:8px; align-items:center; pointer-events:none;
    opacity:0; visibility:hidden; font-weight:500; font-size:12px; line-height:1.3;
    color:var(--text); background:#15161a; padding:7px 10px; border-radius:8px; box-shadow:0 4px 16px #0003, inset 0 1px #ffffff14;
    transition:opacity var(--feedback),translate var(--enter),visibility var(--feedback);
  }
  & .dide-peek [role=tooltip] { bottom:calc(100% + 14px); right:0; }
  & :is(.dide-peek,.dide-preview-strip) kbd { font:500 11px/1.25 system-ui; border-radius:4px; background:#ffffff19; padding:2px 5px; color:var(--muted); }
  @media (hover:hover) {
    & .dide-peek:hover [role=tooltip] { opacity:1; visibility:visible; translate:0 0; transition-delay:420ms; }
  }
  & .dide-peek:focus-visible [role=tooltip] { opacity:1; visibility:visible; translate:0 0; }
  & .dide-preview-strip {
    position:fixed; z-index:var(--z); bottom:max(12px,env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%);
    display:flex; align-items:center; background:var(--metal); box-shadow:0 6px 24px #0003,var(--lift);
    padding:5px; gap:5px; border-radius:14px; animation:dide-fade var(--enter);
  }
  & .dide-preview-strip .dide-back { background:none; padding:0 8px; }
  & .dide-preview-strip .dide-back:hover { background:var(--hover); }
  & .dide-preview-strip .dide-segments button { min-height:29px; padding:0 9px; }
  & .dide-preview-strip .dide-segments button[aria-pressed=true] { background:var(--hover); }
  /* The inspector slides under the fixed application bar. */
  & .dide-context-panel {
    position:absolute; z-index:2; top:0; right:0; bottom:0; width:var(--panel); background:var(--metal);
    padding:calc(var(--head) + 6px) 0 0; display:flex; flex-direction:column;
    transform:translateX(100%); transition:transform var(--spring);
  }
  & .dide-context-panel[aria-hidden=false] { pointer-events:auto; transform:none; box-shadow:-4px 0 24px #0002; }
  & .dide-panel-content { display:flex; flex-direction:column; flex:1; min-height:0; }
  & .dide-context-panel[aria-hidden=true] .dide-panel-content { pointer-events:none; }
  & .dide-resize {
    position:absolute; top:var(--head); bottom:0; right:calc(var(--panel) - 6px); width:12px;
    pointer-events:auto; z-index:3; cursor:ew-resize; touch-action:none; display:grid; place-items:center;
  }
  & .dide-resize::before { content:''; width:3px; height:36px; border-radius:4px; background:#616269; }
  & .dide-resize:hover::before { background:var(--accent); }
  & .dide-view-switcher { flex:none; margin:5px 16px 10px; }
  & .dide-view-switcher button { flex:1; min-height:48px; flex-direction:column; gap:4px; font-size:11px; }
  & .dide-view-switcher span { position:relative; }
  & .dide-agent-mark { object-fit:contain; display:block; min-width:0; flex:none; border-radius:0; }
  & .dide-agent-name { display:flex; align-items:center; gap:7px; font-size:15px; letter-spacing:-.025em; font-weight:620; }
  & .dide-welcome { display:grid; gap:8px; padding:20px 6px; }
  & .dide-welcome h2 { margin-bottom:10px; font-size:25px; line-height:1.14; }
  & .dide-emblem { padding:18px 0; color:var(--tint); }
  & .dide-welcome button { justify-content:flex-start; min-height:42px; gap:12px; }
  & .dide-welcome svg { color:var(--tint); }
  & .dide-thread-message p a { text-decoration:underline; text-underline-offset:3px; }
  & .dide-working { padding:0 10px; }
  & :is(.dide-source,.dide-change) { margin:7px 0; border-radius:11px; background:var(--well); padding:10px; animation:dide-show var(--enter); }
  & .dide-source, & .dide-source a, & .dide-change > div { display:flex; align-items:center; gap:8px; min-width:0; }
  & .dide-source a { flex:1; text-decoration:none; color:var(--text); font-size:12px; }
  & .dide-source a:hover, & .dide-change svg { color:var(--tint); }
  & .dide-source button { min-height:26px; flex:none; }
  & .dide-source small { display:block; font-size:10.5px; }
  & .dide-other-sources summary { color:var(--muted); font-size:12px; padding:6px 0; cursor:pointer; }
  & .dide-change > div { font-size:12px; overflow-wrap:anywhere; }
  & .dide-change > div+div { margin-top:7px; }
  & .dide-change small { margin-right:auto; flex:none; }
  & .dide-change del { color:var(--muted); max-width:30%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px; }
  & .dide-change code { padding:0; font:11px/1.4 ui-monospace,monospace; text-align:right; }
  & .dide-change code i { display:inline-block; width:9px; height:9px; margin-right:5px; border-radius:3px; }
  & .dide-workspace { position:relative; flex:1; min-height:0; overflow:hidden; }
  & .dide-workspace:has(.dide-body + .dide-body) .dide-body { pointer-events:none; }
  & .dide-body { position:absolute; inset:0; scrollbar-gutter:stable; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--hover) transparent; flex:1; }
  & .dide-view { padding:8px 17px 24px; display:flex; flex-direction:column; gap:19px; overflow-wrap:anywhere; }
  & .dide-view-title { margin-top:4px; }
  & .dide-section { display:flex; flex-direction:column; gap:11px; }
  & .dide-title { font-size:20px; }
  & .dide-section-head > button, & .dide-view-title > button { color:var(--muted); background:none; min-height:28px; padding:0 7px; }

  & .dide-field { display:grid; gap:5px; }
  & .dide-field > span, & .dide-label { font-weight:600; }

  & .dide-rail > .dide-bottom {
    /* Never switch container breakpoints during an inspector transition.
       Stay centered unless the inspector would actually cover the dock. */
    --dock-width:min(742px,100vw - 424px);
    --offset:max(0px,var(--occupied) + 22px - (100vw - var(--dock-width)) / 2);
    position:absolute; bottom:max(16px,env(safe-area-inset-bottom)); left:50%;
    transform:translateX(calc(-50% - var(--offset))); width:var(--dock-width); padding:7px;
    background:linear-gradient(174deg,#2d2f35,#202126 65%); border-radius:19px;
    box-shadow:0 0 0 1px #090a0d80, inset 0 1px #ffffff25, 0 4px 9px #0002,0 10px 38px #0003;
    container-type:inline-size; transition:transform var(--spring),box-shadow var(--feedback);
    pointer-events:auto; z-index:4;
  }
  & .dide-dock-row { display:grid; grid-template-columns:auto minmax(0,1fr) auto auto; align-items:center; gap:5px; }
  & .dide-dock-row > button { position:relative; padding:0 9px; height:38px; background:none; border-radius:11px; }
  & .dide-dock-row > .dide-chat-toggle[aria-expanded=true] { background:var(--select); color:var(--tint); }
  & .dide-dock-row > .dide-peek { background:var(--key); box-shadow:var(--lift); }
  & .dide-dock-row > button:hover > svg { scale:1.07; }
  & .dide-tools { display:flex; align-items:center; gap:2px; padding:2px; border-radius:12px; background:#151619; box-shadow:inset 0 1px 3px #0006,0 1px #ffffff12; }
  & .dide-tools button { position:relative; background:none; color:#ced2db; padding:0 7px; gap:5px; height:36px; border-radius:10px; touch-action:manipulation; }
  & .dide-tools button[aria-pressed=true] { background:var(--lit); color:white; box-shadow:var(--lift); }
  & .dide-tools button:not(:disabled):hover { color:white; filter:brightness(1.13); }
  & .dide-tools button:not(:disabled):active { scale:.93; filter:brightness(.92); transition-duration:60ms; }
  & .dide-tools button:hover svg { scale:1.07; }
  & .dide-tools .dide-draw:hover svg { rotate:-9deg; }
  & .dide-tools button::after {
    content:attr(data-tip); position:absolute; left:0; bottom:calc(100% + 16px); pointer-events:none;
    padding:6px 9px; background:#101114; border-radius:8px; box-shadow:var(--float); color:var(--text);
    font:500 12px/1.5 "Katagami Round",system-ui; visibility:hidden; opacity:0; translate:0 4px;
    transition:opacity var(--feedback),translate var(--enter),visibility var(--feedback);
  }
  @media (hover:hover) {
    & .dide-tools button:hover::after { opacity:1; visibility:visible; translate:0 0; transition-delay:450ms; }
  }
  & .dide-tools button:focus-visible::after { visibility:visible; opacity:1; translate:0 0; }
  @container (max-width:695px) { & .dide-tools button span { display:none; } }

  & .dide-quick-command {
    flex:1; min-width:0; display:flex; align-items:center; gap:3px; background:#16171b; padding:4px;
    border-radius:13px; box-shadow:inset 0 1px 3px #0006,0 1px #ffffff14;
    transition:box-shadow var(--feedback);
  }
  & .dide-quick-command:focus-within { box-shadow:0 0 0 1px #55aaffb3,inset 0 1px 3px #0007; }
  & .dide-quick-command textarea {
    field-sizing:content; min-width:0; outline:none; font:inherit; font-size:14px; line-height:20px; min-height:32px;
    flex:1; padding:6px; background:none; max-height:min(17dvh,108px); resize:none; box-shadow:none; scrollbar-width:thin;
  }
  & .dide-quick-command button { border-radius:9px; min-width:31px; min-height:31px; padding:0 7px; background:var(--tile); }
  & .dide-quick-command .dide-stop { background:white; color:#14161b; }
  & .dide-quick-command .dide-stop:hover { background:#ffaaa4; }
  & .dide-quick-command button[type=submit]:disabled { color:#a8acb6; }
  & .dide-mode { position:relative; }
  & .dide-mode > button[aria-expanded=true] { background:var(--hover); }
  & .dide-mode > button[aria-expanded=true] > svg:last-child { rotate:180deg; }
  & .dide-mode > button:disabled { opacity:1; }
  & .dide-mode-picker {
    position:absolute; left:0; bottom:calc(100% + 12px); width:211px; padding:5px; z-index:4;
    background:var(--metal); box-shadow:0 8px 24px #0004,var(--lift); border-radius:12px; animation:dide-show var(--enter);
  }
  & .dide-mode-picker button { background:transparent; width:100%; padding:9px 11px; gap:10px; justify-content:start; text-align:left; }
  & .dide-mode-picker button[aria-pressed=true] { color:var(--tint); background:var(--select); }
  & .dide-mode-picker button span { margin-right:auto; }
  & .dide-mode-picker small { display:block; font-weight:430; margin-top:1px; }
  & .dide-quick-command button.dide-mic { background:none; color:var(--muted); }
  & .dide-quick-command button.dide-mic[aria-pressed=true] { color:var(--tint); }
  & .dide-dock-context {
    display:flex; gap:4px; align-items:center; overflow:auto; padding:1px 3px 7px; scrollbar-width:thin;
    animation:dide-show var(--enter);
  }
  & .dide-dock-context:empty { display:none; }

  & .dide-bottom[data-chat=true] .dide-chat-tray-head { min-height:30px; }
  & .dide-dock-context button { flex:none; min-height:26px; max-width:220px; padding:0 7px; color:var(--muted); font-size:11px; border-radius:7px; }
  & .dide-dock-context button.dide-component-chip { color:#abdaff; background:var(--select); }
  & .dide-dock-context button span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  & .dide-dock-context label { margin-left:auto; flex:none; display:flex; align-items:center; gap:4px; color:var(--muted); font-size:12px; }
  & .dide-dock-stack {
    position:absolute; inset:auto 0 calc(100% - 12px); padding:7px 7px 12px; border-radius:19px 19px 0 0;
    background:linear-gradient(174deg,#2d2f35,#23252a); box-shadow:0 0 0 1px #090a0d80,inset 0 1px #ffffff25,0 -6px 24px #0002;
  }
  & .dide-bottom:has(.dide-dock-stack) { border-top-left-radius:0; border-top-right-radius:0; }
  & .dide-dock-row { position:relative; }
  & .dide-dock-stack:has(+ .dide-dock-stack) { pointer-events:none; }
  & .dide-chat-tray {
    min-width:0; padding:0 5px 6px; margin-bottom:6px; box-shadow:0 1px #ffffff16;
    display:flex; flex-direction:column;
  }
  & .dide-tray-content { height:clamp(80px,calc(100dvh - 284px),314px); flex:none; }

  & .dide-live-reply { color:var(--muted); }
  & .dide-bottom[data-busy=true] .dide-phase { color:var(--tint); }
  @container (max-width:612px) {
    & .dide-quick-command .dide-mode > button span { display:none; }
    & .dide-dock-row > button { padding-inline:6px; }
  }
  @container (max-width:550px) {
    & .dide-dock-row { grid-template-columns:auto 1fr 1fr; }
    & .dide-tools button { height:33px; }
    & .dide-tools button::after { bottom:calc(100% + 58px); }
    & .dide-quick-command { grid-area:1 / 1 / 2 / -1; }
    & .dide-dock-row > button { height:33px; }
  }
  & .dide-live-reply[data-code=true] { font:11px/17px ui-monospace,monospace; white-space:nowrap; text-overflow:ellipsis; color:var(--tint); }
  & .dide-live-reply {
    overflow:hidden; padding:3px 9px; max-height:40px; font-size:12px; line-height:17px;
    color:var(--text); overflow-wrap:anywhere; animation:dide-show var(--enter);
  }
  & .dide-live-reply[data-running=true]::after { content:''; display:inline-block; vertical-align:middle; width:2px; height:12px; background:var(--tint); margin-left:3px; }
  & :is(.dide-stream,.dide-stream-target,.dide-agent-pointer) { --state:var(--tint); }
  & [data-phase=success] { --state:#80efb4; }
  & [data-phase=persisted] { --state:#81e6cd; }
  & [data-phase=error] { --state:#ff9a93; }
  & :is([data-phase=warning],[data-phase=stopped]) { --state:#ffd293; }
  & .dide-stream { display:flex; gap:7px; flex:1; min-width:0; align-items:center; color:var(--state); }
  & .dide-stream > small { margin-left:auto; font-variant-numeric:tabular-nums; flex:none; white-space:nowrap; }
  & .dide-stream > svg:first-child { color:var(--state); }
  & .dide-stream-detail { color:var(--muted); font-size:11px; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  & .dide-stream-target, & .dide-agent-pointer {
    position:fixed; left:0; top:0; opacity:0; pointer-events:none; will-change:transform,opacity;
    color:var(--state); transition:color var(--feedback);
  }
  & .dide-stream-target {
    box-shadow:0 0 0 2px currentColor,0 0 0 3px #11182744; overflow:hidden;
  }
  & .dide-agent-pointer { filter:drop-shadow(0 2px 3px #0005); z-index:1; }
  & .dide-agent-pointer span {
    position:absolute; top:18px; left:16px; white-space:nowrap; padding:4px 9px; border-radius:3px 9px 9px; font-size:11px;
    background:var(--state); color:#141923; font-weight:650;
  }
  & .dide-agent-pointer[data-flip=true] span { left:auto; right:100%; border-radius:9px 3px 9px 9px; }
  & .dide-agent-pointer[data-above=true] span { top:auto; bottom:100%; }
  & .dide-stream-target[data-running=true]::before {
    content:""; position:absolute; inset:0; border-radius:inherit;
    background:linear-gradient(105deg,transparent 38%,#5aaaff40 50%,transparent 62%) 100% 50% / 300% 100%;
    animation:dide-scan 1.15s ease-in-out infinite;
  }
  & .dide-activity { display:flex; gap:8px; align-items:center; color:var(--tint); margin-top:6px; font-size:12px; }
  & .dide-phase { overflow:hidden; text-overflow:ellipsis; animation:dide-show var(--enter); white-space:nowrap; flex-shrink:0; }
  @media (max-width:480px) {
    & .dide-chat-tray .dide-stream-detail { display:none; }
    & .dide-chat-tray .dide-stream { gap:5px; font-size:11px; }
    & .dide-chat-tray .dide-phase { flex-shrink:1; }
  }
  & .dide-chat-tray-head .dide-chat-tray-trigger { min-width:0; overflow:hidden; }
  & .dide-thread-message[data-role=system] { color:#ffd293; }
  & .dide-activity small { font-variant-numeric:tabular-nums; margin-left:auto; }
  & .dide-pulse { height:14px; display:flex; gap:2px; align-items:center; flex:none; }
  & .dide-pulse i { width:3px; height:10px; background:var(--tint); border-radius:2px; animation:dide-wave 1s ease-in-out infinite; }
  & .dide-pulse i:nth-child(2) { animation-delay:-.8s; height:14px; }
  & .dide-pulse i:last-child { animation-delay:-.6s; }
  & .dide-chat-tray-head { display:flex; align-items:center; }
  & .dide-chat-tray-head button { color:var(--muted); background:transparent; min-height:28px; min-width:27px; padding:0 5px; }
  & .dide-chat-tray-head .dide-chat-tray-trigger { flex:1; justify-content:flex-start; gap:8px; color:var(--text); }
  & .dide-chat-tray-trigger small { color:var(--muted); font-size:11px; font-variant-numeric:tabular-nums; }
  & .dide-chat-tray-trigger svg:first-child { color:var(--tint); }
  & .dide-chat-tray-trigger svg:last-child { margin-left:auto; }
  & .dide-chat-tray-trigger[aria-expanded=true] svg:last-child { rotate:180deg; }
  & .dide-tray-content { display:flex; flex-direction:column; min-height:0; }
  & .dide-tray-content { overflow:hidden; animation:dide-show var(--enter); }
  & .dide-chat-tray-log { overflow:auto; overscroll-behavior:contain; flex:1; scrollbar-width:thin; }

  & .dide-thread-message { padding:12px; border-radius:12px 12px 4px 12px; margin:9px 0; background:var(--tile); box-shadow:inset 0 1px #ffffff0a; }
  & .dide-thread-message header > span { display:flex; gap:6px; align-items:center; }
  & .dide-thread-message header svg { color:var(--tint); }
  & .dide-thread-message[data-role=assistant] { background:none; box-shadow:none; }
  & .dide-thread-message .dide-other-sources summary { padding:1px 0; font-size:11px; }
  & .dide-sketch img { width:100%; height:155px; object-fit:contain; background:var(--well); border-radius:9px; margin:8px 0; }
  & .dide-chat-tray-log .dide-sketch img { height:104px; }
  & .dide-thread-message header { display:flex; justify-content:space-between; color:var(--muted); font-size:11px; text-transform:capitalize; }
  & .dide-thread-message p { color:var(--text); white-space:pre-wrap; margin:6px 0; overflow-wrap:anywhere; }
  & .dide-thread-message code { font:500 11.5px/1.6 ui-monospace,monospace; background:var(--well); border-radius:5px; padding:2px 4px; }
  & .dide-thread-message code i { display:inline-block; width:9px; height:9px; border-radius:3px; margin-right:4px; box-shadow:inset 0 0 0 1px #fff3; }
  & .dide-thread-message:last-of-type { animation:dide-show var(--enter); }
  & :is(.dide-tag,.dide-receipt span,.dide-message-artifacts span,.dide-badge,.dide-library-tier) {
    display:inline-flex; align-items:center; gap:4px; font-size:11px; background:var(--well); color:var(--muted);
    border-radius:7px; padding:3px 6px; max-width:100%;
  }
  & .dide-message-artifacts strong { flex:none; font-weight:500; }
  & .dide-message-artifacts small { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  & .dide-draw-prompt .dide-input { transition:box-shadow var(--feedback); }
  & .dide-draw-prompt .dide-input:focus { box-shadow:inset 0 0 0 1px #64b5ffb3,0 0 0 3px #2498ff22; }
  & .dide-draw-prompt .dide-input:focus-visible { outline:none; }
  & .dide-mic[aria-pressed=true] { color:#ffb6b0; background:#64312d; }
  & .dide-pins { display:flex; gap:4px; overflow:auto; margin-bottom:4px; scrollbar-width:thin; }
  & .dide-pins button { min-height:25px; flex:none; max-width:142px; font-size:11px; }
  & .dide-pins span { overflow:hidden; text-overflow:ellipsis; }
  & .dide-fixture-foot { flex-wrap:wrap; }
  & .dide-context-line { color:var(--muted); font-size:11px; margin-top:6px; }
  & .dide-context-line label { display:flex; align-items:center; gap:5px; }
  & .dide-context-line .dide-unpin { min-height:20px; padding:0 5px; font-size:10px; }
  & .dide-notice, & .dide-picking, & .dide-handle, & .dide-draw-toolbar {
    display:flex; align-items:center; justify-content:center; gap:7px; background:var(--metal); color:white;
    position:fixed; z-index:2147483646; padding:9px 12px; border-radius:16px; box-shadow:0 6px 24px #0003,var(--lift);
    left:50%; transform:translateX(-50%); bottom:20px; animation:dide-fade var(--enter);
  }
  & .dide-notice { top:80px; bottom:auto; width:max-content; max-width:80vw; overflow-wrap:anywhere; translate:-50% 0; transform:none; animation:none; transition:none; }
  & .dide-ink { position:fixed; inset:0; z-index:2147483643; cursor:crosshair; touch-action:none; }
  & .dide-draw-toolbar {
    width:min(486px,100vw - 16px); padding:12px; gap:11px; flex-direction:column;
    border-radius:22px; bottom:12px; animation:dide-show var(--enter); transform-origin:50% 100%;
  }
  & .dide-ink { transition:opacity var(--feedback); }
  & [data-sending=true] .dide-ink { opacity:.2; }
  & .dide-rail { animation:dide-fade var(--feedback); }

  & .dide-pen-tools, & .dide-draw-prompt { display:flex; width:100%; align-items:center; gap:7px; justify-content:space-between; }
  & .dide-draw-prompt .dide-btn { height:40px; padding-inline:15px; border-radius:12px; }
  & .dide-draw-prompt kbd { font:11px system-ui; opacity:.8; }
  & .dide-pen-tools button { padding:0; }
  & .dide-pen-tools .dide-segments button { min-height:30px; min-width:34px; }
  & .dide-draw-toolbar .dide-swatch { min-width:20px; min-height:20px; border-radius:50%; padding:0; }
  & .dide-swatch[data-selected=true] { outline:2px solid white; outline-offset:2px; }
  & .dide-draw-toolbar .dide-input { flex:1; height:40px; padding-inline:13px; }
  & .dide-draw-status { font-size:12px; color:var(--muted); padding-inline:4px; overflow-wrap:anywhere; }
  & .dide-target {
    position:absolute; bottom:calc(100% - 1px); display:flex; align-items:center; gap:6px;
    background:var(--metal); padding:7px 14px 4px; border-radius:13px 13px 0 0; max-width:85%;
    color:var(--tint); font-size:12px; pointer-events:none; animation:dide-show var(--enter);
  }
  & .dide-target span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  & .dide-target small { flex:none; }

  & .dide-palette { display:grid; grid-template-columns:repeat(auto-fit,minmax(30px,1fr)); max-height:126px; gap:4px; border-radius:12px; padding:2px; overflow:auto; }
  & .dide-palette button { min-height:35px; min-width:30px; flex:1; border-radius:7px; box-shadow:inset 0 0 0 1px #ffffff25; }
  & .dide-palette button[aria-pressed=true] { outline:2px solid var(--accent); }
  & .dide-fonts, & .dide-matches { display:grid; gap:2px; max-height:max(236px,100dvh - 440px); overflow:auto; scrollbar-width:thin; }
  & .dide-fonts button, & .dide-matches button { justify-content:flex-start; gap:10px; min-height:42px; }
  & .dide-fonts strong { width:28px; font-size:18px; }
  & .dide-fonts span, & .dide-matches b { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; margin-right:auto; }
  & .dide-fonts b { width:60px; text-align:right; font-variant-numeric:tabular-nums; }
  & .dide-matches { animation:dide-show var(--enter); }
  & .dide-matches button { min-height:32px; }
  & .dide-matches span { color:var(--tint); }
  & .dide-selector { font:11px/1.5 ui-monospace,monospace; color:var(--tint); }
  & .dide-editor h3 { display:flex; align-items:baseline; gap:8px; font-size:17px; }
  & .dide-paint { position:relative; display:flex; gap:10px; background:var(--tile); padding:10px; border-radius:10px; font-size:11px; }
  & .dide-paint input { width:34px; height:34px; background:none; cursor:pointer; border:none; }
  & .dide-paint input::-webkit-color-swatch-wrapper { padding:0; }
  & .dide-paint input::-webkit-color-swatch { border-radius:8px; border:1px solid #ffffff36; }
  & .dide-paint b { display:block; text-transform:uppercase; font-variant-numeric:tabular-nums; }

  & .dide-scrub { display:grid; grid-template-columns:88px minmax(0,1fr) 47px; align-items:center; gap:10px; font-size:12px; }
  & .dide-scrub > span { display:flex; align-items:center; gap:7px; }
  & .dide-scrub svg { color:var(--muted); }
  & .dide-scrub[data-edited=true] svg { color:var(--tint); }
  & .dide-scrub input { appearance:none; cursor:ew-resize; padding:12px 0; background:linear-gradient(90deg,var(--accent) var(--fill),var(--hover) var(--fill)) center / 100% 5px no-repeat; }
  & .dide-scrub input::-webkit-slider-thumb { appearance:none; width:14px; height:14px; background:white; border-radius:50%; box-shadow:0 2px 5px #0007; }
  & .dide-scrub button { font-variant-numeric:tabular-nums; background:var(--well); opacity:1; color:var(--text); }
  & .dide-scrub[data-edited=true] button { color:var(--tint); }
  & .dide-preview-actions { display:grid; gap:7px; }
  & .dide-metric { display:grid; padding:12px; border-radius:12px; background:var(--tile); color:var(--muted); font-size:12px; }
  & .dide-metric strong { font-size:24px; color:white; }
  & .dide-card, & .dide-library-card, & .dide-fixture, & .dide-version {
    padding:14px; background:var(--tile); border-radius:15px; display:grid; gap:9px; position:relative;
  }
  & .dide-card { font-size:12px; margin:6px 0; }
  & .dide-violation-kind { display:flex; gap:5px; align-items:center; text-transform:capitalize; color:var(--tint); }
  & .dide-violation-suggestion { color:var(--muted); }
  & .dide-board, & .dide-version-main { display:grid; gap:9px; }
  & .dide-star { position:absolute; right:8px; top:6px; }
  & .dide-version img, & .dide-latest-capture img, & .dide-compare img, & .dide-version-preview img {
    width:100%; border-radius:9px; background:#fff;
  }
  & .dide-latest-capture { display:grid; padding:9px; white-space:normal; }
  & .dide-version button, & .dide-fixture a, & .dide-library-card a { background:var(--metal); min-height:28px; }
  & .dide-version[data-selected=true] { outline:2px solid var(--accent); }
  & .dide-version-actions { gap:4px; }
  & .dide-receipt { margin-top:6px; }
  & .dide-compare { position:relative; border-radius:12px; overflow:hidden; margin-bottom:8px; }
  & .dide-compare img + img { position:absolute; inset:0; height:100%; object-fit:contain; clip-path:inset(0 0 0 var(--split)); }
  & .dide-compare i { position:absolute; left:var(--split); top:0; height:100%; width:2px; background:white; display:grid; align-items:center; justify-content:center; }
  & .dide-compare svg { background:var(--accent); border-radius:8px; }
  & .dide-compare input { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:ew-resize; }
  & .dide-compare:focus-within { outline:2px solid var(--tint); }
  & .dide-search { display:flex; align-items:center; gap:8px; background:var(--well); border-radius:12px; padding-left:10px; }
  & :is(.dide-section-head h3,.dide-token-name,.dide-library-name,.dide-kicker) { display:flex; align-items:center; gap:7px; }
  & :is(.dide-section-head h3,.dide-token-name,.dide-library-name,.dide-kicker) svg { color:var(--tint); }
  & .dide-kicker { text-transform:capitalize; }
  & .dide-version-actions > button { flex:1; font-size:11px; gap:4px; min-height:31px; }
  & .dide-version-actions { display:grid; grid-template-columns:1fr 1fr 32px; align-items:start; }
  & .dide-version-more { display:contents; }\n  & .dide-version-more::details-content { grid-column:1/-1; }
  & .dide-version-more summary { display:grid; place-items:center; background:var(--metal); list-style:none; border-radius:9px; cursor:pointer; height:31px; }
  & .dide-version-more summary::-webkit-details-marker { display:none; }
  & .dide-version-more[open] summary { color:var(--tint); background:var(--select); }
  & .dide-version-more > div { grid-column:1/-1; display:flex; flex-wrap:wrap; gap:4px; margin-top:3px; animation:dide-show var(--enter); }
  & .dide-version-more button { font-size:11px; flex:auto; padding:0 8px; }
  & .dide-version-more button:last-child { color:#ffb8b8; }
  & .dide-label { display:flex; gap:6px; align-items:center; }
  & .dide-receipt span { gap:4px; }
  & .dide-receipt { gap:4px; }
  & .dide-token-name { overflow-wrap:anywhere; font-size:12px; min-width:0; }
  & .dide-filter { min-height:27px; font-size:11px; text-transform:capitalize; }
  & .dide-token, & .dide-token-control { display:flex; gap:6px; align-items:center; justify-content:space-between; }
  & .dide-token-control { width:51%; }
  & .dide-token-control input[type=color] { flex:none; width:32px; height:32px; cursor:pointer; }

  & .dide-version-rail { flex:none; }
  & .dide-version-trigger {
    padding:0 8px; gap:6px; min-height:28px; font-variant-numeric:tabular-nums; border-radius:8px;
    background:#ffffff0d; color:var(--muted); box-shadow:inset 0 0 0 1px #ffffff0c;
  }
  & .dide-version-trigger[aria-expanded=true] { color:var(--tint); background:var(--select); }
  & .dide-version-trigger[aria-expanded=true] svg:last-child { rotate:180deg; }
  & .dide-version-preview {
    position:fixed; top:calc(var(--head) + 5px); left:12px; width:min(330px,100vw - 24px); display:grid;
    grid-template-columns:minmax(0,1fr); padding:12px; gap:10px; max-height:calc(100dvh - 76px);
    background:var(--metal); overflow:auto; overscroll-behavior:contain; border-radius:16px;
    box-shadow:var(--float); animation:dide-show var(--enter);
  }
  & .dide-version-heading, & .dide-version-preview-actions, & .dide-version-all { display:flex; justify-content:space-between; align-items:center; gap:5px; }
  & .dide-version-heading strong { font-size:15px; padding:0 3px; }
  & .dide-version-heading button { color:var(--tint); background:var(--select); }
  & .dide-version-ticks { display:flex; gap:3px; overflow:auto; scrollbar-width:thin; }
  & .dide-version-tick { flex:1; min-height:29px; border-radius:7px; font-size:11px; padding:0 7px; background:var(--well); color:var(--muted); }
  & .dide-version-tick:focus-visible { outline-offset:-2px; }
  & .dide-version-tick[aria-current=step] { background:var(--select); color:var(--tint); }
  & .dide-version-tick[data-active=true] { box-shadow:inset 0 -2px var(--accent); }
  & .dide-version-preview-media { position:relative; }
  & .dide-version-preview img { width:100%; aspect-ratio:16/9; object-fit:contain; background:var(--well); border-radius:9px; animation:dide-fade var(--feedback); }
  & .dide-version-preview-media span { position:absolute; top:6px; right:6px; background:var(--metal); border-radius:7px; padding:2px 7px; font-size:11px; }
  & .dide-version-preview time { display:block; font-size:11px; color:var(--muted); }
  & .dide-version-info { padding:0 3px; height:58px; overflow:auto; overflow-wrap:anywhere; scrollbar-width:thin; }
  & .dide-version-preview-actions button { padding:0 5px; font-size:11px; flex:1; }
  & .dide-version-all { background:none; }
  @media (max-width:480px) {
    & .dide-version-trigger { padding:0 5px; gap:4px; }
    & .dide-version-trigger svg:last-child { display:none; }
    & .dide-header .dide-brand .dide-project { min-width:0; }
    & .dide-header .dide-brand .dide-project { max-width:64px; }
    & .dide-version-preview-actions button { gap:4px; }
  }
  & .dide-command-backdrop {
    width:min(486px,96vw); padding:9px; border:0; background:var(--metal); color:var(--text);
    border-radius:20px; box-shadow:0 24px 84px #0006,var(--lift); animation:dide-show var(--enter);
  }
  & .dide-command-backdrop::backdrop { background:#0d10174f; backdrop-filter:blur(5px); }
  & .dide-command-list { max-height:54dvh; overflow:auto; margin-top:10px; scrollbar-width:thin; }
  & .dide-command-item { width:100%; justify-content:flex-start; text-align:left; gap:13px; padding:10px 12px; background:none; white-space:normal; }
  & .dide-command-item[data-active=true] { background:var(--select); }
  & .dide-command-item span span { display:block; color:var(--muted); font-size:12px; }
  & .dide-command-item strong { font-size:13px; }
  & .dide-empty { padding:15px; color:var(--muted); }
  & .dide-device-view {
    position:fixed; inset:0; overflow:hidden; background-color:#15161a;
    background-image:radial-gradient(#ffffff12 .8px,transparent .9px); background-size:16px 16px;
    z-index:calc(var(--z) - 1); overscroll-behavior:contain;
  }
  & .dide-device-canvas {
    position:absolute; top:calc(50% - 42px); left:calc(50% + 8px); translate:-50% -50%;
    transform:translateX(calc(var(--occupied) / -2)); transition:transform var(--spring);
    animation:dide-fade var(--enter); box-shadow:0 8px 28px #0006;
  }
  & .dide-device-view[data-drag] .dide-device-canvas { transition:none; }
  & .dide-device-canvas .dide-ink { position:absolute; inset:0; width:100%; height:100%; }
  & .dide-device-view[data-drawing=true] iframe { pointer-events:none; }
  & .dide-reset-size { background:var(--tile); font-variant-numeric:tabular-nums; }
  & .dide-rail[data-responsive=true] .dide-frame-title > span { display:none; }
  & .dide-rail[data-responsive=true] .dide-reset-size { position:absolute; left:calc(50% + 66px); }
  & .dide-rail[data-responsive=true] .dide-reset-size output { font:500 11px ui-monospace,monospace; }
  @media (max-width:975px) {
    & .dide-rail[data-responsive=true] .dide-status-cluster .dide-command-key { display:none; }
  }
  @media (max-width:799px) {
    & .dide-rail[data-responsive=true] .dide-reset-size { position:static; }
    & .dide-rail[data-responsive=true] .dide-status-cluster .dide-history { display:none; }
    & .dide-rail[data-responsive=true] .dide-project { display:none; }
  }
  @media (max-width:370px) {
    & .dide-rail[data-responsive=true] .dide-logo { display:none; }
  }
  & .dide-device-canvas[data-ready=false] iframe { opacity:0; }
  & .dide-device-canvas[data-ready=true] iframe { transition:opacity var(--enter); }
  & .dide-device-view { animation:dide-fade var(--feedback); }
  & .dide-device-view iframe { display:block; border:0; max-width:none; max-height:none; background:white; }
  & .dide-device-view .dide-rulers { overflow:visible; }
  & .dide-device-view .dide-rulers > div { height:24px; padding-top:4px; }
  & .dide-device-view .dide-rulers b { width:24px; }
  & .dide-device-view .dide-rulers i { top:0; }
  & .dide-device-view .dide-x { top:-24px; }
  & .dide-device-view .dide-y { top:0; }
  @media (pointer:coarse) {
    & .dide-rail .dide-rulers > div { height:22px; }
    & .dide-rail .dide-y { left:22px; }
  }
  & .dide-device-view .dide-y { left:0; }
  & [data-drag] { user-select:none; }
  & [data-drag=width] { cursor:ew-resize; }
  & [data-drag=height] { cursor:ns-resize; }
  & [data-drag] iframe { pointer-events:none; }

  @media (max-width:890px) {
    & .dide-settings span, & .dide-frame-title > span, & .dide-status-pill { display:none; }
    & .dide-mode > button span { display:none; }
    & .dide-project { max-width:95px; }
    & .dide-header .dide-status-cluster { gap:4px; padding-right:8px; }
    & .dide-quick-command { gap:3px; }
  }
  @media (max-width:799px) {
    & .dide-rail[data-sidebar-open=true] { --occupied:0px; }
    & .dide-rail > .dide-bottom { --dock-width:min(668px,100vw - 44px); --offset:0px; }
    & .dide-rail[data-sidebar-open=true] .dide-bottom { display:none; }
    & .dide-context-panel { width:100%; padding-bottom:max(8px, env(safe-area-inset-bottom)); }
    & .dide-resize, & .dide-preview-strip .dide-back kbd { display:none; }
    & .dide-header .dide-frame-title { display:none; }
    & .dide-header { grid-template-columns:1fr 0 auto; }
  }
  @media (max-width:620px) {
    & .dide-history { display:none; }
    & .dide-header .dide-brand { gap:3px; }
    & .dide-rail > .dide-bottom { bottom:max(8px,env(safe-area-inset-bottom)); width:calc(100% - 28px); margin-left:6px; }
  }
  @media (max-width:480px) {
    & .dide-project { max-width:80px; }
    & .dide-header .dide-brand { padding-left:7px !important; gap:1px !important; }
    & .dide-status-cluster .dide-command-key { display:none; }
    & .dide-pen-tools { flex-wrap:wrap; justify-content:center; gap:7px; }
    & .dide-pen-tools .dide-segments { margin-right:5px; }
    & .dide-draw-prompt kbd { display:none; }
    & .dide-pen-tools .dide-swatch:nth-child(n+4) { display:none; }
    & .dide-draw-toolbar .dide-swatch { min-width:16px; min-height:16px; }
    & .dide-pen-tools button:not(.dide-swatch) { min-width:27px; }
    & .dide-draw-prompt .dide-input { font-size:16px; }
  }
  @media (max-width:380px) {
    & .dide-header .dide-status-cluster { gap:2px; }
    & .dide-header .dide-brand .dide-project { max-width:66px; }
    & .dide-preview-strip .dide-segments button { padding:0 6px; font-size:11px; }
    & .dide-preview-strip .dide-back { font-size:11px; }
    & .dide-preview-strip .dide-segments svg { display:none; }

    & .dide-context-line { flex-wrap:wrap; }
  }
  @media (prefers-reduced-motion:reduce) {
    &, & *, & *::before, & *::after { transition:none !important; animation:none !important; }
  }
}
@keyframes dide-level { from {scale:1 .5} to {scale:1 2.3} }
@keyframes dide-show { from { opacity:0; translate:0 5px; } }
@keyframes dide-fade { from { opacity:0; } }
@keyframes dide-wave { 0%,100% { scale:1 .35; opacity:.65; } 45% { scale:1 1; opacity:1; } }
@keyframes dide-scan { to { background-position:0 50%; } }
@keyframes dide-spin { to { rotate:360deg; } }
`;
//# sourceMappingURL=studio-theme.css.js.map