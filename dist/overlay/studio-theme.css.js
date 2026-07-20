export const STUDIO_CSS = `
:root {
  --dide-studio-width: 468px;
  --dide-font: "Avenir Next", "Gill Sans", sans-serif;
  --dide-display: "Avenir Next Condensed", "DIN Condensed", "Gill Sans", sans-serif;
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

/* Framed workbench — the running website is the canvas; chrome stays at its edge. */
:root {
  --dide-studio-width: 360px;
  --dide-font: "Avenir Next", "Gill Sans", sans-serif;
  --dide-display: "Iowan Old Style", "Baskerville", serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-ink: #1d2b49;
  --dide-paper: #f3efe4;
  --dide-paper-2: #e8e3d8;
  --dide-paper-3: #d8d2c6;
  --dide-signal: var(--dide-ink);
  --dide-signal-soft: rgba(29, 43, 73, 0.08);
  --dide-electric: var(--dide-ink);
  --dide-green: var(--dide-ink);
  --dide-yellow: var(--dide-ink);
  --dide-line: rgba(29, 43, 73, 0.15);
  --dide-line-strong: rgba(29, 43, 73, 0.34);
}

html.dide-docked {
  margin-right: var(--dide-studio-width) !important;
  transition: margin-right 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dide-rail {
  position: fixed;
  inset: 0;
  width: auto;
  height: auto;
  display: block;
  overflow: visible;
  pointer-events: none;
  color: var(--dide-ink);
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: inset 0 0 0 2px var(--dide-ink);
  font-family: var(--dide-font);
}
.dide-rail::before {
  content: "";
  position: absolute;
  inset: 7px;
  width: auto;
  z-index: -1;
  border: 1px solid rgba(29, 43, 73, 0.3);
  border-radius: 0;
  clip-path: polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px);
  background:
    linear-gradient(135deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) top left / 24px 24px no-repeat,
    linear-gradient(225deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) top right / 24px 24px no-repeat,
    linear-gradient(45deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) bottom left / 24px 24px no-repeat,
    linear-gradient(315deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) bottom right / 24px 24px no-repeat;
}
.dide-rail::after {
  content: "LIVE WEBSITE";
  position: absolute;
  left: 12px;
  bottom: 9px;
  padding: 2px 6px;
  color: rgba(29, 43, 73, 0.62);
  background: var(--dide-paper);
  border: 1px solid var(--dide-line-strong);
  font: 700 8px/1.4 var(--dide-mono);
  letter-spacing: 0.12em;
}

.dide-header {
  position: absolute;
  inset: 0 0 auto;
  height: 52px;
  min-height: 52px;
  display: grid;
  grid-template-columns: minmax(180px, 1fr) auto minmax(180px, 1fr);
  align-items: center;
  gap: 14px;
  padding: 8px 12px 8px 14px;
  pointer-events: auto;
  color: var(--dide-ink);
  background: rgba(243, 239, 228, 0.97);
  border-bottom: 2px solid var(--dide-ink);
  border-radius: 0;
  clip-path: polygon(0 0, 100% 0, 100% 100%, calc(50% + 132px) 100%, calc(50% + 120px) calc(100% - 7px), calc(50% - 120px) calc(100% - 7px), calc(50% - 132px) 100%, 0 100%);
  backdrop-filter: blur(18px);
  transition: background 220ms ease, clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-brand { gap: 9px; }
.dide-mark {
  width: 28px;
  height: 28px;
  color: var(--dide-paper);
  background: var(--dide-ink);
  border-radius: 1px;
  transform: none;
}
.dide-wordmark { color: var(--dide-ink); font-size: 13px; font-weight: 750; }
.dide-project { color: rgba(29, 43, 73, 0.58); }
.dide-frame-title {
  display: flex;
  align-items: baseline;
  gap: 7px;
  white-space: nowrap;
  font-family: var(--dide-display);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}
.dide-frame-title span { font-weight: 650; }
.dide-frame-title strong { color: rgba(29, 43, 73, 0.5); font: 700 8px/1 var(--dide-mono); letter-spacing: 0.12em; text-transform: uppercase; }
.dide-status-cluster { justify-content: flex-end; }
.dide-status-pill {
  padding: 4px 7px;
  color: rgba(29, 43, 73, 0.62);
  background: transparent;
  border-color: var(--dide-line-strong);
}
.dide-dot { animation: none; }
.dide-dot[data-ok="true"], .dide-dot[data-ok="false"] { background: var(--dide-ink); }
.dide-dot[data-ok="false"] { opacity: 0.28; }
.dide-feedback {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 5px 8px;
  color: var(--dide-ink);
  background: transparent;
  border: 1px solid var(--dide-line-strong);
  font: 700 9px/1 var(--dide-mono);
  cursor: pointer;
}
.dide-feedback:hover { color: var(--dide-paper); background: var(--dide-ink); }
.dide-iconbtn { color: rgba(29, 43, 73, 0.62); transition: color 160ms ease, background 160ms ease, transform 160ms ease; }
.dide-iconbtn:hover:not(:disabled) { color: var(--dide-ink); background: var(--dide-paper-2); transform: translateY(-1px); }
.dide-iconbtn:disabled { opacity: 0.22; cursor: default; }

.dide-context-panel {
  position: absolute;
  top: 52px;
  right: 0;
  bottom: 72px;
  width: var(--dide-studio-width);
  display: flex;
  flex-direction: column;
  min-width: 0;
  pointer-events: auto;
  background: rgba(243, 239, 228, 0.97);
  border-left: 0;
  box-shadow: inset 2px 0 0 var(--dide-ink), inset 0 1px 0 var(--dide-ink), inset 0 -1px 0 var(--dide-ink);
  clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 calc(100% - 14px), 0 14px);
  transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-context-head {
  flex: none;
  display: grid;
  gap: 9px;
  padding: 12px 14px 10px;
  background: var(--dide-paper);
  border-bottom: 1px solid var(--dide-line-strong);
}
.dide-context-head > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.dide-context-head > div > span { color: rgba(29, 43, 73, 0.5); font: 700 8px/1 var(--dide-mono); letter-spacing: 0.12em; text-transform: uppercase; }
.dide-context-head > div > strong { font-family: var(--dide-display); font-size: 18px; }
.dide-view-switcher { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; padding: 2px; background: var(--dide-paper-2); border: 1px solid var(--dide-line); }
.dide-view-switcher button {
  min-height: 25px;
  padding: 4px 3px;
  color: rgba(29, 43, 73, 0.52);
  background: transparent;
  border: 0;
  font: 700 8px/1 var(--dide-mono);
  cursor: pointer;
  transition: color 150ms ease, background 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-view-switcher button:hover { transform: translateY(-1px); }
.dide-view-switcher button:hover, .dide-view-switcher button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); }
.dide-resize {
  inset: 52px var(--dide-studio-width) 72px auto;
  width: 10px;
  pointer-events: auto;
}
.dide-resize:hover { background: rgba(29, 43, 73, 0.08); }

.dide-body {
  flex: 1;
  min-width: 0;
  padding: 17px 17px 26px;
  overflow-y: auto;
  background: transparent;
  scrollbar-color: var(--dide-line-strong) transparent;
}
.dide-view { animation: dide-view-enter 280ms cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: right center; }
@keyframes dide-view-enter {
  from { opacity: 0.12; transform: translateX(13px); clip-path: inset(0 0 0 12%); }
  to { opacity: 1; transform: translateX(0); clip-path: inset(0); }
}
.dide-section { margin-bottom: 20px; }
.dide-section-head { margin-bottom: 10px; }
.dide-label { color: rgba(29, 43, 73, 0.56); font-size: 9px; letter-spacing: 0.11em; }
.dide-kicker { color: var(--dide-ink); font-size: 9px; }
.dide-title { margin: 6px 0 8px; color: var(--dide-ink); font-size: 27px; line-height: 1.02; }
.dide-copy { color: rgba(29, 43, 73, 0.68); font-size: 12px; line-height: 1.58; }

.dide-frame-overview { padding-bottom: 16px; border-bottom: 1px solid var(--dide-line-strong); }
.dide-frame-overview .dide-title { font-size: 30px; }
.dide-frame-overview .dide-viewport-switch { margin-top: 14px; }
.dide-viewport-switch {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  padding: 2px;
  background: var(--dide-paper-2);
  border-color: var(--dide-line-strong);
}
.dide-viewport-switch button {
  width: auto;
  min-width: 0;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: rgba(29, 43, 73, 0.52);
  font: 700 8px/1 var(--dide-mono);
}
.dide-viewport-switch button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); }
.dide-text-link {
  padding: 0;
  color: var(--dide-ink);
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--dide-line-strong);
  font: 700 9px/1.3 var(--dide-mono);
  cursor: pointer;
}
.dide-peek-log { display: grid; gap: 7px; }
.dide-peek-message { padding: 9px 10px; background: #fffdf8; border: 1px solid var(--dide-line); }
.dide-peek-message[data-role="user"] { margin-left: 20px; border-color: var(--dide-line-strong); }
.dide-peek-message > span { display: block; margin-bottom: 4px; color: rgba(29, 43, 73, 0.5); font: 700 8px/1 var(--dide-mono); text-transform: uppercase; }
.dide-peek-message p { display: -webkit-box; margin: 0; overflow: hidden; color: var(--dide-ink); font-size: 11px; line-height: 1.45; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.dide-context-ledger { border-top: 1px solid var(--dide-line); }
.dide-ledger-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--dide-line); }
.dide-ledger-row span { color: rgba(29, 43, 73, 0.56); font: 9px/1.2 var(--dide-mono); }
.dide-ledger-row strong { max-width: 58%; overflow: hidden; color: var(--dide-ink); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.dide-latest-capture, .dide-empty-capture {
  width: 100%;
  padding: 0;
  overflow: hidden;
  color: var(--dide-ink);
  background: #fffdf8;
  border: 1px solid var(--dide-line-strong);
  text-align: left;
  cursor: pointer;
}
.dide-latest-capture img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-bottom: 1px solid var(--dide-line-strong); filter: saturate(0.68) contrast(1.04); }
.dide-latest-capture > span { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 8px 9px; }
.dide-latest-capture strong { font-size: 11px; }
.dide-latest-capture small { color: rgba(29, 43, 73, 0.52); font: 8px/1 var(--dide-mono); }
.dide-empty-capture { min-height: 92px; display: grid; place-items: center; gap: 7px; padding: 14px; color: rgba(29, 43, 73, 0.58); text-align: center; font: 9px/1.4 var(--dide-mono); }
.dide-frame-note { display: grid; gap: 4px; padding: 10px; color: var(--dide-paper); background: var(--dide-ink); }
.dide-frame-note strong { font-size: 11px; }
.dide-frame-note span { color: rgba(243, 239, 228, 0.62); font: 8px/1.4 var(--dide-mono); }

.dide-tool-dock {
  position: absolute;
  left: 0;
  right: var(--dide-studio-width);
  bottom: 0;
  height: 72px;
  z-index: 6;
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 1px;
  padding: 4px;
  pointer-events: auto;
  transform: none;
  color: var(--dide-ink);
  background: rgba(243, 239, 228, 0.98);
  border: 0;
  border-top: 2px solid var(--dide-ink);
  box-shadow: none;
  clip-path: polygon(0 14px, calc(50% - 224px) 14px, calc(50% - 212px) 0, calc(50% + 212px) 0, calc(50% + 224px) 14px, 100% 14px, 100% 100%, 0 100%);
  transition: right 260ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-tool-dock button {
  min-width: 54px;
  min-height: 48px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 4px;
  padding: 5px 8px;
  color: rgba(29, 43, 73, 0.62);
  background: transparent;
  border: 1px solid transparent;
  font: 700 7.5px/1 var(--dide-mono);
  cursor: pointer;
  transition: color 150ms ease, background 180ms ease, border-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-tool-dock button:hover { transform: translateY(-3px); }
.dide-tool-dock button:hover, .dide-tool-dock button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }

.dide-card, .dide-metric, .dide-action, .dide-fixture, .dide-library-card, .dide-brief-hero, .dide-evidence-strip, .dide-token, .dide-version {
  color: var(--dide-ink);
  background: #fffdf8;
  border-color: var(--dide-line);
  border-radius: 1px;
  box-shadow: none;
}
.dide-card[data-tone="signal"], .dide-card[data-tone="ink"] { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-line-strong); }
.dide-card[data-tone="ink"] .dide-meta { color: rgba(29, 43, 73, 0.58); }
.dide-action-icon, .dide-evidence-strip > span { color: var(--dide-paper); background: var(--dide-ink); }
.dide-action:hover { border-color: var(--dide-ink); background: var(--dide-paper); }
.dide-btn, .dide-btn-secondary, .dide-btn-ghost {
  border-radius: 1px;
  box-shadow: none;
}
.dide-btn { color: var(--dide-paper); background: var(--dide-ink); }
.dide-btn:hover:not(:disabled) { color: var(--dide-paper); background: #111a2c; transform: none; }
.dide-btn-secondary, .dide-btn-ghost { color: var(--dide-ink); background: transparent; border-color: var(--dide-line-strong); }
.dide-btn-secondary:hover:not(:disabled), .dide-btn-ghost:hover:not(:disabled) { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-ink); transform: none; }
.dide-input, .dide-textarea, .dide-select { color: var(--dide-ink); background: #fffdf8; border-color: var(--dide-line-strong); border-radius: 1px; font-size: 12px; }
.dide-input:focus, .dide-textarea:focus, .dide-select:focus { border-color: var(--dide-ink); background: #fffdf8; box-shadow: 0 0 0 2px rgba(29, 43, 73, 0.1); }
.dide-brief-hero { border-left-color: var(--dide-ink); }
.dide-selector { color: var(--dide-paper); background: var(--dide-ink); }
.dide-score-value[data-tone="good"], .dide-score-value[data-tone="warn"], .dide-score-value[data-tone="bad"] { color: var(--dide-ink); }
.dide-violation[data-severity="error"], .dide-violation[data-severity="warning"] { border-left-color: var(--dide-ink); }
.dide-msg[data-role="user"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }
.dide-msg[data-role="assistant"] { color: var(--dide-ink); background: #fffdf8; border-color: var(--dide-line-strong); }
.dide-msg[data-role="system"] { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-line-strong); }
.dide-composer { background: linear-gradient(transparent, var(--dide-paper) 18%); }
.dide-badge, .dide-badge[data-status="approved"], .dide-badge[data-status="rejected"] { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-line-strong); }
.dide-filter[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }
.dide-fixture[data-kind="interface"], .dide-fixture[data-kind="workflow"], .dide-fixture[data-kind="motion"], .dide-fixture[data-kind="typography"] { background: #fffdf8; }
.dide-star[data-active="true"], .dide-library-tier { color: var(--dide-ink); }
.dide-command { color: var(--dide-ink); background: var(--dide-paper); border: 2px solid var(--dide-ink); box-shadow: 8px 8px 0 rgba(29, 43, 73, 0.2); clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); animation: dide-command-enter 220ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes dide-command-enter { from { opacity: 0; transform: translateY(-10px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
.dide-command-backdrop::backdrop { background: rgba(29, 43, 73, 0.36); }
.dide-command-item:hover { background: var(--dide-paper-2); }
.dide-rail :is(button, input, textarea, a, [tabindex]):focus-visible,
.dide-command-backdrop :is(button, input):focus-visible,
.dide-resize:focus-visible { outline-color: var(--dide-ink); }

.dide-draw-toolbar {
  bottom: 0;
  width: min(760px, calc(100vw - 24px));
  min-height: 66px;
  justify-content: center;
  padding: 12px 26px 9px;
  color: var(--dide-paper);
  background: var(--dide-ink);
  border: 1px solid var(--dide-ink);
  border-bottom: 0;
  border-radius: 0;
  box-shadow: none;
  clip-path: polygon(14px 0, calc(50% - 34px) 0, calc(50% - 24px) 8px, calc(50% + 24px) 8px, calc(50% + 34px) 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%, 0 14px);
  animation: dide-draw-dock-enter 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.dide-draw-toolbar::before {
  content: "ANNOTATION / LIVE CANVAS";
  position: absolute;
  top: 4px;
  left: 24px;
  color: rgba(243, 239, 228, 0.52);
  font: 700 7px/1 var(--dide-mono);
  letter-spacing: 0.12em;
}
.dide-draw-toolbar .dide-btn-ghost {
  color: var(--dide-paper);
  border-color: rgba(243, 239, 228, 0.32);
}
.dide-draw-toolbar .dide-btn-ghost:hover:not(:disabled) { color: var(--dide-ink); background: var(--dide-paper); border-color: var(--dide-paper); }
.dide-draw-toolbar .dide-btn-ghost:disabled { color: rgba(243, 239, 228, 0.28); border-color: rgba(243, 239, 228, 0.14); }
.dide-draw-toolbar .dide-btn { color: var(--dide-ink); background: var(--dide-paper); border-color: var(--dide-paper); }
.dide-draw-toolbar .dide-btn:hover:not(:disabled) { color: var(--dide-ink); background: #fffdf8; }
.dide-draw-toolbar .dide-input { min-width: 150px; }
@keyframes dide-draw-dock-enter {
  from { opacity: 0; transform: translate(-50%, 100%); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

/* Frosted metal chassis — one border system, with the context rail floating above the canvas. */
:root {
  --dide-studio-width: 380px;
  --dide-font: "ABC Monument Grotesk", "Monument Grotesk", "Helvetica Neue", sans-serif;
  --dide-display: "ABC Monument Grotesk", "Monument Grotesk", "PP Monument Extended", "Helvetica Neue", sans-serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-ink: #171a1e;
  --dide-paper: #e9ebea;
  --dide-paper-2: #dfe2e1;
  --dide-paper-3: #cfd3d2;
  --dide-line: rgba(21, 25, 29, 0.16);
  --dide-line-strong: rgba(21, 25, 29, 0.34);
  --dide-metal-highlight: rgba(255, 255, 255, 0.82);
  --dide-metal-glass: rgba(235, 238, 237, 0.96);
  --dide-metal-glass-strong: rgba(228, 231, 230, 0.98);
  --dide-metal-shadow: rgba(16, 20, 24, 0.2);
  --dide-signal: var(--dide-ink);
  --dide-signal-soft: rgba(23, 26, 30, 0.08);
  --dide-electric: #2d3238;
}

html.dide-docked {
  margin-right: 0 !important;
  transition: none;
}

.dide-rail {
  position: fixed;
  inset: 0;
  width: auto;
  height: auto;
  overflow: visible;
  pointer-events: none;
  color: var(--dide-ink);
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: inset 0 0 0 1px var(--dide-line-strong), inset 0 0 0 2px rgba(255, 255, 255, 0.34);
  font-family: var(--dide-font);
  font-feature-settings: "ss01" 1, "kern" 1;
}
.dide-rail::before,
.dide-rail::after { display: none; }

.dide-header {
  position: absolute;
  inset: 0 0 auto;
  height: 52px;
  min-height: 52px;
  display: grid;
  grid-template-columns: minmax(190px, 1fr) auto minmax(190px, 1fr);
  align-items: center;
  gap: 16px;
  padding: 8px 13px;
  pointer-events: auto;
  color: var(--dide-ink);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.52), rgba(213, 217, 216, 0.34)),
    var(--dide-metal-glass);
  border: 0;
  border-bottom: 1px solid var(--dide-line-strong);
  border-radius: 0;
  clip-path: none;
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 8px 28px rgba(17, 21, 25, 0.08);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  transition: background 220ms ease, border-color 220ms ease;
}
.dide-brand { gap: 10px; }
.dide-mark {
  width: 29px;
  height: 29px;
  color: #f5f6f5;
  background: linear-gradient(145deg, #34383e, #111418);
  border: 1px solid rgba(0, 0, 0, 0.48);
  border-radius: 9px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 3px 8px rgba(10, 13, 16, 0.18);
  transform: none;
}
.dide-wordmark { color: var(--dide-ink); font-size: 12px; font-weight: 700; letter-spacing: -0.035em; }
.dide-project { color: rgba(23, 26, 30, 0.5); font-size: 8px; }
.dide-frame-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--dide-ink);
  font-family: var(--dide-display);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.025em;
  text-transform: none;
}
.dide-frame-title strong { color: rgba(23, 26, 30, 0.45); font-size: 7px; letter-spacing: 0.12em; text-transform: uppercase; }
.dide-status-cluster { justify-content: flex-end; gap: 6px; }
.dide-status-pill,
.dide-feedback,
.dide-iconbtn {
  min-height: 28px;
  color: rgba(23, 26, 30, 0.68);
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid var(--dide-line-strong);
  border-radius: 8px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.58);
}
.dide-feedback:hover,
.dide-iconbtn:hover:not(:disabled) { color: #f5f6f5; background: #25292e; border-color: #25292e; transform: none; }
.dide-iconbtn:disabled { opacity: 0.25; }

.dide-context-panel {
  position: absolute;
  top: 64px;
  right: 12px;
  bottom: 84px;
  width: var(--dide-studio-width);
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  pointer-events: auto;
  color: var(--dide-ink);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.5), rgba(197, 202, 201, 0.2)),
    var(--dide-metal-glass-strong);
  border: 1px solid var(--dide-line-strong);
  border-radius: 18px;
  box-shadow:
    inset 0 1px 0 var(--dide-metal-highlight),
    inset 1px 0 0 rgba(255, 255, 255, 0.4),
    0 22px 64px var(--dide-metal-shadow),
    0 2px 8px rgba(17, 21, 25, 0.12);
  clip-path: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  transition: width 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}
.dide-context-head {
  flex: none;
  display: grid;
  gap: 10px;
  padding: 13px 13px 11px;
  background: rgba(255, 255, 255, 0.18);
  border: 0;
  border-bottom: 1px solid var(--dide-line-strong);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
}
.dide-context-head > div > span { color: rgba(23, 26, 30, 0.48); font-size: 7px; }
.dide-context-head > div > strong { font-family: var(--dide-display); font-size: 16px; font-weight: 600; letter-spacing: -0.03em; }
.dide-view-switcher {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  padding: 2px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid var(--dide-line-strong);
  border-radius: 10px;
  box-shadow: inset 0 1px 2px rgba(15, 19, 23, 0.08), 0 1px 0 rgba(255, 255, 255, 0.64);
}
.dide-view-switcher button {
  min-height: 27px;
  padding: 5px 3px;
  color: rgba(23, 26, 30, 0.52);
  background: transparent;
  border: 0;
  border-left: 1px solid var(--dide-line);
  border-radius: 7px;
  font: 600 7px/1 var(--dide-font);
  letter-spacing: 0.01em;
  transition: color 160ms ease, background 180ms ease, box-shadow 180ms ease;
}
.dide-view-switcher button:first-child { border-left: 0; }
.dide-view-switcher button:hover { transform: none; }
.dide-view-switcher button:hover,
.dide-view-switcher button[data-active="true"] {
  color: #f6f7f6;
  background: linear-gradient(145deg, #3a3f45, #1a1e22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 6px rgba(10, 13, 16, 0.18);
}
.dide-resize {
  inset: 64px calc(12px + var(--dide-studio-width) - 5px) 84px auto;
  width: 10px;
  pointer-events: auto;
  cursor: ew-resize;
  z-index: 8;
}
.dide-resize::after {
  content: "";
  position: absolute;
  top: 42%;
  bottom: 42%;
  left: 4px;
  width: 2px;
  border-radius: 2px;
  background: rgba(23, 26, 30, 0.28);
}
.dide-resize:hover { background: transparent; }
.dide-resize:hover::after { background: rgba(23, 26, 30, 0.62); }

.dide-body {
  flex: 1;
  min-width: 0;
  padding: 17px 16px 24px;
  overflow-y: auto;
  background: transparent;
  scrollbar-color: rgba(23, 26, 30, 0.28) transparent;
}
.dide-view { animation: dide-metal-view-enter 300ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes dide-metal-view-enter {
  from { opacity: 0; transform: translateX(10px) scale(0.992); }
  to { opacity: 1; transform: translateX(0) scale(1); }
}
.dide-title { font-family: var(--dide-display); font-size: 24px; font-weight: 600; letter-spacing: -0.045em; }
.dide-copy { color: rgba(23, 26, 30, 0.62); }
.dide-label,
.dide-kicker,
.dide-field > span { color: rgba(23, 26, 30, 0.52); font-family: var(--dide-font); font-size: 7px; font-weight: 650; letter-spacing: 0.1em; text-transform: uppercase; }
.dide-view > .dide-section + .dide-section { padding-top: 16px; border-top: 1px solid var(--dide-line-strong); }
.dide-frame-overview { border-bottom: 0; }
.dide-viewport-switch {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
  padding: 2px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid var(--dide-line-strong);
  border-radius: 11px;
  box-shadow: inset 0 1px 2px rgba(15, 19, 23, 0.08), 0 1px 0 rgba(255, 255, 255, 0.64);
}
.dide-viewport-switch button {
  width: auto;
  min-width: 0;
  min-height: 30px;
  color: rgba(23, 26, 30, 0.54);
  background: transparent;
  border: 0;
  border-left: 1px solid var(--dide-line);
  border-radius: 8px;
  font: 600 7px/1 var(--dide-font);
}
.dide-viewport-switch button:first-child { border-left: 0; }
.dide-viewport-switch button[data-active="true"] {
  color: #f6f7f6;
  background: linear-gradient(145deg, #3a3f45, #1a1e22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 6px rgba(10, 13, 16, 0.18);
}

.dide-card,
.dide-metric,
.dide-action,
.dide-fixture,
.dide-library-card,
.dide-brief-hero,
.dide-evidence-strip,
.dide-token,
.dide-version,
.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture {
  color: var(--dide-ink);
  background: rgba(250, 251, 250, 0.48);
  border: 1px solid var(--dide-line-strong);
  border-radius: 12px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.66), 0 1px 2px rgba(17, 21, 25, 0.05);
}
.dide-action,
.dide-card,
.dide-metric,
.dide-fixture,
.dide-version { transition: background 180ms ease, border-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease; }
.dide-action:hover,
.dide-fixture:hover { transform: translateY(-2px); background: rgba(255, 255, 255, 0.68); border-color: rgba(23, 26, 30, 0.5); box-shadow: inset 0 1px 0 #fff, 0 8px 20px rgba(17, 21, 25, 0.1); }
.dide-card[data-tone="signal"],
.dide-card[data-tone="ink"] { color: var(--dide-ink); background: rgba(250, 251, 250, 0.48); border: 1px solid var(--dide-line-strong); }
.dide-card[data-tone="ink"] .dide-meta { color: rgba(23, 26, 30, 0.52); }
.dide-brief-hero { border-left: 1px solid var(--dide-line-strong); }
.dide-latest-capture,
.dide-empty-capture { overflow: hidden; }
.dide-latest-capture img { border-bottom: 1px solid var(--dide-line-strong); border-radius: 11px 11px 0 0; }
.dide-library-card + .dide-library-card { margin-top: 7px; }
.dide-library-card:first-child { border-top: 1px solid var(--dide-line-strong); }
.dide-token { padding: 10px; margin-bottom: 7px; }

.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost,
.dide-filter,
.dide-input,
.dide-textarea,
.dide-select,
.dide-text-link {
  color: var(--dide-ink);
  background: rgba(255, 255, 255, 0.3);
  border: 1px solid var(--dide-line-strong);
  border-radius: 9px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.64);
  font-family: var(--dide-font);
}
.dide-btn { color: #f6f7f6; background: linear-gradient(145deg, #34393f, #171b1f); border-color: #171b1f; }
.dide-btn:hover:not(:disabled) { color: #fff; background: linear-gradient(145deg, #454b52, #23282d); }
.dide-btn-secondary:hover:not(:disabled),
.dide-btn-ghost:hover:not(:disabled),
.dide-filter:hover { color: var(--dide-ink); background: rgba(255, 255, 255, 0.68); border-color: rgba(23, 26, 30, 0.5); }
.dide-input,
.dide-textarea,
.dide-select { background: rgba(255, 255, 255, 0.58); font-size: 10px; }
.dide-input:focus,
.dide-textarea:focus,
.dide-select:focus { border-color: rgba(23, 26, 30, 0.68); background: rgba(255, 255, 255, 0.8); box-shadow: 0 0 0 3px rgba(23, 26, 30, 0.08), inset 0 1px 0 #fff; }
.dide-text-link { padding: 4px 7px; font-size: 7px; text-decoration: none; }
.dide-filter[data-active="true"] { color: #f6f7f6; background: #272c31; border-color: #272c31; }
.dide-selector { border: 1px solid rgba(0, 0, 0, 0.48); border-radius: 10px; background: #24282d; }
.dide-badge,
.dide-badge[data-status="approved"],
.dide-badge[data-status="rejected"],
.dide-receipt span,
.dide-tag { color: rgba(23, 26, 30, 0.68); background: rgba(255, 255, 255, 0.28); border: 1px solid var(--dide-line-strong); border-radius: 6px; }
.dide-msg[data-role="user"] { color: #f6f7f6; background: #252a2f; border: 1px solid #252a2f; border-radius: 12px 12px 4px 12px; }
.dide-msg[data-role="assistant"],
.dide-msg[data-role="system"] { color: var(--dide-ink); background: rgba(255, 255, 255, 0.5); border: 1px solid var(--dide-line-strong); border-radius: 12px 12px 12px 4px; }
.dide-composer { background: linear-gradient(transparent, rgba(228, 231, 230, 0.98) 22%); }

.dide-tool-dock {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 72px;
  z-index: 6;
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 0;
  padding: 7px 12px;
  pointer-events: auto;
  color: var(--dide-ink);
  background:
    linear-gradient(0deg, rgba(255, 255, 255, 0.48), rgba(207, 211, 210, 0.25)),
    var(--dide-metal-glass);
  border: 0;
  border-top: 1px solid var(--dide-line-strong);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 -10px 32px rgba(17, 21, 25, 0.08);
  clip-path: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
.dide-tool-dock button {
  min-width: 60px;
  min-height: 48px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 5px;
  padding: 5px 11px;
  color: rgba(23, 26, 30, 0.58);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--dide-line-strong);
  border-left: 0;
  border-radius: 0;
  font: 600 7px/1 var(--dide-font);
  cursor: pointer;
  transition: color 150ms ease, background 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
}
.dide-tool-dock button:first-child { border-left: 1px solid var(--dide-line-strong); border-radius: 11px 0 0 11px; }
.dide-tool-dock button:last-child { border-radius: 0 11px 11px 0; }
.dide-tool-dock button:hover { transform: translateY(-2px); }
.dide-tool-dock button:hover,
.dide-tool-dock button[data-active="true"] { color: #f6f7f6; background: #272c31; border-color: #272c31; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 4px 10px rgba(17, 21, 25, 0.16); }

.dide-command {
  color: var(--dide-ink);
  background: var(--dide-metal-glass-strong);
  border: 1px solid var(--dide-line-strong);
  border-radius: 18px;
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 30px 90px rgba(15, 19, 23, 0.3);
  clip-path: none;
  backdrop-filter: blur(32px) saturate(140%);
}
.dide-command-item { border-top: 1px solid var(--dide-line-strong); }
.dide-command-item:hover { background: rgba(255, 255, 255, 0.38); }
.dide-command-backdrop::backdrop { background: rgba(20, 24, 28, 0.32); backdrop-filter: blur(9px); }

.dide-draw-toolbar {
  background: linear-gradient(145deg, rgba(57, 62, 68, 0.96), rgba(25, 29, 33, 0.97));
  border: 1px solid rgba(0, 0, 0, 0.54);
  border-bottom: 0;
  border-radius: 18px 18px 0 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 -12px 32px rgba(15, 19, 23, 0.18);
  clip-path: none;
  backdrop-filter: blur(24px);
}
.dide-draw-toolbar .dide-input { color: #f6f7f6; background: rgba(0, 0, 0, 0.18); border-color: rgba(255, 255, 255, 0.24); }
.dide-handle {
  color: var(--dide-ink);
  background: var(--dide-metal-glass-strong);
  border: 1px solid var(--dide-line-strong);
  border-radius: 12px 0 0 12px;
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 12px 34px rgba(15, 19, 23, 0.18);
  backdrop-filter: none;
  font-family: var(--dide-font);
}

/* Connected compact chassis — translated from the original frame sketch. */
:root { --dide-studio-width: 344px; }
.dide-rail {
  box-shadow: inset 0 0 0 1px rgba(23, 26, 30, 0.58), inset 0 0 0 2px rgba(255, 255, 255, 0.38);
}
.dide-header {
  height: 46px;
  min-height: 46px;
  grid-template-columns: minmax(160px, 1fr) auto minmax(160px, 1fr);
  gap: 10px;
  padding: 6px 10px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.58), rgba(211, 215, 214, 0.3)),
    var(--dide-metal-glass);
  border-bottom: 1px solid rgba(23, 26, 30, 0.58);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight);
}
.dide-mark { width: 26px; height: 26px; border-radius: 3px; font-size: 10px; }
.dide-brand { gap: 8px; }
.dide-wordmark { font-size: 11px; }
.dide-project { font-size: 7px; }
.dide-frame-title { font-size: 12px; }
.dide-status-cluster { gap: 4px; }
.dide-status-pill,
.dide-feedback,
.dide-iconbtn { min-height: 25px; border-radius: 3px; }
.dide-feedback { padding: 4px 7px; font-size: 7px; }

.dide-context-panel {
  top: 45px;
  right: 0;
  bottom: 57px;
  width: var(--dide-studio-width);
  overflow: hidden;
  isolation: isolate;
  background: rgba(23, 26, 30, 0.68);
  border: 0;
  border-radius: 0;
  box-shadow: -14px 0 34px rgba(17, 21, 25, 0.12);
  clip-path: polygon(
    14px 0,
    100% 0,
    100% 100%,
    14px 100%,
    0 calc(100% - 14px),
    0 calc(54% + 17px),
    8px calc(54% + 9px),
    8px calc(54% - 9px),
    0 calc(54% - 17px),
    0 14px
  );
}
.dide-context-panel::before {
  content: "";
  position: absolute;
  inset: 1px;
  z-index: 0;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.56), rgba(201, 205, 204, 0.22)),
    var(--dide-metal-glass-strong);
  clip-path: polygon(
    13px 0,
    100% 0,
    100% 100%,
    13px 100%,
    0 calc(100% - 13px),
    0 calc(54% + 16px),
    7px calc(54% + 8px),
    7px calc(54% - 8px),
    0 calc(54% - 16px),
    0 13px
  );
}
.dide-context-head,
.dide-body { position: relative; z-index: 1; }
.dide-context-head {
  gap: 7px;
  padding: 9px 10px 8px 14px;
  background: rgba(255, 255, 255, 0.13);
  border-bottom: 1px solid var(--dide-line-strong);
  box-shadow: none;
}
.dide-context-head > div > strong { font-size: 14px; }
.dide-view-switcher { padding: 1px; border-radius: 3px; }
.dide-view-switcher button { min-height: 23px; padding: 3px 2px; border-radius: 2px; font-size: 6.5px; }
.dide-resize {
  inset: 45px calc(var(--dide-studio-width) - 5px) 57px auto;
}
.dide-body { padding: 12px 12px 16px 16px; }
.dide-section { margin-bottom: 14px; }
.dide-view > .dide-section + .dide-section { padding-top: 12px; }
.dide-frame-overview { padding-bottom: 10px; }
.dide-frame-overview .dide-title { font-size: 22px; }
.dide-title { margin: 4px 0 5px; font-size: 20px; }
.dide-copy { font-size: 10px; line-height: 1.42; }
.dide-label,
.dide-kicker,
.dide-field > span { font-size: 6.5px; }
.dide-frame-overview .dide-viewport-switch { margin-top: 10px; }
.dide-viewport-switch { border-radius: 3px; }
.dide-viewport-switch button { min-height: 26px; border-radius: 2px; font-size: 6.5px; }
.dide-section-head { margin-bottom: 7px; }
.dide-peek-log { gap: 5px; }
.dide-peek-message { padding: 7px 8px; }
.dide-peek-message[data-role="user"] { margin-left: 12px; }
.dide-peek-message > span { margin-bottom: 3px; font-size: 6.5px; }
.dide-peek-message p { font-size: 9px; line-height: 1.35; -webkit-line-clamp: 2; }
.dide-ledger-row { padding: 6px 0; }
.dide-ledger-row span { font-size: 7px; }
.dide-ledger-row strong { font-size: 9px; }
.dide-frame-note { padding: 7px 8px; }
.dide-frame-note strong { font-size: 9px; }
.dide-frame-note span { display: none; }
.dide-latest-capture img { height: 92px; aspect-ratio: auto; object-position: top; }
.dide-latest-capture > span { padding: 6px 7px; }
.dide-empty-capture { min-height: 60px; padding: 10px; }

.dide-card,
.dide-metric,
.dide-action,
.dide-fixture,
.dide-library-card,
.dide-brief-hero,
.dide-evidence-strip,
.dide-token,
.dide-version,
.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture {
  border-radius: 2px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.48);
}
.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost,
.dide-filter,
.dide-input,
.dide-textarea,
.dide-select,
.dide-text-link { border-radius: 3px; }
.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost { min-height: 28px; font-size: 8px; }
.dide-input,
.dide-textarea,
.dide-select { min-height: 31px; padding: 6px 7px; font-size: 9px; }
.dide-textarea { min-height: 56px; }
.dide-msg[data-role="user"],
.dide-msg[data-role="assistant"],
.dide-msg[data-role="system"] { border-radius: 3px; }
.dide-action-grid { gap: 5px; }
.dide-action { min-height: 58px; padding: 8px; }
.dide-action strong { font-size: 9px; }
.dide-action span { font-size: 8px; }

.dide-tool-dock {
  height: 58px;
  overflow: visible;
  padding: 8px 10px 5px;
  background:
    linear-gradient(0deg, rgba(255, 255, 255, 0.5), rgba(207, 211, 210, 0.24)),
    var(--dide-metal-glass);
  border-top: 1px solid rgba(23, 26, 30, 0.58);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight);
}
.dide-tool-dock::before,
.dide-tool-dock::after {
  content: "";
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
  clip-path: polygon(
    10px 0,
    calc(50% - 42px) 0,
    calc(50% - 34px) 8px,
    calc(50% + 34px) 8px,
    calc(50% + 42px) 0,
    calc(100% - 10px) 0,
    100% 10px,
    100% 100%,
    0 100%,
    0 10px
  );
}
.dide-tool-dock::before {
  top: -11px;
  width: 344px;
  height: 13px;
  z-index: 0;
  background: rgba(23, 26, 30, 0.68);
}
.dide-tool-dock::after {
  top: -10px;
  width: 342px;
  height: 12px;
  z-index: 0;
  background: var(--dide-metal-glass);
}
.dide-tool-dock button {
  position: relative;
  z-index: 1;
  min-width: 52px;
  min-height: 40px;
  gap: 3px;
  padding: 4px 8px;
  border-radius: 0;
  font-size: 6.5px;
}
.dide-tool-dock button:first-child { border-radius: 3px 0 0 3px; }
.dide-tool-dock button:last-child { border-radius: 0 3px 3px 0; }
.dide-tool-dock button:hover { transform: translateY(-1px); }
.dide-command { border-radius: 4px; }
.dide-draw-toolbar { border-radius: 4px 4px 0 0; }
.dide-handle {
  border-radius: 0;
  clip-path: polygon(9px 0, 100% 0, 100% 100%, 9px 100%, 0 calc(100% - 9px), 0 9px);
}

/* One trapezoid, one connected rail, with independently disclosed chat and sidebar. */
.dide-rail { --dide-sidebar-space: var(--dide-studio-width); }
.dide-rail[data-sidebar-open="false"] { --dide-sidebar-space: 0px; }
.dide-sidebar-toggle svg { transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1); }
.dide-sidebar-toggle[data-open="true"] svg { transform: rotate(0deg); }
.dide-sidebar-toggle[data-open="false"] svg { transform: rotate(180deg); }
.dide-context-panel { bottom: 9px; }
.dide-resize { bottom: 9px; }

.dide-website-frame {
  position: absolute;
  inset: 45px var(--dide-sidebar-space) 9px 0;
  z-index: 4;
  pointer-events: none;
  transition: right 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-frame-edge {
  position: absolute;
  display: block;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.7), rgba(192, 197, 196, 0.34)),
    var(--dide-metal-glass);
  box-shadow:
    inset 0 0 0 1px rgba(23, 26, 30, 0.64),
    inset 0 0 0 2px rgba(255, 255, 255, 0.42);
}
.dide-frame-edge-top {
  inset: 0 7px auto;
  height: 8px;
}
.dide-frame-edge-left {
  inset: 7px auto 0 0;
  width: 8px;
}
.dide-frame-edge-right {
  inset: 7px 0 0 auto;
  width: 8px;
}

.dide-bottom-rail {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 10px;
  z-index: 5;
  pointer-events: none;
  background:
    linear-gradient(0deg, rgba(255, 255, 255, 0.54), rgba(207, 211, 210, 0.22)),
    var(--dide-metal-glass);
  border-top: 1px solid rgba(23, 26, 30, 0.62);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight);
}

.dide-tool-dock {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  right: auto;
  bottom: 0;
  width: min(390px, calc(100vw - var(--dide-sidebar-space) - 24px));
  height: 56px;
  z-index: 8;
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 0;
  overflow: hidden;
  padding: 8px 12px 6px;
  transform: translateX(-50%);
  background: rgba(23, 26, 30, 0.72);
  border: 0;
  box-shadow: none;
  clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 14px, 100% 100%, 0 100%, 0 14px);
  transition: left 300ms cubic-bezier(0.22, 1, 0.36, 1), width 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-tool-dock::before {
  content: "";
  position: absolute;
  inset: 1px;
  width: auto;
  height: auto;
  z-index: 0;
  transform: none;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.58), rgba(207, 211, 210, 0.24)),
    var(--dide-metal-glass);
  clip-path: polygon(11px 0, calc(100% - 11px) 0, 100% 13px, 100% 100%, 0 100%, 0 13px);
}
.dide-tool-dock::after { display: none; }
.dide-tool-dock button {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-width: 0;
  min-height: 40px;
  padding: 4px 6px;
  color: rgba(23, 26, 30, 0.6);
  background: transparent;
  border: 0;
  border-left: 1px solid var(--dide-line);
  border-radius: 0;
  box-shadow: none;
}
.dide-tool-dock button:first-child { border: 0; border-radius: 0; }
.dide-tool-dock button:last-child { border-radius: 0; }
.dide-tool-dock button:hover,
.dide-tool-dock button[data-active="true"] {
  color: #f6f7f6;
  background: #272c31;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
}

.dide-chat-tray {
  position: absolute;
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  bottom: 55px;
  width: min(250px, calc(100vw - var(--dide-sidebar-space) - 96px));
  max-height: 34px;
  z-index: 7;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
  pointer-events: auto;
  transform: translateX(-50%);
  color: var(--dide-ink);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.58), rgba(201, 205, 204, 0.18)),
    var(--dide-metal-glass-strong);
  border: 1px solid rgba(23, 26, 30, 0.62);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 -8px 24px rgba(17, 21, 25, 0.08);
  animation: dide-chat-tray-enter 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
  transition:
    left 300ms cubic-bezier(0.22, 1, 0.36, 1),
    width 300ms cubic-bezier(0.22, 1, 0.36, 1),
    max-height 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-chat-tray[data-expanded="true"] {
  width: min(352px, calc(100vw - var(--dide-sidebar-space) - 52px));
  max-height: min(252px, calc(100vh - 118px));
}
.dide-chat-tray::before {
  display: none;
}
.dide-chat-tray-head,
.dide-chat-tray-log { position: relative; z-index: 1; }
.dide-chat-tray-head {
  min-height: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px 4px 9px;
  border-bottom: 1px solid var(--dide-line-strong);
}
.dide-chat-tray[data-expanded="false"] .dide-chat-tray-head { border-bottom-color: transparent; }
.dide-chat-tray-head > div { display: flex; gap: 4px; }
.dide-chat-tray-head button {
  min-height: 20px;
  padding: 3px 6px;
  display: inline-grid;
  place-items: center;
  color: rgba(23, 26, 30, 0.68);
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid var(--dide-line-strong);
  border-radius: 2px;
  font: 650 6.5px/1 var(--dide-font);
  cursor: pointer;
}
.dide-chat-tray-head .dide-chat-tray-trigger {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: flex-start;
  gap: 6px;
  padding-left: 5px;
  color: var(--dide-ink);
  background: transparent;
  border-color: transparent;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dide-chat-tray-trigger span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dide-chat-tray-trigger svg:last-child {
  margin-left: auto;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-chat-tray-trigger[aria-expanded="true"] svg:last-child { transform: rotate(-90deg); }
.dide-chat-tray-log { overflow-y: auto; padding: 0 10px 9px; }
@keyframes dide-chat-tray-enter {
  from { opacity: 0; transform: translate(-50%, 10px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

.dide-thread-message {
  padding: 9px 0;
  color: var(--dide-ink);
  border-bottom: 1px solid var(--dide-line-strong);
}
.dide-thread-message:last-child { border-bottom: 0; }
.dide-thread-message > header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.dide-thread-message > header span { color: rgba(23, 26, 30, 0.5); font: 650 6.5px/1 var(--dide-font); letter-spacing: 0.08em; text-transform: uppercase; }
.dide-thread-message > header time { color: rgba(23, 26, 30, 0.38); font: 6px/1 var(--dide-mono); }
.dide-thread-message > p { margin: 0; font-size: 9px; line-height: 1.38; white-space: pre-wrap; }
.dide-thread-message[data-role="user"] > p { font-weight: 560; }
.dide-thread-message[data-role="system"] > p { color: rgba(23, 26, 30, 0.6); }
.dide-thread-message[data-compact="true"] > p { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.dide-message-artifacts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 7px;
}
.dide-message-artifacts > span {
  min-width: 0;
  max-width: 190px;
  display: grid;
  grid-template-columns: auto minmax(0, auto);
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  color: rgba(23, 26, 30, 0.7);
  background: rgba(255, 255, 255, 0.3);
  border: 1px solid var(--dide-line-strong);
  clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
}
.dide-message-artifacts strong { overflow: hidden; font: 650 6.5px/1 var(--dide-font); text-overflow: ellipsis; white-space: nowrap; }
.dide-message-artifacts small { grid-column: 1 / -1; overflow: hidden; color: rgba(23, 26, 30, 0.42); font: 6px/1.2 var(--dide-mono); text-overflow: ellipsis; white-space: nowrap; }
.dide-chat-log .dide-thread-message { padding: 9px; margin-bottom: 6px; background: rgba(255, 255, 255, 0.32); border: 1px solid var(--dide-line-strong); }

@media (max-width: 760px) {
  :root { --dide-studio-width: 100%; }
  html.dide-docked { margin-right: 0 !important; }
  .dide-rail { inset: 0; width: 100vw; border-radius: 0; }
  .dide-header { height: 46px; min-height: 46px; grid-template-columns: minmax(128px, 1fr) auto; border-radius: 0; clip-path: none; }
  .dide-frame-title { display: none; }
  .dide-status-pill { display: none; }
  .dide-rail { --dide-sidebar-space: 0px; }
  .dide-website-frame { inset: 45px 0 9px; }
  .dide-context-panel { top: 45px; right: 0; bottom: 9px; left: 0; width: auto; border: 0; border-radius: 0; clip-path: none; box-shadow: none; }
  .dide-context-panel::before { inset: 1px; clip-path: none; }
  .dide-tool-dock { left: 50%; right: auto; width: calc(100vw - 12px); height: 56px; max-width: 390px; overflow: hidden; clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 12px, 100% 100%, 0 100%, 0 12px); }
  .dide-tool-dock button { min-width: 0; padding-inline: 3px; }
  .dide-chat-tray { left: 50%; width: min(240px, calc(100vw - 72px)); bottom: 55px; }
  .dide-chat-tray[data-expanded="true"] { width: calc(100vw - 40px); max-height: min(286px, calc(100vh - 108px)); }
  .dide-draw-toolbar { width: 100vw; min-height: 72px; gap: 5px; padding: 16px 8px 6px; overflow-x: auto; clip-path: none; }
  .dide-draw-toolbar::before { left: 10px; }
  .dide-draw-toolbar .dide-input { min-width: 132px; }
  .dide-board, .dide-action-grid { grid-template-columns: 1fr; }
  .dide-resize { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .dide-rail *, .dide-handle, html.dide-docked { animation: none !important; transition: none !important; }
}

/* Frame system v2 — one continuous chassis, with controls occupying material bays. */
:root {
  --dide-font: "ABC Monument Grotesk", "ABCMonumentGrotesk", "Monument Grotesk", "PP Monument Extended", "Helvetica Neue", Arial, sans-serif;
  --dide-display: "ABC Monument Grotesk", "ABCMonumentGrotesk", "Monument Grotesk", "PP Monument Extended", "Helvetica Neue", Arial, sans-serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-chassis-line: rgba(17, 20, 24, 0.18);
  --dide-chassis-line-soft: rgba(17, 20, 24, 0.075);
  --dide-chassis-highlight: rgba(255, 255, 255, 0.66);
  --dide-chassis-ink: #181c20;
  --dide-chassis-metal-high: #525a61;
  --dide-chassis-metal-mid: #2d343a;
  --dide-chassis-metal-low: #11161a;
  --dide-skeuo-face-high: #5d6267;
  --dide-skeuo-face-mid: #383d42;
  --dide-skeuo-face-low: #191d21;
  --dide-skeuo-face-pressed: #0b0d0f;
  --dide-skeuo-text: rgba(246, 248, 248, 0.88);
  --dide-skeuo-muted: rgba(246, 248, 248, 0.55);
  --dide-skeuo-border: rgba(5, 7, 9, 0.76);
  --dide-skeuo-separator: rgba(4, 6, 8, 0.82);
  --dide-skeuo-glint: rgba(255, 255, 255, 0.28);
  --dide-skeuo-track: linear-gradient(180deg, rgba(20, 23, 26, 0.95), rgba(6, 7, 8, 0.94));
  --dide-skeuo-button: linear-gradient(180deg, var(--dide-skeuo-face-high) 0%, var(--dide-skeuo-face-mid) 46%, var(--dide-skeuo-face-low) 100%);
  --dide-skeuo-button-hover: linear-gradient(180deg, #74797e 0%, #474c52 46%, #20252a 100%);
  --dide-skeuo-button-pressed: linear-gradient(180deg, #101316 0%, #202429 46%, #090b0d 100%);
  --dide-skeuo-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.34),
    inset 0 -1px 0 rgba(0, 0, 0, 0.78),
    0 1px 0 rgba(255, 255, 255, 0.13),
    0 2px 5px rgba(9, 11, 13, 0.24);
  --dide-chassis-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.dide-rail,
.dide-rail button,
.dide-rail input,
.dide-rail textarea,
.dide-rail select,
.dide-command,
.dide-command button,
.dide-command input {
  font-family: var(--dide-font);
  font-synthesis: none;
}

.dide-frame-chassis {
  position: fixed;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

.dide-frame-ring {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.dide-chassis-rail {
  position: absolute;
  display: block;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.22), transparent 38%, rgba(0, 0, 0, 0.5)),
    linear-gradient(90deg, rgba(255, 255, 255, 0.11), transparent 18%, transparent 82%, rgba(0, 0, 0, 0.28)),
    linear-gradient(
      145deg,
      var(--dide-chassis-metal-high) 0%,
      var(--dide-chassis-metal-mid) 44%,
      var(--dide-chassis-metal-low) 100%
    );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    inset 0 -1px 0 rgba(0, 0, 0, 0.72),
    0 1px 5px rgba(8, 10, 12, 0.18);
}

.dide-chassis-rail-top,
.dide-chassis-rail-bottom {
  right: 0;
  left: 0;
  height: 5px;
  border-inline: 0;
}

.dide-chassis-rail-top {
  top: 0;
  border: 0;
  border-radius: 20px 20px 0 0;
}

.dide-chassis-rail-bottom {
  bottom: 0;
  border: 0;
  border-radius: 0 0 20px 20px;
}

.dide-chassis-rail-left,
.dide-chassis-rail-right {
  top: 5px;
  bottom: 5px;
  width: 5px;
  border-block: 0;
}

.dide-chassis-rail-left {
  left: 0;
  border: 0;
  border-radius: 20px 0 0 20px;
}

.dide-chassis-rail-right {
  right: 0;
  border: 0;
  border-radius: 0 20px 20px 0;
}

.dide-frame-bays {
  position: absolute;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 2;
  overflow: visible;
}

.dide-frame-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.dide-local-bay {
  position: absolute;
  z-index: 2;
  display: block;
  overflow: visible;
  pointer-events: none;
  shape-rendering: geometricPrecision;
  filter: drop-shadow(0 1px 4px rgba(6, 8, 10, 0.16));
}

.dide-local-bay-nav {
  top: 0;
  left: 0;
  z-index: 3;
  width: 276px;
  height: 50px;
}

.dide-local-bay-title {
  top: 0;
  left: 50%;
  z-index: 3;
  width: 236px;
  height: 46px;
  transform: translateX(-50%);
}

.dide-local-bay-utility {
  top: 0;
  right: 0;
  z-index: 4;
  width: 250px;
  height: 42px;
}

.dide-local-bay-sidebar {
  top: 46px;
  right: 0;
  bottom: 5px;
  z-index: 2;
  width: calc(var(--dide-frame-sidebar-width) + 14px);
  height: calc(100vh - 51px);
  animation: dide-frame-sidebar-enter 240ms var(--dide-chassis-ease) both;
}

@keyframes dide-frame-sidebar-enter {
  from { opacity: 0; transform: translateX(14px); }
  to { opacity: 1; transform: translateX(0); }
}

.dide-local-bay-dock,
.dide-local-bay-conversation {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  transform: translateX(-50%);
  transition:
    left 300ms var(--dide-chassis-ease),
    width 300ms var(--dide-chassis-ease),
    height 300ms var(--dide-chassis-ease);
}

.dide-local-bay-dock {
  bottom: 0;
  z-index: 4;
  width: min(470px, calc(100vw - var(--dide-sidebar-space) - 10px));
  height: 62px;
}

.dide-local-bay-conversation {
  bottom: 54px;
  z-index: 3;
  width: min(260px, calc(100vw - var(--dide-sidebar-space) - 40px));
  height: 36px;
}

.dide-frame-chassis[data-chat-expanded="true"] .dide-local-bay-conversation {
  width: min(460px, calc(100vw - var(--dide-sidebar-space) - 28px));
  height: min(290px, calc(100vh - 124px));
}

.dide-frame-bay {
  shape-rendering: geometricPrecision;
  stroke: none;
}

.dide-frame-edge-line {
  fill: none;
  stroke: transparent;
  stroke-width: 1;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.dide-website-frame,
.dide-bottom-rail {
  display: none;
}

.dide-header {
  z-index: 6;
  height: 44px;
  min-height: 44px;
  grid-template-columns: minmax(202px, 1fr) auto minmax(238px, 1fr);
  padding: 5px 14px 7px 12px;
  background: transparent;
  border: 0;
  box-shadow: none;
  pointer-events: none;
}

.dide-brand,
.dide-frame-title,
.dide-status-cluster {
  position: relative;
  z-index: 1;
  pointer-events: auto;
}

.dide-brand {
  gap: 8px;
  color: var(--dide-skeuo-text);
  max-width: 236px;
}

.dide-mark {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 3px;
  background: linear-gradient(145deg, #30363b, #121619);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 2px 6px rgba(10, 13, 16, 0.16);
  clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px);
  font-family: var(--dide-font);
  font-size: 10px;
  font-weight: 680;
  letter-spacing: -0.04em;
}

.dide-wordmark {
  color: var(--dide-skeuo-text);
  font-family: var(--dide-display);
  font-size: 12px;
  font-weight: 640;
  letter-spacing: -0.035em;
}

.dide-project {
  color: rgba(246, 248, 248, 0.48);
  font-family: var(--dide-font);
  font-size: 7px;
  font-weight: 520;
  letter-spacing: 0.015em;
}

.dide-frame-title {
  color: var(--dide-skeuo-text);
  justify-content: center;
  gap: 7px;
  height: 34px;
  padding-top: 7px;
  font-size: 12px;
  font-weight: 590;
  letter-spacing: -0.03em;
}

.dide-frame-title strong {
  color: rgba(246, 248, 248, 0.48);
  font-family: var(--dide-font);
  font-size: 6px;
  font-weight: 620;
  letter-spacing: 0.12em;
}

.dide-status-cluster {
  justify-self: end;
  width: max-content;
  height: 28px;
  gap: 0;
  padding: 2px;
  background: var(--dide-skeuo-track);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    inset 0 -1px 0 rgba(0, 0, 0, 0.82),
    0 2px 5px rgba(9, 11, 13, 0.18);
}

.dide-status-pill,
.dide-feedback,
.dide-iconbtn {
  min-width: 26px;
  min-height: 24px;
  color: var(--dide-skeuo-text);
  background: var(--dide-skeuo-button);
  border: 0;
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-status-cluster > * + * {
  border-left: 1px solid var(--dide-skeuo-separator);
}

.dide-status-cluster > *:first-child { border-radius: 5px 0 0 5px; }
.dide-status-cluster > *:last-child { border-radius: 0 5px 5px 0; }

.dide-status-cluster .dide-dot {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 0 0 1px rgba(0, 0, 0, 0.64),
    0 0 8px rgba(94, 255, 178, 0.24);
}

.dide-status-cluster .dide-dot[data-ok="true"] {
  background: #7df2aa;
}

.dide-status-cluster .dide-dot[data-ok="false"] {
  background: #7d8288;
}

.dide-feedback {
  padding-inline: 8px;
  font-size: 7px;
  font-weight: 580;
  letter-spacing: 0.015em;
}

.dide-feedback:hover,
.dide-iconbtn:hover:not(:disabled) {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
}

.dide-iconbtn:disabled {
  color: rgba(246, 248, 248, 0.22);
  background: linear-gradient(180deg, #2c3034, #15181b);
}

.dide-context-panel {
  z-index: 7;
  top: 50px;
  right: 5px;
  bottom: 5px;
  width: var(--dide-studio-width);
  background: transparent;
  color: var(--dide-skeuo-text);
  border: 0;
  border-radius: 0;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  animation: dide-context-bay-enter 280ms var(--dide-chassis-ease) both;
}

.dide-context-panel::before {
  display: none;
}

@keyframes dide-context-bay-enter {
  from { opacity: 0; transform: translateX(18px); }
  to { opacity: 1; transform: translateX(0); }
}

.dide-context-head {
  gap: 8px;
  padding: 12px 12px 10px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(0, 0, 0, 0.08)),
    transparent;
  border-bottom: 0;
  box-shadow: none;
}

.dide-context-head > div > span {
  color: rgba(246, 248, 248, 0.42);
  font-size: 7px;
  font-weight: 560;
  letter-spacing: 0.12em;
}

.dide-context-head > div > strong {
  color: var(--dide-skeuo-text);
  font-family: var(--dide-display);
  font-size: 16px;
  font-weight: 570;
  letter-spacing: -0.035em;
}

.dide-view-switcher {
  padding: 3px;
  background: var(--dide-skeuo-track);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.13),
    inset 0 -1px 0 rgba(0, 0, 0, 0.84),
    0 2px 5px rgba(9, 11, 13, 0.16);
}

.dide-view-switcher button {
  min-height: 29px;
  color: var(--dide-skeuo-muted);
  background: var(--dide-skeuo-button);
  border: 0;
  border-left: 1px solid var(--dide-skeuo-separator);
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  font-size: 7px;
  font-weight: 580;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-view-switcher button:first-child { border-left: 0; border-radius: 5px 0 0 5px; }
.dide-view-switcher button:last-child { border-radius: 0 5px 5px 0; }
.dide-view-switcher button:hover { color: #fff; background: var(--dide-skeuo-button-hover); }
.dide-view-switcher button[data-active="true"] {
  color: #fff;
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.9),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-resize {
  z-index: 9;
  inset: 50px calc(5px + var(--dide-studio-width) - 5px) 5px auto;
}

.dide-body {
  padding: 13px 14px 22px;
}

.dide-view > .dide-section + .dide-section {
  padding-top: 13px;
  border-color: var(--dide-chassis-line-soft);
}

.dide-title {
  color: var(--dide-skeuo-text);
  font-family: var(--dide-display);
  font-size: 24px;
  font-weight: 560;
  letter-spacing: -0.045em;
}

.dide-copy {
  color: rgba(246, 248, 248, 0.62);
  font-size: 10.5px;
  line-height: 1.5;
}

.dide-label,
.dide-kicker,
.dide-field > span {
  color: rgba(246, 248, 248, 0.42);
  font-size: 7px;
  font-weight: 610;
  letter-spacing: 0.12em;
}

.dide-card,
.dide-metric,
.dide-action,
.dide-fixture,
.dide-library-card,
.dide-brief-hero,
.dide-evidence-strip,
.dide-token,
.dide-version,
.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture {
  color: var(--dide-skeuo-text);
  border-color: transparent;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.46),
    inset 0 -1px 0 rgba(17, 20, 24, 0.06);
}

.dide-input,
.dide-textarea,
.dide-select {
  color: rgba(246, 248, 248, 0.88);
  border-color: rgba(5, 7, 9, 0.72);
  border-radius: 6px;
  background: linear-gradient(180deg, rgba(10, 12, 14, 0.96), rgba(24, 27, 31, 0.94));
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 1px 0 rgba(255, 255, 255, 0.12);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-input::placeholder,
.dide-textarea::placeholder {
  color: rgba(246, 248, 248, 0.4);
}

.dide-viewport-switch {
  padding: 3px;
  background: var(--dide-skeuo-track);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.13),
    inset 0 -1px 0 rgba(0, 0, 0, 0.84),
    0 2px 5px rgba(9, 11, 13, 0.14);
}

.dide-viewport-switch button {
  color: var(--dide-skeuo-muted);
  background: var(--dide-skeuo-button);
  border: 0;
  border-left: 1px solid var(--dide-skeuo-separator);
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-viewport-switch button:first-child { border-left: 0; border-radius: 5px 0 0 5px; }
.dide-viewport-switch button:last-child { border-radius: 0 5px 5px 0; }
.dide-viewport-switch button:hover {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
}

.dide-viewport-switch button[data-active="true"] {
  color: #fff;
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.92),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost,
.dide-filter,
.dide-text-link,
.dide-version-preview > header button,
.dide-version-preview-actions button {
  color: var(--dide-skeuo-text);
  background: var(--dide-skeuo-button);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 6px;
  box-shadow: var(--dide-skeuo-shadow);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-btn:hover:not(:disabled),
.dide-btn-secondary:hover:not(:disabled),
.dide-btn-ghost:hover:not(:disabled),
.dide-filter:hover,
.dide-text-link:hover,
.dide-version-preview > header button:hover,
.dide-version-preview-actions button:hover {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
  border-color: rgba(5, 7, 9, 0.88);
}

.dide-filter[data-active="true"],
.dide-btn:active,
.dide-btn-secondary:active,
.dide-btn-ghost:active,
.dide-text-link:active {
  color: #fff;
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.92),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-btn:disabled,
.dide-btn-secondary:disabled,
.dide-btn-ghost:disabled {
  color: rgba(246, 248, 248, 0.24);
  background: linear-gradient(180deg, #2a2e32, #131619);
  border-color: rgba(5, 7, 9, 0.58);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    inset 0 -1px 0 rgba(0, 0, 0, 0.58);
}

.dide-tool-dock {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  bottom: 6px;
  z-index: 8;
  width: min(426px, calc(100vw - var(--dide-sidebar-space) - 28px));
  height: 48px;
  padding: 4px 8px;
  overflow: hidden;
  background: var(--dide-skeuo-track);
  border: 0;
  border-radius: 9px 9px 0 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    inset 0 -1px 0 rgba(0, 0, 0, 0.78),
    0 2px 6px rgba(9, 11, 13, 0.2);
  clip-path: none;
}

.dide-tool-dock::before,
.dide-tool-dock::after {
  display: none;
}

.dide-tool-dock button {
  min-width: 0;
  min-height: 40px;
  padding: 4px 7px;
  color: var(--dide-skeuo-muted);
  background: var(--dide-skeuo-button);
  border: 0;
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  font-size: 6px;
  font-weight: 560;
  letter-spacing: 0.01em;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-tool-dock button:first-child,
.dide-tool-dock button:last-child {
  border-radius: 0;
}

.dide-tool-dock button:first-child { border-radius: 6px 0 0 6px; }
.dide-tool-dock button:last-child { border-radius: 0 6px 6px 0; }
.dide-tool-dock button + button { border-left: 1px solid var(--dide-skeuo-separator); }

.dide-tool-dock button:hover,
.dide-tool-dock button[data-active="true"] {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
  box-shadow: var(--dide-skeuo-shadow);
  transform: none;
}

.dide-tool-dock button[data-active="true"] {
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.92),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-chat-tray {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  bottom: 54px;
  z-index: 8;
  width: min(246px, calc(100vw - var(--dide-sidebar-space) - 96px));
  max-height: 32px;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.28), transparent 42%),
    linear-gradient(
      145deg,
      var(--dide-chassis-metal-high) 0%,
      var(--dide-chassis-metal-mid) 46%,
      var(--dide-chassis-metal-low) 100%
  );
  color: var(--dide-skeuo-text);
  border: 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 2px 5px rgba(9, 11, 13, 0.16);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.dide-chat-tray[data-expanded="true"] {
  width: min(456px, calc(100vw - var(--dide-sidebar-space) - 52px));
  max-height: min(286px, calc(100vh - 124px));
}

.dide-chat-tray-head {
  min-height: 32px;
  padding: 4px 7px 4px 10px;
  background: rgba(24, 28, 32, 0.08);
  border: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
}

.dide-chat-tray[data-expanded="true"] .dide-chat-tray-head {
  border-bottom: 0;
}

.dide-chat-tray-head button {
  min-width: 24px;
  min-height: 24px;
  color: var(--dide-skeuo-text);
  background: var(--dide-skeuo-button);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 5px;
  box-shadow: var(--dide-skeuo-shadow);
  font-size: 6px;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-chat-tray-trigger {
  border-radius: 5px 2px 2px 5px;
}

.dide-chat-tray-head button:hover {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
}

.dide-chat-tray-log {
  padding: 0 12px 10px;
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.dide-thread-message {
  border-color: var(--dide-chassis-line-soft);
}

.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture,
.dide-frame-note {
  color: var(--dide-skeuo-text);
  background: rgba(255, 255, 255, 0.07);
  border-color: transparent;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    inset 0 -1px 0 rgba(0, 0, 0, 0.28);
}

.dide-peek-message > span,
.dide-latest-capture small,
.dide-empty-capture,
.dide-frame-note span,
.dide-meta {
  color: rgba(246, 248, 248, 0.46);
}

.dide-peek-message p,
.dide-latest-capture strong,
.dide-ledger-row strong {
  color: var(--dide-skeuo-text);
}

.dide-ledger-row {
  border-bottom-color: rgba(255, 255, 255, 0.07);
}

.dide-ledger-row span {
  color: rgba(246, 248, 248, 0.38);
}

.dide-latest-capture img {
  border-bottom-color: rgba(255, 255, 255, 0.08);
  filter: saturate(0.82) contrast(1.08) brightness(0.92);
}

.dide-frame-note {
  background: rgba(0, 0, 0, 0.32);
}

.dide-message-artifacts > span {
  background: rgba(255, 255, 255, 0.18);
  border-color: var(--dide-chassis-line-soft);
  clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
}

.dide-version-rail {
  position: fixed;
  top: 50%;
  left: 0;
  z-index: 10;
  width: 34px;
  display: grid;
  justify-items: start;
  gap: 6px;
  pointer-events: auto;
  transform: translateY(-50%);
  color: var(--dide-chassis-ink);
}

.dide-version-rail-caption {
  position: absolute;
  bottom: calc(100% + 9px);
  left: 7px;
  color: rgba(24, 28, 32, 0.42);
  font-size: 5.5px;
  font-weight: 620;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

.dide-version-ticks,
.dide-version-rail-empty > div {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.dide-version-tick {
  position: relative;
  width: 34px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 0 0 4px;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.dide-version-tick > span,
.dide-version-rail-empty i {
  width: calc(25px * var(--dide-tick-scale));
  height: 2px;
  display: block;
  background: rgba(24, 28, 32, 0.42);
  border-radius: 0 2px 2px 0;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.34);
  transform-origin: left center;
  transition: width 180ms var(--dide-chassis-ease), background 160ms ease, height 160ms ease;
}

.dide-version-tick[data-active="true"] > span,
.dide-version-tick[data-selected="true"] > span {
  height: 3px;
  background: var(--dide-chassis-ink);
}

.dide-version-tick[data-selected="true"]::after {
  content: "";
  position: absolute;
  left: 3px;
  width: 3px;
  height: 3px;
  background: #f4f5f5;
  border: 1px solid var(--dide-chassis-ink);
  border-radius: 50%;
}

.dide-version-rail-empty > div {
  padding-left: 4px;
}

.dide-version-rail-empty i {
  margin-block: 8px;
}

.dide-version-preview {
  position: absolute;
  top: 50%;
  left: 34px;
  width: 284px;
  overflow: hidden;
  color: var(--dide-chassis-ink);
  background:
    linear-gradient(145deg, rgba(250, 251, 251, 0.9), rgba(202, 207, 207, 0.84)),
    rgba(224, 227, 227, 0.94);
  border: 1px solid rgba(17, 20, 24, 0.3);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 16px 48px rgba(15, 18, 22, 0.18);
  clip-path: polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px);
  transform: translateY(-50%);
}

.dide-version-preview-media {
  position: relative;
  height: 136px;
  overflow: hidden;
  border-bottom: 1px solid var(--dide-chassis-line-soft);
  background: rgba(18, 22, 26, 0.08);
}

.dide-version-preview-media img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top;
}

.dide-version-preview-media > span {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 6px;
  color: #f4f5f5;
  background: rgba(20, 24, 28, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 5.5px;
  font-weight: 620;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.dide-version-preview > header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 11px 5px;
}

.dide-version-preview > header div {
  min-width: 0;
  display: grid;
  gap: 3px;
}

.dide-version-preview > header strong {
  overflow: hidden;
  font-family: var(--dide-display);
  font-size: 12px;
  font-weight: 590;
  letter-spacing: -0.03em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dide-version-preview > header time {
  color: rgba(24, 28, 32, 0.45);
  font: 6px/1.2 var(--dide-mono);
}

.dide-version-preview > header button {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  flex: none;
  padding: 0;
  color: rgba(24, 28, 32, 0.56);
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid var(--dide-chassis-line-soft);
  border-radius: 2px;
}

.dide-version-preview > p {
  margin: 0;
  padding: 0 11px 7px;
  color: rgba(24, 28, 32, 0.65);
  font-size: 8px;
  line-height: 1.4;
}

.dide-version-preview-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 0 11px 9px;
}

.dide-version-preview-facts span {
  padding: 3px 5px;
  color: rgba(24, 28, 32, 0.55);
  border: 1px solid var(--dide-chassis-line-soft);
  font-size: 5.5px;
  font-weight: 580;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dide-version-preview-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--dide-chassis-line-soft);
}

.dide-version-preview-actions button {
  min-height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 5px;
  color: rgba(24, 28, 32, 0.62);
  background: rgba(255, 255, 255, 0.08);
  border: 0;
  border-left: 1px solid var(--dide-chassis-line-soft);
  font-size: 6px;
  font-weight: 590;
}

.dide-version-preview-actions button:first-child {
  border-left: 0;
}

.dide-version-preview-actions button:hover {
  color: #f5f6f5;
  background: var(--dide-chassis-ink);
}

.dide-rail button:focus-visible,
.dide-rail input:focus-visible,
.dide-rail textarea:focus-visible,
.dide-rail select:focus-visible,
.dide-command button:focus-visible,
.dide-command input:focus-visible {
  outline: 2px solid #181c20;
  outline-offset: 2px;
}

@media (max-width: 1120px) {
  .dide-header {
    grid-template-columns: minmax(218px, 1fr) minmax(296px, auto);
  }

  .dide-frame-title,
  .dide-local-bay-title {
    display: none;
  }

  .dide-local-bay-nav {
    width: 262px;
  }

  .dide-local-bay-utility {
    width: 244px;
  }
}

@media (max-width: 900px) and (min-width: 761px) {
  .dide-header {
    grid-template-columns: minmax(190px, 1fr) auto;
    padding-inline: 12px;
  }

  .dide-brand-copy .dide-project {
    display: none;
  }

  .dide-status-cluster {
    gap: 0;
  }

  .dide-status-pill,
  .dide-feedback {
    width: 30px;
    padding-inline: 0;
    font-size: 0;
  }

  .dide-local-bay-nav {
    width: 238px;
  }

  .dide-local-bay-utility {
    width: 218px;
  }
}

@media (max-width: 760px) {
  .dide-header {
    height: 46px;
    min-height: 46px;
    grid-template-columns: minmax(128px, 1fr) auto;
    padding: 5px 9px 7px 10px;
  }

  .dide-brand-copy .dide-project,
  .dide-feedback,
  .dide-status-pill {
    display: none;
  }

  .dide-context-panel {
    top: 56px;
    right: 5px;
    bottom: 56px;
    left: 34px;
    width: auto;
    background: transparent;
  }

  .dide-resize {
    display: none;
  }

  .dide-tool-dock {
    left: 50%;
    width: calc(100vw - 12px);
    max-width: 426px;
  }

  .dide-tool-dock button {
    padding-inline: 3px;
  }

  .dide-chat-tray {
    left: 50%;
    width: min(246px, calc(100vw - 72px));
  }

  .dide-chat-tray[data-expanded="true"] {
    width: calc(100vw - 32px);
    max-height: min(286px, calc(100vh - 126px));
  }

  .dide-concave-corner {
    display: none;
  }

  .dide-local-bay-nav {
    width: 176px;
    height: 50px;
  }

  .dide-local-bay-title {
    display: none;
  }

  .dide-local-bay-utility {
    width: 154px;
    height: 42px;
  }

  .dide-local-bay-sidebar {
    top: 52px;
    width: calc(100vw - 30px);
    height: calc(100vh - 58px);
  }

  .dide-local-bay-dock {
    left: 50%;
    width: calc(100vw - 8px);
    height: 62px;
  }

  .dide-local-bay-conversation {
    left: 50%;
  }

  .dide-frame-chassis[data-chat-expanded="true"] .dide-local-bay-conversation {
    width: calc(100vw - 28px);
  }

  .dide-version-rail {
    top: 50px;
    left: 50%;
    width: auto;
    max-width: calc(100vw - 104px);
    display: flex;
    align-items: flex-start;
    transform: translateX(-50%);
  }

  .dide-version-rail-caption {
    display: none;
  }

  .dide-version-ticks,
  .dide-version-rail-empty > div {
    flex-direction: row;
  }

  .dide-version-tick {
    width: 30px;
    height: 34px;
    align-items: flex-start;
    justify-content: center;
    padding: 3px 0 0;
  }

  .dide-version-tick > span,
  .dide-version-rail-empty i {
    width: 2px;
    height: calc(25px * var(--dide-tick-scale));
    border-radius: 0 0 2px 2px;
    transform-origin: top center;
    transition: height 180ms var(--dide-chassis-ease), background 160ms ease, width 160ms ease;
  }

  .dide-version-tick[data-active="true"] > span,
  .dide-version-tick[data-selected="true"] > span {
    width: 3px;
    height: calc(25px * var(--dide-tick-scale));
  }

  .dide-version-tick[data-selected="true"]::after {
    top: 2px;
    left: auto;
  }

  .dide-version-rail-empty > div {
    padding: 0;
  }

  .dide-version-rail-empty i {
    margin: 3px 8px 0;
  }

  .dide-version-preview {
    position: fixed;
    top: 92px;
    right: 12px;
    left: 12px;
    width: auto;
    max-height: calc(100vh - 164px);
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dide-frame-bay,
  .dide-version-preview,
  .dide-version-tick > span {
    transition: none !important;
  }
}
`;
//# sourceMappingURL=studio-theme.css.js.map