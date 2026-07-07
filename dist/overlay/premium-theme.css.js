// Premium Design IDE theme: OKLCH palette, 1px borders, smooth animations,
// icon-first components, elevated typographic hierarchy, glass/depth effects.
export const PREMIUM_WIDTH = 420;
const oklch = {
    // Neutrals (Deep black base, light grays)
    bg: 'oklch(7% 0.008 264)', // #0a0a0d
    surface: 'oklch(10% 0.01 264)', // #111117
    surface_raised: 'oklch(13% 0.01 264)', // #1a1a22
    surface_hover: 'oklch(16% 0.01 264)', // #252530
    border: 'oklch(25% 0.008 264)', // #3f3f4a
    border_strong: 'oklch(35% 0.01 264)', // #575763
    // Text hierarchy
    text: 'oklch(92% 0.007 264)', // #ebebf0
    text_secondary: 'oklch(75% 0.01 264)', // #a8a8b5
    text_tertiary: 'oklch(55% 0.008 264)', // #6f6f7d
    // Accent (Violet-blue)
    accent: 'oklch(60% 0.15 268)', // #7c5eff
    accent_hover: 'oklch(65% 0.16 268)',
    accent_active: 'oklch(50% 0.14 268)',
    accent_muted: 'oklch(22% 0.04 268)', // tint
    // Status
    ok: 'oklch(65% 0.16 142)', // #2dd48f
    warn: 'oklch(70% 0.18 54)', // #f5a623
    error: 'oklch(60% 0.18 25)', // #ff4757
    info: 'oklch(65% 0.15 258)', // #5b9bff
    // Glass / Depth
    glass_dark: 'rgba(10, 10, 13, 0.6)',
    glass_light: 'rgba(235, 235, 240, 0.05)'
};
export const PREMIUM_CSS = `
:root {
  --dide-oklch-bg: ${oklch.bg};
  --dide-oklch-surface: ${oklch.surface};
  --dide-oklch-surface-raised: ${oklch.surface_raised};
  --dide-oklch-surface-hover: ${oklch.surface_hover};
  --dide-oklch-border: ${oklch.border};
  --dide-oklch-border-strong: ${oklch.border_strong};
  --dide-oklch-text: ${oklch.text};
  --dide-oklch-text-secondary: ${oklch.text_secondary};
  --dide-oklch-text-tertiary: ${oklch.text_tertiary};
  --dide-oklch-accent: ${oklch.accent};
  --dide-oklch-accent-hover: ${oklch.accent_hover};
  --dide-oklch-accent-active: ${oklch.accent_active};
  --dide-oklch-accent-muted: ${oklch.accent_muted};
  --dide-oklch-ok: ${oklch.ok};
  --dide-oklch-warn: ${oklch.warn};
  --dide-oklch-error: ${oklch.error};
  --dide-oklch-info: ${oklch.info};
  --dide-oklch-glass-dark: ${oklch.glass_dark};
  --dide-oklch-glass-light: ${oklch.glass_light};

  --dide-font: "InterVariable", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --dide-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;

  --dide-radius: 6px;
  --dide-radius-sm: 3px;
  --dide-radius-lg: 8px;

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
  --dide-ease-in: cubic-bezier(0.4, 0, 1, 1);
  --dide-ease-out: cubic-bezier(0, 0, 0.2, 1);

  --dide-shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.2);
  --dide-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  --dide-shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.35);
  --dide-shadow-xl: 0 20px 48px rgba(0, 0, 0, 0.4);
}

html.dide-docked {
  margin-right: ${PREMIUM_WIDTH}px !important;
  transition: margin-right var(--dide-duration-slow) var(--dide-ease);
}

/* Root frame */
.dide-rail {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${PREMIUM_WIDTH}px;
  z-index: 2147483644;
  background: var(--dide-oklch-bg);
  border-left: 1px solid var(--dide-oklch-border);
  color: var(--dide-oklch-text);
  font-family: var(--dide-font);
  font-size: 13px;
  line-height: 1.45;
  display: flex;
  flex-direction: column;
  transform: translateX(0);
  transition: transform var(--dide-duration-slow) var(--dide-ease);
  -webkit-font-smoothing: antialiased;
  backdrop-filter: blur(4px);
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
  background: var(--dide-oklch-bg);
  border: 1px solid var(--dide-oklch-border);
  border-right: none;
  border-radius: var(--dide-radius) 0 0 var(--dide-radius);
  padding: 12px 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dide-oklch-text-tertiary);
  cursor: pointer;
  writing-mode: vertical-rl;
  font-family: var(--dide-font);
  transition: color var(--dide-duration) var(--dide-ease),
              transform var(--dide-duration) var(--dide-ease),
              background var(--dide-duration) var(--dide-ease);
}
.dide-handle:hover {
  color: var(--dide-oklch-text);
  background: var(--dide-oklch-surface);
  transform: translateY(-50%) translateX(-2px);
}
.dide-handle:active {
  transform: translateY(-50%) translateX(-1px);
}

/* Header */
.dide-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dide-space-4);
  border-bottom: 1px solid var(--dide-oklch-border);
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
}
.dide-wordmark small {
  font-weight: 450;
  color: var(--dide-oklch-text-tertiary);
  font-size: 10px;
}
.dide-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: var(--dide-oklch-text-tertiary);
}
.dide-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 3px;
  vertical-align: 1px;
  animation: dide-pulse 2s ease-in-out infinite;
}
.dide-dot[data-ok="true"] { background: var(--dide-oklch-ok); }
.dide-dot[data-ok="false"] { background: var(--dide-oklch-error); animation: none; }

@keyframes dide-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.dide-iconbtn {
  background: transparent;
  border: none;
  color: var(--dide-oklch-text-tertiary);
  cursor: pointer;
  font-size: 13px;
  padding: 2px 4px;
  border-radius: var(--dide-radius-sm);
  transition: color var(--dide-duration) var(--dide-ease),
              background var(--dide-duration) var(--dide-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}
.dide-iconbtn:hover {
  color: var(--dide-oklch-text);
  background: var(--dide-oklch-surface-hover);
}
.dide-iconbtn:active {
  background: var(--dide-oklch-border);
}

/* Tabs */
.dide-tabs {
  display: flex;
  border-bottom: 1px solid var(--dide-oklch-border);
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
  color: var(--dide-oklch-text-tertiary);
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: color var(--dide-duration) var(--dide-ease),
              border-color var(--dide-duration) var(--dide-ease),
              background var(--dide-duration) var(--dide-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.dide-tab:hover {
  color: var(--dide-oklch-text-secondary);
  background: var(--dide-oklch-surface-hover);
}
.dide-tab[data-active="true"] {
  color: var(--dide-oklch-accent);
  border-bottom-color: var(--dide-oklch-accent);
  background: var(--dide-oklch-surface);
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
  background: var(--dide-oklch-border);
  border-radius: 3px;
}
.dide-body::-webkit-scrollbar-track { background: transparent; }

/* Buttons */
.dide-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--dide-space-2);
  padding: 10px 14px;
  background: var(--dide-oklch-accent);
  color: #0a0a0d;
  border: 1px solid var(--dide-oklch-accent);
  border-radius: var(--dide-radius);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--dide-font);
  transition: background var(--dide-duration) var(--dide-ease),
              border-color var(--dide-duration) var(--dide-ease),
              transform var(--dide-duration) var(--dide-ease),
              box-shadow var(--dide-duration) var(--dide-ease);
  position: relative;
  overflow: hidden;
}
.dide-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%);
  opacity: 0;
  transition: opacity var(--dide-duration) var(--dide-ease);
}
.dide-btn:hover:not(:disabled) {
  background: var(--dide-oklch-accent-hover);
  border-color: var(--dide-oklch-accent-hover);
  box-shadow: 0 0 0 3px rgba(124, 94, 255, 0.1);
}
.dide-btn:active:not(:disabled) {
  transform: scale(0.98);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}
.dide-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.dide-btn-secondary {
  background: var(--dide-oklch-surface-raised);
  border: 1px solid var(--dide-oklch-border-strong);
  color: var(--dide-oklch-text);
  transition: background var(--dide-duration) var(--dide-ease),
              border-color var(--dide-duration) var(--dide-ease),
              color var(--dide-duration) var(--dide-ease);
}
.dide-btn-secondary:hover:not(:disabled) {
  background: var(--dide-oklch-surface-hover);
  border-color: var(--dide-oklch-border);
  color: var(--dide-oklch-text);
}

.dide-btn-ghost {
  background: transparent;
  border: 1px solid var(--dide-oklch-border);
  color: var(--dide-oklch-text-secondary);
}
.dide-btn-ghost:hover:not(:disabled) {
  background: var(--dide-oklch-surface-hover);
  border-color: var(--dide-oklch-border-strong);
  color: var(--dide-oklch-text);
}

.dide-btn-danger {
  color: var(--dide-oklch-error);
  border-color: var(--dide-oklch-error);
  background: rgba(255, 71, 87, 0.08);
}
.dide-btn-danger:hover:not(:disabled) {
  background: rgba(255, 71, 87, 0.15);
  border-color: var(--dide-oklch-error);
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
}
.dide-btn-icon:hover {
  background: var(--dide-oklch-surface-hover);
  border-color: var(--dide-oklch-border);
}

/* Inputs */
.dide-input {
  flex: 1;
  min-width: 0;
  padding: 9px 11px;
  background: var(--dide-oklch-surface);
  border: 1px solid var(--dide-oklch-border);
  border-radius: var(--dide-radius);
  color: var(--dide-oklch-text);
  font-size: 12px;
  font-family: var(--dide-font);
  outline: none;
  transition: border-color var(--dide-duration) var(--dide-ease),
              background var(--dide-duration) var(--dide-ease),
              box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-input:focus {
  border-color: var(--dide-oklch-accent);
  background: var(--dide-oklch-surface-raised);
  box-shadow: 0 0 0 3px var(--dide-oklch-accent-muted);
}
.dide-input::placeholder { color: var(--dide-oklch-text-tertiary); }
.dide-input:disabled { opacity: 0.5; cursor: default; }

/* Typography */
.dide-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dide-oklch-text-tertiary);
  margin-bottom: var(--dide-space-2);
  display: block;
}
.dide-mono { font-family: var(--dide-mono); font-size: 11px; }
.dide-muted { color: var(--dide-oklch-text-secondary); }
.dide-faint { color: var(--dide-oklch-text-tertiary); }

/* Cards */
.dide-card {
  background: var(--dide-oklch-surface);
  border: 1px solid var(--dide-oklch-border);
  border-radius: var(--dide-radius);
  padding: 10px 12px;
  margin-bottom: var(--dide-space-2);
  font-size: 12px;
  transition: background var(--dide-duration) var(--dide-ease),
              border-color var(--dide-duration) var(--dide-ease),
              transform var(--dide-duration) var(--dide-ease);
}
.dide-card:hover {
  background: var(--dide-oklch-surface-raised);
  border-color: var(--dide-oklch-border-strong);
}

.dide-empty {
  color: var(--dide-oklch-text-tertiary);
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
}
.dide-score-label {
  font-size: 10px;
  color: var(--dide-oklch-text-tertiary);
  margin-top: var(--dide-space-1);
}

/* Violations */
.dide-violation {
  border-left: 2px solid var(--dide-oklch-border-strong);
  padding-left: var(--dide-space-3);
  padding-top: var(--dide-space-2);
  padding-bottom: var(--dide-space-2);
}
.dide-violation[data-severity="error"] { border-left-color: var(--dide-oklch-error); }
.dide-violation[data-severity="warning"] { border-left-color: var(--dide-oklch-warn); }
.dide-violation[data-severity="info"] { border-left-color: var(--dide-oklch-info); }
.dide-violation-kind {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 3px;
}
.dide-violation-suggestion {
  color: var(--dide-oklch-accent);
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
  background: var(--dide-oklch-accent-muted);
  border-color: rgba(124, 94, 255, 0.3);
}
.dide-msg[data-role="assistant"] {
  background: var(--dide-oklch-surface);
  border-color: var(--dide-oklch-border);
}
.dide-msg[data-role="system"] {
  background: rgba(255, 71, 87, 0.08);
  border-color: var(--dide-oklch-error);
  color: var(--dide-oklch-error);
  font-size: 11px;
}

.dide-thinking {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--dide-oklch-accent);
  font-size: 11px;
  padding: 2px 0 8px;
}
.dide-thinking::before {
  content: "";
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--dide-oklch-accent);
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
  color: var(--dide-oklch-text-tertiary);
  margin: var(--dide-space-2) 0;
  cursor: pointer;
  user-select: none;
}
.dide-checkbox input {
  accent-color: var(--dide-oklch-accent);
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
  background: var(--dide-oklch-surface);
  border: 1px solid var(--dide-oklch-border);
  transition: all var(--dide-duration) var(--dide-ease);
}
.dide-version:hover {
  background: var(--dide-oklch-surface-raised);
  border-color: var(--dide-oklch-border-strong);
}
.dide-version[data-selected="true"] {
  background: var(--dide-oklch-accent-muted);
  border-color: var(--dide-oklch-accent);
  box-shadow: 0 0 0 2px var(--dide-oklch-accent-muted);
}
.dide-version img {
  width: 76px;
  height: 46px;
  object-fit: cover;
  object-position: top;
  border-radius: var(--dide-radius-sm);
  border: 1px solid var(--dide-oklch-border);
}

.dide-compare {
  display: flex;
  gap: var(--dide-space-2);
  margin-bottom: var(--dide-space-4);
}
.dide-compare img {
  width: 100%;
  border-radius: var(--dide-radius);
  border: 1px solid var(--dide-oklch-border-strong);
  display: block;
}

/* Draw toolbar */
.dide-draw-toolbar {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483646;
  background: var(--dide-oklch-bg);
  border: 1px solid var(--dide-oklch-border);
  border-radius: var(--dide-radius-lg);
  padding: var(--dide-space-3);
  display: flex;
  gap: var(--dide-space-2);
  align-items: center;
  box-shadow: var(--dide-shadow-lg);
  backdrop-filter: blur(8px);
  font-family: var(--dide-font);
  color: var(--dide-oklch-text);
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
  transition: transform var(--dide-duration) var(--dide-ease),
              border-color var(--dide-duration) var(--dide-ease);
}
.dide-swatch:hover {
  transform: scale(1.15);
}
.dide-swatch[data-selected="true"] {
  border-color: var(--dide-oklch-text);
  box-shadow: 0 0 0 2px var(--dide-oklch-bg);
}

/* Commands palette */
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
  background: var(--dide-oklch-surface);
  border: 1px solid var(--dide-oklch-border);
  border-radius: var(--dide-radius);
  cursor: pointer;
  transition: all var(--dide-duration) var(--dide-ease);
}
.dide-cmd:hover {
  background: var(--dide-oklch-surface-raised);
  border-color: var(--dide-oklch-accent);
  transform: translateX(-2px);
}
.dide-cmd-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dide-oklch-accent);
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
}
.dide-cmd-desc {
  font-size: 10px;
  color: var(--dide-oklch-text-tertiary);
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
//# sourceMappingURL=premium-theme.css.js.map