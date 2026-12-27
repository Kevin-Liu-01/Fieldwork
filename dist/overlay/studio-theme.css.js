import round from '@katagami/fonts/files/KatagamiRound.woff2';
import { REPLAY_CSS } from './replay-theme.js';
// Scoped to the injected application. The host page owns its typography,
// layout and viewport; only explicit style previews may change its content.
export const STUDIO_CSS = `
${REPLAY_CSS}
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
  & .dide-rail[data-picking=true] > :not(.dide-outline) {
    opacity:0; visibility:hidden; pointer-events:none;
  }
  & .dide-rail[data-picking=true] .dide-context-panel { transform:translateX(100%); }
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
    position:absolute; inset:0 0 auto; height:var(--head); z-index:6; pointer-events:auto;
    display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr); align-items:center; padding:0 13px;
    background:linear-gradient(180deg,#2b2d32 0%,#222429 75%,#212328);
    box-shadow:inset 0 1px #ffffff0e,0 1px #0a0b0db3,0 2px 7px #0002;
  }
  & .dide-header > div { display:flex; min-width:0; align-items:center; }
  & .dide-header .dide-brand { gap:10px; }
  & .dide-header .dide-status-cluster { justify-self:end; gap:4px; }
  & .dide-header .dide-ruler-button { color:var(--muted); background:none; min-height:26px; padding:0 6px; border-radius:7px; }
  & .dide-header .dide-ruler-button[aria-pressed=true] { color:var(--tint); background:#254161; }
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
  & .dide-logo { flex:none; width:36px; height:34px; padding:0; color:var(--text); background:none; }
  & .dide-logo .dide-monogram { width:30px; height:23px; filter:drop-shadow(0 1px 1px #0005); overflow:visible; }
  & .dide-monogram .dide-rays { fill:#7fc5ff; transition:translate var(--spring),fill var(--feedback); }
  & .dide-logo:hover .dide-rays { translate:2px 0; fill:#afdfff; }
  & .dide-header .dide-wordmark { color:var(--text); font-size:17px; letter-spacing:-.035em; font-weight:650; text-decoration:none; margin-left:-7px; }
  & .dide-header .dide-wordmark:hover { color:var(--tint); }
  @media(max-width:620px) {
    & .dide-header .dide-wordmark { font-size:14px; margin:0 4px 0 0; }
    & .dide-header .dide-logo { width:27px; }
    & .dide-logo .dide-monogram { width:23px; height:18px; }
  }
  & .dide-project {
    color:var(--text); font-size:14px; letter-spacing:-.025em; font-weight:610; min-width:0; max-width:168px;
    white-space:nowrap; text-overflow:ellipsis; overflow:hidden;
  }
  & .dide-status-pill { font-size:11px; font-weight:520; display:flex; align-items:center; gap:6px; color:var(--muted); }
  & .dide-dot { width:6px; height:6px; border-radius:50%; background:#ffb29a; flex:none; }
  & .dide-dot[data-ok=true] { background:#70dca8; box-shadow:0 0 0 3px #70dca811; }
  & .dide-header .dide-frame-title {
    grid-column:2; gap:4px; background:#17191e; padding:3px; border-radius:11px;
    box-shadow:inset 0 1px 3px #0006,0 1px #ffffff12;
  }
  & .dide-frame-title :is(output,span) { color:#d7dce5; font:500 11px ui-monospace,monospace; white-space:nowrap; letter-spacing:-.02em; }
  & .dide-frame-title > span, & .dide-frame-title .dide-reset-size { width:109px; text-align:center; padding:0 3px; }
  & .dide-frame-title .dide-reset-size { min-height:26px; border-radius:7px; background:none; color:var(--tint); }
  & .dide-header .dide-devices { padding:0; gap:2px; box-shadow:none; background:none; }
  & .dide-header .dide-devices button { min-height:26px; width:34px; border-radius:7px; }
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
  & .dide-status-cluster > button { padding:0 7px; color:#d0d4dc; border-radius:8px; background:none; }
  & .dide-status-cluster .dide-command-key { min-width:39px; gap:3px; color:var(--muted); }
  & .dide-header .dide-history { align-items:center; background:none; padding:0; box-shadow:none; }
  & .dide-header .dide-history:after { content:''; height:16px; width:1px; background:#ffffff20; margin:0 5px; }
  & .dide-history button:disabled { opacity:.58; }
  & .dide-header .dide-sidebar-toggle[aria-pressed=true], & .dide-header .dide-settings[aria-pressed=true] { color:var(--tint); }
  & .dide-header .dide-open-code { position:relative; margin:0 3px; min-height:29px; padding:0 10px; color:#edf2fb; background:linear-gradient(#464950,#35383e); box-shadow:var(--lift); }
  & .dide-header .dide-open-code[aria-pressed=true] { background:var(--lit); color:white; }
  & .dide-header .dide-open-code:hover { filter:brightness(1.15); }
  & .dide-open-code i { position:absolute; top:-1px; right:-1px; width:7px; height:7px; border-radius:50%; background:#ffcb93; box-shadow:0 0 0 2px #212328; }
  & .dide-open-code[data-live=true] i { background:#77efbb; }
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
  /* The sidebar slides under the fixed application bar. */
  & .dide-context-panel {
    position:absolute; z-index:2; top:0; right:0; bottom:0; width:var(--panel); background:var(--metal);
    padding:calc(var(--head) + 6px) 0 0; display:flex; flex-direction:column;
    transform:translateX(100%); transition:transform var(--spring),opacity var(--feedback),visibility 0s;
  }
  & .dide-rail[data-picking=true] .dide-context-panel { transition-delay:0s,0s,145ms; }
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
  & .dide-scope { min-height:30px; flex:none; margin:0 15px 10px; display:flex; align-items:center; gap:9px; min-width:0; }
  & .dide-scope span { animation:dide-fade var(--feedback); min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; color:var(--muted); margin-left:auto; font-size:12px; }
  & .dide-scope button:first-child { color:#a8d6ff; background:#203850; min-height:30px; border-radius:8px; }
  & .dide-scope button:last-child { min-width:24px; min-height:24px; padding:0; color:var(--muted); }
  & .dide-match-files { min-height:28px; display:flex; align-items:center; gap:5px; overflow:auto; scrollbar-width:thin; padding:1px; }
  & .dide-match-files button { flex:none; min-height:26px; border-radius:7px; font-size:11px; padding:0 7px; }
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
  & .dide-idea-pick { justify-content:flex-start; color:var(--tint); }
  & .dide-idea-pick span { text-overflow:ellipsis; overflow:hidden; }
  & .dide-view[data-view=overview] { gap:12px; }
  & .dide-body { animation:dide-switch var(--enter); overscroll-behavior:contain; position:absolute; inset:0; scrollbar-gutter:stable; overflow:auto; scrollbar-width:thin; scrollbar-color:var(--hover) transparent; flex:1; }
  & .dide-view { padding:8px 17px 24px; display:flex; flex-direction:column; gap:19px; overflow-wrap:anywhere; }
  & .dide-view-title { margin-top:4px; }
  & .dide-section { display:flex; flex-direction:column; gap:11px; }
  & .dide-title { font-size:20px; }
  & .dide-section-head > button, & .dide-view-title > button { color:var(--muted); background:none; min-height:28px; padding:0 7px; }

  & .dide-field { display:grid; gap:5px; }
  & .dide-field > span, & .dide-label { font-weight:600; }

  & .dide-rail > .dide-bottom {
    /* Never switch container breakpoints during an sidebar transition.
       Stay centered unless the sidebar would actually cover the dock. */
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
  & .dide-dock-row[data-demo=true] { grid-template-columns:auto minmax(0,1fr) auto auto auto; }
  & .dide-demo-tip { text-align:center; color:var(--muted); font-size:12px; }
  & .dide-demo-repo { display:flex; gap:5px; align-items:center; padding:9px 12px; border-radius:10px; text-decoration:none; background:var(--lit); color:white; box-shadow:var(--lift); }
  @container (max-width:610px) {
    & .dide-demo-tip { display:none; }
    & .dide-dock-row[data-demo=true] { grid-template-columns:1fr auto auto auto; }
    & .dide-demo-repo { padding:8px 7px; font-size:12px; }
  }
  @container (max-width:310px) {
    & .dide-demo-repo svg { display:none; }
    & .dide-dock-row[data-demo=true] .dide-peek span:not([role]) { display:none; }
    & .dide-dock-row[data-demo=true] { gap:2px; }
  }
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
    color:var(--state); transition:color var(--feedback),opacity var(--feedback);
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
    & .dide-header:has(.dide-wordmark) .dide-open-code { display:none; }
    & .dide-header:has(.dide-wordmark) .dide-ruler-button { display:none; }
    & .dide-header:has(.dide-wordmark) { gap:4px; padding-inline:4px; }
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
  & .dide-rail:has(.dide-wordmark) .dide-notice { top:auto; bottom:88px; pointer-events:none; }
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
  & .dide-editor { min-width:0; gap:10px; container-type:inline-size; }
  & .dide-editor .dide-selector { display:block; margin-top:-9px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  & .dide-file-bar i { display:block; width:6px; height:6px; border-radius:50%; background:#ffcb93; }
  & .dide-diagnostics { border-block:1px solid #ffffff12; }
  & .dide-editor .dide-audit-jump { width:100%; background:none; padding:8px 3px; gap:7px; justify-content:start; border-radius:5px; }
  & .dide-audit-jump svg:first-child { color:var(--tint); }
  & .dide-audit-jump[aria-expanded=true] svg:last-child { rotate:180deg; }
  & .dide-audit-jump span { margin-left:auto; color:var(--muted); font-size:11px; }
  & .dide-audit-jump span[data-review=true] { color:#ffcb93; }
  & :is(.dide-code-panel,.dide-checks) { min-width:0; display:grid; grid-template-columns:minmax(0,1fr); gap:9px; }
  & .dide-code-box { border-radius:12px; background:var(--well); overflow:hidden; box-shadow:0 1px #ffffff14,inset 0 0 0 1px #0004; }
  & :is(.dide-file-bar,.dide-code-nav,.dide-code-tools,.dide-code-confirm) {
    display:flex; align-items:center; gap:4px; min-width:0; font-size:12px;
  }
  & :is(.dide-file-bar,.dide-code-nav) { background:#292b30; padding:4px 6px 4px 10px; }
  & .dide-file-bar>svg { color:var(--tint); }
  & :is(.dide-file-bar,.dide-code-nav) label { display:flex; align-items:center; position:relative; flex:1; min-width:0; }
  & :is(.dide-file-bar,.dide-code-nav) select {
    font:inherit; color:var(--text); cursor:pointer; appearance:none; border:none; border-radius:6px;
    padding:6px 20px 6px 4px; width:100%; text-overflow:ellipsis; background:none;
  }
  & .dide-code-nav select { font:11px/1.4 ui-monospace,monospace; color:var(--muted); }
  & :is(.dide-file-bar,.dide-code-nav) select:hover { background:var(--hover); }
  & :is(.dide-file-bar,.dide-code-nav) label svg { position:absolute; right:4px; pointer-events:none; color:var(--quiet); }
  & :is(.dide-file-bar,.dide-code-nav) button { min-height:27px; min-width:26px; padding:0 5px; border-radius:7px; background:none; }
  & .dide-code-nav button { margin-left:auto; color:var(--tint); }
  & .dide-code-tools span { margin-right:auto; color:var(--muted); display:flex; align-items:center; gap:6px; font-size:11.5px; }
  & .dide-code-tools span[data-live=true]::before { content:''; border-radius:50%; background:#75dcb2; width:7px; height:7px; }
  & .dide-code-tools button:not(.dide-btn) { padding:0; }
  & .dide-code-confirm span { margin-right:auto; }
  & .dide-auto-save { display:flex; align-items:center; gap:7px; font-size:12px; color:var(--muted); cursor:pointer; }
  & .dide-code-confirm button:last-child { color:#ffb6b6; }
  & .dide-code-message { font-size:12px; color:#ffbf91; }
  & .dide-code-host { overflow-wrap:normal; }
  & .dide-code-host .cm-editor { height:clamp(195px,calc(100dvh - 444px),570px); color:#e2e7f1; background:#15171b; }
  & .dide-follow { display:flex; height:35px; gap:7px; align-items:center; padding:0 8px 0 11px; font-size:12px; font-weight:540; color:#d9e6f8; background:#212b39; }
  & .dide-follow[data-active=true] { background:#193451; color:#e4f3ff; }
  & .dide-follow > :not(code) { flex:none; }
  & .dide-follow code { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font:11px ui-monospace,monospace; color:var(--tint); }
  & .dide-follow button, & .dide-follow small { margin-left:auto; font-size:11px; }
  & .dide-follow button { min-height:24px; color:#dfeeff; border-radius:6px; background:#ffffff12; padding:0 8px; }
  & .dide-code-box:has(.dide-follow) .cm-editor { height:clamp(182px,calc(100dvh - 479px),535px); }
  & .dide-view[data-view=code] { padding:3px 12px 12px; height:100%; }
  & .dide-code-panel, & .dide-code-box { display:flex; flex:1; flex-direction:column; }
  & .dide-code-panel { min-height:0; }
  & .dide-code-box { min-height:250px; }
  & .dide-code-panel>*:not(.dide-code-box), & .dide-code-box>*:not(.dide-code-host) { flex-shrink:0; }
  & .dide-code-host { flex:1; min-height:178px; position:relative; }
  & .dide-view[data-view=code] .dide-code-box .cm-editor { height:100%; position:absolute; inset:0; }
  & .dide-markup { border-radius:12px; overflow:hidden; min-width:0; background:#15171b; }
  & .dide-markup .dide-file-bar { gap:3px; padding-left:3px; }
  & .dide-markup button[aria-expanded] { font-weight:610; }
  & .dide-markup button[aria-expanded=false] svg { rotate:-90deg; }
  & .dide-markup small { flex:1; min-width:0; color:var(--quiet); font-weight:450; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  & .dide-markup .dide-save-html:enabled { color:var(--tint); background:#163556; padding-inline:8px; }
  & .dide-markup .dide-code-message { margin:0; padding:7px 10px; }
  & .dide-record { padding:7px 10px; font-size:12px; background:#193451; color:#e4f3ff; overflow-wrap:anywhere; max-height:80px; overflow:auto; user-select:text; }
  & .dide-record code { font:12px ui-monospace,monospace; color:var(--tint); }
  & .dide-markup .dide-code-host { min-height:0; }
  & .dide-markup .cm-editor { height:clamp(88px,19dvh,216px); }
  & .dide-markup .cm-foldPlaceholder { background:var(--tile); border:0; padding:0 4px; color:var(--tint); }
  & .dide-markup .cm-content { user-select:text; }
  & .dide-file-bar>strong { padding-inline:2px 4px; }
  @media (max-height:700px) {
    & .dide-code-panel { gap:5px; }
    & .dide-markup .cm-editor { height:clamp(64px,calc(100dvh - 492px),125px); }
    & .dide-code-box { min-height:174px; }
    & .dide-code-box .dide-code-host { min-height:0; }
  }
  & .dide-local-note { display:block; padding:5px 10px; color:var(--tint); font-size:11px; background:#168fff15; }
  & .dide-code-host .cm-line.dide-line-edit { background:#18477399; box-shadow:inset 2px 0 #64b9ff; }
  & .dide-code-host[data-writing=true] .cm-line.dide-line-edit { background:#153b39; box-shadow:inset 2px 0 #5ddfbb; }
  & .dide-code-host[data-writing=true] .cm-line.dide-line-edit::after { content:''; display:inline-block; vertical-align:-2px; height:1.15em; width:2px; background:#7df9cd; box-shadow:0 0 5px #7df9cd99; }
  & .dide-code-host .cm-line.dide-line-removed { background:#70343955; box-shadow:inset 0 2px #ff9896; }
  & .dide-code-host .cm-focused { outline:none; }
  & .dide-code-host .cm-scroller { font:12px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:0; scrollbar-width:thin; scrollbar-color:var(--hover) transparent; }
  & .dide-code-host .cm-line { padding:0 7px; }
  & .dide-code-host .cm-content { padding:10px 0; caret-color:var(--tint); outline:none; }
  & .dide-code-host .cm-cursor { border-color:var(--tint); }
  & .dide-code-host .cm-gutters { background:#15171b; border:none; color:#7e8797; font-size:10px; }
  & .dide-code-host .cm-activeLineGutter, & .dide-code-host .cm-activeLine { background:#203041; color:#e2f0ff; }
  & .dide-code-host .cm-editor .cm-selectionBackground { background:#31587f; }
  & .dide-code-host .cm-panels { background:var(--tile); color:var(--text); }
  & .dide-code-host .cm-search { padding:6px; font:12px system-ui; }
  & .dide-code-host .cm-search input[type=text] { background:var(--well); padding:5px 7px; width:105px; border-radius:6px; }
  & .dide-code-host .cm-search button { color:white; min-height:24px; padding:2px 5px; border:0; font-size:11px; border-radius:5px; background:var(--hover); }
  & .dide-checks { gap:0; }
  & .dide-check-heading { padding:0 3px 7px; }
  & .dide-check-heading>div { display:flex; gap:7px; align-items:center; }
  & .dide-check-heading svg { color:var(--tint); }
  & .dide-check-heading button { margin-left:auto; min-width:26px; min-height:26px; padding:0; background:none; }
  & .dide-check-tally { margin-bottom:6px; justify-content:space-between; }
  & .dide-check-heading .dide-check-meter { gap:4px; }
  & .dide-check-meter i { height:5px; flex:1; border-radius:2px; background:var(--state); }
  & .dide-checks [data-state=pass] { --state:#7bdeb1; }
  & .dide-checks [data-state=review] { --state:#f2bf84; }
  & .dide-checks [data-state=unknown] { --state:#a2abbb; }
  & .dide-check { border-bottom:1px solid #ffffff10; }
  & .dide-check summary { display:flex; align-items:center; gap:7px; cursor:pointer; list-style:none; padding:12px 3px; font-size:12px; }
  & .dide-check summary::-webkit-details-marker { display:none; }
  & .dide-check summary svg:first-child { color:var(--state); }
  & .dide-check summary b { margin-right:auto; font-weight:530; }
  & .dide-check summary i { flex:none; width:12px; height:12px; border-radius:4px; box-shadow:0 0 0 1px #ffffff36; }
  & .dide-check summary span { font:11px/1.4 ui-monospace,monospace; color:var(--muted); max-width:44%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  & .dide-check summary svg:last-child { color:var(--quiet); }
  & .dide-check[open] summary svg:last-child { rotate:90deg; }
  & .dide-check summary:hover span { color:white; }
  & .dide-check>div { padding:0 6px 13px 25px; font-size:12px; animation:dide-show var(--enter); }
  & .dide-check-actions { margin-top:10px; display:flex; gap:6px; flex-wrap:wrap; }
  & .dide-check-actions button { font-size:11px; min-height:28px; border-radius:8px; }
  & .dide-check-actions button:first-child { color:var(--tint); }
  @container (max-width:280px) {
    & .dide-code-tools button { min-width:27px; }
  }
  & .dide-preview-actions { position:sticky; bottom:0; padding:9px 0; background:var(--metal); box-shadow:0 -1px #ffffff14; }
  & .dide-preview-actions .dide-btn-row { flex-wrap:nowrap; gap:4px; }
  & .dide-preview-actions .dide-btn-row button { padding:0 6px; flex:auto; font-size:11.5px; gap:4px; }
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
  & .dide-version-preview-actions:has(>button:nth-child(4)) { display:grid; grid-template-columns:1fr 1fr; }
  & .dide-version-all { background:none; }
  & .dide-version-preview .dide-open-snapshot { width:100%; display:block; padding:0; }
  & .dide-open-snapshot span { display:flex; align-items:center; gap:4px; }
  & .dide-version-preview:has(.dide-open-snapshot) .dide-version-info { height:auto; min-height:58px; }
  & .dide-version .dide-load-version {
    width:100%; display:grid; grid-template-columns:min(31%,108px) minmax(0,1fr);
    gap:14px; padding:0; background:none; text-align:left; white-space:normal;
  }
  & .dide-load-version img { height:114px; object-fit:cover; object-position:top; }
  & .dide-load-version>span { display:grid; gap:4px; overflow-wrap:anywhere; }
  & .dide-load-version strong { font-size:16px; line-height:1.2; }
  & .dide-load-version small { display:flex; align-items:center; gap:5px; color:var(--tint); }
  & .dide-load-version span span { color:var(--muted); font-weight:450; }
  & .dide-load-version:hover strong { color:var(--tint); }
  & .dide-version-actions[data-demo=true] { display:flex; gap:6px; }
  & .dide-version-actions[data-demo=false]:has([aria-label^="Replay "]) { grid-template-columns:repeat(3,1fr) 32px; }
  & .dide-version-actions[data-demo=true] button:last-child:not(.dide-btn) { flex:0; }
  & .dide-process { border-radius:10px; background:var(--metal); }
  & .dide-process summary, & .dide-process-label, & .dide-process-label a {
    display:flex; align-items:center; gap:7px; font-size:12px; font-weight:570;
  }
  & .dide-process summary { cursor:pointer; padding:10px; }
  & .dide-process summary::-webkit-details-marker { display:none; }
  & .dide-process summary small, & .dide-process-label a, & .dide-excerpt summary svg:last-child { margin-left:auto; }
  & .dide-process[open]>summary svg:last-child, & .dide-excerpt[open] summary svg:last-child { rotate:180deg; }
  & .dide-process section { padding:12px; display:grid; gap:8px; border-top:1px solid #ffffff15; animation:dide-switch var(--enter); }
  & .dide-process p { font-size:13px; font-weight:440; line-height:1.5; overflow-wrap:anywhere; }
  & .dide-process .dide-agent-mark { width:17px; height:17px; border-radius:4px; }
  & .dide-process-label { color:var(--text); }
  & .dide-process-label a { text-decoration:none; font-family:ui-monospace,monospace; }
  & .dide-excerpt { min-width:0; border-radius:8px; background:var(--well); }
  & .dide-excerpt pre { white-space:pre-wrap; overflow-wrap:anywhere; margin:0; padding:0 10px 12px; color:#a6dcbe; font:12px/1.55 ui-monospace,monospace; }
  & .dide-drawing-link { display:block; position:relative; margin:2px 0 6px; }
  & .dide-drawing-link img { height:196px; object-fit:cover; background:var(--well); }
  & .dide-drawing-link img[src*="grid-drawing"] { object-position:center 39%; }
  & .dide-drawing-link img[src*="rows-drawing"] { object-position:center 45%; }
  & .dide-drawing-link img[src*="details-drawing"] { object-position:center 43%; }
  & .dide-drawing-link span { position:absolute; display:flex; align-items:center; gap:5px; bottom:7px; right:7px; border-radius:7px; padding:5px 8px; background:#131619e8; font-size:12px; }
  @media (max-width:480px) {
    & .dide-version-trigger { padding:0 5px; gap:4px; }
    & .dide-version-trigger svg:last-child { display:none; }
    & .dide-rail[data-responsive=true] .dide-version-trigger span { display:none; }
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
  & .dide-screen { height:100%; overflow:clip; }
  & .dide-device-canvas .dide-ink { position:absolute; inset:0; width:100%; height:100%; }
  & .dide-device-view[data-drawing=true] iframe { pointer-events:none; }
  & .dide-device-canvas[data-ready=false] iframe { opacity:0; }
  & .dide-device-canvas[data-ready=true] iframe { transition:opacity var(--enter); }
  & .dide-device-view { animation:dide-fade var(--feedback); }
  & .dide-device-view iframe { display:block; border:0; max-width:none; max-height:none; background:white; }
  & .dide-device-view[data-zoom=true] {
    display:flex; inset:0 var(--occupied) 0 0; overflow:auto; padding:74px 24px 144px;
    scrollbar-width:thin; scrollbar-color:#555960 #15161a;
  }
  & .dide-device-view[data-zoom=true] .dide-device-canvas {
    position:relative; top:auto; left:auto; margin:auto; flex:none; translate:none; transform:none;
  }
  & .dide-zoom { display:flex; align-items:center; flex:none; }
  & .dide-zoom button { min-height:26px; min-width:23px; padding:0 3px; font-size:16px; color:var(--muted); background:none; border-radius:6px; }
  & .dide-zoom button:nth-child(2) { min-width:41px; color:var(--text); font:550 11px ui-monospace,monospace; }
  & [data-design-ide=draw] > .dide-zoom { position:fixed; top:12px; left:50%; translate:-50% 0; z-index:2147483645; background:var(--metal); box-shadow:var(--float); border-radius:11px; padding:4px; }
  @media(max-width:1120px){
    & .dide-header .dide-frame-title > span {display:none}
    & .dide-header .dide-frame-title .dide-reset-size {width:32px}
    & .dide-header .dide-reset-size output {display:none}
  }
  @media(max-width:910px){
    & .dide-header .dide-version-trigger span {display:none}
    & .dide-header .dide-history {display:none}
  }
  @media(max-width:530px){
    & .dide-header .dide-project {display:none}
    & .dide-header .dide-version-trigger svg:last-child {display:none}
    & .dide-header {gap:3px}
  }
  @media(max-width:389px){
    & .dide-header .dide-ruler-button {display:none}
    & .dide-header .dide-zoom button {min-width:20px}
    & .dide-header .dide-zoom button:nth-child(2) {min-width:34px}
  }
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

  @media (max-width:1050px) {
    & .dide-open-code span { display:none; }
    & .dide-header .dide-open-code { padding:0 7px; }
    & .dide-project { max-width:95px; }
  }
  @media (max-width:975px) {
    & .dide-status-pill, & .dide-status-cluster .dide-command-key { display:none; }
  }
  @media (max-width:890px) {
    & .dide-settings span, & .dide-frame-title > span, & .dide-status-pill { display:none; }
    & .dide-mode > button span { display:none; }
    & .dide-header { padding:0 7px; }
    & .dide-quick-command { gap:3px; }
  }
  @media (max-width:799px) {
    & .dide-rail[data-sidebar-open=true] { --occupied:0px; }
    & .dide-rail > .dide-bottom { --dock-width:min(668px,100vw - 44px); --offset:0px; }
    & .dide-rail[data-sidebar-open=true] .dide-bottom { display:none; }
    & .dide-context-panel { width:100%; padding-bottom:max(8px, env(safe-area-inset-bottom)); }
    & .dide-resize, & .dide-preview-strip .dide-back kbd { display:none; }
    & .dide-header { grid-template-columns:minmax(0,1fr) auto auto; gap:7px; }
  }
  @media (max-width:620px) {
    & .dide-header .dide-history { display:none; }
    & .dide-header .dide-brand { gap:3px; }
    & .dide-rail > .dide-bottom { bottom:max(8px,env(safe-area-inset-bottom)); width:calc(100% - 28px); margin-left:6px; }
  }
  @media (max-width:480px) {
    & .dide-project { max-width:80px; }
    & .dide-header .dide-brand { gap:1px; }
    & .dide-rail[data-responsive=true] .dide-project { display:none; }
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
    & .dide-rail[data-responsive=true] .dide-header:has(.dide-wordmark) .dide-zoom button:not(:nth-child(2)) { display:none; }
    & .dide-header .dide-status-cluster { gap:2px; }
    & .dide-header .dide-brand .dide-project { max-width:66px; }
    & .dide-preview-strip .dide-segments button { padding:0 6px; font-size:11px; }
    & .dide-preview-strip .dide-back { font-size:11px; }
    & .dide-preview-strip .dide-segments svg { display:none; }

    & .dide-context-line { flex-wrap:wrap; }
  }
  & .dide-editor .dide-paint { text-align:left; justify-content:flex-start; gap:9px; padding:9px 10px; min-height:54px; }
  & .dide-paint[aria-expanded=true] { box-shadow:inset 0 0 0 1px var(--accent); }
  & .dide-paint>i { display:block; width:30px; height:30px; background:repeating-conic-gradient(#80828a 0 25%, #aaa 0 50%) 0 / 10px 10px; border-radius:8px; }
  & .dide-paint>i>i { display:block; width:100%; height:100%; border-radius:inherit; box-shadow:inset 0 0 0 1px #ffffff30; }
  & .dide-paint span { color:var(--muted); font-size:11px; }
  & .dide-paint b { color:var(--text); font:500 11px/1.6 ui-monospace,monospace; }
  & .dide-color-edit, & .dide-overrides { margin-top:7px; border-radius:10px; padding:9px; background:var(--well); display:grid; gap:7px; animation:dide-show var(--enter); }
  & .dide-color-edit>div, & .dide-color-edit label, & .dide-rule-tools, & .dide-new-property { display:flex; align-items:center; gap:7px; }
  & .dide-color-edit input[type=color] { flex:none; border:none; padding:0; background:none; cursor:pointer; width:34px; height:34px; }
  & .dide-color-edit label, & .dide-contrast { padding:2px; font-size:12px; color:var(--muted); justify-content:space-between; }
  & .dide-color-edit .react-colorful { margin-bottom:5px; width:100%; height:144px; gap:11px; align-items:stretch; }
  & .dide-color-edit .react-colorful__saturation { border:0; border-radius:6px; }
  & .dide-color-edit :is(.react-colorful__alpha,.react-colorful__hue) { height:10px; border-radius:5px; margin-inline:4px; }
  & .dide-color-edit .react-colorful__pointer { width:15px; height:15px; box-shadow:0 1px 5px #0009; }
  & .dide-color-edit .dide-input, & .dide-color-edit label { font:12px ui-monospace,monospace; background:var(--tile); min-width:0; }
  & .dide-color-edit label { gap:1px; border-radius:9px; padding:9px 7px; flex:none; }
  & .dide-color-edit input[type=number] { width:27px; color:var(--text); text-align:right; appearance:textfield; }
  & .dide-color-edit input::-webkit-inner-spin-button { appearance:none; }
  & .dide-color-edit input[type=color]::-webkit-color-swatch { border:1px solid #ffffff42; border-radius:50%; }
  & .dide-color-edit input[type=color]::-webkit-color-swatch-wrapper { padding:1px; }
  & .dide-contrast b { color:var(--text); }
  & .dide-quick-props { display:grid; gap:5px 12px; grid-template-columns:repeat(2,minmax(0,1fr)); }
  & .dide-quick-props label { display:flex; gap:6px; font-size:12px; align-items:center; }
  & .dide-quick-props select { appearance:auto; padding:5px; border:0; background:var(--tile); border-radius:6px; min-width:0; }
  & .dide-quick-props .dide-scrub { grid-template-columns:minmax(0,1fr) 42px; gap:1px 3px; position:relative; padding-bottom:3px; }
  & .dide-quick-props .dide-scrub input { grid-column:1/-1; grid-row:2; padding:5px 0; background-size:100% 3px; min-width:0; margin:0; width:100%; }
  & .dide-quick-props .dide-scrub input::-webkit-slider-thumb { width:10px; height:10px; }
  & .dide-quick-props .dide-scrub button { min-height:22px; font:11px ui-monospace,monospace; padding:0 4px; border-radius:6px; }
  & .dide-rules { display:grid; gap:6px; grid-template-columns:minmax(0,1fr); }
  & .dide-style-fields { min-width:0; display:grid; grid-template-columns:minmax(0,1fr); gap:10px; padding:0; margin:0; border:0; }
  & .dide-css-link { display:flex; align-items:center; gap:6px; }
  & .dide-css-link button { min-height:29px; border-radius:8px; }
  & .dide-css-link button:first-child { flex:1; min-width:0; justify-content:start; background:var(--well); font-size:11.5px; }
  & .dide-css-link span { margin-right:auto; overflow:hidden; text-overflow:ellipsis; }
  & .dide-css-link [aria-expanded=true] svg:last-child { rotate:180deg; }
  & .dide-editor .dide-live-rule { background:var(--well); text-align:left; align-items:start; justify-content:start; padding:9px; animation:dide-show var(--enter); }
  & .dide-live-rule code { font:12px/1.6 ui-monospace,monospace; color:#a4e7c1; white-space:pre-wrap; overflow-wrap:anywhere; width:100%; }
  & .dide-live-rule span { display:block; color:var(--text); padding-left:12px; }
  & .dide-live-rule b { color:var(--tint); font-weight:400; }
  & .dide-live-rule [data-changed=true] { box-shadow:inset 2px 0 var(--accent); background:#2498ff19; }
  & .dide-rule-tools label { display:flex; gap:6px; align-items:center; padding-inline:9px; background:var(--well); border-radius:8px; height:30px; flex:1; min-width:0; color:var(--muted); }
  & .dide-rule-tools input { background:none; border:0; min-width:0; width:100%; color:white; outline:0; }
  & .dide-rule-tools label:focus-within { box-shadow:inset 0 0 0 1px var(--accent); }
  & .dide-rule-tools button { border-radius:8px; min-height:30px; font-size:11.5px; padding:0 8px; }
  & .dide-new-property input { min-width:0; padding:7px 8px; }
  & .dide-rule { padding:3px 0 7px; border-bottom:1px solid #ffffff14; min-width:0; }
  & .dide-rule summary { display:flex; align-items:center; gap:7px; cursor:pointer; font:12px/1.6 ui-monospace,monospace; color:var(--text); padding:4px 1px; }
  & .dide-rule summary::-webkit-details-marker { display:none; }
  & .dide-rule summary::before { content:''; width:5px; height:5px; flex:none; border-right:1.5px solid var(--quiet); border-bottom:1.5px solid var(--quiet); rotate:-45deg; transition:rotate var(--feedback); }
  & .dide-rule[open] summary::before { rotate:45deg; }
  & .dide-rule summary span, & .dide-rule summary small { text-overflow:ellipsis; white-space:nowrap; overflow:hidden; }
  & .dide-rule summary small { max-width:38%; flex:none; margin-left:auto; font-size:11px; color:var(--quiet); }
  & .dide-rule>small { display:block; padding-left:11px; }
  & .dide-inherited { padding:6px 9px; border-radius:6px; background:var(--tile); }
  & .dide-inherited code { color:var(--text); }
  & .dide-declaration[data-local=true] { background:#1a354f; border-radius:4px; }
  & .dide-declaration, & .dide-resolved>div { display:flex; min-width:0; align-items:center; gap:4px; font:12px/1.5 ui-monospace,monospace; min-height:25px; }
  & .dide-declaration code, & .dide-resolved code { color:#95cfff; font:inherit; max-width:51%; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; }
  & .dide-declaration input[type=checkbox] { margin:0 2px 0 0; flex:none; width:12px; height:12px; cursor:pointer; }
  & .dide-declaration input[type=color] { border:0; background:none; padding:0; cursor:pointer; width:15px; height:19px; flex:none; }
  & .dide-declaration input[type=color]::-webkit-color-swatch-wrapper { padding:2px 0; }
  & .dide-declaration input[type=color]::-webkit-color-swatch { border:1px solid #ffffff40; border-radius:4px; }
  & .dide-declaration input:not([type]) { min-width:0; padding:1px 2px; border:none; background:none; font:inherit; color:#e3e5e9; flex:1; border-radius:3px; }
  & .dide-declaration input:not([type]):focus { background:var(--well); color:white; }
  & .dide-declaration[data-overridden=true]:not(:focus-within) :is(code,input:not([type])) { opacity:.55; text-decoration:line-through; }
  & .dide-declaration input[aria-invalid=true], & .dide-color-edit input[aria-invalid=true] { outline-color:#ff918f; }
  & .dide-declaration button { padding:0; min-width:18px; min-height:18px; border-radius:5px; background:none; }
  & .dide-overrides { gap:2px; background:#1a2938; }
  & .dide-overrides strong { font-size:11px; color:var(--tint); }
  & .dide-resolved>div { justify-content:space-between; border-bottom:1px solid #ffffff0a; gap:8px; }
  & .dide-resolved span { max-width:49%; text-align:right; overflow-wrap:anywhere; }
  & .dide-code-scope { display:flex; align-items:center; justify-content:space-between; gap:6px; }
  & .dide-code-scope button { min-height:27px; border-radius:7px; padding-inline:8px; font-size:11.5px; }
  & .dide-code-scope>button { background:transparent; color:var(--muted); margin-left:auto; }
  & .dide-code-scope .dide-btn-row { gap:3px; flex-wrap:nowrap; }
  & .dide-history-dialog { padding:0; background:var(--metal); border:0; border-radius:18px; color:var(--text); width:min(520px,94vw); max-height:85dvh; margin:auto; box-shadow:var(--float); scrollbar-width:thin; animation:dide-show var(--enter); }
  & .dide-history-dialog::backdrop { background:#08090c87; backdrop-filter:blur(5px); }
  & .dide-timeline { display:grid; grid-template-columns:minmax(0,1fr); gap:18px; padding:0 18px 18px; }
  & .dide-timeline header { display:flex; gap:8px; align-items:center; position:sticky; top:0; z-index:1; padding:14px 0; background:var(--metal); border-bottom:1px solid #ffffff10; }
  & .dide-timeline header h2 { margin-right:auto; font-size:17px; }
  & .dide-timeline .dide-version[data-current=true] { box-shadow:inset 0 0 0 1px var(--tint); scroll-margin:68px; }
  @media (prefers-reduced-motion:reduce) {
    &, & *, & *::before, & *::after { transition:none !important; animation:none !important; }
  }
}
@keyframes dide-level { from {scale:1 .5} to {scale:1 2.3} }
@keyframes dide-switch { from { opacity:.45; translate:0 4px; } }
@keyframes dide-show { from { opacity:0; translate:0 5px; } }
@keyframes dide-fade { from { opacity:0; } }
@keyframes dide-wave { 0%,100% { scale:1 .35; opacity:.65; } 45% { scale:1 1; opacity:1; } }
@keyframes dide-scan { to { background-position:0 50%; } }
@keyframes dide-spin { to { rotate:360deg; } }
`;
//# sourceMappingURL=studio-theme.css.js.map