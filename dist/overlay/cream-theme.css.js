// Cream theme for Design IDE: warm off-whites, soft buttons, hand-drawn borders.
// Inspired by reference designs with softer aesthetics and better spacing.
export const CREAM_WIDTH = 420;
const cream = {
    // Warm off-whites and creams
    bg: '#f8f6f3', // Warm off-white base
    surface: '#f2ede8', // Slightly warmer surface
    surface_raised: '#ebe5df', // Raised surface (slightly darker)
    surface_hover: '#e5ddd5', // Hover state
    border: '#d9cfc5', // Warm gray border
    border_strong: '#cec2b6', // Stronger border
    // Text hierarchy
    text: '#2a2520', // Dark brown/gray text
    text_secondary: '#6b6258', // Medium gray
    text_tertiary: '#9c8f82', // Light gray
    // Accents (warm colors)
    accent: '#7b5a4e', // Warm brown/rust
    accent_hover: '#8f6a5c',
    accent_active: '#6a4a3f',
    accent_muted: 'rgba(123, 90, 78, 0.08)',
    // Status colors (warm-adjusted)
    ok: '#6b8e6f', // Warm green
    warn: '#c89a60', // Warm amber
    error: '#c85a54', // Warm red
    info: '#5a7fb8', // Warm blue
    // Special - for drawing toolbar
    toolbar_bg: '#1a1815', // Dark for contrast
    toolbar_border: '#3a3530'
};
export const CREAM_CSS = `
:root {
  --dide-cream-bg: ${cream.bg};
  --dide-cream-surface: ${cream.surface};
  --dide-cream-surface-raised: ${cream.surface_raised};
  --dide-cream-surface-hover: ${cream.surface_hover};
  --dide-cream-border: ${cream.border};
  --dide-cream-border-strong: ${cream.border_strong};
  --dide-cream-text: ${cream.text};
  --dide-cream-text-secondary: ${cream.text_secondary};
  --dide-cream-text-tertiary: ${cream.text_tertiary};
  --dide-cream-accent: ${cream.accent};
  --dide-cream-accent-hover: ${cream.accent_hover};
  --dide-cream-accent-active: ${cream.accent_active};
  --dide-cream-accent-muted: ${cream.accent_muted};
  --dide-cream-ok: ${cream.ok};
  --dide-cream-warn: ${cream.warn};
  --dide-cream-error: ${cream.error};
  --dide-cream-info: ${cream.info};
  --dide-cream-toolbar-bg: ${cream.toolbar_bg};
  --dide-cream-toolbar-border: ${cream.toolbar_border};

  --dide-font: "InterVariable", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --dide-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;

  --dide-radius: 8px;
  --dide-radius-sm: 4px;
  --dide-radius-lg: 12px;
  --dide-radius-pill: 24px;

  --dide-space-1: 4px;
  --dide-space-2: 8px;
  --dide-space-3: 12px;
  --dide-space-4: 16px;
  --dide-space-6: 24px;
  --dide-space-8: 32px;

  --dide-duration-fast: 100ms;
  --dide-duration: 160ms;
  --dide-duration-slow: 240ms;
  --dide-ease: cubic-bezier(0.32, 0.72, 0, 1);
  --dide-ease-out: cubic-bezier(0, 0, 0.2, 1);

  --dide-shadow-sm: 0 1px 2px rgba(42, 37, 32, 0.04);
  --dide-shadow: 0 2px 8px rgba(42, 37, 32, 0.08);
  --dide-shadow-lg: 0 8px 24px rgba(42, 37, 32, 0.12);
}

html.dide-docked {
  margin-right: ${CREAM_WIDTH}px !important;
  transition: margin-right var(--dide-duration-slow) var(--dide-ease);
}

/* Root frame */
.dide-rail {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${CREAM_WIDTH}px;
  z-index: 2147483644;
  background: var(--dide-cream-bg);
  border-left: 1px solid var(--dide-cream-border);
  color: var(--dide-cream-text);
  font-family: var(--dide-font);
  font-size: 13px;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
  transform: translateX(0);
  transition: transform var(--dide-duration-slow) var(--dide-ease);
  -webkit-font-smoothing: antialiased;
}
.dide-rail.dide-hidden { transform: translateX(100%); }
.dide-rail * { box-sizing: border-box; }

/* Edge handle */
.dide-handle {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  z-index: 2147483644;
  background: var(--dide-cream-bg);
  border: 1px solid var(--dide-cream-border);
  border-right: none;
  border-radius: var(--dide-radius) 0 0 var(--dide-radius);
  padding: 12px 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dide-cream-text-secondary);
  cursor: pointer;
  writing-mode: vertical-rl;
  font-family: var(--dide-font);
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-handle:hover {
  color: var(--dide-cream-text);
  background: var(--dide-cream-surface);
  transform: translateY(-50%) translateX(-2px);
}

/* Header */
.dide-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dide-space-4);
  border-bottom: 1px solid var(--dide-cream-border);
  flex: none;
  gap: var(--dide-space-3);
}
.dide-wordmark {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.01em;
  display: flex;
  align-items: baseline;
  gap: 6px;
  color: var(--dide-cream-text);
}
.dide-wordmark small {
  font-weight: 450;
  color: var(--dide-cream-text-tertiary);
  font-size: 10px;
}
.dide-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
}
.dide-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 3px;
  vertical-align: 1px;
  animation: dide-pulse 2s ease-in-out infinite;
}
.dide-dot[data-ok="true"] { background: var(--dide-cream-ok); }
.dide-dot[data-ok="false"] { background: var(--dide-cream-error); animation: none; }

@keyframes dide-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }

.dide-iconbtn {
  background: transparent;
  border: none;
  color: var(--dide-cream-text-tertiary);
  cursor: pointer;
  font-size: 13px;
  padding: 2px 4px;
  border-radius: var(--dide-radius-sm);
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}
.dide-iconbtn:hover {
  color: var(--dide-cream-text);
  background: var(--dide-cream-surface);
}

/* Tabs */
.dide-tabs {
  display: flex;
  border-bottom: 1px solid var(--dide-cream-border);
  flex: none;
  padding: 0;
  gap: 0;
}
.dide-tab {
  flex: 1;
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--dide-cream-text-tertiary);
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.dide-tab:hover {
  color: var(--dide-cream-text-secondary);
  background: var(--dide-cream-surface-hover);
}
.dide-tab[data-active="true"] {
  color: var(--dide-cream-accent);
  border-bottom-color: var(--dide-cream-accent);
  background: var(--dide-cream-surface);
}

/* Body */
.dide-body {
  flex: 1;
  overflow-y: auto;
  padding: var(--dide-space-4);
  scroll-behavior: smooth;
}
.dide-body::-webkit-scrollbar { width: 6px; }
.dide-body::-webkit-scrollbar-thumb {
  background: var(--dide-cream-border);
  border-radius: 3px;
}
.dide-body::-webkit-scrollbar-track { background: transparent; }

/* Buttons - PILL SHAPED (soft, rounded) */
.dide-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--dide-space-2);
  padding: 11px 20px;
  background: var(--dide-cream-accent);
  color: #ffffff;
  border: none;
  border-radius: var(--dide-radius-pill);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--dide-font);
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
  position: relative;
  overflow: hidden;
  box-shadow: var(--dide-shadow-sm);
}
.dide-btn:hover:not(:disabled) {
  background: var(--dide-cream-accent-hover);
  box-shadow: var(--dide-shadow);
  transform: translateY(-1px);
}
.dide-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: var(--dide-shadow-sm);
}
.dide-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.dide-btn-secondary {
  background: var(--dide-cream-surface-raised);
  border: 1px solid var(--dide-cream-border-strong);
  color: var(--dide-cream-text);
  box-shadow: none;
}
.dide-btn-secondary:hover:not(:disabled) {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-border);
  box-shadow: var(--dide-shadow-sm);
}

.dide-btn-ghost {
  background: transparent;
  border: 1px solid var(--dide-cream-border);
  color: var(--dide-cream-text-secondary);
  box-shadow: none;
}
.dide-btn-ghost:hover:not(:disabled) {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-border-strong);
  color: var(--dide-cream-text);
}

.dide-btn-danger {
  background: var(--dide-cream-error);
  color: #ffffff;
}
.dide-btn-danger:hover:not(:disabled) {
  background: #d1635c;
}

.dide-btn-icon {
  padding: 8px 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--dide-radius);
  box-shadow: none;
}
.dide-btn-icon:hover {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-border);
}

/* Inputs */
.dide-input {
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  color: var(--dide-cream-text);
  font-size: 12px;
  font-family: var(--dide-font);
  outline: none;
  transition: border-color var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-input:focus {
  border-color: var(--dide-cream-accent);
  background: var(--dide-cream-surface-raised);
  box-shadow: 0 0 0 2px var(--dide-cream-accent-muted);
}
.dide-input::placeholder { color: var(--dide-cream-text-tertiary); }
.dide-input:disabled { opacity: 0.5; cursor: default; }

/* Typography */
.dide-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dide-cream-text-tertiary);
  margin-bottom: var(--dide-space-2);
  display: block;
}
.dide-mono { font-family: var(--dide-mono); font-size: 11px; }
.dide-muted { color: var(--dide-cream-text-secondary); }
.dide-faint { color: var(--dide-cream-text-tertiary); }

/* Cards */
.dide-card {
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  padding: 12px;
  margin-bottom: var(--dide-space-2);
  font-size: 12px;
  transition: background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-card:hover {
  background: var(--dide-cream-surface-raised);
  border-color: var(--dide-cream-border-strong);
  box-shadow: var(--dide-shadow-sm);
}

.dide-empty {
  color: var(--dide-cream-text-tertiary);
  font-size: 12px;
  text-align: center;
  padding: 48px 24px;
  line-height: 1.6;
}

/* Scores */
.dide-scores { display: flex; gap: var(--dide-space-6); margin-bottom: var(--dide-space-4); }
.dide-score-value {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--dide-cream-text);
}
.dide-score-label {
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
  margin-top: var(--dide-space-1);
}

/* Violations */
.dide-violation {
  border-left: 2px solid var(--dide-cream-border-strong);
  padding-left: var(--dide-space-3);
  padding-top: var(--dide-space-2);
  padding-bottom: var(--dide-space-2);
}
.dide-violation[data-severity="error"] { border-left-color: var(--dide-cream-error); }
.dide-violation[data-severity="warning"] { border-left-color: var(--dide-cream-warn); }
.dide-violation[data-severity="info"] { border-left-color: var(--dide-cream-info); }
.dide-violation-kind {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 3px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.dide-violation-suggestion {
  color: var(--dide-cream-accent);
  margin-top: 4px;
  font-size: 11px;
}

/* Chat */
.dide-msg {
  padding: 10px 12px;
  border-radius: var(--dide-radius);
  margin-bottom: var(--dide-space-2);
  font-size: 12px;
  white-space: pre-wrap;
  word-break: break-word;
  border: 1px solid transparent;
  animation: dide-slideIn var(--dide-duration) var(--dide-ease-out);
}
.dide-msg[data-role="user"] {
  background: var(--dide-cream-accent-muted);
  border-color: var(--dide-cream-accent);
}
.dide-msg[data-role="assistant"] {
  background: var(--dide-cream-surface);
  border-color: var(--dide-cream-border);
}
.dide-msg[data-role="system"] {
  background: rgba(200, 90, 84, 0.08);
  border-color: var(--dide-cream-error);
  color: var(--dide-cream-error);
  font-size: 11px;
}

.dide-thinking {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--dide-cream-accent);
  font-size: 11px;
  padding: 2px 0 8px;
}
.dide-thinking::before {
  content: "";
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--dide-cream-accent);
  border-top-color: transparent;
  border-radius: 50%;
  animation: dide-spin 0.7s linear infinite;
}
@keyframes dide-spin { to { transform: rotate(360deg); } }

.dide-checkbox {
  display: flex;
  gap: 7px;
  align-items: center;
  font-size: 11px;
  color: var(--dide-cream-text-tertiary);
  margin: var(--dide-space-2) 0;
  cursor: pointer;
  user-select: none;
}
.dide-checkbox input {
  accent-color: var(--dide-cream-accent);
  margin: 0;
  cursor: pointer;
}

/* Versions */
.dide-version {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px;
  border-radius: var(--dide-radius);
  margin-bottom: 6px;
  cursor: pointer;
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  transition: background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
}
.dide-version:hover {
  background: var(--dide-cream-surface-raised);
  border-color: var(--dide-cream-border-strong);
  box-shadow: var(--dide-shadow-sm);
}
.dide-version[data-selected="true"] {
  background: var(--dide-cream-accent-muted);
  border-color: var(--dide-cream-accent);
  box-shadow: 0 0 0 2px var(--dide-cream-accent-muted);
}
.dide-version img {
  width: 76px;
  height: 46px;
  object-fit: cover;
  object-position: top;
  border-radius: var(--dide-radius-sm);
  border: 1px solid var(--dide-cream-border);
}

.dide-compare {
  display: flex;
  gap: var(--dide-space-2);
  margin-bottom: var(--dide-space-4);
}
.dide-compare img {
  width: 100%;
  border-radius: var(--dide-radius);
  border: 1px solid var(--dide-cream-border-strong);
  display: block;
}

/* Draw toolbar - DARK with hand-drawn feel */
.dide-draw-toolbar {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483646;
  background: var(--dide-cream-toolbar-bg);
  border: 2px solid var(--dide-cream-toolbar-border);
  border-radius: 16px;
  padding: var(--dide-space-3);
  display: flex;
  gap: var(--dide-space-2);
  align-items: center;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
  font-family: var(--dide-font);
  color: #ffffff;
  animation: dide-slideUp var(--dide-duration-slow) var(--dide-ease-out);
}

@keyframes dide-slideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes dide-slideUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

.dide-swatch {
  width: 18px;
  height: 18px;
  border-radius: 9px;
  cursor: pointer;
  border: 2px solid transparent;
  padding: 0;
  transition: border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-swatch:hover {
  transform: scale(1.15);
}
.dide-swatch[data-selected="true"] {
  border-color: #ffffff;
  box-shadow: 0 0 0 2px var(--dide-cream-toolbar-bg);
}

/* Commands */
.dide-commands {
  display: flex;
  flex-direction: column;
  gap: var(--dide-space-2);
}
.dide-cmd {
  display: flex;
  align-items: center;
  gap: var(--dide-space-3);
  padding: var(--dide-space-3) var(--dide-space-4);
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  cursor: pointer;
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
}
.dide-cmd:hover {
  background: var(--dide-cream-surface-raised);
  border-color: var(--dide-cream-accent);
  transform: translateX(-2px);
  box-shadow: var(--dide-shadow-sm);
}
.dide-cmd-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dide-cream-accent);
  font-size: 14px;
  flex: none;
}
.dide-cmd-text {
  flex: 1;
  min-width: 0;
}
.dide-cmd-name {
  font-weight: 600;
  font-size: 12px;
  margin-bottom: 2px;
  color: var(--dide-cream-text);
}
.dide-cmd-desc {
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  html.dide-docked,
  .dide-rail,
  .dide-handle,
  .dide-btn,
  .dide-swatch,
  .dide-msg,
  .dide-draw-toolbar,
  .dide-cmd {
    transition: none;
    animation: none;
  }
  .dide-dot { animation: none; }
  .dide-thinking::before { animation: none; }
}
`;
//# sourceMappingURL=cream-theme.css.js.map