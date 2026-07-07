import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * IntegratedPanel: Main component that combines Frame, Toolbar, Canvas, and Evaluator
 *
 * Manages state for:
 * - Active tools and tabs
 * - Toolbar visibility and writing box
 * - Drawing canvas
 * - Element selection and auditing
 * - Artifact management
 */
import React, { useState, useCallback } from 'react';
import { FrameOverlay } from './FrameOverlay.js';
import { ToolbarPanel } from './ToolbarPanel.js';
import { DrawingCanvas } from './DrawingCanvas.js';
import { DesignSystemEvaluatorLite } from '../designSystemEvaluator-lite.js';
export function IntegratedPanel({ client, port, designSystem }) {
    const [isEnabled, setIsEnabled] = useState(true);
    const [isDocked, setIsDocked] = useState(false);
    const [activeTools, setActiveTools] = useState(new Set());
    const [writingBoxContent, setWritingBoxContent] = useState('');
    const [artifacts, setArtifacts] = useState([]);
    const [drawingActive, setDrawingActive] = useState(false);
    const [selectedElement, setSelectedElement] = useState(null);
    const [auditResult, setAuditResult] = useState(null);
    // Initialize evaluator (Sigil optional, works standalone)
    const evaluator = React.useMemo(() => new DesignSystemEvaluatorLite(), []);
    // Handle tool clicks
    const handleToolClick = useCallback((tool) => {
        const newTools = new Set(activeTools);
        if (tool === 'draw') {
            setDrawingActive(!drawingActive);
            if (!drawingActive) {
                newTools.add(tool);
            }
            else {
                newTools.delete(tool);
            }
        }
        else if (tool === 'pick') {
            // Element picker mode
            const body = document.body;
            const originalCursor = body.style.cursor;
            body.style.cursor = 'crosshair';
            const handlePickClick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const element = e.target;
                if (element && element !== body) {
                    setSelectedElement(element);
                    // Run audit immediately
                    const selector = element.className
                        ? `.${element.className.split(' ')[0]}`
                        : element.tagName.toLowerCase();
                    const audit = evaluator.auditElement(element, selector);
                    setAuditResult(audit);
                    // Create artifact
                    const artifact = {
                        id: `audit-${Date.now()}`,
                        name: `Audit: ${selector}`,
                        type: 'audit',
                        data: audit,
                        timestamp: Date.now(),
                    };
                    setArtifacts([...artifacts, artifact]);
                }
                body.style.cursor = originalCursor;
                document.removeEventListener('click', handlePickClick, true);
                newTools.delete('pick');
                setActiveTools(newTools);
            };
            document.addEventListener('click', handlePickClick, true);
            newTools.add(tool);
        }
        else if (tool === 'audit' && selectedElement) {
            const selector = selectedElement.className
                ? `.${selectedElement.className.split(' ')[0]}`
                : selectedElement.tagName.toLowerCase();
            const audit = evaluator.auditElement(selectedElement, selector);
            setAuditResult(audit);
            const artifact = {
                id: `audit-${Date.now()}`,
                name: `Audit: ${selector}`,
                type: 'audit',
                data: audit,
                timestamp: Date.now(),
            };
            setArtifacts([...artifacts, artifact]);
        }
        else if (tool === 'chat') {
            if (writingBoxContent.trim()) {
                // Send to Claude Code
                client.send({
                    type: 'agent-message',
                    content: writingBoxContent,
                });
                setWritingBoxContent('');
                const artifact = {
                    id: `chat-${Date.now()}`,
                    name: 'Chat: ' + writingBoxContent.substring(0, 30),
                    type: 'chat',
                    data: { message: writingBoxContent },
                    timestamp: Date.now(),
                };
                setArtifacts([...artifacts, artifact]);
            }
        }
        setActiveTools(newTools);
    }, [activeTools, drawingActive, selectedElement, evaluator, artifacts, client, writingBoxContent]);
    const handleRemoveArtifact = useCallback((id) => {
        setArtifacts(artifacts.filter(a => a.id !== id));
    }, [artifacts]);
    const handleDrawingClose = () => {
        setDrawingActive(false);
        const newTools = new Set(activeTools);
        newTools.delete('draw');
        setActiveTools(newTools);
    };
    const handleSaveDrawing = (image, bounds) => {
        const artifact = {
            id: `drawing-${Date.now()}`,
            name: 'Drawing ' + new Date().toLocaleTimeString(),
            type: 'drawing',
            data: { image, bounds },
            timestamp: Date.now(),
        };
        setArtifacts([...artifacts, artifact]);
    };
    return (_jsxs(_Fragment, { children: [_jsx(FrameOverlay, { isEnabled: isEnabled, onToggle: setIsEnabled, isDocked: isDocked, onDockToggle: setIsDocked, children: auditResult && (_jsxs("div", { className: "dide-audit-display", children: [_jsx("h3", { children: "Audit Results" }), _jsxs("div", { className: "audit-score", children: ["Score: ", auditResult.score, "/100"] }), auditResult.issues && auditResult.issues.length > 0 && (_jsxs("div", { className: "audit-issues", children: [_jsxs("h4", { children: ["Issues (", auditResult.issues.length, ")"] }), auditResult.issues.map((issue, idx) => (_jsxs("div", { className: "issue-item", "data-severity": issue.severity, children: [_jsx("span", { className: "issue-type", children: issue.type }), _jsx("span", { className: "issue-message", children: issue.message }), _jsx("span", { className: "issue-suggestion", children: issue.suggestion })] }, idx)))] })), auditResult.suggestions && auditResult.suggestions.length > 0 && (_jsxs("div", { className: "audit-suggestions", children: [_jsx("h4", { children: "Suggestions" }), auditResult.suggestions.map((s, idx) => (_jsxs("div", { className: "suggestion-item", children: [_jsx("strong", { children: s.title }), _jsx("p", { children: s.description }), s.url && (_jsx("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", children: "Learn more \u2192" }))] }, idx)))] }))] })) }), isEnabled && (_jsx(ToolbarPanel, { onToolClick: handleToolClick, activeTools: activeTools, artifacts: artifacts, onRemoveArtifact: handleRemoveArtifact, writingBoxContent: writingBoxContent, onWritingBoxChange: setWritingBoxContent })), drawingActive && (_jsx(DrawingCanvas, { isActive: drawingActive, onClose: handleDrawingClose, onSaveDrawing: handleSaveDrawing })), _jsx("style", { children: `
        /* Audit display in frame */
        .dide-audit-display {
          padding: var(--dide-space-4);
          font-size: 12px;
        }

        .dide-audit-display h3 {
          margin: 0 0 var(--dide-space-3) 0;
          font-size: 14px;
          color: var(--dide-cream-text);
        }

        .audit-score {
          padding: var(--dide-space-3);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
          margin-bottom: var(--dide-space-3);
          font-size: 13px;
          font-weight: 600;
          color: var(--dide-cream-accent);
        }

        .audit-issues {
          margin-bottom: var(--dide-space-4);
        }

        .audit-issues h4,
        .audit-suggestions h4 {
          margin: 0 0 var(--dide-space-2) 0;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--dide-cream-text-secondary);
        }

        .issue-item {
          padding: var(--dide-space-2);
          margin-bottom: var(--dide-space-2);
          border-left: 2px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          background: var(--dide-cream-surface);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .issue-item[data-severity="error"] {
          border-left-color: var(--dide-cream-error);
          background: rgba(200, 90, 84, 0.05);
        }

        .issue-item[data-severity="warning"] {
          border-left-color: var(--dide-cream-warn);
          background: rgba(200, 154, 96, 0.05);
        }

        .issue-item[data-severity="info"] {
          border-left-color: var(--dide-cream-info);
          background: rgba(90, 127, 184, 0.05);
        }

        .issue-type {
          font-weight: 600;
          color: var(--dide-cream-text);
          font-size: 11px;
          text-transform: uppercase;
        }

        .issue-message {
          color: var(--dide-cream-text-secondary);
          font-family: var(--dide-mono);
        }

        .issue-suggestion {
          color: var(--dide-cream-text-tertiary);
          font-style: italic;
          font-size: 11px;
        }

        .audit-suggestions {
          margin-top: var(--dide-space-4);
        }

        .suggestion-item {
          padding: var(--dide-space-2);
          margin-bottom: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
        }

        .suggestion-item strong {
          display: block;
          color: var(--dide-cream-text);
          margin-bottom: 4px;
          font-size: 11px;
        }

        .suggestion-item p {
          margin: 0 0 4px 0;
          color: var(--dide-cream-text-secondary);
          line-height: 1.4;
        }

        .suggestion-item a {
          font-size: 10px;
          color: var(--dide-cream-accent);
          text-decoration: none;
        }

        .suggestion-item a:hover {
          text-decoration: underline;
        }
      ` })] }));
}
//# sourceMappingURL=IntegratedPanel.js.map