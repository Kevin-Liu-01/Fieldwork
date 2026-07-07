// Design IDE overlay stylesheet. Injected once as a <style> tag.
// Tokens live as CSS variables (--dide-*); components consume variables only.
export const PANEL_WIDTH = 380;
export const PANEL_CSS = `
:root {
  --dide-bg: #0a0a0a;
  --dide-surface: #111113;
  --dide-surface-raised: #17171a;
  --dide-border: rgba(255, 255, 255, 0.08);
  --dide-border-strong: rgba(255, 255, 255, 0.14);
  --dide-text: #ededf0;
  --dide-text-secondary: #9b9ba4;
  --dide-text-tertiary: #62626b;
  --dide-accent: #7c86ff;
  --dide-accent-muted: rgba(124, 134, 255, 0.14);
  --dide-ok: #3dd68c;
  --dide-warn: #f5a623;
  --dide-error: #ff5c5c;
  --dide-info: #64b4ff;
  --dide-radius: 6px;
  --dide-radius-sm: 4px;
  --dide-font: "InterVariable", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --dide-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;
  --dide-space-1: 4px;
  --dide-space-2: 8px;
  --dide-space-3: 12px;
  --dide-space-4: 16px;
  --dide-space-6: 24px;
  --dide-duration: 160ms;
  --dide-ease: cubic-bezier(0.32, 0.72, 0, 1);
}

html.dide-docked {
  margin-right: ${PANEL_WIDTH}px !important;
  transition: margin-right 240ms var(--dide-ease);
}

.dide-rail {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${PANEL_WIDTH}px;
  z-index: 2147483644;
  background: var(--dide-bg);
  border-left: 1px solid var(--dide-border);
  color: var(--dide-text);
  font-family: var(--dide-font);
  font-size: 13px;
  line-height: 1.45;
  display: flex;
  flex-direction: column;
  transform: translateX(0);
  transition: transform 240ms var(--dide-ease);
  -webkit-font-smoothing: antialiased;
}
.dide-rail.dide-hidden { transform: translateX(100%); }

.dide-rail *, .dide-rail *::before, .dide-rail *::after { box-sizing: border-box; }
.dide-rail button { font-family: var(--dide-font); }

/* Edge handle (closed state) */
.dide-handle {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  z-index: 2147483644;
  writing-mode: vertical-rl;
  background: var(--dide-bg);
  color: var(--dide-text-secondary);
  border: 1px solid var(--dide-border);
  border-right: none;
  border-radius: var(--dide-radius) 0 0 var(--dide-radius);
  padding: 12px 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  cursor: pointer;
  font-family: var(--dide-font);
  transition: color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
}
.dide-handle:hover { color: var(--dide-text); transform: translateY(-50%) translateX(-1px); }

/* Header */
.dide-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dide-space-3) var(--dide-space-4);
  border-bottom: 1px solid var(--dide-border);
  flex: none;
}
.dide-wordmark { font-size: 12px; font-weight: 650; letter-spacing: 0.01em; display: flex; align-items: baseline; gap: 8px; }
.dide-wordmark small { font-weight: 450; color: var(--dide-text-tertiary); font-size: 11px; }
.dide-status { display: flex; align-items: center; gap: 10px; font-size: 10.5px; color: var(--dide-text-tertiary); }
.dide-dot { display: inline-block; width: 6px; height: 6px; border-radius: 3px; margin-right: 5px; vertical-align: 1px; }

.dide-iconbtn {
  background: none;
  border: none;
  color: var(--dide-text-tertiary);
  cursor: pointer;
  font-size: 13px;
  padding: 2px 4px;
  border-radius: var(--dide-radius-sm);
  transition: color var(--dide-duration) var(--dide-ease);
}
.dide-iconbtn:hover { color: var(--dide-text); }

/* Tabs */
.dide-tabs { display: flex; border-bottom: 1px solid var(--dide-border); flex: none; padding: 0 var(--dide-space-2); }
.dide-tab {
  padding: 9px 12px;
  background: none;
  border: none;
  border-bottom: 1.5px solid transparent;
  margin-bottom: -1px;
  color: var(--dide-text-tertiary);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: color var(--dide-duration) var(--dide-ease);
}
.dide-tab:hover { color: var(--dide-text-secondary); }
.dide-tab[data-active="true"] { color: var(--dide-text); border-bottom-color: var(--dide-accent); font-weight: 600; }

/* Body */
.dide-body { flex: 1; overflow-y: auto; padding: var(--dide-space-4); }
.dide-body::-webkit-scrollbar { width: 8px; }
.dide-body::-webkit-scrollbar-thumb { background: var(--dide-border-strong); border-radius: 4px; }
.dide-body::-webkit-scrollbar-track { background: transparent; }

/* Controls */
.dide-btn {
  padding: 7px 12px;
  background: var(--dide-accent);
  color: #0a0a14;
  border: none;
  border-radius: var(--dide-radius);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: opacity var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
}
.dide-btn:hover:not(:disabled) { opacity: 0.9; }
.dide-btn:active:not(:disabled) { transform: scale(0.985); }
.dide-btn:disabled { opacity: 0.45; cursor: default; }

.dide-btn-ghost {
  padding: 7px 12px;
  background: transparent;
  color: var(--dide-text-secondary);
  border: 1px solid var(--dide-border-strong);
  border-radius: var(--dide-radius);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease);
}
.dide-btn-ghost:hover { color: var(--dide-text); border-color: rgba(255,255,255,0.24); }

.dide-btn-danger { color: var(--dide-error); border-color: rgba(255, 92, 92, 0.35); }
.dide-btn-danger:hover { color: var(--dide-error); border-color: rgba(255, 92, 92, 0.6); }

.dide-input {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  background: var(--dide-surface);
  border: 1px solid var(--dide-border);
  border-radius: var(--dide-radius);
  color: var(--dide-text);
  font-size: 12.5px;
  font-family: var(--dide-font);
  outline: none;
  transition: border-color var(--dide-duration) var(--dide-ease);
}
.dide-input:focus { border-color: var(--dide-accent); }
.dide-input::placeholder { color: var(--dide-text-tertiary); }
.dide-input:disabled { opacity: 0.5; }

/* Typography helpers */
.dide-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--dide-text-tertiary);
  margin-bottom: var(--dide-space-2);
}
.dide-mono { font-family: var(--dide-mono); }
.dide-num { font-variant-numeric: tabular-nums; }
.dide-muted { color: var(--dide-text-secondary); }
.dide-faint { color: var(--dide-text-tertiary); }

/* Cards / rows */
.dide-card {
  background: var(--dide-surface);
  border: 1px solid var(--dide-border);
  border-radius: var(--dide-radius);
  padding: 10px 12px;
  margin-bottom: var(--dide-space-2);
  font-size: 12px;
}

.dide-empty {
  color: var(--dide-text-tertiary);
  font-size: 12px;
  text-align: center;
  padding: 48px 24px;
  line-height: 1.6;
}

/* Score block */
.dide-scores { display: flex; gap: var(--dide-space-6); margin-bottom: var(--dide-space-3); }
.dide-score-value { font-size: 26px; font-weight: 650; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.dide-score-label { font-size: 10.5px; color: var(--dide-text-tertiary); margin-top: -2px; }

/* Violations */
.dide-violation { border-left: 2px solid var(--dide-border-strong); }
.dide-violation[data-severity="error"] { border-left-color: var(--dide-error); }
.dide-violation[data-severity="warning"] { border-left-color: var(--dide-warn); }
.dide-violation[data-severity="info"] { border-left-color: var(--dide-info); }
.dide-violation-kind { font-size: 10px; font-weight: 650; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 3px; }
.dide-violation-suggestion { color: var(--dide-accent); margin-top: 4px; font-size: 11.5px; }

/* Chat */
.dide-msg { padding: 8px 11px; border-radius: var(--dide-radius); margin-bottom: var(--dide-space-2); font-size: 12.5px; white-space: pre-wrap; word-break: break-word; }
.dide-msg[data-role="user"] { background: var(--dide-accent-muted); border: 1px solid rgba(124, 134, 255, 0.25); }
.dide-msg[data-role="assistant"] { background: var(--dide-surface); border: 1px solid var(--dide-border); }
.dide-msg[data-role="system"] { background: rgba(255, 92, 92, 0.08); border: 1px solid rgba(255, 92, 92, 0.25); color: var(--dide-error); font-size: 11.5px; }

.dide-thinking { display: inline-flex; align-items: center; gap: 7px; color: var(--dide-accent); font-size: 11.5px; padding: 2px 0 8px; }
.dide-thinking::before {
  content: "";
  width: 10px; height: 10px;
  border: 1.5px solid var(--dide-accent);
  border-top-color: transparent;
  border-radius: 50%;
  animation: dide-spin 0.7s linear infinite;
}
@keyframes dide-spin { to { transform: rotate(360deg); } }

.dide-checkbox { display: flex; gap: 7px; align-items: center; font-size: 11px; color: var(--dide-text-tertiary); margin: var(--dide-space-2) 0; cursor: pointer; user-select: none; }
.dide-checkbox input { accent-color: var(--dide-accent); margin: 0; }

/* Versions */
.dide-version {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 6px;
  border-radius: var(--dide-radius);
  margin-bottom: 6px;
  cursor: pointer;
  background: var(--dide-surface);
  border: 1px solid var(--dide-border);
  transition: border-color var(--dide-duration) var(--dide-ease);
}
.dide-version:hover { border-color: var(--dide-border-strong); }
.dide-version[data-selected="true"] { border-color: var(--dide-accent); background: var(--dide-accent-muted); }
.dide-version img { width: 76px; height: 46px; object-fit: cover; object-position: top; border-radius: var(--dide-radius-sm); border: 1px solid var(--dide-border); }

.dide-compare { display: flex; gap: var(--dide-space-2); margin-bottom: var(--dide-space-3); }
.dide-compare img { width: 100%; border-radius: var(--dide-radius-sm); border: 1px solid var(--dide-border-strong); display: block; }

/* Draw toolbar */
.dide-draw-toolbar {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483646;
  background: var(--dide-bg);
  border: 1px solid var(--dide-border-strong);
  border-radius: 8px;
  padding: 10px;
  display: flex;
  gap: 8px;
  align-items: center;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  font-family: var(--dide-font);
  color: var(--dide-text);
}
.dide-swatch { width: 18px; height: 18px; border-radius: 9px; cursor: pointer; border: 2px solid transparent; padding: 0; transition: transform var(--dide-duration) var(--dide-ease); }
.dide-swatch:hover { transform: scale(1.12); }
.dide-swatch[data-selected="true"] { border-color: var(--dide-text); }

@media (prefers-reduced-motion: reduce) {
  html.dide-docked, .dide-rail, .dide-handle, .dide-btn, .dide-swatch { transition: none; }
  .dide-thinking::before { animation: none; }
}
`;
//# sourceMappingURL=panel.css.js.map