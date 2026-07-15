import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, Ban, Camera, Check, CheckCircle, ChevronRight, Command, Compass, ExternalLink, History, Info, LayoutGrid, Loader2, MessageSquare, Monitor, MousePointer2, Palette, Pencil, RotateCcw, Search, Send, SlidersHorizontal, Smartphone, Sparkles, Star, Tablet, Trash2, X, Zap } from 'lucide-react';
import { COMPONENT_LIBRARIES, getComponentLibrariesFor } from '../componentLibrary-v2.js';
import { DESIGN_FIXTURES } from '../designFixtures.js';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import { CREAM_CSS } from './cream-theme.css.js';
import { ElementPicker } from './elementPicker.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { STUDIO_CSS } from './studio-theme.css.js';
const DRAW_COLORS = ['#ef4f32', '#2364ff', '#171512', '#f3b61f', '#ffffff'];
const TAB_ITEMS = [
    ['overview', 'Studio', Sparkles],
    ['brief', 'Brief', Compass],
    ['inspect', 'Inspect', MousePointer2],
    ['agent', 'Agent', MessageSquare],
    ['versions', 'History', History],
    ['board', 'Board', LayoutGrid],
    ['tokens', 'Tokens', SlidersHorizontal]
];
function scoreTone(score) {
    if (score >= 80)
        return 'good';
    if (score >= 55)
        return 'warn';
    return 'bad';
}
function tokenCssName(name) {
    return `--${name.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}`;
}
function Dot({ ok }) {
    return _jsx("span", { className: "dide-dot", "data-ok": ok });
}
export function DesignIDEPanel({ designSystem: initialDesignSystem, client, port }) {
    const [isOpen, setIsOpen] = useState(() => localStorage.getItem('design-ide:open') !== 'false');
    const [tab, setTab] = useState('overview');
    const [connection, setConnection] = useState('connecting');
    const [agentAvailable, setAgentAvailable] = useState(false);
    const [agentProvider, setAgentProvider] = useState('none');
    const [projectName, setProjectName] = useState('project');
    const [viewport, setViewport] = useState('desktop');
    const [panelWidth, setPanelWidth] = useState(() => Number(localStorage.getItem('design-ide:width') ?? 468));
    const [commandOpen, setCommandOpen] = useState(false);
    const [commandQuery, setCommandQuery] = useState('');
    const commandDialogRef = useRef(null);
    const [picking, setPicking] = useState(false);
    const [selectedSelector, setSelectedSelector] = useState(null);
    const [selectedTag, setSelectedTag] = useState(null);
    const [elementAudit, setElementAudit] = useState(null);
    const [pageAudit, setPageAudit] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [streaming, setStreaming] = useState(false);
    const [includeContext, setIncludeContext] = useState(true);
    const [versions, setVersions] = useState([]);
    const [compare, setCompare] = useState([]);
    const [captureName, setCaptureName] = useState('');
    const [captureNote, setCaptureNote] = useState('');
    const [capturing, setCapturing] = useState(false);
    const [drawing, setDrawing] = useState(false);
    const [drawColor, setDrawColor] = useState(DRAW_COLORS[0]);
    const [drawNote, setDrawNote] = useState('');
    const [sendingDrawing, setSendingDrawing] = useState(false);
    const [lastDrawingPath, setLastDrawingPath] = useState();
    const [brief, setBrief] = useState({
        id: `brief-${Date.now()}`,
        objective: '', audience: '', direction: '', tension: '', forbidden: '',
        acceptanceCriteria: [], fixtureIds: [], status: 'draft', updatedAt: Date.now()
    });
    const [designSystem, setDesignSystem] = useState(initialDesignSystem);
    const [tokenCategory, setTokenCategory] = useState('all');
    const [boardQuery, setBoardQuery] = useState('');
    const [fixtureFilter, setFixtureFilter] = useState('all');
    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('design-ide:favorites') ?? '[]');
        }
        catch {
            return [];
        }
    });
    const canvasRef = useRef(null);
    const strokingRef = useRef(false);
    const chatEndRef = useRef(null);
    const evaluator = useMemo(() => new DesignSystemEvaluator(designSystem), [designSystem]);
    const picker = useMemo(() => new ElementPicker(), []);
    const daemonBase = `http://127.0.0.1:${port}`;
    useEffect(() => {
        if (!document.querySelector('style[data-design-ide="css"]')) {
            const style = document.createElement('style');
            style.setAttribute('data-design-ide', 'css');
            style.textContent = `${CREAM_CSS}\n${STUDIO_CSS}`;
            document.head.appendChild(style);
        }
    }, []);
    useEffect(() => {
        localStorage.setItem('design-ide:open', String(isOpen));
        document.documentElement.classList.toggle('dide-docked', isOpen && !drawing && !picking);
        return () => document.documentElement.classList.remove('dide-docked');
    }, [isOpen, drawing, picking]);
    useEffect(() => {
        document.documentElement.style.setProperty('--dide-studio-width', `${panelWidth}px`);
        localStorage.setItem('design-ide:width', String(panelWidth));
    }, [panelWidth]);
    useEffect(() => {
        document.documentElement.dataset.dideViewport = viewport;
        return () => { delete document.documentElement.dataset.dideViewport; };
    }, [viewport]);
    useEffect(() => {
        localStorage.setItem('design-ide:favorites', JSON.stringify(favorites));
    }, [favorites]);
    useEffect(() => {
        const offMessage = client.onMessage((message) => {
            switch (message.type) {
                case 'hello':
                    setAgentAvailable(message.agentAvailable);
                    setAgentProvider(message.agentProvider);
                    setProjectName(message.projectName);
                    break;
                case 'session':
                    setMessages(message.messages);
                    break;
                case 'session-cleared':
                    setMessages([]);
                    break;
                case 'versions':
                    setVersions(message.versions);
                    break;
                case 'version-saved':
                    setVersions((current) => [...current, message.version]);
                    setCapturing(false);
                    setCaptureName('');
                    setCaptureNote('');
                    break;
                case 'version-updated':
                    setVersions((current) => current.map((version) => version.id === message.version.id ? message.version : version));
                    break;
                case 'version-deleted':
                    setVersions((current) => current.filter((version) => version.id !== message.id));
                    setCompare((current) => current.filter((id) => id !== message.id));
                    break;
                case 'version-restored':
                    window.setTimeout(() => window.location.reload(), 350);
                    break;
                case 'agent-chunk':
                    setMessages((current) => {
                        const last = current[current.length - 1];
                        if (last?.status === 'streaming') {
                            return [...current.slice(0, -1), { ...last, content: last.content + message.content }];
                        }
                        return [...current, { id: 'streaming', role: 'assistant', content: message.content, timestamp: Date.now(), status: 'streaming' }];
                    });
                    break;
                case 'agent-done':
                    setStreaming(false);
                    setMessages((current) => current.map((entry) => entry.status === 'streaming' ? { ...entry, content: message.content || entry.content, status: 'complete' } : entry));
                    break;
                case 'agent-error':
                    setStreaming(false);
                    setSendingDrawing(false);
                    setCapturing(false);
                    setMessages((current) => [...current, { id: `error-${Date.now()}`, role: 'system', content: message.message, timestamp: Date.now(), status: 'error' }]);
                    break;
                case 'drawing-saved':
                    setSendingDrawing(false);
                    setLastDrawingPath(message.path);
                    break;
                case 'brief':
                    setBrief(message.brief);
                    break;
                case 'token-updated':
                    setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [message.name]: { ...current.tokens[message.name], value: message.value } } }));
                    break;
            }
        });
        const offState = client.onStateChange(setConnection);
        client.connect();
        return () => { offMessage(); offState(); };
    }, [client]);
    useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
    useEffect(() => {
        const dialog = commandDialogRef.current;
        if (!dialog)
            return;
        if (commandOpen && !dialog.open)
            dialog.showModal();
        if (!commandOpen && dialog.open)
            dialog.close();
    }, [commandOpen]);
    useEffect(() => {
        const onKey = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                setCommandOpen((open) => !open);
            }
            if (event.key === 'Escape') {
                setCommandOpen(false);
                if (drawing)
                    setDrawing(false);
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [drawing]);
    useEffect(() => {
        if (!drawing)
            return;
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const context = canvas.getContext('2d');
        if (context) {
            context.lineWidth = 3;
            context.lineCap = 'round';
            context.lineJoin = 'round';
        }
    }, [drawing]);
    const startPicking = useCallback(() => {
        setPicking(true);
        setIsOpen(false);
        picker.start(({ element, selector }) => {
            const audit = evaluator.auditElement(element, selector);
            setSelectedSelector(selector);
            setSelectedTag(element.tagName.toLowerCase());
            setElementAudit(audit);
            setPicking(false);
            setIsOpen(true);
            setTab('inspect');
        }, () => { setPicking(false); setIsOpen(true); });
    }, [picker, evaluator]);
    const runPageAudit = useCallback(() => {
        const result = evaluator.evaluateViewport();
        setPageAudit(result);
        client.send({ type: 'audit-report', url: window.location.href, result });
        setTab('inspect');
    }, [client, evaluator]);
    const sendChat = useCallback(() => {
        const content = input.trim();
        if (!content || streaming)
            return;
        setMessages((current) => [...current, { id: `local-${Date.now()}`, role: 'user', content, timestamp: Date.now(), status: 'complete' }]);
        setInput('');
        setStreaming(true);
        client.send({
            type: 'agent-message',
            content,
            context: includeContext ? { url: window.location.href, selectedElement: selectedSelector ?? undefined, audit: elementAudit, pageAudit } : undefined
        });
    }, [client, elementAudit, includeContext, input, pageAudit, selectedSelector, streaming]);
    const captureVersion = useCallback(async () => {
        setCapturing(true);
        try {
            const screenshot = await capturePage();
            client.send({
                type: 'capture-version',
                name: captureName.trim() || `Iteration ${versions.length + 1}`,
                note: captureNote.trim() || undefined,
                url: window.location.href,
                screenshot,
                audit: pageAudit ? { health: pageAudit.health, tokenCoverage: pageAudit.tokenCoverage } : undefined,
                context: { selectedElement: selectedSelector ?? undefined, drawingPath: lastDrawingPath }
            });
            setTab('versions');
        }
        catch (error) {
            setCapturing(false);
            setMessages((current) => [...current, { id: `capture-error-${Date.now()}`, role: 'system', content: `Capture failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
        }
    }, [captureName, captureNote, client, lastDrawingPath, pageAudit, selectedSelector, versions.length]);
    const saveBrief = useCallback((status) => {
        client.send({ type: 'brief-update', brief: { ...brief, fixtureIds: favorites, status, updatedAt: Date.now() } });
    }, [brief, client, favorites]);
    const reviseVersion = useCallback((version) => {
        setInput(`Revise ${version.name}: `);
        setTab('agent');
    }, []);
    const adjustSelected = useCallback((property) => {
        if (!selectedSelector)
            return;
        setInput(`Adjust the ${property} of ${selectedSelector}. Preserve the locked brief, use existing project tokens, and explain the evidence you will verify.`);
        setTab('agent');
    }, [selectedSelector]);
    const finishDrawing = useCallback(async (sendToAgent) => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        setSendingDrawing(true);
        try {
            const screenshot = await compositeWithAnnotations(canvas);
            client.send({ type: 'drawing-snapshot', screenshot, note: drawNote || undefined, sendToAgent, url: window.location.href });
            if (sendToAgent) {
                setStreaming(true);
                setTab('agent');
            }
        }
        catch (error) {
            setSendingDrawing(false);
            setMessages((current) => [...current, { id: `drawing-error-${Date.now()}`, role: 'system', content: `Annotation failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
        }
        setDrawing(false);
        setIsOpen(true);
        setDrawNote('');
    }, [client, drawNote]);
    const updateToken = (name, value) => {
        const token = designSystem.tokens[name];
        if (!token)
            return;
        setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [name]: { ...token, value } } }));
        document.documentElement.style.setProperty(tokenCssName(name), value);
        client.send({ type: 'token-update', name, value });
    };
    const commands = useMemo(() => [
        { name: 'Select an element', detail: 'Inspect DOM context and design-system fit', icon: MousePointer2, action: startPicking },
        { name: 'Define the design brief', detail: 'Lock the objective, tension, references, and proof criteria', icon: Compass, action: () => setTab('brief') },
        { name: 'Audit the page', detail: 'Run token, spacing, typography, and motion checks', icon: Zap, action: runPageAudit },
        { name: 'Capture an iteration', detail: 'Save screenshot, audit scores, and source snapshot', icon: Camera, action: captureVersion },
        { name: 'Annotate the canvas', detail: 'Draw feedback directly over the running app', icon: Pencil, action: () => { setDrawing(true); setIsOpen(false); } },
        { name: 'Open the Design Board', detail: 'Browse first-class references and component sources', icon: LayoutGrid, action: () => setTab('board') },
        { name: 'Edit design tokens', detail: 'Preview and persist project constraints', icon: Palette, action: () => setTab('tokens') },
        { name: 'Talk to the coding agent', detail: 'Send the current visual context to the configured agent', icon: MessageSquare, action: () => setTab('agent') }
    ], [captureVersion, runPageAudit, startPicking]);
    const visibleCommands = commands.filter((command) => `${command.name} ${command.detail}`.toLowerCase().includes(commandQuery.toLowerCase()));
    const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean);
    const recommendedLibraries = selectedTag ? getComponentLibrariesFor(selectedTag === 'a' ? 'button' : selectedTag) : [];
    const tokenCategories = ['all', ...new Set(Object.values(designSystem.tokens).map((token) => token.category))];
    const visibleTokens = Object.values(designSystem.tokens).filter((token) => tokenCategory === 'all' || token.category === tokenCategory);
    const normalizedBoardQuery = boardQuery.toLowerCase();
    const visibleFixtures = DESIGN_FIXTURES.filter((fixture) => {
        const matchesFilter = fixtureFilter === 'all' || (fixtureFilter === 'favorites' ? favorites.includes(fixture.id) : fixture.kind === fixtureFilter);
        return matchesFilter && `${fixture.title} ${fixture.tags.join(' ')} ${fixture.use}`.toLowerCase().includes(normalizedBoardQuery);
    });
    const visibleLibraries = COMPONENT_LIBRARIES.filter((library) => `${library.name} ${library.description} ${library.bestFor.join(' ')}`.toLowerCase().includes(normalizedBoardQuery)).slice(0, 14);
    const renderViolations = (violations) => (_jsxs("div", { children: [violations.length === 0 && _jsxs("div", { className: "dide-card", children: [_jsx(CheckCircle, { size: 13 }), " Clean. No violations in this pass."] }), violations.map((violation, index) => (_jsxs("div", { className: "dide-card dide-violation", "data-severity": violation.severity, children: [_jsxs("div", { className: "dide-violation-kind", children: [violation.severity === 'error' ? _jsx(AlertCircle, { size: 11 }) : violation.severity === 'warning' ? _jsx(AlertTriangle, { size: 11 }) : _jsx(Info, { size: 11 }), violation.type, " \u00B7 ", violation.severity] }), _jsx("div", { children: violation.message }), violation.suggestion && _jsx("div", { className: "dide-violation-suggestion", children: violation.suggestion })] }, `${violation.type}-${index}`)))] }));
    if (drawing) {
        return (_jsxs("div", { "data-design-ide": "draw", children: [_jsx("canvas", { ref: canvasRef, "data-design-ide": "canvas", style: { position: 'fixed', inset: 0, zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }, onPointerDown: (event) => {
                        const context = canvasRef.current?.getContext('2d');
                        if (!context)
                            return;
                        strokingRef.current = true;
                        context.strokeStyle = drawColor;
                        context.beginPath();
                        context.moveTo(event.clientX, event.clientY);
                    }, onPointerMove: (event) => {
                        if (!strokingRef.current)
                            return;
                        const context = canvasRef.current?.getContext('2d');
                        if (!context)
                            return;
                        context.lineTo(event.clientX, event.clientY);
                        context.stroke();
                    }, onPointerUp: () => { strokingRef.current = false; } }), _jsxs("div", { className: "dide-draw-toolbar", "data-design-ide": "draw-toolbar", children: [DRAW_COLORS.map((color) => _jsx("button", { className: "dide-swatch", "data-selected": drawColor === color, style: { background: color }, onClick: () => setDrawColor(color), "aria-label": `Draw with ${color}` }, color)), _jsx("input", { "aria-label": "Annotation note", className: "dide-input", value: drawNote, onChange: (event) => setDrawNote(event.target.value), placeholder: "Describe the intended change" }), _jsxs("button", { className: "dide-btn", disabled: sendingDrawing, onClick: () => finishDrawing(true), children: [sendingDrawing ? _jsx(Loader2, { size: 13 }) : _jsx(Send, { size: 13 }), " Send"] }), _jsx("button", { className: "dide-btn-ghost", onClick: () => finishDrawing(false), children: "Save" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => { setDrawing(false); setIsOpen(true); }, "aria-label": "Cancel annotation", children: _jsx(X, { size: 13 }) })] })] }));
    }
    if (picking)
        return null;
    if (!isOpen) {
        return _jsx("button", { "data-design-ide": "handle", className: "dide-handle", onClick: () => setIsOpen(true), title: "Open Design IDE", children: "DESIGN / IDE" });
    }
    return (_jsxs(_Fragment, { children: [_jsxs("aside", { "data-design-ide": "root", className: "dide-rail", "aria-label": "Design IDE", children: [_jsx("div", { className: "dide-resize", role: "separator", "aria-label": "Resize Design IDE panel", "aria-orientation": "vertical", "aria-valuemin": 390, "aria-valuemax": 680, "aria-valuenow": panelWidth, tabIndex: 0, onKeyDown: (event) => {
                            if (event.key === 'ArrowLeft')
                                setPanelWidth((width) => Math.min(680, width + 16));
                            if (event.key === 'ArrowRight')
                                setPanelWidth((width) => Math.max(390, width - 16));
                        }, onPointerDown: (event) => {
                            const startX = event.clientX;
                            const startWidth = panelWidth;
                            const onMove = (moveEvent) => setPanelWidth(Math.min(680, Math.max(390, startWidth + startX - moveEvent.clientX)));
                            const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
                            window.addEventListener('pointermove', onMove);
                            window.addEventListener('pointerup', onUp);
                        } }), _jsxs("header", { className: "dide-header", children: [_jsxs("div", { className: "dide-brand", children: [_jsx("div", { className: "dide-mark", children: "D/" }), _jsxs("div", { className: "dide-brand-copy", children: [_jsx("div", { className: "dide-wordmark", children: "Design IDE" }), _jsxs("div", { className: "dide-project", children: [projectName, " \u00B7 ", designSystem.name] })] })] }), _jsxs("div", { className: "dide-status-cluster", children: [_jsxs("div", { className: "dide-status-pill", children: [_jsx(Dot, { ok: connection === 'open' }), connection === 'open' ? 'live' : connection] }), _jsxs("div", { className: "dide-status-pill", children: [_jsx(Dot, { ok: agentAvailable }), agentProvider] }), _jsx("button", { className: "dide-iconbtn", onClick: () => setCommandOpen(true), "aria-label": "Open commands", title: "Commands (\u2318K)", children: _jsx(Command, { size: 14 }) }), _jsx("button", { className: "dide-iconbtn", onClick: () => setIsOpen(false), "aria-label": "Collapse Design IDE", title: "Collapse", children: _jsx(ChevronRight, { size: 15 }) })] })] }), _jsx("nav", { className: "dide-tabs", "aria-label": "Studio sections", role: "tablist", "aria-orientation": "vertical", children: TAB_ITEMS.map(([value, label, Icon]) => (_jsxs("button", { className: "dide-tab", role: "tab", "aria-selected": tab === value, "data-active": tab === value, onClick: () => setTab(value), children: [_jsx(Icon, { size: 14 }), _jsx("span", { children: label })] }, value))) }), _jsxs("main", { className: "dide-body", role: "tabpanel", "aria-label": `${TAB_ITEMS.find(([value]) => value === tab)?.[1]} workspace`, children: [tab === 'overview' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "Live visual development" }), _jsxs("h2", { className: "dide-title", children: ["Shape the interface.", _jsx("br", {}), "Keep the evidence."] }), _jsx("p", { className: "dide-copy", children: "Select the exact DOM, route the right design sources, direct your coding agent, compare iterations, and write durable constraints back into the project." })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Canvas" }), _jsx("div", { className: "dide-viewport-switch", children: [['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]].map(([value, Icon]) => _jsx("button", { "aria-label": `${value} preview`, "aria-pressed": viewport === value, "data-active": viewport === value, onClick: () => setViewport(value), title: `${value} preview`, children: _jsx(Icon, { size: 13 }) }, value)) })] }), _jsxs("div", { className: "dide-action-grid", children: [_jsxs("button", { className: "dide-action", onClick: startPicking, children: [_jsx("span", { className: "dide-action-icon", children: _jsx(MousePointer2, { size: 13 }) }), _jsxs("span", { children: [_jsx("strong", { children: "Select DOM" }), _jsx("span", { children: "Attach precise element and audit context." })] })] }), _jsxs("button", { className: "dide-action", onClick: runPageAudit, children: [_jsx("span", { className: "dide-action-icon", children: _jsx(Zap, { size: 13 }) }), _jsxs("span", { children: [_jsx("strong", { children: "Audit page" }), _jsx("span", { children: "Check tokens, rhythm, type, and motion." })] })] }), _jsxs("button", { className: "dide-action", onClick: () => { setDrawing(true); setIsOpen(false); }, children: [_jsx("span", { className: "dide-action-icon", children: _jsx(Pencil, { size: 13 }) }), _jsxs("span", { children: [_jsx("strong", { children: "Draw feedback" }), _jsx("span", { children: "Mark a region directly over the app." })] })] }), _jsxs("button", { className: "dide-action", onClick: captureVersion, children: [_jsx("span", { className: "dide-action-icon", children: _jsx(Camera, { size: 13 }) }), _jsxs("span", { children: [_jsx("strong", { children: "Capture state" }), _jsx("span", { children: "Save visual, audit, and source evidence." })] })] })] })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Current proof" }), _jsx("button", { className: "dide-iconbtn", onClick: () => setTab('versions'), children: _jsx(History, { size: 13 }) })] }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", children: pageAudit?.health ?? '—' }), _jsx("div", { className: "dide-metric-label", children: "page health" })] }), _jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", children: versions.length }), _jsx("div", { className: "dide-metric-label", children: "iterations" })] })] })] }), _jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-card", "data-tone": "ink", children: [_jsxs("div", { className: "dide-card-row", children: [_jsx("strong", { children: agentAvailable ? `${agentProvider} is ready` : 'Agent needs configuration' }), _jsx("span", { className: "dide-badge", children: connection })] }), _jsx("p", { className: "dide-meta", children: "The agent receives selected DOM, current audit, page URL, and annotated screenshots only when you include that context." }), _jsx("button", { className: "dide-btn-secondary", onClick: () => setTab('agent'), children: "Open agent thread" })] }) })] })), tab === 'brief' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section dide-brief-hero", children: [_jsxs("div", { className: "dide-kicker", children: ["Vision constructor \u00B7 ", brief.status] }), _jsx("h2", { className: "dide-title", children: "Name the taste before the agent writes code." }), _jsx("p", { className: "dide-copy", children: "The locked brief travels with every agent request and version receipt." })] }), _jsxs("section", { className: "dide-section dide-form-stack", children: [_jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Objective" }), _jsx("textarea", { className: "dide-textarea", value: brief.objective, onChange: (event) => setBrief((current) => ({ ...current, objective: event.target.value, status: 'draft' })), placeholder: "What must this interface enable?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Audience" }), _jsx("input", { className: "dide-input", value: brief.audience, onChange: (event) => setBrief((current) => ({ ...current, audience: event.target.value, status: 'draft' })), placeholder: "Who is making which decision?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Art direction" }), _jsx("textarea", { className: "dide-textarea", value: brief.direction, onChange: (event) => setBrief((current) => ({ ...current, direction: event.target.value, status: 'draft' })), placeholder: "Describe the visual system, not a mood-board adjective." })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Product tension" }), _jsx("input", { className: "dide-input", value: brief.tension, onChange: (event) => setBrief((current) => ({ ...current, tension: event.target.value, status: 'draft' })), placeholder: "Dense yet calm; technical yet warm\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Forbidden clich\u00E9s" }), _jsx("textarea", { className: "dide-textarea", value: brief.forbidden, onChange: (event) => setBrief((current) => ({ ...current, forbidden: event.target.value, status: 'draft' })), placeholder: "Generic gradients, floating cards, decorative copy\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Acceptance criteria \u00B7 one per line" }), _jsx("textarea", { className: "dide-textarea", value: brief.acceptanceCriteria.join('\n'), onChange: (event) => setBrief((current) => ({ ...current, acceptanceCriteria: event.target.value.split('\n').map((line) => line.trim()).filter(Boolean), status: 'draft' })), placeholder: 'Keyboard-complete workflow\nNo horizontal overflow at 390px\nEvidence attached to every iteration' })] })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Reference fixtures" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => setTab('board'), children: "Choose in board" })] }), _jsxs("div", { className: "dide-evidence-strip", children: [_jsx("span", { children: favorites.length }), _jsx("p", { children: "favorited fixtures will be attached when this brief is saved" })] })] }), _jsxs("section", { className: "dide-section dide-btn-row", children: [_jsx("button", { className: "dide-btn-secondary", onClick: () => saveBrief('draft'), children: "Save draft" }), _jsxs("button", { className: "dide-btn", onClick: () => saveBrief('locked'), disabled: !brief.objective.trim() || brief.acceptanceCriteria.length === 0, children: [_jsx(Check, { size: 12 }), "Lock brief"] })] })] })), tab === 'inspect' && (_jsxs(_Fragment, { children: [_jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-btn-row", children: [_jsxs("button", { className: "dide-btn", onClick: startPicking, children: [_jsx(MousePointer2, { size: 12 }), "Select element"] }), _jsxs("button", { className: "dide-btn-secondary", onClick: runPageAudit, children: [_jsx(Zap, { size: 12 }), "Audit page"] })] }) }), elementAudit && (_jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Selected DOM" }), _jsx("span", { className: "dide-badge", children: selectedTag })] }), _jsx("div", { className: "dide-selector", children: selectedSelector }), _jsx("div", { className: "dide-property-strip", "aria-label": "Adjust selected element", children: ['spacing', 'color', 'motion'].map((property) => _jsx("button", { className: "dide-filter", onClick: () => adjustSelected(property), children: property }, property)) }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", "data-tone": scoreTone(elementAudit.score), children: elementAudit.score }), _jsx("div", { className: "dide-metric-label", children: "element score" })] }), _jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", children: elementAudit.violations.length }), _jsx("div", { className: "dide-metric-label", children: "findings" })] })] }), _jsx("div", { children: renderViolations(elementAudit.violations) })] })), recommendedLibraries.length > 0 && (_jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Routed sources" }), _jsx("button", { className: "dide-iconbtn", onClick: () => setTab('board'), children: _jsx(ExternalLink, { size: 12 }) })] }), recommendedLibraries.slice(0, 3).map((library) => _jsxs("div", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: library.name }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description })] }, library.name))] })), pageAudit && (_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-label", children: "Page system" }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", "data-tone": scoreTone(pageAudit.health), children: pageAudit.health }), _jsx("div", { className: "dide-metric-label", children: "health" })] }), _jsxs("div", { className: "dide-metric", children: [_jsxs("div", { className: "dide-metric-value", children: [pageAudit.tokenCoverage, "%"] }), _jsx("div", { className: "dide-metric-label", children: "token coverage" })] })] }), renderViolations(pageAudit.violations.slice(0, 12))] })), !elementAudit && !pageAudit && _jsxs("div", { className: "dide-empty", children: ["Select an element or audit the page.", _jsx("br", {}), "Findings stay attached to the exact visual context."] })] })), tab === 'agent' && (_jsxs("section", { className: "dide-chat", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("div", { className: "dide-label", children: ["Persistent thread \u00B7 ", agentProvider] }), messages.length > 0 && _jsx("button", { className: "dide-iconbtn", "aria-label": "Clear conversation", onClick: () => { if (window.confirm('Clear this Design IDE conversation?'))
                                                    client.send({ type: 'clear-session' }); }, title: "Clear conversation", children: _jsx(Trash2, { size: 12 }) })] }), _jsxs("div", { className: "dide-chat-log", "aria-live": "polite", "aria-busy": streaming, children: [messages.length === 0 && _jsx("div", { className: "dide-empty", children: agentAvailable ? 'Describe the outcome. The current DOM and audit can travel with your prompt.' : `Start the daemon with --agent codex or --agent claude.` }), messages.map((message) => _jsx("div", { className: "dide-msg", "data-role": message.role, children: message.content }, message.id)), streaming && _jsxs("div", { className: "dide-thinking", children: [agentProvider, " is working"] }), _jsx("div", { ref: chatEndRef })] }), _jsxs("div", { className: "dide-composer", children: [_jsxs("div", { className: "dide-context-line", children: [_jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: includeContext, onChange: (event) => setIncludeContext(event.target.checked) }), " include live visual context"] }), _jsx("span", { children: selectedSelector ? 'DOM selected' : pageAudit ? 'page audit attached' : 'page only' })] }), _jsxs("div", { className: "dide-composer-row", children: [_jsx("textarea", { "aria-label": "Message coding agent", className: "dide-textarea", value: input, onChange: (event) => setInput(event.target.value), onKeyDown: (event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey))
                                                            sendChat(); }, placeholder: agentAvailable ? 'Describe the intended visual outcome…' : 'Agent unavailable', disabled: !agentAvailable }), streaming ? _jsx("button", { "aria-label": "Stop agent", className: "dide-btn-ghost", onClick: () => { client.send({ type: 'abort-agent' }); setStreaming(false); }, children: _jsx(X, { size: 14 }) }) : _jsx("button", { "aria-label": "Send to agent", className: "dide-btn", onClick: sendChat, disabled: !agentAvailable || !input.trim(), children: _jsx(Send, { size: 14 }) })] }), _jsx("div", { className: "dide-meta", children: "\u2318\u21B5 send \u00B7 every response persists under .design-ide" })] })] })), tab === 'versions' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-label", children: "Capture iteration" }), _jsxs("div", { className: "dide-grid-2", children: [_jsx("input", { "aria-label": "Iteration name", className: "dide-input", value: captureName, onChange: (event) => setCaptureName(event.target.value), placeholder: `Iteration ${versions.length + 1}` }), _jsx("input", { "aria-label": "Iteration note", className: "dide-input", value: captureNote, onChange: (event) => setCaptureNote(event.target.value), placeholder: "What changed?" })] }), _jsxs("button", { className: "dide-btn", onClick: captureVersion, disabled: capturing, children: [capturing ? _jsx(Loader2, { size: 12 }) : _jsx(Camera, { size: 12 }), capturing ? 'Capturing…' : 'Capture screenshot + source'] })] }), compareVersions.length === 2 && _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Comparison" }), _jsx("button", { className: "dide-iconbtn", onClick: () => setCompare([]), children: _jsx(X, { size: 12 }) })] }), _jsx("div", { className: "dide-compare", children: compareVersions.map((version) => _jsxs("div", { children: [_jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: version.name }), _jsx("div", { className: "dide-meta", children: version.name })] }, version.id)) })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Timeline" }), _jsx("span", { className: "dide-meta", children: "choose two to compare" })] }), versions.length === 0 && _jsx("div", { className: "dide-empty", children: "No iterations yet. Capture before a meaningful design change." }), [...versions].reverse().map((version) => (_jsxs("article", { className: "dide-version", "data-selected": compare.includes(version.id), children: [_jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: "" }), _jsxs("div", { className: "dide-version-main", children: [_jsxs("div", { children: [_jsxs("div", { className: "dide-card-row", children: [_jsx("span", { className: "dide-version-title", children: version.name }), _jsx("span", { className: "dide-badge", "data-status": version.status, children: version.status ?? 'draft' })] }), _jsxs("div", { className: "dide-meta", children: [new Date(version.timestamp).toLocaleString(), " ", version.audit ? `· ${version.audit.health}/100` : ''] }), version.note && _jsx("div", { className: "dide-copy", children: version.note }), version.evidence && _jsxs("div", { className: "dide-receipt", children: [_jsx("span", { children: version.evidence.briefId ? 'brief' : 'no brief' }), _jsx("span", { children: version.evidence.selectedElement ? 'DOM' : 'page' }), _jsx("span", { children: version.evidence.drawingPath ? 'drawing' : 'visual' }), _jsxs("span", { children: [version.evidence.messageCount, " msgs"] })] })] }), _jsxs("div", { className: "dide-version-actions", children: [_jsx("button", { className: "dide-btn-ghost", "aria-pressed": compare.includes(version.id), onClick: () => setCompare((current) => current.includes(version.id) ? current.filter((id) => id !== version.id) : [...current.slice(-1), version.id]), children: "Compare" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => reviseVersion(version), children: "Revise" }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => client.send({ type: 'update-version', id: version.id, status: 'approved' }), children: [_jsx(Check, { size: 10 }), "Approve"] }), _jsx("button", { className: "dide-btn-ghost", onClick: () => client.send({ type: 'promote-version', id: version.id }), children: "Promote" }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => client.send({ type: 'update-version', id: version.id, status: 'rejected' }), children: [_jsx(Ban, { size: 10 }), "Reject"] }), version.workspaceCaptured && _jsxs("button", { className: "dide-btn-ghost", onClick: () => { if (window.confirm(`Restore captured files from ${version.name}? A rescue snapshot will be created first.`))
                                                                            client.send({ type: 'restore-version', id: version.id, confirm: true }); }, children: [_jsx(RotateCcw, { size: 10 }), "Restore"] }), _jsx("button", { className: "dide-btn-ghost", "aria-label": `Delete ${version.name}`, onClick: () => { if (window.confirm(`Delete ${version.name}?`))
                                                                            client.send({ type: 'delete-version', id: version.id }); }, children: _jsx(Trash2, { size: 10 }) })] })] })] }, version.id)))] })] })), tab === 'board' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "First-class references" }), _jsx("h2", { className: "dide-title", children: "Design Board" }), _jsx("p", { className: "dide-copy", children: "These references define behavior or quality. They are not a passive bookmark shelf." })] }), _jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 13 }), _jsx("input", { "aria-label": "Search fixtures and libraries", className: "dide-input", value: boardQuery, onChange: (event) => setBoardQuery(event.target.value), placeholder: "Search fixtures and libraries" })] }), _jsx("div", { className: "dide-filter-row", children: ['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'].map((filter) => _jsx("button", { className: "dide-filter", "aria-pressed": fixtureFilter === filter, "data-active": fixtureFilter === filter, onClick: () => setFixtureFilter(filter), children: filter }, filter)) }), _jsx("section", { className: "dide-section", children: _jsx("div", { className: "dide-board", children: visibleFixtures.map((fixture) => _jsxs("article", { className: "dide-fixture", "data-kind": fixture.kind, children: [_jsx("button", { className: "dide-star", "data-active": favorites.includes(fixture.id), "aria-pressed": favorites.includes(fixture.id), onClick: () => setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id]), "aria-label": `Use ${fixture.title} in the brief`, children: _jsx(Star, { size: 13, fill: favorites.includes(fixture.id) ? 'currentColor' : 'none' }) }), _jsx("div", { className: "dide-kicker", children: fixture.kind }), _jsx("h3", { className: "dide-fixture-title", children: fixture.title }), _jsx("p", { className: "dide-fixture-use", children: fixture.use }), _jsxs("div", { className: "dide-fixture-foot", children: [_jsx("div", { className: "dide-tags", children: fixture.tags.slice(0, 2).map((tag) => _jsx("span", { className: "dide-tag", children: tag }, tag)) }), _jsx("a", { "aria-label": `Open ${fixture.title}`, href: fixture.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, fixture.id)) }) }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Component routes" }), _jsx("span", { className: "dide-meta", children: "one source per family" })] }), visibleLibraries.map((library) => _jsxs("article", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: library.name }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description }), _jsxs("div", { className: "dide-card-row", children: [_jsx("div", { className: "dide-tags", children: library.bestFor.slice(0, 2).map((use) => _jsx("span", { className: "dide-tag", children: use }, use)) }), _jsx("a", { href: library.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, library.name))] })] })), tab === 'tokens' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "Constraints over context" }), _jsx("h2", { className: "dide-title", children: "Live tokens" }), _jsx("p", { className: "dide-copy", children: "Changes preview as CSS variables and persist to design-ide.config.json for agent-readable writeback." })] }), _jsx("div", { className: "dide-filter-row", children: tokenCategories.map((category) => _jsx("button", { className: "dide-filter", "aria-pressed": tokenCategory === category, "data-active": tokenCategory === category, onClick: () => setTokenCategory(category), children: category }, category)) }), _jsx("section", { className: "dide-section", children: visibleTokens.map((token) => _jsxs("label", { className: "dide-token", children: [_jsx("span", { className: "dide-token-name", children: token.name }), _jsxs("span", { className: "dide-token-control", children: [token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && _jsx("input", { "aria-label": `${token.name} color`, type: "color", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) }), _jsx("input", { "aria-label": `${token.name} value`, className: "dide-input", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) })] })] }, token.name)) }), _jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-card", "data-tone": "signal", children: [_jsx("strong", { children: "Writeback contract" }), _jsx("p", { className: "dide-copy", children: "The daemon owns persistence. Your coding agent should promote stable values into the project\u2019s real DESIGN.md or token compiler after approval." })] }) })] }))] })] }), commandOpen && (_jsx("dialog", { ref: commandDialogRef, className: "dide-command-backdrop", "data-design-ide": "commands", "aria-label": "Design IDE commands", onCancel: () => setCommandOpen(false), onMouseDown: (event) => { if (event.target === event.currentTarget)
                    setCommandOpen(false); }, children: _jsxs("div", { className: "dide-command", children: [_jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 14 }), _jsx("input", { "aria-label": "Search commands", autoFocus: true, className: "dide-input", value: commandQuery, onChange: (event) => setCommandQuery(event.target.value), placeholder: "Run a Design IDE command\u2026" })] }), _jsx("div", { className: "dide-command-list", children: visibleCommands.map((command) => _jsxs("button", { className: "dide-command-item", onClick: () => { command.action(); setCommandOpen(false); setCommandQuery(''); }, children: [_jsx(command.icon, { size: 15 }), _jsxs("span", { children: [_jsx("strong", { children: command.name }), _jsx("span", { children: command.detail })] })] }, command.name)) })] }) }))] }));
}
//# sourceMappingURL=DesignIDEPanel.js.map