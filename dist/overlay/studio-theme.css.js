export const STUDIO_CSS = `
:root {
  --dide-studio-width: 468px;
  --dide-font: "Avenir Next", "Gill Sans", sans-serif;
  --dide-display: "Iowan Old Style", "Baskerville", serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-ink: #171512;
  --dide-paper: #f4f0e8;
  --dide-paper-2: #ebe5da;
  --dide-paper-3: #ded5c7;
  --dide-signal: #ef4f32;
  --dide-signal-soft: rgba(239, 79, 50, 0.12);
  --dide-electric: #2364ff;
  --dide-green: #16794c;
  --dide-yellow: #a66000;
  --dide-line: rgba(23, 21, 18, 0.14);
  --dide-line-strong: rgba(23, 21, 18, 0.28);
}

html.dide-docked { margin-right: var(--dide-studio-width) !important; }
html[data-dide-viewport="tablet"] body:not([data-design-ide]) {
  max-width: 820px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-shadow: 0 0 0 1px rgba(23, 21, 18, 0.14);
}
html[data-dide-viewport="mobile"] body:not([data-design-ide]) {
  max-width: 390px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-shadow: 0 0 0 1px rgba(23, 21, 18, 0.14);
}

.dide-rail {
  width: var(--dide-studio-width);
  background:
    linear-gradient(var(--dide-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--dide-line) 1px, transparent 1px),
    var(--dide-paper);
  background-size: 24px 24px;
  border-left-color: var(--dide-ink);
  color: var(--dide-ink);
  box-shadow: -18px 0 60px rgba(35, 28, 20, 0.14);
  display: grid;
  grid-template-columns: 66px minmax(0, 1fr);
  grid-template-rows: 58px minmax(0, 1fr);
}
.dide-rail::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: var(--dide-signal);
  z-index: 3;
}
.dide-resize {
  position: absolute;
  inset: 0 auto 0 -6px;
  width: 12px;
  cursor: ew-resize;
  z-index: 5;
}
.dide-resize:hover { background: rgba(239, 79, 50, 0.12); }

.dide-header {
  grid-column: 1 / -1;
  min-height: 58px;
  padding: 10px 14px 10px 17px;
  background: rgba(244, 240, 232, 0.94);
  backdrop-filter: blur(18px);
  border-bottom-color: var(--dide-line-strong);
}
.dide-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
.dide-mark {
  display: grid;
  place-items: center;
  width: 29px;
  height: 29px;
  color: var(--dide-paper);
  background: var(--dide-ink);
  border-radius: 2px;
  font-family: var(--dide-mono);
  font-size: 12px;
  font-weight: 800;
  transform: rotate(-2deg);
}
.dide-brand-copy { min-width: 0; }
.dide-wordmark { font-size: 13px; letter-spacing: -0.025em; }
.dide-project { color: var(--dide-cream-text-tertiary); font: 10px/1.2 var(--dide-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dide-status-cluster { display: flex; align-items: center; gap: 8px; }
.dide-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  border: 1px solid var(--dide-line);
  background: rgba(244, 240, 232, 0.8);
  font: 9px/1 var(--dide-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.dide-tabs {
  grid-column: 1;
  grid-row: 2;
  display: flex;
  flex-direction: column;
  padding: 8px 6px;
  gap: 3px;
  overflow-y: auto;
  background: var(--dide-ink);
  border: 0;
  border-right: 1px solid rgba(255,255,255,.08);
  scrollbar-width: thin;
}
.dide-tabs::-webkit-scrollbar { display: none; }
.dide-tab {
  flex: 0 0 auto;
  min-width: 0;
  min-height: 51px;
  padding: 7px 3px;
  border: 1px solid transparent;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  font: 8px/1 var(--dide-mono);
  letter-spacing: 0.04em;
  color: rgba(244, 240, 232, 0.5);
}
.dide-tab[data-active="true"] {
  color: var(--dide-paper);
  border-color: rgba(255,255,255,.12);
  background: rgba(255,255,255,.09);
  box-shadow: inset 2px 0 0 var(--dide-signal);
}
.dide-tab:hover { color: var(--dide-paper); background: rgba(255,255,255,.06); }

.dide-body { grid-column: 2; grid-row: 2; min-width: 0; padding: 18px 18px 28px; background: rgba(244, 240, 232, 0.9); }
.dide-section { margin-bottom: 22px; }
.dide-section:last-child { margin-bottom: 0; }
.dide-section-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 9px; }
.dide-label { margin: 0; color: rgba(23, 21, 18, 0.48); font: 700 9px/1 var(--dide-mono); letter-spacing: 0.1em; }
.dide-kicker { color: var(--dide-signal); font: 700 9px/1 var(--dide-mono); letter-spacing: 0.08em; text-transform: uppercase; }
.dide-title { margin: 5px 0 7px; font-family: var(--dide-display); font-size: 25px; font-weight: 600; line-height: 1.02; letter-spacing: -0.035em; text-wrap: balance; }
.dide-copy { margin: 0; color: rgba(23, 21, 18, 0.65); font-size: 12px; line-height: 1.55; }

.dide-card {
  background: rgba(250, 247, 241, 0.94);
  border-color: var(--dide-line);
  border-radius: 3px;
  box-shadow: 0 1px 0 rgba(255,255,255,0.72);
}
.dide-card[data-tone="signal"] { border-left: 3px solid var(--dide-signal); }
.dide-card[data-tone="ink"] { background: var(--dide-ink); color: var(--dide-paper); border-color: var(--dide-ink); }
.dide-card-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.dide-meta { color: rgba(23, 21, 18, 0.5); font: 10px/1.35 var(--dide-mono); }
.dide-card[data-tone="ink"] .dide-meta { color: rgba(244, 240, 232, 0.56); }

.dide-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dide-metric { padding: 12px; border: 1px solid var(--dide-line); background: rgba(250, 247, 241, 0.86); }
.dide-metric-value { font: 650 28px/1 var(--dide-font); letter-spacing: -0.05em; font-variant-numeric: tabular-nums; }
.dide-metric-label { margin-top: 5px; color: rgba(23, 21, 18, 0.45); font: 9px/1.2 var(--dide-mono); text-transform: uppercase; letter-spacing: 0.08em; }

.dide-action-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.dide-action {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  min-height: 70px;
  padding: 10px;
  text-align: left;
  border: 1px solid var(--dide-line);
  border-radius: 3px;
  background: rgba(250, 247, 241, 0.88);
  color: var(--dide-ink);
  cursor: pointer;
  transition: transform 120ms ease, border-color 120ms ease, background 120ms ease;
}
.dide-action:hover { transform: translateY(-1px); border-color: var(--dide-ink); background: #fffdf8; }
.dide-action-icon { display: grid; place-items: center; width: 25px; height: 25px; flex: none; color: var(--dide-paper); background: var(--dide-ink); border-radius: 2px; }
.dide-action strong { display: block; font-size: 11px; line-height: 1.2; }
.dide-action span { display: block; margin-top: 4px; color: rgba(23, 21, 18, 0.48); font-size: 9.5px; line-height: 1.35; }

.dide-btn, .dide-btn-secondary, .dide-btn-ghost {
  min-height: 32px;
  border-radius: 2px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.dide-btn { background: var(--dide-ink); color: var(--dide-paper); }
.dide-btn:hover:not(:disabled) { background: var(--dide-signal); opacity: 1; }
.dide-btn-secondary { background: var(--dide-paper-2); color: var(--dide-ink); border: 1px solid var(--dide-line-strong); }
.dide-btn-ghost { color: var(--dide-ink); border-color: var(--dide-line-strong); }
.dide-btn-row { display: flex; gap: 7px; flex-wrap: wrap; }
.dide-btn-row > * { flex: 1; }
.dide-iconbtn { border-radius: 2px; }
.dide-input, .dide-textarea, .dide-select {
  width: 100%;
  min-height: 34px;
  padding: 8px 9px;
  border: 1px solid var(--dide-line-strong);
  border-radius: 2px;
  color: var(--dide-ink);
  background: #fffdf8;
  font: 11px/1.4 var(--dide-font);
  outline: none;
}
.dide-input:focus, .dide-textarea:focus, .dide-select:focus { border-color: var(--dide-electric); box-shadow: 0 0 0 2px rgba(35, 100, 255, 0.1); }
.dide-textarea { min-height: 68px; resize: vertical; }

.dide-viewport-switch { display: flex; gap: 3px; padding: 3px; background: var(--dide-paper-2); border: 1px solid var(--dide-line); }
.dide-viewport-switch button { display: grid; place-items: center; width: 30px; height: 25px; color: rgba(23,21,18,.45); background: transparent; border: 0; cursor: pointer; }
.dide-viewport-switch button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); }

.dide-selector { padding: 9px; margin-bottom: 10px; background: var(--dide-ink); color: var(--dide-paper); font: 10px/1.45 var(--dide-mono); word-break: break-all; }
.dide-violation { border-radius: 2px; }
.dide-violation[data-severity="error"] { border-left-color: var(--dide-signal); }
.dide-violation[data-severity="warning"] { border-left-color: var(--dide-yellow); }
.dide-score-value[data-tone="good"] { color: var(--dide-green); }
.dide-score-value[data-tone="warn"] { color: var(--dide-yellow); }
.dide-score-value[data-tone="bad"] { color: var(--dide-signal); }

.dide-chat { display: flex; flex-direction: column; min-height: calc(100vh - 154px); }
.dide-chat-log { flex: 1; overflow-y: auto; padding-bottom: 10px; }
.dide-msg { border-radius: 3px; line-height: 1.55; }
.dide-msg[data-role="user"] { margin-left: 28px; background: var(--dide-ink); color: var(--dide-paper); border-color: var(--dide-ink); }
.dide-msg[data-role="assistant"] { margin-right: 18px; background: #fffdf8; border-color: var(--dide-line-strong); }
.dide-msg[data-role="system"] { background: var(--dide-signal-soft); color: #9e260f; border-color: rgba(239,79,50,.28); }
.dide-composer { position: sticky; bottom: 0; padding-top: 9px; background: linear-gradient(transparent, var(--dide-paper) 18%); }
.dide-composer-row { display: flex; gap: 7px; align-items: flex-end; }
.dide-composer .dide-textarea { min-height: 58px; }
.dide-context-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 6px 0 8px; color: rgba(23,21,18,.48); font: 9px/1.3 var(--dide-mono); }

.dide-version { padding: 7px; border-radius: 3px; align-items: stretch; }
.dide-version img { width: 108px; height: 66px; border-radius: 1px; }
.dide-version-main { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
.dide-version-title { font-size: 11px; font-weight: 700; }
.dide-version-actions { display: flex; gap: 4px; margin-top: 6px; }
.dide-version-actions { flex-wrap: wrap; }
.dide-version-actions button { min-height: 23px; padding: 3px 6px; font-size: 9px; }
.dide-badge { display: inline-flex; align-items: center; padding: 2px 5px; border: 1px solid var(--dide-line); font: 8px/1.2 var(--dide-mono); text-transform: uppercase; letter-spacing: .06em; }
.dide-badge[data-status="approved"] { color: var(--dide-green); border-color: rgba(22,121,76,.35); background: rgba(22,121,76,.08); }
.dide-badge[data-status="rejected"] { color: #a72d17; border-color: rgba(239,79,50,.35); background: var(--dide-signal-soft); }
.dide-compare { grid-template-columns: 1fr 1fr; }

.dide-search { position: relative; margin-bottom: 10px; }
.dide-search svg { position: absolute; left: 9px; top: 9px; color: rgba(23,21,18,.42); }
.dide-search .dide-input { padding-left: 29px; }
.dide-filter-row { display: flex; gap: 4px; margin-bottom: 10px; overflow-x: auto; scrollbar-width: none; }
.dide-filter {
  flex: none;
  padding: 5px 7px;
  border: 1px solid var(--dide-line);
  background: transparent;
  color: rgba(23,21,18,.58);
  font: 9px/1 var(--dide-mono);
  cursor: pointer;
}
.dide-filter[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }
.dide-board { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dide-fixture { position: relative; min-height: 150px; padding: 11px; border: 1px solid var(--dide-line); background: #fffdf8; }
.dide-fixture[data-kind="interface"] { background: #e8efff; }
.dide-fixture[data-kind="workflow"] { background: #f5e7dd; }
.dide-fixture[data-kind="motion"] { background: #e8f1e7; }
.dide-fixture[data-kind="typography"] { background: #eee6f2; }
.dide-fixture-title { max-width: 88%; font-size: 12px; line-height: 1.2; letter-spacing: -0.015em; }
.dide-fixture-use { margin-top: 18px; color: rgba(23,21,18,.62); font-size: 9.5px; line-height: 1.45; }
.dide-fixture-foot { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 10px; }
.dide-tags { display: flex; flex-wrap: wrap; gap: 3px; }
.dide-tag { padding: 2px 4px; background: rgba(23,21,18,.07); font: 8px/1.2 var(--dide-mono); }
.dide-star { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 23px; height: 23px; border: 0; background: transparent; color: rgba(23,21,18,.35); cursor: pointer; }
.dide-star[data-active="true"] { color: var(--dide-signal); }
.dide-library-card { padding: 10px; border-bottom: 1px solid var(--dide-line); background: rgba(255,253,248,.86); }
.dide-library-card:first-child { border-top: 1px solid var(--dide-line); }
.dide-library-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.dide-library-name { font-size: 11px; font-weight: 700; }
.dide-library-tier { color: var(--dide-signal); font: 8px/1 var(--dide-mono); text-transform: uppercase; }
.dide-library-card p { margin: 5px 0 7px; color: rgba(23,21,18,.58); font-size: 9.5px; line-height: 1.4; }

.dide-token { display: grid; grid-template-columns: 112px 1fr; gap: 9px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--dide-line); }
.dide-token-name { min-width: 0; font: 9px/1.3 var(--dide-mono); word-break: break-all; }
.dide-token-control { display: flex; gap: 5px; align-items: center; }
.dide-token-control input[type="color"] { width: 30px; height: 30px; padding: 2px; border: 1px solid var(--dide-line-strong); background: #fff; }
.dide-token-control .dide-input { min-height: 30px; padding: 5px 7px; font-family: var(--dide-mono); font-size: 9px; }

.dide-form-stack { display: grid; gap: 12px; }
.dide-field { display: grid; gap: 6px; }
.dide-field > span { color: rgba(23,21,18,.56); font: 700 9px/1.2 var(--dide-mono); letter-spacing: .06em; text-transform: uppercase; }
.dide-brief-hero { padding: 14px; border: 1px solid var(--dide-line-strong); border-left: 3px solid var(--dide-electric); background: #fffdf8; }
.dide-evidence-strip { display: grid; grid-template-columns: 48px 1fr; align-items: center; border: 1px solid var(--dide-line); background: #fffdf8; }
.dide-evidence-strip > span { display: grid; place-items: center; min-height: 48px; background: var(--dide-ink); color: var(--dide-paper); font: 700 18px/1 var(--dide-mono); }
.dide-evidence-strip p { margin: 0; padding: 8px 10px; color: rgba(23,21,18,.58); font: 9px/1.4 var(--dide-mono); }
.dide-property-strip, .dide-receipt { display: flex; flex-wrap: wrap; gap: 4px; margin: 0 0 10px; }
.dide-receipt { margin: 7px 0 0; }
.dide-receipt span { padding: 2px 5px; border: 1px solid var(--dide-line); background: var(--dide-paper-2); font: 8px/1.2 var(--dide-mono); }

.dide-command-backdrop { position: fixed; inset: 0; z-index: 2147483646; width: 100vw; max-width: none; height: 100vh; max-height: none; margin: 0; padding: 12vh 0 0; border: 0; background: transparent; color: var(--dide-ink); }
.dide-command-backdrop::backdrop { background: rgba(23,21,18,.42); backdrop-filter: blur(5px); }
.dide-command {
  margin: 0 auto;
  width: min(540px, calc(100vw - 32px));
  padding: 10px;
  background: var(--dide-paper);
  border: 1px solid var(--dide-ink);
  box-shadow: 14px 14px 0 rgba(23,21,18,.2);
  font-family: var(--dide-font);
}
.dide-command-list { max-height: 340px; overflow-y: auto; margin-top: 8px; }
.dide-command-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; border: 0; border-top: 1px solid var(--dide-line); background: transparent; color: var(--dide-ink); text-align: left; cursor: pointer; }
.dide-command-item:hover { background: var(--dide-paper-2); }
.dide-command-item strong { display: block; font-size: 11px; }
.dide-command-item span { color: rgba(23,21,18,.5); font-size: 9px; }

.dide-draw-toolbar { border-radius: 2px; background: var(--dide-ink); border-color: rgba(255,255,255,.14); }
.dide-draw-toolbar .dide-input { background: #292622; color: var(--dide-paper); border-color: rgba(255,255,255,.16); }
.dide-swatch { width: 28px; height: 28px; min-width: 28px; }

.dide-rail :is(button, input, textarea, a, [tabindex]):focus-visible,
.dide-command-backdrop :is(button, input):focus-visible,
.dide-resize:focus-visible {
  outline: 2px solid var(--dide-electric);
  outline-offset: 2px;
}
.dide-fixture a, .dide-library-card a { display: grid; place-items: center; min-width: 28px; min-height: 28px; color: var(--dide-ink); }

@media (max-width: 760px) {
  :root { --dide-studio-width: min(100vw, 468px); }
  html.dide-docked { margin-right: 0 !important; }
  .dide-rail { width: 100vw; }
  .dide-rail { grid-template-columns: 58px minmax(0, 1fr); }
  .dide-board, .dide-action-grid { grid-template-columns: 1fr; }
  .dide-resize { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .dide-rail *, .dide-handle, html.dide-docked { animation: none !important; transition: none !important; }
}
`;
//# sourceMappingURL=studio-theme.css.js.map