export const REPLAY_CSS = `
[data-design-ide=container] .rp-player {
  color:var(--text); background:var(--metal); border:none; box-shadow:var(--float);
  width:min(990px,95vw); height:min(774px,92dvh); max-height:none; max-width:none;
  border-radius:19px; padding:0; margin:auto; overflow:hidden;
  display:grid; grid-template-rows:auto minmax(0,1fr) auto;
  &::backdrop { background:#07090ec2; backdrop-filter:blur(10px); }
  & header,& footer,.rp-file,.rp-request strong,.rp-response,.rp-request a {
    display:flex; gap:9px; align-items:center;
  }
  & header,& footer { padding:12px 16px; }
  & header>div { margin-right:auto; }
  & header strong { font-size:16px; letter-spacing:-.03em; }
  & header small { display:block; }
  & header button:last-child { background:none; padding:0; }
  & footer time { color:var(--muted); font-size:12px; font-variant-numeric:tabular-nums; }
  & footer input { flex:1; cursor:pointer; accent-color:var(--accent); }
  & footer button { width:44px; padding:0; }
  & .rp-workspace { display:grid; grid-template-columns:1.2fr 1fr; min-height:0; }
  & .rp-stage {
    display:grid; place-items:center; grid-template:100% / 100%; overflow:hidden;
    background:radial-gradient(circle,#ffffff14 1px,transparent 1px) 50% 50%/16px 16px,#131518;
    padding:16px;
  }
  & .rp-device { position:relative; flex:none; overflow:hidden; border-radius:13px; box-shadow:0 12px 30px #0005; }
  & iframe { border:none; pointer-events:none; display:block; width:100%; height:100%; }
  & .rp-ink { position:absolute; inset:0; filter:drop-shadow(0 2px 3px #10172573); }
  & .rp-focus { position:absolute; border-radius:10px; outline:2px solid #61b3ff; outline-offset:3px; }
  & aside { display:grid; grid-template-rows:40% auto minmax(0,1fr); min-height:0; min-width:0; }
  & .dide-code-host { min-height:0; min-width:0; overflow:hidden; }
  & .dide-code-host .cm-editor { height:100%; }
  & .rp-file[data-editing=false] + .dide-code-host .cm-line.dide-line-edit::after { display:none; }
  & .rp-file { padding:9px 14px; background:var(--tile); font-size:12px; }
  & .rp-file small { color:#92e6c6; margin-left:auto; }
  & .rp-file svg { color:var(--tint); }
  & .rp-chat {
    padding:14px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin;
    line-height:1.45; font-weight:450;
  }
  & .rp-request { border-radius:13px; background:var(--tile); padding:11px 14px; }
  &.rp-recorded .rp-stage :is(img,canvas) { grid-area:1/1; width:100%; height:100%; object-fit:contain; min-height:0; min-width:0; }
  &.rp-recorded .rp-chat { white-space:pre-wrap; overflow-wrap:anywhere; }
  & .rp-empty { margin:auto; padding:12px; }
  & .rp-file span { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
  & .rp-file button { padding:0 6px; min-height:24px; font-size:11px; background:var(--well); }
  & .rp-request strong { color:var(--tint); font-size:12px; margin-bottom:6px; }
  & .rp-request strong>svg:last-child { margin-left:auto; }
  & .rp-request a { gap:3px; color:var(--muted); font-size:11px; text-decoration:none; }
  & .rp-request[data-draft=true] { background:var(--well); box-shadow:0 0 0 1px var(--accent); }
  & .rp-request[data-draft=true] span::after { content:'|'; color:var(--tint); }
  & .rp-response { align-items:start; padding:14px 4px; }
  & .rp-response small { margin-left:8px; }
  &>p { margin:auto; }
  @media(max-width:670px) and (orientation:portrait) {
    width:100vw; height:100dvh; border-radius:0;
    & header,& footer { padding:8px 10px; gap:5px; }
    & header strong { font-size:14px; }
    & header small { font-size:10px; }
    & header button { gap:4px; padding:0 7px; font-size:11px; }
    & .rp-workspace { grid-template:55% 45% / minmax(0,1fr); }
    & .rp-stage { padding:6px; }
    & aside { grid-template-rows:40% auto minmax(0,1fr); }
    & .rp-file { padding:4px 10px; }
    & .rp-chat { padding:6px; font-size:12px; }
    & .rp-request,& .rp-response { padding:5px 8px; }
  }
}
}
`;
//# sourceMappingURL=replay-theme.js.map