import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Design IDE overlay: Premium redesign with icons, commands palette,
// smooth animations, and component library patterns (Radix-inspired).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, Zap, MessageSquare, Package, Pencil, ChevronRight, AlertCircle, CheckCircle, Info, AlertTriangle, Send, Loader, X, Home } from 'lucide-react';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import { ElementPicker } from './elementPicker.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { CREAM_CSS } from './cream-theme.css.js';
const DRAW_COLORS = ['#ff4757', '#f5a623', '#2dd48f', '#5b9bff', '#ffffff'];
function Dot({ ok }) {
    return _jsx("span", { className: "dide-dot", "data-ok": ok });
}
function Icon({ icon: IconComponent, size = 16 }) {
    return _jsx(IconComponent, { size: size });
}
const COMMANDS = [
    {
        id: 'select',
        name: 'Select Element',
        desc: 'Click an element to audit it',
        icon: Search,
        action: 'select'
    },
    {
        id: 'audit',
        name: 'Audit Page',
        desc: 'Run design-system audit on entire page',
        icon: Zap,
        action: 'audit'
    },
    {
        id: 'capture',
        name: 'Capture Version',
        desc: 'Save a screenshot of the current state',
        icon: Package,
        action: 'capture'
    },
    {
        id: 'draw',
        name: 'Annotate',
        desc: 'Draw on the page and send to agent',
        icon: Pencil,
        action: 'draw'
    }
];
export const DesignIDEPanel = ({ designSystem, client, port }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [tab, setTab] = useState('home');
    const [connection, setConnection] = useState('connecting');
    const [agentAvailable, setAgentAvailable] = useState(false);
    // audit state
    const [picking, setPicking] = useState(false);
    const [selectedSelector, setSelectedSelector] = useState(null);
    const [elementAudit, setElementAudit] = useState(null);
    const [pageAudit, setPageAudit] = useState(null);
    // chat state
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [streaming, setStreaming] = useState(false);
    const [includeContext, setIncludeContext] = useState(true);
    const chatEndRef = useRef(null);
    // versions state
    const [versions, setVersions] = useState([]);
    const [compare, setCompare] = useState([]);
    const [capturing, setCapturing] = useState(false);
    // draw state
    const [drawing, setDrawing] = useState(false);
    const [drawNote, setDrawNote] = useState('');
    const [drawColor, setDrawColor] = useState(DRAW_COLORS[0]);
    const [sendingDrawing, setSendingDrawing] = useState(false);
    const canvasRef = useRef(null);
    const strokingRef = useRef(false);
    const evaluator = useMemo(() => new DesignSystemEvaluator(designSystem), [designSystem]);
    const picker = useMemo(() => new ElementPicker(), []);
    const daemonBase = `http://localhost:${port}`;
    // Inject cream stylesheet + Inter once
    useEffect(() => {
        if (!document.querySelector('style[data-design-ide="css"]')) {
            const style = document.createElement('style');
            style.setAttribute('data-design-ide', 'css');
            style.textContent = CREAM_CSS;
            document.head.appendChild(style);
        }
        if (!document.querySelector('link[data-design-ide="font"]')) {
            const link = document.createElement('link');
            link.setAttribute('data-design-ide', 'font');
            link.rel = 'stylesheet';
            link.href = 'https://rsms.me/inter/inter.css';
            document.head.appendChild(link);
        }
    }, []);
    // Dock page when frame is open (not drawing/picking)
    const docked = isOpen && !drawing && !picking;
    useEffect(() => {
        document.documentElement.classList.toggle('dide-docked', docked);
        return () => document.documentElement.classList.remove('dide-docked');
    }, [docked]);
    // ---- WebSocket wiring ----
    useEffect(() => {
        const offMsg = client.onMessage((msg) => {
            switch (msg.type) {
                case 'hello':
                    setAgentAvailable(msg.agentAvailable);
                    break;
                case 'versions':
                    setVersions(msg.versions);
                    break;
                case 'version-saved':
                    setVersions((prev) => [...prev, msg.version]);
                    setCapturing(false);
                    break;
                case 'agent-chunk':
                    setMessages((prev) => {
                        const last = prev[prev.length - 1];
                        if (last?.role === 'assistant') {
                            return [...prev.slice(0, -1), { role: 'assistant', content: last.content + msg.content }];
                        }
                        return [...prev, { role: 'assistant', content: msg.content }];
                    });
                    break;
                case 'agent-done':
                    setStreaming(false);
                    break;
                case 'agent-error':
                    setStreaming(false);
                    setSendingDrawing(false);
                    setMessages((prev) => [...prev, { role: 'system', content: `Error: ${msg.message}` }]);
                    break;
                case 'drawing-saved':
                    setSendingDrawing(false);
                    break;
            }
        });
        const offState = client.onStateChange(setConnection);
        client.connect();
        return () => {
            offMsg();
            offState();
        };
    }, [client]);
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    // ---- Actions ----
    const startPicking = useCallback(() => {
        setPicking(true);
        picker.start(({ element, selector }) => {
            const audit = evaluator.auditElement(element, selector);
            setSelectedSelector(selector);
            setElementAudit(audit);
            setPicking(false);
            setIsOpen(true);
            setTab('audit');
        }, () => setPicking(false));
    }, [picker, evaluator]);
    const runPageAudit = useCallback(() => {
        const result = evaluator.evaluateViewport();
        setPageAudit(result);
        client.send({ type: 'audit-report', url: window.location.href, result });
        setTab('audit');
    }, [evaluator, client]);
    const sendChat = useCallback(() => {
        const content = input.trim();
        if (!content || streaming)
            return;
        setMessages((prev) => [...prev, { role: 'user', content }]);
        setInput('');
        setStreaming(true);
        client.send({
            type: 'agent-message',
            content,
            context: includeContext
                ? {
                    url: window.location.href,
                    selectedElement: selectedSelector ?? undefined,
                    audit: elementAudit,
                    pageAudit
                }
                : undefined
        });
    }, [input, streaming, client, includeContext, selectedSelector, elementAudit, pageAudit]);
    const captureVersion = useCallback(async () => {
        setCapturing(true);
        try {
            const screenshot = await capturePage();
            client.send({
                type: 'capture-version',
                name: `Version ${versions.length + 1}`,
                url: window.location.href,
                screenshot
            });
            setTab('versions');
        }
        catch (e) {
            setCapturing(false);
            setMessages((prev) => [...prev, { role: 'system', content: `Screenshot failed: ${e}` }]);
        }
    }, [client, versions.length]);
    const handleCommand = (action) => {
        switch (action) {
            case 'select':
                startPicking();
                break;
            case 'audit':
                runPageAudit();
                break;
            case 'capture':
                captureVersion();
                break;
            case 'draw':
                setTab('draw');
                break;
        }
    };
    // ---- Draw ----
    useEffect(() => {
        if (!drawing)
            return;
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
        }
        const onKey = (e) => {
            if (e.key === 'Escape')
                setDrawing(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [drawing]);
    const finishDrawing = useCallback(async (sendToAgent) => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        setSendingDrawing(true);
        try {
            const composite = await compositeWithAnnotations(canvas);
            client.send({
                type: 'drawing-snapshot',
                screenshot: composite,
                note: drawNote || undefined,
                sendToAgent,
                url: window.location.href
            });
            if (sendToAgent) {
                setMessages((prev) => [
                    ...prev,
                    { role: 'user', content: `[annotated screenshot] ${drawNote || 'Implement the annotated changes.'}` }
                ]);
                setStreaming(true);
                setTab('chat');
            }
        }
        catch (e) {
            setSendingDrawing(false);
            setMessages((prev) => [...prev, { role: 'system', content: `Annotation capture failed: ${e}` }]);
        }
        setDrawing(false);
        setDrawNote('');
    }, [client, drawNote]);
    // ---- Helpers ----
    const renderViolations = (violations) => (_jsxs("div", { children: [violations.length === 0 && (_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--dide-oklch-ok)' }, children: [_jsx(CheckCircle, { size: 16 }), " Clean. No violations."] })), violations.map((v, i) => (_jsxs("div", { className: "dide-card dide-violation", "data-severity": v.severity, children: [_jsxs("div", { className: "dide-violation-kind", style: { display: 'flex', alignItems: 'center', gap: 6 }, children: [v.severity === 'error' && _jsx(AlertCircle, { size: 12 }), v.severity === 'warning' && _jsx(AlertTriangle, { size: 12 }), v.severity === 'info' && _jsx(Info, { size: 12 }), _jsxs("span", { children: [v.type, " \u00B7 ", v.severity] })] }), _jsx("div", { style: { marginTop: 4 }, children: v.message }), v.suggestion && _jsx("div", { className: "dide-violation-suggestion", children: v.suggestion })] }, i)))] }));
    const compareVersions = compare.map((id) => versions.find((v) => v.id === id)).filter(Boolean);
    // ---- Draw Mode ----
    if (drawing) {
        return (_jsxs("div", { "data-design-ide": "draw", children: [_jsx("canvas", { ref: canvasRef, "data-design-ide": "canvas", style: { position: 'fixed', inset: 0, zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }, onPointerDown: (e) => {
                        const ctx = canvasRef.current?.getContext('2d');
                        if (!ctx)
                            return;
                        strokingRef.current = true;
                        ctx.strokeStyle = drawColor;
                        ctx.beginPath();
                        ctx.moveTo(e.clientX, e.clientY);
                    }, onPointerMove: (e) => {
                        if (!strokingRef.current)
                            return;
                        const ctx = canvasRef.current?.getContext('2d');
                        if (!ctx)
                            return;
                        ctx.lineTo(e.clientX, e.clientY);
                        ctx.stroke();
                    }, onPointerUp: () => (strokingRef.current = false) }), _jsxs("div", { className: "dide-draw-toolbar", "data-design-ide": "draw-toolbar", children: [DRAW_COLORS.map((c) => (_jsx("button", { className: "dide-swatch", "data-selected": drawColor === c, style: { background: c }, onClick: () => setDrawColor(c), title: `Color: ${c}` }, c))), _jsx("input", { className: "dide-input", style: { width: 220, flex: 'none' }, value: drawNote, onChange: (e) => setDrawNote(e.target.value), placeholder: "What should change?" }), _jsxs("button", { className: "dide-btn", disabled: sendingDrawing, onClick: () => finishDrawing(true), children: [sendingDrawing && _jsx(Loader, { size: 14 }), sendingDrawing ? 'Sending...' : 'Send to agent'] }), _jsx("button", { className: "dide-btn-ghost", onClick: () => finishDrawing(false), children: "Save" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => setDrawing(false), children: _jsx(X, { size: 14 }) })] })] }));
    }
    if (picking)
        return null;
    if (!isOpen) {
        return (_jsx("button", { "data-design-ide": "handle", className: "dide-handle", onClick: () => setIsOpen(true), title: "Open Design IDE", children: "\u25D0 DESIGN" }));
    }
    return (_jsxs("div", { "data-design-ide": "root", className: "dide-rail", children: [_jsxs("div", { className: "dide-header", children: [_jsxs("span", { className: "dide-wordmark", children: ["\u25D0 Design IDE ", _jsx("small", { children: designSystem.name })] }), _jsxs("span", { className: "dide-status", children: [_jsxs("span", { children: [_jsx(Dot, { ok: connection === 'open' }), connection === 'open' ? 'live' : connection] }), _jsxs("span", { children: [_jsx(Dot, { ok: agentAvailable }), "agent"] }), _jsx("button", { className: "dide-iconbtn", onClick: () => setIsOpen(false), title: "Collapse", children: _jsx(ChevronRight, { size: 16 }) })] })] }), _jsx("div", { className: "dide-tabs", children: [
                    ['home', 'Home', Home],
                    ['audit', 'Audit', Zap],
                    ['chat', 'Chat', MessageSquare],
                    ['versions', 'Versions', Package],
                    ['draw', 'Draw', Pencil]
                ].map(([t, label, IconComponent]) => (_jsxs("button", { className: "dide-tab", "data-active": tab === t, onClick: () => setTab(t), children: [_jsx(IconComponent, { size: 13 }), label] }, t))) }), _jsxs("div", { className: "dide-body", children: [tab === 'home' && (_jsxs("div", { children: [_jsx("div", { className: "dide-label", style: { marginBottom: 12 }, children: "Quick Actions" }), _jsx("div", { className: "dide-commands", children: COMMANDS.map((cmd) => (_jsxs("button", { className: "dide-cmd", onClick: () => handleCommand(cmd.action), style: { background: 'transparent', border: 'none', padding: 0 }, children: [_jsx("div", { className: "dide-cmd-icon", children: _jsx(Icon, { icon: cmd.icon, size: 16 }) }), _jsxs("div", { className: "dide-cmd-text", children: [_jsx("div", { className: "dide-cmd-name", children: cmd.name }), _jsx("div", { className: "dide-cmd-desc", children: cmd.desc })] })] }, cmd.id))) })] })), tab === 'audit' && (_jsxs("div", { children: [_jsxs("div", { style: { display: 'flex', gap: 8, marginBottom: 16 }, children: [_jsxs("button", { className: "dide-btn", style: { flex: 1 }, onClick: startPicking, children: [_jsx(Search, { size: 13 }), " Select element"] }), _jsxs("button", { className: "dide-btn-secondary", style: { flex: 1 }, onClick: runPageAudit, children: [_jsx(Zap, { size: 13 }), " Audit page"] })] }), elementAudit && (_jsxs("div", { style: { marginBottom: 24 }, children: [_jsx("div", { className: "dide-label", children: "Selected Element" }), _jsx("div", { className: "dide-mono", style: { fontSize: 11, color: 'var(--dide-oklch-accent)', marginBottom: 8, wordBreak: 'break-all' }, children: selectedSelector }), _jsx("div", { className: "dide-scores", children: _jsxs("div", { children: [_jsx("div", { className: "dide-score-value", style: {
                                                        color: elementAudit.score >= 80
                                                            ? 'var(--dide-oklch-ok)'
                                                            : elementAudit.score >= 50
                                                                ? 'var(--dide-oklch-warn)'
                                                                : 'var(--dide-oklch-error)'
                                                    }, children: elementAudit.score }), _jsx("div", { className: "dide-score-label", children: "/ 100" })] }) }), renderViolations(elementAudit.violations)] })), pageAudit && (_jsxs("div", { children: [_jsx("div", { className: "dide-label", children: "Page Audit Results" }), _jsxs("div", { className: "dide-scores", children: [_jsxs("div", { children: [_jsx("div", { className: "dide-score-value", children: pageAudit.health }), _jsx("div", { className: "dide-score-label", children: "health" })] }), _jsxs("div", { children: [_jsxs("div", { className: "dide-score-value", children: [pageAudit.tokenCoverage, "%"] }), _jsx("div", { className: "dide-score-label", children: "token coverage" })] })] }), pageAudit.insights.map((ins, i) => (_jsxs("div", { className: "dide-muted", style: { fontSize: 12, marginBottom: 4 }, children: ["\u00B7 ", ins] }, i))), _jsx("div", { style: { marginTop: 12 }, children: renderViolations(pageAudit.violations.slice(0, 8)) })] })), !elementAudit && !pageAudit && (_jsxs("div", { className: "dide-empty", children: ["Select an element or run an audit", _jsx("br", {}), "to see design-system findings."] }))] })), tab === 'chat' && (_jsxs("div", { style: { display: 'flex', flexDirection: 'column', height: '100%' }, children: [_jsxs("div", { style: { flex: 1, overflowY: 'auto', marginBottom: 8 }, children: [messages.length === 0 && (_jsx("div", { className: "dide-empty", children: agentAvailable
                                            ? 'Ask the agent to improve your UI. Selected element context is sent automatically.'
                                            : 'Claude Code CLI not detected on daemon host.' })), messages.map((m, i) => (_jsx("div", { className: "dide-msg", "data-role": m.role, children: m.content }, i))), streaming && _jsx("div", { className: "dide-thinking", children: "agent is working" }), _jsx("div", { ref: chatEndRef })] }), _jsxs("label", { className: "dide-checkbox", children: [_jsx("input", { type: "checkbox", checked: includeContext, onChange: (e) => setIncludeContext(e.target.checked) }), "include element + audit context"] }), _jsxs("div", { style: { display: 'flex', gap: 8 }, children: [_jsx("input", { className: "dide-input", value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => e.key === 'Enter' && sendChat(), placeholder: agentAvailable ? 'Use semantic spacing tokens…' : 'Agent unavailable', disabled: !agentAvailable }), streaming ? (_jsx("button", { className: "dide-btn-ghost", onClick: () => {
                                            client.send({ type: 'abort-agent' });
                                            setStreaming(false);
                                        }, title: "Stop agent", children: _jsx(X, { size: 14 }) })) : (_jsx("button", { className: "dide-btn", onClick: sendChat, disabled: !agentAvailable, title: "Send message", children: _jsx(Send, { size: 14 }) }))] })] })), tab === 'versions' && (_jsxs("div", { children: [_jsxs("button", { className: "dide-btn", style: { width: '100%', marginBottom: 16 }, onClick: captureVersion, disabled: capturing, children: [_jsx(Package, { size: 13 }), capturing ? 'Capturing…' : 'Capture version'] }), compareVersions.length === 2 && (_jsxs("div", { style: { marginBottom: 16 }, children: [_jsx("div", { className: "dide-label", children: "Side-by-side Comparison" }), _jsx("div", { className: "dide-compare", children: compareVersions.map((v) => (_jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [_jsx("img", { src: `${daemonBase}${v.screenshotPath}` }), _jsxs("div", { className: "dide-faint dide-num", style: { fontSize: 10, marginTop: 3 }, children: [v.name, " \u00B7 ", new Date(v.timestamp).toLocaleTimeString()] })] }, v.id))) })] })), versions.length === 0 && (_jsxs("div", { className: "dide-empty", children: ["No versions captured yet.", _jsx("br", {}), "Capture the current state to compare iterations."] })), [...versions].reverse().map((v) => (_jsxs("div", { className: "dide-version", "data-selected": compare.includes(v.id), onClick: () => setCompare((prev) => (prev.includes(v.id) ? prev.filter((x) => x !== v.id) : [...prev.slice(-1), v.id])), children: [_jsx("img", { src: `${daemonBase}${v.screenshotPath}` }), _jsxs("div", { style: { fontSize: 12, minWidth: 0 }, children: [_jsx("div", { children: v.name }), _jsx("div", { className: "dide-faint dide-num", style: { fontSize: 10.5 }, children: new Date(v.timestamp).toLocaleString() })] })] }, v.id))), versions.length > 0 && (_jsx("div", { className: "dide-faint", style: { fontSize: 10.5, marginTop: 8 }, children: "Click two to compare side by side." }))] })), tab === 'draw' && (_jsxs("div", { children: [_jsxs("button", { className: "dide-btn", style: { width: '100%', marginBottom: 12 }, onClick: () => setDrawing(true), children: [_jsx(Pencil, { size: 13 }), " Start annotating"] }), _jsx("p", { className: "dide-muted", style: { fontSize: 12, lineHeight: 1.6 }, children: "Draw directly on your app. Add a note, then send to Claude \u2014 it reads annotated screenshots and edits your source files." })] }))] })] }));
};
//# sourceMappingURL=DesignIDEPanel.js.map