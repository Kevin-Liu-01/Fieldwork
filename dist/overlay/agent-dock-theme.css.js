export const AGENT_DOCK_CSS = `
/* Fieldwork is one local workspace dock. The page remains the canvas. */
:root {
  --fw-width: 408px;
  --fw-bg: #f7f6f2;
  --fw-surface: #ffffff;
  --fw-soft: #eceae4;
  --fw-line: #dedbd3;
  --fw-line-strong: #c9c5bc;
  --fw-ink: #1c1c1a;
  --fw-muted: #77736c;
  --fw-faint: #9c988f;
  --fw-accent: #ff643f;
  --fw-green: #20865a;
  --fw-font: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

html.dide-docked { margin-right: 0 !important; }
[data-fieldwork="root"],
[data-fieldwork="root"] *,
[data-fieldwork="draw"] *,
[data-fieldwork="context-prompt"],
[data-fieldwork="context-prompt"] * {
  box-sizing: border-box;
  font-family: var(--fw-font) !important;
  text-shadow: none !important;
}
[data-fieldwork="root"] button,
[data-fieldwork="root"] input,
[data-fieldwork="root"] textarea,
[data-fieldwork="root"] select,
[data-fieldwork="context-prompt"] button,
[data-fieldwork="context-prompt"] textarea {
  font: inherit;
}
[data-fieldwork="root"] button,
[data-fieldwork="root"] select,
[data-fieldwork="root"] a,
[data-fieldwork="context-prompt"] button { cursor: pointer; }
[data-fieldwork="root"] button:disabled,
[data-fieldwork="root"] select:disabled,
[data-fieldwork="context-prompt"] button:disabled { cursor: not-allowed; opacity: .45; }

.dide-rail {
  position: fixed;
  inset: 0;
  z-index: 2147483640;
  pointer-events: none;
  color: var(--fw-ink);
  font-family: var(--fw-font);
}
.dide-header,
.dide-context-panel { width: var(--fw-width); pointer-events: auto; background: var(--fw-bg); border: 1px solid var(--fw-line-strong); }
.dide-header {
  position: fixed;
  inset: 12px 12px auto auto;
  z-index: 5;
  height: 56px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 9px 9px 11px;
  border-radius: 10px 10px 0 0;
}
.dide-brand { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; }
.dide-mark,
.dide-agent-brand,
.dide-header-agents > span { display: grid; place-items: center; color: #fff; background: var(--fw-ink); border-radius: 6px; }
.dide-mark { width: 30px; height: 30px; flex: none; }
.dide-mark svg { width: 18px; height: 18px; }
.dide-brand-copy { min-width: 0; display: grid; gap: 2px; }
.dide-wordmark { font-size: 12px; font-weight: 720; letter-spacing: -.01em; }
.dide-project { overflow: hidden; color: var(--fw-muted); font-size: 8px; line-height: 1.2; text-overflow: ellipsis; white-space: nowrap; }
.dide-status-cluster { display: flex; align-items: center; justify-content: flex-end; gap: 2px; }
.dide-header-agents { display: flex; align-items: center; margin-right: 2px; }
.dide-header-agents > span { width: 23px; height: 23px; margin-left: -4px; border: 2px solid var(--fw-bg); }
.dide-header-agents > span:first-child { margin-left: 0; }
.dide-status-pill,
.dide-agent-count { display: inline-flex; align-items: center; gap: 5px; color: var(--fw-muted); font-size: 7px; font-weight: 700; }
.dide-status-pill { min-height: 25px; padding: 4px 6px; }
.dide-dot,
.dide-agent-count i { width: 6px; height: 6px; flex: none; border-radius: 50%; background: var(--fw-faint); }
.dide-dot[data-ok="true"],
.dide-agent-count[data-active="true"] i { background: var(--fw-green); outline: 1px solid #b8d8ca; outline-offset: 2px; }
.dide-iconbtn {
  width: 27px;
  height: 27px;
  display: grid;
  place-items: center;
  padding: 0;
  color: var(--fw-muted);
  border: 0;
  border-radius: 6px;
  background: transparent;
  transition: color 150ms ease-out, background 150ms ease-out, transform 150ms ease-out;
}

.dide-context-panel {
  position: fixed;
  inset: 68px 12px 12px auto;
  z-index: 4;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-top: 0;
  border-radius: 0 0 10px 10px;
}
.dide-context-head {
  flex: none;
  display: grid;
  grid-template-columns: 118px minmax(0, 1fr);
  align-items: end;
  gap: 8px;
  padding: 8px;
  border-bottom: 1px solid var(--fw-line);
  background: var(--fw-surface);
}
.dide-view-picker { min-width: 0; display: grid; gap: 4px; }
.dide-view-picker > span { color: var(--fw-muted); font-size: 7px; font-weight: 700; text-transform: uppercase; }
.dide-view-picker select,
.dide-agent-select select {
  width: 100%;
  height: 31px;
  min-width: 0;
  padding: 0 8px;
  color: var(--fw-ink);
  border: 1px solid var(--fw-line-strong);
  border-radius: 6px;
  outline: 0;
  background: var(--fw-surface);
  font-size: 10px;
  font-weight: 680;
}
.dide-actionbar { min-width: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.dide-actionbar button {
  min-width: 0;
  height: 31px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 5px;
  color: var(--fw-muted);
  border: 1px solid var(--fw-line);
  border-right: 0;
  background: var(--fw-bg);
  font-size: 8px;
  font-weight: 680;
  transition: color 150ms ease-out, background 150ms ease-out, transform 150ms ease-out;
}
.dide-actionbar button:first-child { border-radius: 6px 0 0 6px; }
.dide-actionbar button:last-child { border-right: 1px solid var(--fw-line); border-radius: 0 6px 6px 0; }
.dide-actionbar button[data-active="true"] { color: #fff; border-color: var(--fw-ink); background: var(--fw-ink); }
.dide-body { flex: 1; min-height: 0; overflow-y: auto; scrollbar-color: var(--fw-line-strong) transparent; }
.dide-body[data-view="agent"] { overflow: hidden; }
.dide-view { min-height: 100%; padding: 12px; }
.dide-view[data-view="agent"] { height: 100%; padding: 0; }

.dide-section { padding: 12px 0; border-bottom: 1px solid var(--fw-line); }
.dide-section:first-child { padding-top: 2px; }
.dide-section:last-child { border-bottom: 0; }
.dide-section-head,
.dide-card-row,
.dide-library-head,
.dide-fixture-foot,
.dide-version-actions,
.dide-btn-row { display: flex; align-items: center; gap: 7px; }
.dide-section-head,
.dide-library-head,
.dide-fixture-foot { justify-content: space-between; }
.dide-label,
.dide-kicker,
.dide-eyebrow { color: var(--fw-muted); font-size: 8px; font-weight: 720; text-transform: uppercase; }
.dide-title { margin: 5px 0 4px; font-size: 19px; line-height: 1.1; letter-spacing: -.025em; }
.dide-copy { margin: 4px 0; color: var(--fw-muted); font-size: 10px; line-height: 1.5; }
.dide-meta { color: var(--fw-faint); font-size: 8px; line-height: 1.35; }
.dide-text-link { padding: 2px 0; color: var(--fw-ink); border: 0; background: transparent; font-size: 8px; font-weight: 700; }

.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost {
  min-height: 29px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 9px;
  color: var(--fw-ink);
  border: 1px solid var(--fw-line-strong);
  border-radius: 6px;
  background: var(--fw-surface);
  font-size: 8px;
  font-weight: 690;
  transition: color 150ms ease-out, border-color 150ms ease-out, background 150ms ease-out, transform 150ms ease-out;
}
.dide-btn { color: #fff; border-color: var(--fw-ink); background: var(--fw-ink); }
.dide-btn-ghost { min-height: 25px; padding: 4px 7px; background: transparent; }
.dide-btn-row { flex-wrap: wrap; }
.dide-btn-row > * { flex: 1; }

.dide-input,
.dide-textarea {
  width: 100%;
  color: var(--fw-ink);
  border: 1px solid var(--fw-line-strong);
  border-radius: 6px;
  outline: 0;
  background: var(--fw-surface);
  font-size: 10px;
  line-height: 1.4;
}
.dide-input { height: 32px; padding: 0 9px; }
.dide-textarea { min-height: 72px; padding: 8px 9px; resize: vertical; }
.dide-field,
.dide-form-stack { display: grid; gap: 6px; }
.dide-field > span { color: var(--fw-muted); font-size: 8px; font-weight: 680; }
.dide-form-stack { gap: 10px; }
.dide-search { display: flex; align-items: center; gap: 7px; margin: 4px 0 10px; padding: 0 8px; border: 1px solid var(--fw-line-strong); border-radius: 6px; background: var(--fw-surface); color: var(--fw-muted); }
.dide-search .dide-input { padding-left: 0; border: 0; background: transparent; }

.dide-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 8px; }
.dide-card,
.dide-metric,
.dide-library-card,
.dide-fixture,
.dide-token,
.dide-version,
.dide-latest-capture,
.dide-empty-capture,
.dide-evidence-strip {
  border: 1px solid var(--fw-line);
  border-radius: 7px;
  background: var(--fw-surface);
}
.dide-card { display: flex; align-items: flex-start; gap: 6px; margin-top: 7px; padding: 9px; font-size: 9px; line-height: 1.45; }
.dide-metric { padding: 10px; }
.dide-metric-value { font-size: 23px; font-weight: 730; letter-spacing: -.035em; }
.dide-metric-value[data-tone="good"] { color: var(--fw-green); }
.dide-metric-value[data-tone="warn"] { color: #a36a16; }
.dide-metric-value[data-tone="bad"] { color: #b84632; }
.dide-metric-label { margin-top: 2px; color: var(--fw-muted); font-size: 8px; }
.dide-empty { padding: 26px 10px; color: var(--fw-muted); text-align: center; font-size: 10px; line-height: 1.5; }
.dide-selector { margin: 7px 0; padding: 8px; overflow: hidden; color: var(--fw-muted); border: 1px solid var(--fw-line); border-radius: 6px; background: var(--fw-surface); font-size: 8px; text-overflow: ellipsis; white-space: nowrap; }
.dide-property-strip,
.dide-filter-row,
.dide-tags,
.dide-receipt { display: flex; flex-wrap: wrap; gap: 5px; }
.dide-filter-row { margin: 8px 0; }
.dide-filter,
.dide-tag,
.dide-badge,
.dide-receipt span {
  min-height: 23px;
  display: inline-flex;
  align-items: center;
  padding: 4px 7px;
  color: var(--fw-muted);
  border: 1px solid var(--fw-line);
  border-radius: 5px;
  background: transparent;
  font-size: 7px;
  font-weight: 680;
}
.dide-filter[data-active="true"],
.dide-filter[aria-pressed="true"] { color: var(--fw-ink); border-color: var(--fw-line-strong); background: var(--fw-surface); }
.dide-tag,
.dide-badge,
.dide-receipt span { min-height: 19px; padding: 3px 5px; }
.dide-violation { display: block; border-left: 2px solid var(--fw-accent); }
.dide-violation-kind { display: flex; align-items: center; gap: 4px; margin-bottom: 4px; color: var(--fw-muted); font-size: 7px; font-weight: 700; text-transform: uppercase; }
.dide-violation-suggestion { margin-top: 5px; color: #895342; }

.dide-home-title { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.dide-home-title > span { display: inline-flex; align-items: center; gap: 6px; color: var(--fw-muted); font-size: 8px; }
.dide-home-title i { width: 6px; height: 6px; border-radius: 50%; background: var(--fw-green); }
.dide-home-title strong { overflow: hidden; font-size: 12px; text-overflow: ellipsis; white-space: nowrap; }
.dide-viewport-switch { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 9px; }
.dide-viewport-switch button { height: 29px; display: flex; align-items: center; justify-content: center; gap: 4px; color: var(--fw-muted); border: 1px solid var(--fw-line); border-right: 0; background: transparent; font-size: 7px; }
.dide-viewport-switch button:first-child { border-radius: 6px 0 0 6px; }
.dide-viewport-switch button:last-child { border-right: 1px solid var(--fw-line); border-radius: 0 6px 6px 0; }
.dide-viewport-switch button[data-active="true"] { color: var(--fw-ink); background: var(--fw-surface); }
.dide-home-stats { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 8px; }
.dide-home-stats button { min-width: 0; display: grid; gap: 3px; padding: 8px; text-align: left; border: 1px solid var(--fw-line); border-right: 0; background: var(--fw-surface); }
.dide-home-stats button:first-child { border-radius: 6px 0 0 6px; }
.dide-home-stats button:last-child { border-right: 1px solid var(--fw-line); border-radius: 0 6px 6px 0; }
.dide-home-stats span { color: var(--fw-muted); font-size: 7px; }
.dide-home-stats strong { overflow: hidden; font-size: 10px; text-overflow: ellipsis; white-space: nowrap; }
.dide-home-chat-empty,
.dide-home-chat-last { width: 100%; margin-top: 8px; padding: 9px; color: var(--fw-ink); border: 1px solid var(--fw-line); border-radius: 7px; background: var(--fw-surface); text-align: left; }
.dide-home-chat-empty { display: flex; align-items: center; gap: 8px; }
.dide-home-chat-empty span { display: grid; gap: 2px; }
.dide-home-chat-empty strong { font-size: 9px; }
.dide-home-chat-empty small { color: var(--fw-muted); font-size: 8px; }
.dide-home-chat-last > span { color: var(--fw-muted); font-size: 7px; font-weight: 700; text-transform: uppercase; }
.dide-home-chat-last p { margin: 4px 0 0; overflow: hidden; font-size: 9px; line-height: 1.4; text-overflow: ellipsis; white-space: nowrap; }
.dide-latest-capture { width: 100%; display: grid; grid-template-columns: 72px 1fr; align-items: center; gap: 8px; margin-top: 8px; padding: 6px; text-align: left; }
.dide-latest-capture img { width: 72px; height: 46px; object-fit: cover; border-radius: 4px; }
.dide-latest-capture span { min-width: 0; display: grid; gap: 3px; }
.dide-latest-capture strong,
.dide-latest-capture small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dide-latest-capture strong { font-size: 9px; }
.dide-latest-capture small { color: var(--fw-muted); font-size: 7px; }
.dide-empty-capture { width: 100%; min-height: 70px; display: grid; place-items: center; align-content: center; gap: 5px; margin-top: 8px; color: var(--fw-muted); font-size: 8px; }

.dide-evidence-strip { display: flex; align-items: center; gap: 10px; margin-top: 8px; padding: 9px; }
.dide-evidence-strip > span { font-size: 22px; font-weight: 730; }
.dide-evidence-strip p { margin: 0; color: var(--fw-muted); font-size: 9px; }
.dide-board { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.dide-fixture,
.dide-library-card { position: relative; margin-top: 7px; padding: 9px; }
.dide-fixture-title { margin: 5px 24px 4px 0; font-size: 11px; line-height: 1.25; }
.dide-fixture-use,
.dide-library-card p { margin: 4px 0 8px; color: var(--fw-muted); font-size: 8px; line-height: 1.4; }
.dide-library-name { font-size: 9px; font-weight: 700; }
.dide-library-tier { color: var(--fw-muted); font-size: 7px; }
.dide-star { position: absolute; top: 7px; right: 7px; width: 25px; height: 25px; display: grid; place-items: center; padding: 0; color: var(--fw-faint); border: 0; border-radius: 5px; background: transparent; }
.dide-star[data-active="true"] { color: var(--fw-accent); }
.dide-library-card a,
.dide-fixture a { color: var(--fw-ink); }

.dide-token { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items: center; gap: 8px; margin-top: 6px; padding: 8px; }
.dide-token-name { overflow: hidden; font-size: 8px; font-weight: 680; text-overflow: ellipsis; white-space: nowrap; }
.dide-token-control { min-width: 0; display: flex; align-items: center; gap: 5px; }
.dide-token-control input[type="color"] { width: 29px; height: 29px; flex: none; padding: 2px; border: 1px solid var(--fw-line); border-radius: 5px; background: var(--fw-surface); }
.dide-version { display: grid; grid-template-columns: 78px 1fr; gap: 8px; margin-top: 8px; padding: 7px; }
.dide-version > img { width: 78px; height: 58px; object-fit: cover; border-radius: 4px; background: var(--fw-soft); }
.dide-version-main { min-width: 0; display: grid; gap: 7px; }
.dide-version-title { font-size: 10px; font-weight: 700; }
.dide-version-actions { flex-wrap: wrap; }
.dide-version-actions .dide-btn-ghost { min-height: 22px; padding: 3px 5px; font-size: 7px; }
.dide-compare { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 8px; }
.dide-compare img { width: 100%; height: 110px; object-fit: cover; border: 1px solid var(--fw-line); border-radius: 6px; }
.dide-receipt { margin-top: 6px; }

.dide-chat { height: 100%; min-height: 0; display: flex; flex-direction: column; }
.dide-agent-switchboard { flex: none; padding: 10px 11px; border-bottom: 1px solid var(--fw-line); }
.dide-agent-switchboard-head,
.dide-thread-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.dide-agent-switchboard-head > div,
.dide-thread-heading > div { min-width: 0; display: grid; gap: 3px; }
.dide-agent-switchboard-head strong,
.dide-thread-heading strong { overflow: hidden; font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.dide-agent-count { padding: 4px 2px; }
.dide-agent-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 8px; }
.dide-agent-card { overflow: hidden; border: 1px solid var(--fw-line); border-radius: 7px; background: var(--fw-surface); }
.dide-agent-card[data-active="true"] { border-color: var(--fw-line-strong); }
.dide-agent-card[data-available="false"] { opacity: .55; }
.dide-agent-card-main { min-height: 46px; display: flex; align-items: center; gap: 7px; padding: 6px; }
.dide-agent-brand { width: 30px; height: 30px; flex: none; }
.dide-agent-brand[data-provider="claude"] { color: #d97757; background: #f5e5dd; }
.dide-agent-identity { flex: 1; min-width: 0; display: grid; gap: 2px; }
.dide-agent-identity strong { font-size: 9px; }
.dide-agent-identity small { overflow: hidden; color: var(--fw-muted); font-size: 7px; text-overflow: ellipsis; white-space: nowrap; }
.dide-agent-power { width: 28px; height: 28px; display: grid; place-items: center; padding: 0; color: var(--fw-muted); border: 1px solid var(--fw-line); border-radius: 6px; background: var(--fw-bg); }
.dide-agent-power[aria-checked="true"] { color: #fff; border-color: var(--fw-ink); background: var(--fw-ink); }
.dide-agent-settings { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.35fr); gap: 7px; margin-top: 6px; padding: 7px; border: 1px solid var(--fw-line); border-radius: 7px; background: var(--fw-surface); }
.dide-agent-settings label { min-width: 0; display: grid; gap: 4px; }
.dide-agent-settings label > span:first-child { display: flex; align-items: center; gap: 4px; color: var(--fw-muted); font-size: 7px; font-weight: 700; text-transform: uppercase; }
.dide-agent-select { position: relative; min-width: 0; }
.dide-agent-select select { height: 27px; padding-right: 22px; font-size: 8px; font-weight: 600; }
.dide-agent-select svg { position: absolute; top: 9px; right: 7px; pointer-events: none; color: var(--fw-muted); }
.dide-effort-picker { display: grid; grid-template-columns: repeat(5, 1fr); border: 1px solid var(--fw-line); border-radius: 6px; overflow: hidden; }
.dide-effort-picker button { min-width: 0; height: 25px; padding: 0 2px; color: var(--fw-muted); border: 0; border-right: 1px solid var(--fw-line); background: transparent; font-size: 6.5px; font-weight: 680; }
.dide-effort-picker button:last-child { border-right: 0; }
.dide-effort-picker button[data-active="true"] { color: var(--fw-ink); background: var(--fw-soft); }
.dide-thread-heading { flex: none; min-height: 43px; padding: 8px 11px; border-bottom: 1px solid var(--fw-line); }
.dide-chat-log { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px; padding: 10px 11px; overflow-y: auto; background: var(--fw-surface); }
.dide-agent-empty { flex: 1; min-height: 130px; display: grid; place-items: center; align-content: center; gap: 6px; padding: 20px; color: var(--fw-faint); text-align: center; }
.dide-agent-empty strong { color: var(--fw-ink); font-size: 10px; }
.dide-agent-empty span { max-width: 280px; color: var(--fw-muted); font-size: 9px; line-height: 1.45; }
.dide-thread-message { max-width: 92%; padding: 9px 10px; border: 1px solid var(--fw-line); border-radius: 7px; background: var(--fw-bg); }
.dide-thread-message[data-role="user"] { align-self: flex-end; color: #fff; border-color: var(--fw-ink); background: var(--fw-ink); }
.dide-thread-message[data-role="system"] { border-color: #edb8aa; background: #fff1ec; }
.dide-thread-message header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
.dide-thread-message header > span { display: inline-flex; align-items: center; gap: 4px; color: var(--fw-muted); font-size: 7px; font-weight: 700; text-transform: uppercase; }
.dide-thread-message time { color: var(--fw-faint); font-size: 7px; }
.dide-thread-message[data-role="user"] :is(header > span, time) { color: #aaa8a2; }
.dide-thread-message p { margin: 0; font-size: 10px; line-height: 1.5; white-space: pre-wrap; }
.dide-message-artifacts { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; }
.dide-message-artifacts > span { max-width: 100%; display: inline-flex; align-items: center; gap: 4px; padding: 4px 5px; color: var(--fw-muted); border-radius: 5px; background: var(--fw-soft); font-size: 6.5px; }
.dide-thread-message[data-role="user"] .dide-message-artifacts > span { color: #d4d2cd; background: #343431; }
.dide-message-artifacts small { display: none; }
.dide-thinking { align-self: flex-start; padding: 6px 8px; color: var(--fw-muted); border-radius: 6px; background: var(--fw-soft); font-size: 7px; }
.dide-composer { flex: none; padding: 9px 11px 10px; border-top: 1px solid var(--fw-line); }
.dide-context-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; color: var(--fw-muted); font-size: 7px; }
.dide-context-line label { display: flex; align-items: center; gap: 4px; }
.dide-context-line input { accent-color: var(--fw-ink); }
.dide-composer-row { display: grid; grid-template-columns: 1fr 36px; gap: 6px; }
.dide-composer-row .dide-textarea { min-height: 62px; max-height: 140px; resize: vertical; }
.dide-composer-row > button { width: 36px; min-width: 36px; height: auto; padding: 0; }
.dide-composer-foot { display: grid; gap: 2px; margin-top: 6px; color: var(--fw-faint); font-size: 6.5px; line-height: 1.3; }
.dide-composer-foot strong { overflow: hidden; color: var(--fw-muted); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }

.dide-mode-indicator {
  position: fixed;
  inset: 12px auto auto 50%;
  z-index: 2147483645;
  min-width: 280px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 9px;
  pointer-events: auto;
  color: var(--fw-ink);
  border: 1px solid var(--fw-line-strong);
  border-radius: 8px;
  background: var(--fw-bg);
  transform: translateX(-50%);
}
.dide-mode-indicator span { flex: 1; display: grid; gap: 2px; }
.dide-mode-indicator strong { font-size: 9px; }
.dide-mode-indicator small { color: var(--fw-muted); font-size: 7px; }
.dide-mode-indicator button { width: 24px; height: 24px; display: grid; place-items: center; padding: 0; color: var(--fw-muted); border: 0; border-radius: 5px; background: transparent; }
.dide-handle { position: fixed; right: 0; top: 45%; z-index: 2147483640; padding: 9px 6px; color: #fff; border: 0; border-radius: 6px 0 0 6px; background: var(--fw-ink); font: 700 7px/1 var(--fw-font); letter-spacing: .08em; writing-mode: vertical-rl; }

[data-fieldwork="draw"] .dide-draw-toolbar {
  position: fixed;
  inset: 12px auto auto 12px;
  z-index: 2147483646;
  min-height: 40px;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px;
  border: 1px solid var(--fw-line-strong);
  border-radius: 8px;
  background: var(--fw-bg);
}
[data-fieldwork="draw"] .dide-swatch { width: 18px; height: 18px; padding: 0; border: 1px solid var(--fw-line-strong); border-radius: 50%; }
[data-fieldwork="draw"] .dide-swatch[data-selected="true"] { outline: 1px solid var(--fw-ink); outline-offset: 2px; }
.dide-context-prompt {
  position: fixed;
  z-index: 2147483647;
  width: min(320px, calc(100vw - 24px));
  display: grid;
  gap: 7px;
  padding: 9px;
  color: var(--fw-ink);
  border: 1px solid var(--fw-line-strong);
  border-radius: 8px;
  background: var(--fw-bg);
  pointer-events: auto;
}
.dide-context-prompt header,
.dide-context-prompt header > span,
.dide-context-prompt footer { display: flex; align-items: center; }
.dide-context-prompt header { justify-content: space-between; gap: 8px; }
.dide-context-prompt header > span { gap: 5px; }
.dide-context-prompt header strong { font-size: 10px; }
.dide-context-prompt header button { width: 24px; height: 24px; display: grid; place-items: center; padding: 0; color: var(--fw-muted); border: 0; border-radius: 5px; background: transparent; }
.dide-context-prompt-target { overflow: hidden; color: var(--fw-muted); font-size: 8px; text-overflow: ellipsis; white-space: nowrap; }
.dide-context-prompt textarea { width: 100%; min-height: 62px; resize: none; padding: 8px; color: var(--fw-ink); border: 1px solid var(--fw-line-strong); border-radius: 6px; outline: 0; background: var(--fw-surface); font-size: 10px; line-height: 1.45; }
.dide-context-prompt footer { justify-content: flex-end; gap: 5px; }
.dide-context-prompt footer button { min-height: 28px; display: inline-flex; align-items: center; gap: 4px; padding: 5px 8px; color: var(--fw-muted); border: 1px solid var(--fw-line); border-radius: 6px; background: transparent; font-size: 8px; }
.dide-context-prompt footer .dide-context-send { color: #fff; border-color: var(--fw-ink); background: var(--fw-ink); }

.dide-rail :is(button, input, textarea, select, a):focus-visible,
.dide-context-prompt :is(button, textarea):focus-visible,
.dide-handle:focus-visible { outline: 2px solid var(--fw-accent); outline-offset: 2px; }
.dide-rail :is(button, a):active:not(:disabled),
.dide-context-prompt button:active:not(:disabled),
[data-fieldwork="draw"] button:active:not(:disabled) { transform: scale(.97); }

@media (hover: hover) and (pointer: fine) {
  .dide-iconbtn:hover:not(:disabled),
  .dide-mode-indicator button:hover,
  .dide-star:hover { color: var(--fw-ink); background: var(--fw-soft); }
  .dide-actionbar button:hover:not(:disabled),
  .dide-btn-secondary:hover:not(:disabled),
  .dide-btn-ghost:hover:not(:disabled),
  .dide-filter:hover:not(:disabled),
  .dide-context-prompt footer button:hover:not(:disabled) { color: var(--fw-ink); border-color: var(--fw-line-strong); background: var(--fw-surface); }
  .dide-btn:hover:not(:disabled),
  .dide-context-prompt footer .dide-context-send:hover:not(:disabled) { color: #fff; background: #383733; }
}

@media (max-height: 680px) {
  .dide-agent-switchboard { padding-block: 7px; }
  .dide-agent-card-main { min-height: 40px; padding: 5px; }
  .dide-agent-brand { width: 27px; height: 27px; }
  .dide-agent-identity small { display: none; }
  .dide-agent-settings { padding: 5px; }
  .dide-agent-select select { height: 24px; }
  .dide-effort-picker button { height: 22px; }
  .dide-thread-heading { min-height: 36px; padding-block: 6px; }
  .dide-agent-empty { min-height: 60px; padding: 8px; }
  .dide-agent-empty > svg,
  .dide-agent-empty > span { display: none; }
  .dide-composer { padding-block: 7px; }
  .dide-composer-row .dide-textarea { min-height: 48px; }
}

@media (max-width: 760px) {
  :root { --fw-width: calc(100vw - 20px); }
  .dide-header { inset: 10px 10px auto; width: auto; }
  .dide-context-panel { inset: 66px 10px 10px; width: auto; }
  .dide-status-pill { display: none; }
  .dide-agent-settings { grid-template-columns: 1fr; }
  .dide-mode-indicator { top: auto; bottom: 10px; min-width: 0; width: calc(100vw - 20px); }
  [data-fieldwork="draw"] .dide-draw-toolbar { inset: 10px auto auto 10px; max-width: calc(100vw - 20px); overflow-x: auto; }
  .dide-rail[data-interaction-mode="select"] .dide-context-panel { display: none; }
  .dide-rail[data-interaction-mode="select"] .dide-header { width: min(250px, calc(100vw - 20px)); }
}

@media (prefers-reduced-motion: reduce) {
  .dide-rail *,
  .dide-context-prompt * { scroll-behavior: auto !important; transition-duration: 1ms !important; }
}
`;
//# sourceMappingURL=agent-dock-theme.css.js.map