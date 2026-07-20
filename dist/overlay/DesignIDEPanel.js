import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, Ban, Camera, Check, CheckCircle, ChevronRight, Command, Compass, ExternalLink, History, Info, LayoutGrid, Loader2, MessageSquare, Monitor, MousePointer2, Palette, Pencil, Redo2, RotateCcw, Search, Send, SlidersHorizontal, Smartphone, Star, Tablet, Trash2, Undo2, X, Zap } from 'lucide-react';
import { COMPONENT_LIBRARIES, getComponentLibrariesFor } from '../componentLibrary-v2.js';
import { DESIGN_FIXTURES } from '../designFixtures.js';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import { CREAM_CSS } from './cream-theme.css.js';
import { ElementPicker } from './elementPicker.js';
import { FrameChassis } from './frame/FrameChassis.js';
import { VersionRail } from './frame/VersionRail.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { STUDIO_CSS } from './studio-theme.css.js';
const DRAW_COLORS = ['#ef4f32', '#2364ff', '#171512', '#f3b61f', '#ffffff'];
const TAB_ITEMS = [
    ['overview', 'Frame', Monitor],
    ['brief', 'Brief', Compass],
    ['inspect', 'Inspect', MousePointer2],
    ['agent', 'Thread', MessageSquare],
    ['versions', 'Evidence', History],
    ['board', 'Sources', LayoutGrid],
    ['tokens', 'Colors', SlidersHorizontal]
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
function ArtifactGlyph({ kind }) {
    const icons = {
        page: Monitor,
        dom: MousePointer2,
        audit: Zap,
        drawing: Pencil,
        brief: Compass,
        response: CheckCircle,
        error: AlertCircle
    };
    const Icon = icons[kind];
    return _jsx(Icon, { size: 9 });
}
function cloneWorkspace(snapshot) {
    return JSON.parse(JSON.stringify(snapshot));
}
export function DesignIDEPanel({ designSystem: initialDesignSystem, client, port }) {
    const [isOpen, setIsOpen] = useState(() => localStorage.getItem('design-ide:open') !== 'false');
    const [sidebarOpen, setSidebarOpen] = useState(() => localStorage.getItem('design-ide:sidebar-open') !== 'false');
    const [chatTrayOpen, setChatTrayOpen] = useState(() => localStorage.getItem('design-ide:chat-tray-open') !== 'false');
    const [chatTrayExpanded, setChatTrayExpanded] = useState(false);
    const [tab, setTab] = useState('overview');
    const [connection, setConnection] = useState('connecting');
    const [agentAvailable, setAgentAvailable] = useState(false);
    const [agentProvider, setAgentProvider] = useState('none');
    const [projectName, setProjectName] = useState('project');
    const [viewport, setViewport] = useState('desktop');
    const [panelWidth, setPanelWidth] = useState(() => Math.min(380, Math.max(300, Number(localStorage.getItem('design-ide:width') ?? 344))));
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
    const [selectedVersionId, setSelectedVersionId] = useState(null);
    const [compare, setCompare] = useState([]);
    const [captureName, setCaptureName] = useState('');
    const [captureNote, setCaptureNote] = useState('');
    const [capturing, setCapturing] = useState(false);
    const [drawing, setDrawing] = useState(false);
    const [, setDrawRenderRevision] = useState(0);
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
    const [historyRevision, setHistoryRevision] = useState(0);
    const canvasRef = useRef(null);
    const strokingRef = useRef(false);
    const drawStrokesRef = useRef([]);
    const drawRedoRef = useRef([]);
    const activeStrokeRef = useRef(null);
    const undoStackRef = useRef([]);
    const redoStackRef = useRef([]);
    const workspaceRef = useRef(null);
    const chatEndRef = useRef(null);
    const evaluator = useMemo(() => new DesignSystemEvaluator(designSystem), [designSystem]);
    const picker = useMemo(() => new ElementPicker(), []);
    const daemonBase = `http://127.0.0.1:${port}`;
    const workspaceSnapshot = useMemo(() => ({
        tab,
        viewport,
        panelWidth,
        sidebarOpen,
        chatTrayOpen,
        chatTrayExpanded,
        brief,
        designSystem,
        tokenCategory,
        boardQuery,
        fixtureFilter,
        favorites,
        compare,
        captureName,
        captureNote,
        includeContext,
        input,
        drawColor,
        drawNote,
        selectedVersionId,
        versionStatuses: Object.fromEntries(versions.map((version) => [version.id, version.status ?? 'draft']))
    }), [boardQuery, brief, captureName, captureNote, chatTrayExpanded, chatTrayOpen, compare, designSystem, drawColor, drawNote, favorites, fixtureFilter, includeContext, input, panelWidth, selectedVersionId, sidebarOpen, tab, tokenCategory, versions, viewport]);
    workspaceRef.current = cloneWorkspace(workspaceSnapshot);
    const recordWorkspaceChange = useCallback((label, coalesce = false) => {
        const current = workspaceRef.current;
        if (!current)
            return;
        const timestamp = Date.now();
        const previous = undoStackRef.current[undoStackRef.current.length - 1];
        if (coalesce && previous?.label === label && timestamp - previous.timestamp < 700)
            return;
        undoStackRef.current.push({ label, snapshot: cloneWorkspace(current), timestamp });
        if (undoStackRef.current.length > 100)
            undoStackRef.current.shift();
        redoStackRef.current = [];
        setHistoryRevision((revision) => revision + 1);
    }, []);
    const restoreWorkspace = useCallback((snapshot) => {
        const current = workspaceRef.current;
        if (current) {
            Object.entries(snapshot.designSystem.tokens).forEach(([name, token]) => {
                if (current.designSystem.tokens[name]?.value === token.value)
                    return;
                document.documentElement.style.setProperty(tokenCssName(name), token.value);
                client.send({ type: 'token-update', name, value: token.value });
            });
            if (JSON.stringify(current.brief) !== JSON.stringify(snapshot.brief)) {
                client.send({ type: 'brief-update', brief: snapshot.brief });
            }
        }
        setVersions((currentVersions) => currentVersions.map((version) => {
            const status = snapshot.versionStatuses[version.id];
            if (status === undefined || status === version.status)
                return version;
            client.send({ type: 'update-version', id: version.id, status });
            return { ...version, status };
        }));
        workspaceRef.current = cloneWorkspace(snapshot);
        setTab(snapshot.tab);
        setViewport(snapshot.viewport);
        setPanelWidth(snapshot.panelWidth);
        setSidebarOpen(snapshot.sidebarOpen);
        setChatTrayOpen(snapshot.chatTrayOpen);
        setChatTrayExpanded(snapshot.chatTrayExpanded);
        setBrief(snapshot.brief);
        setDesignSystem(snapshot.designSystem);
        setTokenCategory(snapshot.tokenCategory);
        setBoardQuery(snapshot.boardQuery);
        setFixtureFilter(snapshot.fixtureFilter);
        setFavorites(snapshot.favorites);
        setCompare(snapshot.compare);
        setCaptureName(snapshot.captureName);
        setCaptureNote(snapshot.captureNote);
        setIncludeContext(snapshot.includeContext);
        setInput(snapshot.input);
        setDrawColor(snapshot.drawColor);
        setDrawNote(snapshot.drawNote);
        setSelectedVersionId(snapshot.selectedVersionId);
    }, [client]);
    const undoWorkspace = useCallback(() => {
        const checkpoint = undoStackRef.current.pop();
        const current = workspaceRef.current;
        if (!checkpoint || !current)
            return;
        redoStackRef.current.push({ label: checkpoint.label, snapshot: cloneWorkspace(current), timestamp: Date.now() });
        restoreWorkspace(checkpoint.snapshot);
        setHistoryRevision((revision) => revision + 1);
    }, [restoreWorkspace]);
    const redoWorkspace = useCallback(() => {
        const checkpoint = redoStackRef.current.pop();
        const current = workspaceRef.current;
        if (!checkpoint || !current)
            return;
        undoStackRef.current.push({ label: checkpoint.label, snapshot: cloneWorkspace(current), timestamp: Date.now() });
        restoreWorkspace(checkpoint.snapshot);
        setHistoryRevision((revision) => revision + 1);
    }, [restoreWorkspace]);
    const selectTab = useCallback((nextTab) => {
        if (workspaceRef.current?.tab === nextTab && sidebarOpen)
            return;
        const label = TAB_ITEMS.find(([value]) => value === nextTab)?.[1] ?? nextTab;
        recordWorkspaceChange(`Open ${label}`);
        setSidebarOpen(true);
        setTab(nextTab);
    }, [recordWorkspaceChange, sidebarOpen]);
    const redrawAnnotations = useCallback(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !context)
            return;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.lineWidth = 3;
        context.lineCap = 'round';
        context.lineJoin = 'round';
        drawStrokesRef.current.forEach((stroke) => {
            if (stroke.points.length === 0)
                return;
            context.strokeStyle = stroke.color;
            context.beginPath();
            context.moveTo(stroke.points[0].x, stroke.points[0].y);
            stroke.points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
            context.stroke();
        });
    }, []);
    const undoDrawing = useCallback(() => {
        const stroke = drawStrokesRef.current.pop();
        if (!stroke)
            return;
        drawRedoRef.current.push(stroke);
        redrawAnnotations();
        setHistoryRevision((revision) => revision + 1);
    }, [redrawAnnotations]);
    const redoDrawing = useCallback(() => {
        const stroke = drawRedoRef.current.pop();
        if (!stroke)
            return;
        drawStrokesRef.current.push(stroke);
        redrawAnnotations();
        setHistoryRevision((revision) => revision + 1);
    }, [redrawAnnotations]);
    const closeDrawing = useCallback(() => {
        setDrawing(false);
        setIsOpen(true);
    }, []);
    const canUndo = historyRevision >= 0 && undoStackRef.current.length > 0;
    const canRedo = historyRevision >= 0 && redoStackRef.current.length > 0;
    const nextUndoLabel = undoStackRef.current[undoStackRef.current.length - 1]?.label;
    const nextRedoLabel = redoStackRef.current[redoStackRef.current.length - 1]?.label;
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
        localStorage.setItem('design-ide:sidebar-open', String(sidebarOpen));
    }, [sidebarOpen]);
    useEffect(() => { localStorage.setItem('design-ide:chat-tray-open', String(chatTrayOpen)); }, [chatTrayOpen]);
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
                    setSelectedVersionId((current) => current && message.versions.some((version) => version.id === current)
                        ? current
                        : message.versions[message.versions.length - 1]?.id ?? null);
                    break;
                case 'version-saved':
                    setVersions((current) => [...current, message.version]);
                    setSelectedVersionId(message.version.id);
                    setCapturing(false);
                    setCaptureName('');
                    setCaptureNote('');
                    break;
                case 'version-updated':
                    setVersions((current) => current.map((version) => version.id === message.version.id ? message.version : version));
                    break;
                case 'version-deleted':
                    setVersions((current) => {
                        const next = current.filter((version) => version.id !== message.id);
                        setSelectedVersionId((selected) => selected === message.id ? next[next.length - 1]?.id ?? null : selected);
                        return next;
                    });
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
                    setMessages((current) => current.map((entry) => entry.status === 'streaming' ? { ...entry, content: message.content || entry.content, status: 'complete', artifacts: [{ kind: 'response', label: 'agent response', detail: message.sessionId }] } : entry));
                    break;
                case 'agent-error':
                    setStreaming(false);
                    setSendingDrawing(false);
                    setCapturing(false);
                    setMessages((current) => [...current, { id: `error-${Date.now()}`, role: 'system', content: message.message, timestamp: Date.now(), status: 'error', artifacts: [{ kind: 'error', label: 'agent error' }] }]);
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
            const modified = event.metaKey || event.ctrlKey;
            const key = event.key.toLowerCase();
            if (modified && key === 'k') {
                event.preventDefault();
                setCommandOpen((open) => !open);
            }
            if (modified && (key === 'z' || key === 'y')) {
                if (drawing) {
                    event.preventDefault();
                    if (key === 'y' || event.shiftKey)
                        redoDrawing();
                    else
                        undoDrawing();
                    return;
                }
                const target = event.target;
                const editing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
                if (!editing) {
                    event.preventDefault();
                    if (key === 'y' || event.shiftKey)
                        redoWorkspace();
                    else
                        undoWorkspace();
                }
            }
            if (event.key === 'Escape') {
                setCommandOpen(false);
                if (drawing)
                    closeDrawing();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [closeDrawing, drawing, redoDrawing, redoWorkspace, undoDrawing, undoWorkspace]);
    useEffect(() => {
        if (!drawing)
            return;
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawStrokesRef.current = [];
        drawRedoRef.current = [];
        activeStrokeRef.current = null;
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
            selectTab('inspect');
        }, () => { setPicking(false); setIsOpen(true); });
    }, [picker, evaluator, selectTab]);
    const runPageAudit = useCallback(() => {
        const result = evaluator.evaluateViewport();
        setPageAudit(result);
        client.send({ type: 'audit-report', url: window.location.href, result });
        selectTab('inspect');
    }, [client, evaluator, selectTab]);
    const sendChat = useCallback(() => {
        const content = input.trim();
        if (!content || streaming)
            return;
        const artifacts = [];
        if (brief.objective || brief.direction || brief.acceptanceCriteria.length)
            artifacts.push({ kind: 'brief', label: `brief · ${brief.status}`, detail: brief.objective || undefined });
        if (includeContext) {
            if (selectedSelector)
                artifacts.push({ kind: 'dom', label: `DOM · ${selectedTag ?? 'selected'}`, detail: selectedSelector });
            else
                artifacts.push({ kind: 'page', label: 'live page', detail: window.location.href });
            if (pageAudit || elementAudit)
                artifacts.push({ kind: 'audit', label: pageAudit ? `audit · ${pageAudit.health}/100` : `element audit · ${elementAudit?.score}/100` });
            if (lastDrawingPath)
                artifacts.push({ kind: 'drawing', label: 'annotation', path: lastDrawingPath });
        }
        setMessages((current) => [...current, { id: `local-${Date.now()}`, role: 'user', content, timestamp: Date.now(), status: 'complete', artifacts }]);
        setInput('');
        setStreaming(true);
        client.send({
            type: 'agent-message',
            content,
            context: includeContext ? { url: window.location.href, selectedElement: selectedSelector ?? undefined, audit: elementAudit, pageAudit, drawingPath: lastDrawingPath } : undefined
        });
    }, [brief, client, elementAudit, includeContext, input, lastDrawingPath, pageAudit, selectedSelector, selectedTag, streaming]);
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
            selectTab('versions');
        }
        catch (error) {
            setCapturing(false);
            setMessages((current) => [...current, { id: `capture-error-${Date.now()}`, role: 'system', content: `Capture failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
        }
    }, [captureName, captureNote, client, lastDrawingPath, pageAudit, selectedSelector, selectTab, versions.length]);
    const saveBrief = useCallback((status) => {
        recordWorkspaceChange(status === 'locked' ? 'Lock brief' : 'Save brief');
        client.send({ type: 'brief-update', brief: { ...brief, fixtureIds: favorites, status, updatedAt: Date.now() } });
    }, [brief, client, favorites, recordWorkspaceChange]);
    const reviseVersion = useCallback((version) => {
        setInput(`Revise ${version.name}: `);
        selectTab('agent');
    }, [selectTab]);
    const adjustSelected = useCallback((property) => {
        if (!selectedSelector)
            return;
        setInput(`Adjust the ${property} of ${selectedSelector}. Preserve the locked brief, use existing project tokens, and explain the evidence you will verify.`);
        selectTab('agent');
    }, [selectedSelector, selectTab]);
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
                selectTab('agent');
            }
        }
        catch (error) {
            setSendingDrawing(false);
            setMessages((current) => [...current, { id: `drawing-error-${Date.now()}`, role: 'system', content: `Annotation failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
        }
        closeDrawing();
        setDrawNote('');
    }, [client, closeDrawing, drawNote, selectTab]);
    const updateToken = (name, value) => {
        const token = designSystem.tokens[name];
        if (!token)
            return;
        recordWorkspaceChange(`Edit ${name}`, true);
        setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [name]: { ...token, value } } }));
        document.documentElement.style.setProperty(tokenCssName(name), value);
        client.send({ type: 'token-update', name, value });
    };
    const updateBriefDraft = (patch) => {
        recordWorkspaceChange('Edit brief', true);
        setBrief((current) => ({ ...current, ...patch, status: 'draft' }));
    };
    const changeViewport = (nextViewport) => {
        if (viewport === nextViewport)
            return;
        recordWorkspaceChange(`Preview ${nextViewport}`);
        setViewport(nextViewport);
    };
    const changeVersionStatus = (version, status) => {
        recordWorkspaceChange(`${status === 'approved' ? 'Approve' : 'Reject'} ${version.name}`);
        client.send({ type: 'update-version', id: version.id, status });
    };
    const toggleSidebar = useCallback(() => {
        recordWorkspaceChange(sidebarOpen ? 'Hide sidebar' : 'Show sidebar');
        setSidebarOpen((open) => !open);
    }, [recordWorkspaceChange, sidebarOpen]);
    const toggleChatTray = useCallback(() => {
        recordWorkspaceChange(chatTrayOpen ? 'Hide conversation tray' : 'Show conversation tray');
        setChatTrayOpen((open) => {
            if (!open)
                setChatTrayExpanded(false);
            return !open;
        });
    }, [chatTrayOpen, recordWorkspaceChange]);
    const toggleChatTrayExpanded = useCallback(() => {
        recordWorkspaceChange(chatTrayExpanded ? 'Collapse conversation tray' : 'Expand conversation tray');
        setChatTrayExpanded((expanded) => !expanded);
    }, [chatTrayExpanded, recordWorkspaceChange]);
    const commands = useMemo(() => [
        { name: 'Select an element', detail: 'Inspect DOM context and design-system fit', icon: MousePointer2, action: startPicking },
        { name: 'Define the design brief', detail: 'Lock the objective, tension, references, and proof criteria', icon: Compass, action: () => selectTab('brief') },
        { name: 'Audit the page', detail: 'Run token, spacing, typography, and motion checks', icon: Zap, action: runPageAudit },
        { name: 'Capture an iteration', detail: 'Save screenshot, audit scores, and source snapshot', icon: Camera, action: captureVersion },
        { name: 'Annotate the canvas', detail: 'Draw feedback directly over the running app', icon: Pencil, action: () => { setDrawing(true); setIsOpen(false); } },
        { name: 'Open the Design Board', detail: 'Browse first-class references and component sources', icon: LayoutGrid, action: () => selectTab('board') },
        { name: 'Edit design tokens', detail: 'Preview and persist project constraints', icon: Palette, action: () => selectTab('tokens') },
        { name: 'Talk to the coding agent', detail: 'Send the current visual context to the configured agent', icon: MessageSquare, action: () => selectTab('agent') },
        { name: chatTrayOpen ? 'Hide conversation tray' : 'Show conversation tray', detail: 'Toggle the compact conversation capsule above the tool trapezoid', icon: MessageSquare, action: toggleChatTray },
        ...(chatTrayOpen ? [{ name: chatTrayExpanded ? 'Collapse conversation tray' : 'Expand conversation tray', detail: 'Reveal or tuck away messages and their attached artifact receipts', icon: ChevronRight, action: toggleChatTrayExpanded }] : []),
        { name: sidebarOpen ? 'Hide context sidebar' : 'Show context sidebar', detail: 'Toggle the connected right instrument bay without collapsing the frame', icon: ChevronRight, action: toggleSidebar },
        { name: 'Undo workspace action', detail: nextUndoLabel ?? 'No reversible action available', icon: Undo2, action: undoWorkspace },
        { name: 'Redo workspace action', detail: nextRedoLabel ?? 'No reversible action available', icon: Redo2, action: redoWorkspace }
    ], [captureVersion, chatTrayExpanded, chatTrayOpen, nextRedoLabel, nextUndoLabel, redoWorkspace, runPageAudit, selectTab, sidebarOpen, startPicking, toggleChatTray, toggleChatTrayExpanded, toggleSidebar, undoWorkspace]);
    const visibleCommands = commands.filter((command) => `${command.name} ${command.detail}`.toLowerCase().includes(commandQuery.toLowerCase()));
    const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean);
    const latestVersion = versions[versions.length - 1];
    const selectedVersion = versions.find((version) => version.id === selectedVersionId) ?? latestVersion;
    const conversationPeek = messages.slice(-2);
    const trayMessages = messages.slice(-4);
    const messageArtifacts = (message) => {
        if (message.artifacts?.length)
            return message.artifacts;
        if (message.role === 'user') {
            return [
                { kind: 'brief', label: `brief · ${brief.status}` },
                selectedSelector ? { kind: 'dom', label: `DOM · ${selectedTag ?? 'selected'}`, detail: selectedSelector } : { kind: 'page', label: 'live page' }
            ];
        }
        if (message.role === 'assistant') {
            return [{ kind: 'response', label: `${agentProvider} response`, detail: latestVersion ? `latest visual · ${latestVersion.name}` : undefined }];
        }
        return [{ kind: 'error', label: message.status === 'error' ? 'error' : 'system' }];
    };
    const renderConversationMessage = (message, compact = false) => {
        const artifacts = messageArtifacts(message);
        return (_jsxs("article", { className: "dide-thread-message", "data-role": message.role, "data-compact": compact, children: [_jsxs("header", { children: [_jsx("span", { children: message.role === 'assistant' ? agentProvider : message.role }), _jsx("time", { children: new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] }), _jsx("p", { children: message.content }), artifacts.length > 0 && _jsx("div", { className: "dide-message-artifacts", "aria-label": "Message artifacts", children: artifacts.map((artifact, index) => _jsxs("span", { "data-kind": artifact.kind, title: artifact.detail, children: [_jsx(ArtifactGlyph, { kind: artifact.kind }), _jsx("strong", { children: artifact.label }), artifact.detail && _jsx("small", { children: artifact.detail })] }, `${artifact.kind}-${artifact.label}-${index}`)) })] }, message.id));
    };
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
        return (_jsxs("div", { "data-design-ide": "draw", children: [_jsx("canvas", { ref: canvasRef, "data-design-ide": "canvas", style: { display: 'none' } }), _jsx("svg", { "data-design-ide": "drawing-surface", "aria-label": "Annotation drawing surface", style: { position: 'fixed', inset: 0, width: '100vw', height: '100vh', zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }, onPointerDown: (event) => {
                        const context = canvasRef.current?.getContext('2d');
                        if (!context)
                            return;
                        event.currentTarget.setPointerCapture(event.pointerId);
                        strokingRef.current = true;
                        const stroke = { color: drawColor, points: [{ x: event.clientX, y: event.clientY }] };
                        activeStrokeRef.current = stroke;
                        drawRedoRef.current = [];
                        context.strokeStyle = drawColor;
                        context.beginPath();
                        context.moveTo(event.clientX, event.clientY);
                        setDrawRenderRevision((revision) => revision + 1);
                    }, onPointerMove: (event) => {
                        if (!strokingRef.current)
                            return;
                        const context = canvasRef.current?.getContext('2d');
                        if (!context)
                            return;
                        activeStrokeRef.current?.points.push({ x: event.clientX, y: event.clientY });
                        context.lineTo(event.clientX, event.clientY);
                        context.stroke();
                        setDrawRenderRevision((revision) => revision + 1);
                    }, onPointerUp: (event) => {
                        strokingRef.current = false;
                        if (activeStrokeRef.current)
                            drawStrokesRef.current.push(activeStrokeRef.current);
                        activeStrokeRef.current = null;
                        event.currentTarget.releasePointerCapture(event.pointerId);
                        setHistoryRevision((revision) => revision + 1);
                    }, onPointerCancel: () => {
                        strokingRef.current = false;
                        if (activeStrokeRef.current)
                            drawStrokesRef.current.push(activeStrokeRef.current);
                        activeStrokeRef.current = null;
                        setHistoryRevision((revision) => revision + 1);
                    }, children: [...drawStrokesRef.current, ...(activeStrokeRef.current ? [activeStrokeRef.current] : [])].map((stroke, index) => (_jsx("polyline", { points: stroke.points.map((point) => `${point.x},${point.y}`).join(' '), fill: "none", stroke: stroke.color, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }, `${index}-${stroke.points.length}`))) }), _jsxs("div", { className: "dide-draw-toolbar", "data-design-ide": "draw-toolbar", children: [_jsx("button", { className: "dide-btn-ghost", disabled: drawStrokesRef.current.length === 0, onClick: undoDrawing, "aria-label": "Undo drawing stroke", title: "Undo stroke (\u2318Z)", children: _jsx(Undo2, { size: 13 }) }), _jsx("button", { className: "dide-btn-ghost", disabled: drawRedoRef.current.length === 0, onClick: redoDrawing, "aria-label": "Redo drawing stroke", title: "Redo stroke (\u2318\u21E7Z / Ctrl+Y)", children: _jsx(Redo2, { size: 13 }) }), DRAW_COLORS.map((color) => _jsx("button", { className: "dide-swatch", "data-selected": drawColor === color, style: { background: color }, onClick: () => setDrawColor(color), "aria-label": `Draw with ${color}` }, color)), _jsx("input", { "aria-label": "Annotation note", className: "dide-input", value: drawNote, onChange: (event) => setDrawNote(event.target.value), placeholder: "Describe the intended change" }), _jsxs("button", { className: "dide-btn", disabled: sendingDrawing, onClick: () => finishDrawing(true), children: [sendingDrawing ? _jsx(Loader2, { size: 13 }) : _jsx(Send, { size: 13 }), " Send"] }), _jsx("button", { className: "dide-btn-ghost", onClick: () => finishDrawing(false), children: "Save" }), _jsx("button", { className: "dide-btn-ghost", onClick: closeDrawing, "aria-label": "Cancel annotation", children: _jsx(X, { size: 13 }) })] })] }));
    }
    if (picking)
        return null;
    if (!isOpen) {
        return _jsx("button", { "data-design-ide": "handle", className: "dide-handle", onClick: () => setIsOpen(true), title: "Open Design IDE", children: "DESIGN / IDE" });
    }
    return (_jsxs(_Fragment, { children: [_jsxs("aside", { "data-design-ide": "root", className: "dide-rail", "data-sidebar-open": sidebarOpen, "data-chat-open": chatTrayOpen, "aria-label": "Design IDE", children: [_jsx(FrameChassis, { sidebarOpen: sidebarOpen, sidebarWidth: panelWidth, chatOpen: chatTrayOpen, chatExpanded: chatTrayExpanded }), sidebarOpen && _jsx("div", { className: "dide-resize", role: "separator", "aria-label": "Resize Design IDE panel", "aria-orientation": "vertical", "aria-valuemin": 300, "aria-valuemax": 380, "aria-valuenow": panelWidth, tabIndex: 0, onKeyDown: (event) => {
                            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
                                recordWorkspaceChange('Resize context rail', true);
                            if (event.key === 'ArrowLeft')
                                setPanelWidth((width) => Math.min(380, width + 16));
                            if (event.key === 'ArrowRight')
                                setPanelWidth((width) => Math.max(300, width - 16));
                        }, onPointerDown: (event) => {
                            recordWorkspaceChange('Resize context rail');
                            const startX = event.clientX;
                            const startWidth = panelWidth;
                            const onMove = (moveEvent) => setPanelWidth(Math.min(380, Math.max(300, startWidth + startX - moveEvent.clientX)));
                            const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
                            window.addEventListener('pointermove', onMove);
                            window.addEventListener('pointerup', onUp);
                        } }), _jsxs("header", { className: "dide-header", children: [_jsxs("div", { className: "dide-brand", children: [_jsx("div", { className: "dide-mark", children: "D/" }), _jsxs("div", { className: "dide-brand-copy", children: [_jsx("div", { className: "dide-wordmark", children: "Design IDE" }), _jsxs("div", { className: "dide-project", children: [projectName, " \u00B7 ", designSystem.name] })] })] }), _jsxs("div", { className: "dide-frame-title", children: [_jsx("span", { children: "Website" }), _jsx("strong", { children: "live frame" })] }), _jsxs("div", { className: "dide-status-cluster", children: [_jsxs("div", { className: "dide-status-pill", title: `Daemon ${connection}`, children: [_jsx(Dot, { ok: connection === 'open' }), connection === 'open' ? 'live' : connection] }), _jsxs("button", { className: "dide-feedback", onClick: () => selectTab('agent'), children: [_jsx(MessageSquare, { size: 12 }), "Feedback"] }), _jsx("button", { className: "dide-iconbtn", disabled: !canUndo, onClick: undoWorkspace, "aria-label": `Undo${nextUndoLabel ? ` ${nextUndoLabel}` : ''}`, title: nextUndoLabel ? `Undo ${nextUndoLabel} (⌘Z)` : 'Nothing to undo', children: _jsx(Undo2, { size: 14 }) }), _jsx("button", { className: "dide-iconbtn", disabled: !canRedo, onClick: redoWorkspace, "aria-label": `Redo${nextRedoLabel ? ` ${nextRedoLabel}` : ''}`, title: nextRedoLabel ? `Redo ${nextRedoLabel} (⌘⇧Z / Ctrl+Y)` : 'Nothing to redo', children: _jsx(Redo2, { size: 14 }) }), _jsx("button", { className: "dide-iconbtn", onClick: () => setCommandOpen(true), "aria-label": "Open commands", title: "Commands (\u2318K)", children: _jsx(Command, { size: 14 }) }), _jsx("button", { className: "dide-iconbtn dide-sidebar-toggle", "data-open": sidebarOpen, onClick: toggleSidebar, "aria-label": sidebarOpen ? 'Hide sidebar' : 'Show sidebar', "aria-pressed": sidebarOpen, title: sidebarOpen ? 'Hide connected sidebar' : 'Show connected sidebar', children: _jsx(ChevronRight, { size: 15 }) })] })] }), _jsx(VersionRail, { versions: versions, selectedId: selectedVersion?.id, daemonBase: daemonBase, onSelect: (version) => {
                            if (version.id === selectedVersionId)
                                return;
                            recordWorkspaceChange(`Select ${version.name}`);
                            setSelectedVersionId(version.id);
                        }, onOpenEvidence: (version) => {
                            if (version.id !== selectedVersionId) {
                                recordWorkspaceChange(`Open evidence for ${version.name}`);
                                setSelectedVersionId(version.id);
                            }
                            selectTab('versions');
                        }, onCompare: (version) => {
                            recordWorkspaceChange(`Compare ${version.name}`);
                            setCompare((current) => current.includes(version.id)
                                ? current.filter((id) => id !== version.id)
                                : [...current.slice(-1), version.id]);
                        }, onRevise: reviseVersion }), sidebarOpen && _jsxs("section", { className: "dide-context-panel", "aria-label": "Design context rail", children: [_jsxs("div", { className: "dide-context-head", children: [_jsxs("div", { children: [_jsx("span", { children: "Context rail" }), _jsx("strong", { children: TAB_ITEMS.find(([value]) => value === tab)?.[1] })] }), _jsx("nav", { className: "dide-view-switcher", "aria-label": "Context views", children: [['overview', 'Frame'], ['brief', 'Brief'], ['versions', 'Evidence'], ['board', 'Sources']].map(([value, label]) => (_jsx("button", { "aria-pressed": tab === value, "data-active": tab === value, onClick: () => selectTab(value), children: label }, value))) })] }), _jsx("main", { className: "dide-body", "aria-label": `${TAB_ITEMS.find(([value]) => value === tab)?.[1]} workspace`, children: _jsxs("div", { className: "dide-view", "data-view": tab, children: [tab === 'overview' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section dide-frame-overview", children: [_jsx("div", { className: "dide-kicker", children: "Current website" }), _jsx("h2", { className: "dide-title", children: projectName }), _jsx("p", { className: "dide-copy", children: "The page stays primary. Design context, feedback, and proof live at its edge." }), _jsx("div", { className: "dide-viewport-switch", "aria-label": "Preview width", children: [['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]].map(([value, Icon]) => _jsxs("button", { "aria-label": `${value} preview`, "aria-pressed": viewport === value, "data-active": viewport === value, onClick: () => changeViewport(value), title: `${value} preview`, children: [_jsx(Icon, { size: 13 }), _jsx("span", { children: value })] }, value)) })] }), _jsxs("section", { className: "dide-section dide-thread-peek", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Last conversation" }), _jsx("button", { className: "dide-text-link", onClick: () => selectTab('agent'), children: "Full thread" })] }), _jsxs("div", { className: "dide-peek-log", children: [conversationPeek.length === 0 && _jsx("div", { className: "dide-empty", children: "No feedback yet. Start from the dock." }), conversationPeek.map((message) => _jsxs("div", { className: "dide-peek-message", "data-role": message.role, children: [_jsx("span", { children: message.role === 'assistant' ? agentProvider : message.role }), _jsx("p", { children: message.content })] }, message.id))] })] }), _jsxs("section", { className: "dide-section dide-context-ledger", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Context before impact" }), _jsx("button", { className: "dide-text-link", onClick: runPageAudit, children: "Run audit" })] }), _jsxs("div", { className: "dide-ledger-row", children: [_jsx("span", { children: "Brief" }), _jsx("strong", { children: brief.status })] }), _jsxs("div", { className: "dide-ledger-row", children: [_jsx("span", { children: "Selected DOM" }), _jsx("strong", { children: selectedSelector ? selectedTag : 'page' })] }), _jsxs("div", { className: "dide-ledger-row", children: [_jsx("span", { children: "Page health" }), _jsx("strong", { children: pageAudit?.health ?? 'not audited' })] }), _jsxs("div", { className: "dide-ledger-row", children: [_jsx("span", { children: "Agent" }), _jsx("strong", { children: agentAvailable ? `${agentProvider} ready` : 'not configured' })] })] }), _jsxs("section", { className: "dide-section dide-capture-peek", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Selection picture" }), _jsxs("button", { className: "dide-text-link", onClick: () => selectTab('versions'), children: [versions.length, " versions"] })] }), selectedVersion ? (_jsxs("button", { className: "dide-latest-capture", onClick: () => selectTab('versions'), children: [_jsx("img", { src: `${daemonBase}${selectedVersion.screenshotPath}`, alt: `Open ${selectedVersion.name}` }), _jsxs("span", { children: [_jsx("strong", { children: selectedVersion.name }), _jsxs("small", { children: [selectedVersion.status ?? 'draft', " \u00B7 ", selectedVersion.audit ? `${selectedVersion.audit.health}/100` : 'visual proof'] })] })] })) : (_jsxs("button", { className: "dide-empty-capture", onClick: captureVersion, children: [_jsx(Camera, { size: 18 }), _jsx("span", { children: "Capture the first visual receipt" })] }))] }), _jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-frame-note", children: [_jsx("strong", { children: connection === 'open' ? 'Frame connected' : 'Connecting frame' }), _jsx("span", { children: "\u2318K opens every capability without crowding the canvas." })] }) })] })), tab === 'brief' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section dide-brief-hero", children: [_jsxs("div", { className: "dide-kicker", children: ["Vision constructor \u00B7 ", brief.status] }), _jsx("h2", { className: "dide-title", children: "Name the taste before the agent writes code." }), _jsx("p", { className: "dide-copy", children: "The locked brief travels with every agent request and version receipt." })] }), _jsxs("section", { className: "dide-section dide-form-stack", children: [_jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Objective" }), _jsx("textarea", { className: "dide-textarea", value: brief.objective, onChange: (event) => updateBriefDraft({ objective: event.target.value }), placeholder: "What must this interface enable?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Audience" }), _jsx("input", { className: "dide-input", value: brief.audience, onChange: (event) => updateBriefDraft({ audience: event.target.value }), placeholder: "Who is making which decision?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Art direction" }), _jsx("textarea", { className: "dide-textarea", value: brief.direction, onChange: (event) => updateBriefDraft({ direction: event.target.value }), placeholder: "Describe the visual system, not a mood-board adjective." })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Product tension" }), _jsx("input", { className: "dide-input", value: brief.tension, onChange: (event) => updateBriefDraft({ tension: event.target.value }), placeholder: "Dense yet calm; technical yet warm\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Forbidden clich\u00E9s" }), _jsx("textarea", { className: "dide-textarea", value: brief.forbidden, onChange: (event) => updateBriefDraft({ forbidden: event.target.value }), placeholder: "Generic gradients, floating cards, decorative copy\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Acceptance criteria \u00B7 one per line" }), _jsx("textarea", { className: "dide-textarea", value: brief.acceptanceCriteria.join('\n'), onChange: (event) => updateBriefDraft({ acceptanceCriteria: event.target.value.split('\n').map((line) => line.trim()).filter(Boolean) }), placeholder: 'Keyboard-complete workflow\nNo horizontal overflow at 390px\nEvidence attached to every iteration' })] })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Reference fixtures" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => selectTab('board'), children: "Choose in board" })] }), _jsxs("div", { className: "dide-evidence-strip", children: [_jsx("span", { children: favorites.length }), _jsx("p", { children: "favorited fixtures will be attached when this brief is saved" })] })] }), _jsxs("section", { className: "dide-section dide-btn-row", children: [_jsx("button", { className: "dide-btn-secondary", onClick: () => saveBrief('draft'), children: "Save draft" }), _jsxs("button", { className: "dide-btn", onClick: () => saveBrief('locked'), disabled: !brief.objective.trim() || brief.acceptanceCriteria.length === 0, children: [_jsx(Check, { size: 12 }), "Lock brief"] })] })] })), tab === 'inspect' && (_jsxs(_Fragment, { children: [_jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-btn-row", children: [_jsxs("button", { className: "dide-btn", onClick: startPicking, children: [_jsx(MousePointer2, { size: 12 }), "Select element"] }), _jsxs("button", { className: "dide-btn-secondary", onClick: runPageAudit, children: [_jsx(Zap, { size: 12 }), "Audit page"] })] }) }), elementAudit && (_jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Selected DOM" }), _jsx("span", { className: "dide-badge", children: selectedTag })] }), _jsx("div", { className: "dide-selector", children: selectedSelector }), _jsx("div", { className: "dide-property-strip", "aria-label": "Adjust selected element", children: ['spacing', 'color', 'motion'].map((property) => _jsx("button", { className: "dide-filter", onClick: () => adjustSelected(property), children: property }, property)) }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", "data-tone": scoreTone(elementAudit.score), children: elementAudit.score }), _jsx("div", { className: "dide-metric-label", children: "element score" })] }), _jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", children: elementAudit.violations.length }), _jsx("div", { className: "dide-metric-label", children: "findings" })] })] }), _jsx("div", { children: renderViolations(elementAudit.violations) })] })), recommendedLibraries.length > 0 && (_jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Routed sources" }), _jsx("button", { className: "dide-iconbtn", onClick: () => selectTab('board'), children: _jsx(ExternalLink, { size: 12 }) })] }), recommendedLibraries.slice(0, 3).map((library) => _jsxs("div", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: library.name }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description })] }, library.name))] })), pageAudit && (_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-label", children: "Page system" }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", "data-tone": scoreTone(pageAudit.health), children: pageAudit.health }), _jsx("div", { className: "dide-metric-label", children: "health" })] }), _jsxs("div", { className: "dide-metric", children: [_jsxs("div", { className: "dide-metric-value", children: [pageAudit.tokenCoverage, "%"] }), _jsx("div", { className: "dide-metric-label", children: "token coverage" })] })] }), renderViolations(pageAudit.violations.slice(0, 12))] })), !elementAudit && !pageAudit && _jsxs("div", { className: "dide-empty", children: ["Select an element or audit the page.", _jsx("br", {}), "Findings stay attached to the exact visual context."] })] })), tab === 'agent' && (_jsxs("section", { className: "dide-chat", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("div", { className: "dide-label", children: ["Persistent thread \u00B7 ", agentProvider] }), messages.length > 0 && _jsx("button", { className: "dide-iconbtn", "aria-label": "Clear conversation", onClick: () => { if (window.confirm('Clear this Design IDE conversation?'))
                                                                client.send({ type: 'clear-session' }); }, title: "Clear conversation", children: _jsx(Trash2, { size: 12 }) })] }), _jsxs("div", { className: "dide-chat-log", "aria-live": "polite", "aria-busy": streaming, children: [messages.length === 0 && _jsx("div", { className: "dide-empty", children: agentAvailable ? 'Describe the outcome. The current DOM and audit can travel with your prompt.' : `Start the daemon with --agent codex or --agent claude.` }), messages.map((message) => renderConversationMessage(message)), streaming && _jsxs("div", { className: "dide-thinking", children: [agentProvider, " is working"] }), _jsx("div", { ref: chatEndRef })] }), _jsxs("div", { className: "dide-composer", children: [_jsxs("div", { className: "dide-context-line", children: [_jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: includeContext, onChange: (event) => { recordWorkspaceChange('Toggle visual context'); setIncludeContext(event.target.checked); } }), " include live visual context"] }), _jsx("span", { children: selectedSelector ? 'DOM selected' : pageAudit ? 'page audit attached' : 'page only' })] }), _jsxs("div", { className: "dide-composer-row", children: [_jsx("textarea", { "aria-label": "Message coding agent", className: "dide-textarea", value: input, onChange: (event) => setInput(event.target.value), onKeyDown: (event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey))
                                                                        sendChat(); }, placeholder: agentAvailable ? 'Describe the intended visual outcome…' : 'Agent unavailable', disabled: !agentAvailable }), streaming ? _jsx("button", { "aria-label": "Stop agent", className: "dide-btn-ghost", onClick: () => { client.send({ type: 'abort-agent' }); setStreaming(false); }, children: _jsx(X, { size: 14 }) }) : _jsx("button", { "aria-label": "Send to agent", className: "dide-btn", onClick: sendChat, disabled: !agentAvailable || !input.trim(), children: _jsx(Send, { size: 14 }) })] }), _jsx("div", { className: "dide-meta", children: "\u2318\u21B5 send \u00B7 every response persists under .design-ide" })] })] })), tab === 'versions' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-label", children: "Capture iteration" }), _jsxs("div", { className: "dide-grid-2", children: [_jsx("input", { "aria-label": "Iteration name", className: "dide-input", value: captureName, onChange: (event) => { recordWorkspaceChange('Edit capture details', true); setCaptureName(event.target.value); }, placeholder: `Iteration ${versions.length + 1}` }), _jsx("input", { "aria-label": "Iteration note", className: "dide-input", value: captureNote, onChange: (event) => { recordWorkspaceChange('Edit capture details', true); setCaptureNote(event.target.value); }, placeholder: "What changed?" })] }), _jsxs("button", { className: "dide-btn", onClick: captureVersion, disabled: capturing, children: [capturing ? _jsx(Loader2, { size: 12 }) : _jsx(Camera, { size: 12 }), capturing ? 'Capturing…' : 'Capture screenshot + source'] })] }), compareVersions.length === 2 && _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Comparison" }), _jsx("button", { className: "dide-iconbtn", onClick: () => { recordWorkspaceChange('Clear comparison'); setCompare([]); }, children: _jsx(X, { size: 12 }) })] }), _jsx("div", { className: "dide-compare", children: compareVersions.map((version) => _jsxs("div", { children: [_jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: version.name }), _jsx("div", { className: "dide-meta", children: version.name })] }, version.id)) })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Timeline" }), _jsx("span", { className: "dide-meta", children: "choose two to compare" })] }), versions.length === 0 && _jsx("div", { className: "dide-empty", children: "No iterations yet. Capture before a meaningful design change." }), [...versions].reverse().map((version) => (_jsxs("article", { className: "dide-version", "data-selected": compare.includes(version.id), children: [_jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: "" }), _jsxs("div", { className: "dide-version-main", children: [_jsxs("div", { children: [_jsxs("div", { className: "dide-card-row", children: [_jsx("span", { className: "dide-version-title", children: version.name }), _jsx("span", { className: "dide-badge", "data-status": version.status, children: version.status ?? 'draft' })] }), _jsxs("div", { className: "dide-meta", children: [new Date(version.timestamp).toLocaleString(), " ", version.audit ? `· ${version.audit.health}/100` : ''] }), version.note && _jsx("div", { className: "dide-copy", children: version.note }), version.evidence && _jsxs("div", { className: "dide-receipt", children: [_jsx("span", { children: version.evidence.briefId ? 'brief' : 'no brief' }), _jsx("span", { children: version.evidence.selectedElement ? 'DOM' : 'page' }), _jsx("span", { children: version.evidence.drawingPath ? 'drawing' : 'visual' }), _jsxs("span", { children: [version.evidence.messageCount, " msgs"] })] })] }), _jsxs("div", { className: "dide-version-actions", children: [_jsx("button", { className: "dide-btn-ghost", "aria-pressed": compare.includes(version.id), onClick: () => { recordWorkspaceChange(`Compare ${version.name}`); setCompare((current) => current.includes(version.id) ? current.filter((id) => id !== version.id) : [...current.slice(-1), version.id]); }, children: "Compare" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => reviseVersion(version), children: "Revise" }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => changeVersionStatus(version, 'approved'), children: [_jsx(Check, { size: 10 }), "Approve"] }), _jsx("button", { className: "dide-btn-ghost", onClick: () => client.send({ type: 'promote-version', id: version.id }), children: "Promote" }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => changeVersionStatus(version, 'rejected'), children: [_jsx(Ban, { size: 10 }), "Reject"] }), version.workspaceCaptured && _jsxs("button", { className: "dide-btn-ghost", onClick: () => { if (window.confirm(`Restore captured files from ${version.name}? A rescue snapshot will be created first.`))
                                                                                        client.send({ type: 'restore-version', id: version.id, confirm: true }); }, children: [_jsx(RotateCcw, { size: 10 }), "Restore"] }), _jsx("button", { className: "dide-btn-ghost", "aria-label": `Delete ${version.name}`, onClick: () => { if (window.confirm(`Delete ${version.name}?`))
                                                                                        client.send({ type: 'delete-version', id: version.id }); }, children: _jsx(Trash2, { size: 10 }) })] })] })] }, version.id)))] })] })), tab === 'board' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "First-class references" }), _jsx("h2", { className: "dide-title", children: "Design Board" }), _jsx("p", { className: "dide-copy", children: "These references define behavior or quality. They are not a passive bookmark shelf." })] }), _jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 13 }), _jsx("input", { "aria-label": "Search fixtures and libraries", className: "dide-input", value: boardQuery, onChange: (event) => { recordWorkspaceChange('Search sources', true); setBoardQuery(event.target.value); }, placeholder: "Search fixtures and libraries" })] }), _jsx("div", { className: "dide-filter-row", children: ['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'].map((filter) => _jsx("button", { className: "dide-filter", "aria-pressed": fixtureFilter === filter, "data-active": fixtureFilter === filter, onClick: () => { recordWorkspaceChange(`Filter ${filter}`); setFixtureFilter(filter); }, children: filter }, filter)) }), _jsx("section", { className: "dide-section", children: _jsx("div", { className: "dide-board", children: visibleFixtures.map((fixture) => _jsxs("article", { className: "dide-fixture", "data-kind": fixture.kind, children: [_jsx("button", { className: "dide-star", "data-active": favorites.includes(fixture.id), "aria-pressed": favorites.includes(fixture.id), onClick: () => { recordWorkspaceChange(`Toggle ${fixture.title}`); setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id]); }, "aria-label": `Use ${fixture.title} in the brief`, children: _jsx(Star, { size: 13, fill: favorites.includes(fixture.id) ? 'currentColor' : 'none' }) }), _jsx("div", { className: "dide-kicker", children: fixture.kind }), _jsx("h3", { className: "dide-fixture-title", children: fixture.title }), _jsx("p", { className: "dide-fixture-use", children: fixture.use }), _jsxs("div", { className: "dide-fixture-foot", children: [_jsx("div", { className: "dide-tags", children: fixture.tags.slice(0, 2).map((tag) => _jsx("span", { className: "dide-tag", children: tag }, tag)) }), _jsx("a", { "aria-label": `Open ${fixture.title}`, href: fixture.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, fixture.id)) }) }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Component routes" }), _jsx("span", { className: "dide-meta", children: "one source per family" })] }), visibleLibraries.map((library) => _jsxs("article", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: library.name }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description }), _jsxs("div", { className: "dide-card-row", children: [_jsx("div", { className: "dide-tags", children: library.bestFor.slice(0, 2).map((use) => _jsx("span", { className: "dide-tag", children: use }, use)) }), _jsx("a", { href: library.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, library.name))] })] })), tab === 'tokens' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "Constraints over context" }), _jsx("h2", { className: "dide-title", children: "Live tokens" }), _jsx("p", { className: "dide-copy", children: "Changes preview as CSS variables and persist to design-ide.config.json for agent-readable writeback." })] }), _jsx("div", { className: "dide-filter-row", children: tokenCategories.map((category) => _jsx("button", { className: "dide-filter", "aria-pressed": tokenCategory === category, "data-active": tokenCategory === category, onClick: () => { recordWorkspaceChange(`Filter ${category} tokens`); setTokenCategory(category); }, children: category }, category)) }), _jsx("section", { className: "dide-section", children: visibleTokens.map((token) => _jsxs("label", { className: "dide-token", children: [_jsx("span", { className: "dide-token-name", children: token.name }), _jsxs("span", { className: "dide-token-control", children: [token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && _jsx("input", { "aria-label": `${token.name} color`, type: "color", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) }), _jsx("input", { "aria-label": `${token.name} value`, className: "dide-input", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) })] })] }, token.name)) }), _jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-card", "data-tone": "signal", children: [_jsx("strong", { children: "Writeback contract" }), _jsx("p", { className: "dide-copy", children: "The daemon owns persistence. Your coding agent should promote stable values into the project\u2019s real DESIGN.md or token compiler after approval." })] }) })] }))] }, tab) })] }), chatTrayOpen && _jsxs("section", { className: "dide-chat-tray", "data-expanded": chatTrayExpanded, "aria-label": "Conversation and artifacts", children: [_jsxs("div", { className: "dide-chat-tray-head", children: [_jsxs("button", { className: "dide-chat-tray-trigger", onClick: toggleChatTrayExpanded, "aria-expanded": chatTrayExpanded, children: [_jsx(MessageSquare, { size: 11 }), _jsxs("span", { children: ["Thread \u00B7 ", messages.length] }), _jsx(ChevronRight, { size: 11 })] }), _jsxs("div", { children: [chatTrayExpanded && _jsx("button", { onClick: () => selectTab('agent'), children: "Full thread" }), _jsx("button", { onClick: toggleChatTray, "aria-label": "Hide conversation tray", children: _jsx(X, { size: 11 }) })] })] }), chatTrayExpanded && _jsxs("div", { className: "dide-chat-tray-log", "aria-live": "polite", children: [trayMessages.length === 0 && _jsx("div", { className: "dide-empty", children: "No messages yet. Open Chat to start the thread." }), trayMessages.map((message) => renderConversationMessage(message, true)), streaming && _jsxs("div", { className: "dide-thinking", children: [agentProvider, " is working"] })] })] }), _jsx("div", { className: "dide-bottom-rail", "aria-hidden": "true" }), _jsxs("nav", { className: "dide-tool-dock", "aria-label": "Website frame tools", children: [_jsxs("button", { "data-active": tab === 'tokens', onClick: () => selectTab('tokens'), "aria-label": "Colors and tokens", title: "Colors and tokens", children: [_jsx(Palette, { size: 16 }), _jsx("span", { children: "Colors" })] }), _jsxs("button", { "data-active": chatTrayOpen || tab === 'agent', "aria-pressed": chatTrayOpen, onClick: toggleChatTray, "aria-label": chatTrayOpen ? 'Hide chat tray' : 'Show chat tray', title: chatTrayOpen ? 'Hide chat and artifacts' : 'Show chat and artifacts', children: [_jsx(MessageSquare, { size: 16 }), _jsx("span", { children: "Chat" })] }), _jsxs("button", { onClick: startPicking, "aria-label": "Select DOM element", title: "Select DOM element", children: [_jsx(MousePointer2, { size: 16 }), _jsx("span", { children: "DOM" })] }), _jsxs("button", { onClick: captureVersion, "aria-label": "Capture new screenshot", title: "Capture screenshot", children: [_jsx(Camera, { size: 16 }), _jsx("span", { children: "Capture" })] }), _jsxs("button", { onClick: () => { setDrawing(true); setIsOpen(false); }, "aria-label": "Draw on website", title: "Draw on website", children: [_jsx(Pencil, { size: 16 }), _jsx("span", { children: "Draw" })] }), _jsxs("button", { "data-active": tab === 'inspect', onClick: runPageAudit, "aria-label": "Audit page context", title: "Audit page context", children: [_jsx(Zap, { size: 16 }), _jsx("span", { children: "Audit" })] }), _jsxs("button", { onClick: () => setCommandOpen(true), "aria-label": "More Design IDE tools", title: "More tools", children: [_jsx(Command, { size: 16 }), _jsx("span", { children: "More" })] })] })] }), commandOpen && (_jsx("dialog", { ref: commandDialogRef, className: "dide-command-backdrop", "data-design-ide": "commands", "aria-label": "Design IDE commands", onCancel: () => setCommandOpen(false), onMouseDown: (event) => { if (event.target === event.currentTarget)
                    setCommandOpen(false); }, children: _jsxs("div", { className: "dide-command", children: [_jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 14 }), _jsx("input", { "aria-label": "Search commands", autoFocus: true, className: "dide-input", value: commandQuery, onChange: (event) => setCommandQuery(event.target.value), placeholder: "Run a Design IDE command\u2026" })] }), _jsx("div", { className: "dide-command-list", children: visibleCommands.map((command) => _jsxs("button", { className: "dide-command-item", onClick: () => { command.action(); setCommandOpen(false); setCommandQuery(''); }, children: [_jsx(command.icon, { size: 15 }), _jsxs("span", { children: [_jsx("strong", { children: command.name }), _jsx("span", { children: command.detail })] })] }, command.name)) })] }) }))] }));
}
//# sourceMappingURL=DesignIDEPanel.js.map