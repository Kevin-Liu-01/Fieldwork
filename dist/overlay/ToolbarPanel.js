import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * ToolbarPanel: Unified toolbar + center writing box + artifact display
 *
 * Layout:
 * ┌─────────────────────────────────┐
 * │ 🎯 📋 🖌️ 📸 ✓ 💬 │ Writing Box  │
 * │ Tools (left)      │ Center area  │
 * │                   │ + Artifacts  │
 * └─────────────────────────────────┘
 *
 * Tools:
 * - Pick element (🎯)
 * - Command palette (📋)
 * - Draw/annotate (🖌️)
 * - Capture version (📸)
 * - Run audit (✓)
 * - Chat with Claude (💬)
 */
import { useState } from 'react';
const TOOLS = [
    { id: 'pick', label: 'Pick', icon: '🎯', shortcut: '⌘P' },
    { id: 'search', label: 'Search', icon: '📋', shortcut: '⌘K' },
    { id: 'draw', label: 'Draw', icon: '🖌️', shortcut: '⌘D' },
    { id: 'capture', label: 'Capture', icon: '📸', shortcut: '⌘V' },
    { id: 'audit', label: 'Audit', icon: '✓', shortcut: '⌘A' },
    { id: 'chat', label: 'Chat', icon: '💬', shortcut: '⌘/' },
];
const COMPONENT_SOURCES = [
    { name: 'Skiper UI', url: 'https://skiper-ui.com/', category: 'animated' },
    { name: 'Evil Charts', url: 'https://evilcharts.com/', category: 'charts' },
    { name: 'Cult UI', url: 'https://www.cult-ui.com/', category: 'animated' },
    { name: 'Chanh Dai', url: 'https://chanhdai.com/', category: 'craft' },
    { name: 'React Bits', url: 'https://reactbits.dev/', category: 'effects' },
    { name: 'Sonner', url: 'https://sonner.emilkowal.ski/', category: 'notifications' },
    { name: 'cmdk', url: 'https://github.com/dip/cmdk', category: 'search' },
    { name: 'NumberFlow', url: 'https://number-flow.barvian.me/', category: 'animation' },
    { name: 'input-otp', url: 'https://input-otp.rodz.dev/', category: 'input' },
    { name: 'Leva', url: 'https://leva.pmnd.rs/', category: 'inspector' },
    { name: 'Virtuoso', url: 'https://virtuoso.dev/', category: 'scroll' },
    { name: 'dnd kit', url: 'https://dndkit.com/', category: 'interaction' },
    { name: 'Radix UI', url: 'https://www.radix-ui.com/', category: 'primitive' },
    { name: 'shadcn/ui', url: 'https://ui.shadcn.com/', category: 'component' },
    { name: 'Blocks.so', url: 'https://blocks.so/', category: 'blocks' },
    { name: 'Motion Primitives', url: 'https://motionprimitives.com/', category: 'motion' },
];
export function ToolbarPanel({ onToolClick, activeTools, artifacts, onRemoveArtifact, writingBoxContent, onWritingBoxChange, }) {
    const [showComponentLibrary, setShowComponentLibrary] = useState(false);
    return (_jsxs("div", { className: "dide-toolbar-panel", children: [_jsxs("div", { className: "dide-toolbar-sidebar", children: [TOOLS.map((tool) => (_jsx("button", { className: `dide-tool-button ${activeTools.has(tool.id) ? 'active' : ''}`, onClick: () => onToolClick(tool.id), title: `${tool.label} (${tool.shortcut})`, type: "button", children: _jsx("span", { className: "tool-icon", children: tool.icon }) }, tool.id))), _jsx("div", { className: "dide-toolbar-divider" }), _jsx("button", { className: "dide-tool-button", onClick: () => setShowComponentLibrary(!showComponentLibrary), title: "Component Library", type: "button", children: _jsx("span", { className: "tool-icon", children: "\uD83D\uDCDA" }) })] }), _jsxs("div", { className: "dide-toolbar-center", children: [_jsxs("div", { className: "dide-writing-box", children: [_jsx("textarea", { className: "dide-textarea", placeholder: "Write notes, prompts, or questions here...", value: writingBoxContent, onChange: (e) => onWritingBoxChange(e.target.value) }), _jsxs("div", { className: "dide-textarea-footer", children: [_jsxs("span", { className: "char-count", children: [writingBoxContent.length, " chars"] }), _jsx("button", { className: "dide-send-button", type: "button", children: "Send to Claude" })] })] }), artifacts.length > 0 && (_jsxs("div", { className: "dide-artifacts-section", children: [_jsx("div", { className: "artifacts-header", children: _jsxs("h4", { children: ["Artifacts (", artifacts.length, ")"] }) }), _jsx("div", { className: "artifacts-list", children: artifacts.map((artifact) => (_jsxs("div", { className: "artifact-item", children: [_jsxs("div", { className: "artifact-icon", children: [artifact.type === 'screenshot' && '📸', artifact.type === 'drawing' && '🖌️', artifact.type === 'audit' && '✓', artifact.type === 'version' && '📦', artifact.type === 'chat' && '💬'] }), _jsxs("div", { className: "artifact-info", children: [_jsx("div", { className: "artifact-name", children: artifact.name }), _jsx("div", { className: "artifact-time", children: new Date(artifact.timestamp).toLocaleTimeString() })] }), _jsx("button", { className: "artifact-remove", onClick: () => onRemoveArtifact(artifact.id), type: "button", title: "Remove", children: "\u00D7" })] }, artifact.id))) })] })), showComponentLibrary && (_jsxs("div", { className: "dide-component-library", children: [_jsxs("div", { className: "library-header", children: [_jsx("h4", { children: "Component Libraries" }), _jsx("button", { onClick: () => setShowComponentLibrary(false), type: "button", children: "\u2715" })] }), _jsx("div", { className: "library-grid", children: COMPONENT_SOURCES.map((lib) => (_jsxs("a", { href: lib.url, target: "_blank", rel: "noopener noreferrer", className: "library-card", title: lib.category, children: [_jsx("div", { className: "library-name", children: lib.name }), _jsx("div", { className: "library-category", children: lib.category })] }, lib.name))) })] }))] }), _jsx("style", { children: `
        .dide-toolbar-panel {
          position: fixed;
          bottom: var(--dide-space-4);
          left: 50%;
          transform: translateX(-50%);
          z-index: 2147483644;
          display: flex;
          gap: var(--dide-space-3);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow-lg);
          overflow: hidden;
          max-width: 90vw;
          max-height: 70vh;
          animation: dide-toolbar-slide-up 240ms var(--dide-ease);
        }

        @keyframes dide-toolbar-slide-up {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        /* Toolbar sidebar */
        .dide-toolbar-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-1);
          padding: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border-right: 1px solid var(--dide-cream-border);
          align-items: center;
          flex-shrink: 0;
        }

        /* Tool buttons */
        .dide-tool-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          font-size: 18px;
          padding: 0;
          margin: 0;
        }

        .dide-tool-button:hover {
          background: var(--dide-cream-bg);
          border-color: var(--dide-cream-border);
        }

        .dide-tool-button.active {
          background: var(--dide-cream-accent-muted);
          border-color: var(--dide-cream-accent);
          box-shadow: 0 0 0 2px var(--dide-cream-bg), 0 0 0 3px var(--dide-cream-accent);
        }

        .dide-tool-button:active {
          transform: scale(0.9);
        }

        .dide-toolbar-divider {
          width: 24px;
          height: 1px;
          background: var(--dide-cream-border);
          margin: var(--dide-space-1) 0;
        }

        /* Center area */
        .dide-toolbar-center {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-3);
          padding: var(--dide-space-4);
          flex: 1;
          min-width: 300px;
          max-width: 500px;
          overflow-y: auto;
        }

        /* Writing box */
        .dide-writing-box {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          overflow: hidden;
        }

        .dide-textarea {
          flex: 1;
          min-height: 60px;
          max-height: 150px;
          padding: var(--dide-space-3);
          border: none;
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
          font-family: var(--dide-font);
          font-size: 13px;
          line-height: 1.5;
          resize: none;
          outline: none;
        }

        .dide-textarea::placeholder {
          color: var(--dide-cream-text-tertiary);
        }

        .dide-textarea-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--dide-space-2) var(--dide-space-3);
          border-top: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-bg);
          font-size: 11px;
        }

        .char-count {
          color: var(--dide-cream-text-tertiary);
        }

        .dide-send-button {
          padding: 4px 12px;
          background: var(--dide-cream-accent);
          color: white;
          border: none;
          border-radius: var(--dide-radius-sm);
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
        }

        .dide-send-button:hover {
          background: var(--dide-cream-accent-hover);
          transform: translateY(-1px);
        }

        /* Artifacts section */
        .dide-artifacts-section {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          overflow: hidden;
        }

        .artifacts-header {
          padding: var(--dide-space-2) var(--dide-space-3);
          border-bottom: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-bg);
        }

        .artifacts-header h4 {
          margin: 0;
          font-size: 12px;
          font-weight: 600;
          color: var(--dide-cream-text);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .artifacts-list {
          display: flex;
          flex-direction: column;
          gap: 0;
          max-height: 200px;
          overflow-y: auto;
        }

        .artifact-item {
          display: flex;
          align-items: center;
          gap: var(--dide-space-2);
          padding: var(--dide-space-2) var(--dide-space-3);
          border-bottom: 1px solid var(--dide-cream-border);
          font-size: 12px;
          transition: all var(--dide-duration) var(--dide-ease);
        }

        .artifact-item:hover {
          background: var(--dide-cream-bg);
        }

        .artifact-item:last-child {
          border-bottom: none;
        }

        .artifact-icon {
          font-size: 16px;
          flex-shrink: 0;
        }

        .artifact-info {
          flex: 1;
          min-width: 0;
        }

        .artifact-name {
          font-weight: 500;
          color: var(--dide-cream-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .artifact-time {
          font-size: 11px;
          color: var(--dide-cream-text-tertiary);
        }

        .artifact-remove {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          background: transparent;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          font-size: 16px;
          padding: 0;
          margin: 0;
          transition: all var(--dide-duration) var(--dide-ease);
          flex-shrink: 0;
        }

        .artifact-remove:hover {
          color: var(--dide-cream-error);
          transform: scale(1.2);
        }

        /* Component library popover */
        .dide-component-library {
          position: absolute;
          bottom: 100%;
          left: 0;
          right: 0;
          max-height: 300px;
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-bottom: none;
          border-radius: var(--dide-radius) var(--dide-radius) 0 0;
          overflow-y: auto;
          margin-bottom: var(--dide-space-2);
          z-index: 10;
        }

        .library-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--dide-space-2) var(--dide-space-3);
          border-bottom: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-bg);
          position: sticky;
          top: 0;
        }

        .library-header h4 {
          margin: 0;
          font-size: 12px;
          font-weight: 600;
          color: var(--dide-cream-text);
        }

        .library-header button {
          background: none;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          font-size: 16px;
          padding: 0;
        }

        .library-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--dide-space-2);
          padding: var(--dide-space-2) var(--dide-space-3);
        }

        .library-card {
          padding: var(--dide-space-2);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .library-card:hover {
          background: var(--dide-cream-accent-muted);
          border-color: var(--dide-cream-accent);
          transform: translateY(-2px);
        }

        .library-name {
          font-size: 11px;
          font-weight: 600;
          color: var(--dide-cream-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .library-category {
          font-size: 10px;
          color: var(--dide-cream-text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      ` })] }));
}
//# sourceMappingURL=ToolbarPanel.js.map