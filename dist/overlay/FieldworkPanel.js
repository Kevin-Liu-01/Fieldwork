import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, Ban, Camera, Check, CheckCircle, Compass, ExternalLink, Info, Loader2, MessageSquare, Monitor, MousePointer2, Pencil, Redo2, RotateCcw, Search, Send, Smartphone, Star, Tablet, Trash2, Undo2, X, Zap } from 'lucide-react';
import { COMPONENT_LIBRARIES, getComponentLibrariesFor } from '../componentLibrary-v2.js';
import { DESIGN_FIXTURES } from '../designFixtures.js';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import { FIELDWORK_CAPABILITIES } from '../fieldworkCapabilities.js';
import { FieldworkMark } from '../brand.js';
import { ElementPicker } from './elementPicker.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { AGENT_DOCK_CSS } from './agent-dock-theme.css.js';
import { AgentBrandIcon, AgentSwitcher } from './AgentSwitcher.js';
const DRAW_COLORS = ['#ef4f32', '#2364ff', '#171512', '#f3b61f', '#ffffff'];
const TAB_ITEMS = [
    ['agent', 'Conversation'],
    ['inspect', 'Inspect'],
    ['versions', 'History'],
    ['overview', 'Overview'],
    ['brief', 'Brief'],
    ['board', 'Library'],
    ['tokens', 'Tokens']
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
function fieldworkStorage(key) {
    return localStorage.getItem(`fieldwork:${key}`) ?? localStorage.getItem(`design-ide:${key}`);
}
export function FieldworkPanel({ designSystem: initialDesignSystem, client, port }) {
    const [isOpen, setIsOpen] = useState(() => {
        const configured = window.__FIELDWORK_INITIAL_OPEN__;
        return typeof configured === 'boolean' ? configured : fieldworkStorage('open') !== 'false';
    });
    const [tab, setTab] = useState('agent');
    const [connection, setConnection] = useState('connecting');
    const [agentAvailable, setAgentAvailable] = useState(false);
    const [agentProvider, setAgentProvider] = useState('none');
    const [agents, setAgents] = useState([]);
    const [projectName, setProjectName] = useState('project');
    const [viewport, setViewport] = useState('desktop');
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
    const [contextPrompt, setContextPrompt] = useState(null);
    const [contextPromptText, setContextPromptText] = useState('');
    const [brief, setBrief] = useState({
        id: `brief-${Date.now()}`,
        objective: '', audience: '', direction: '', tension: '', forbidden: '',
        acceptanceCriteria: [], fixtureIds: [], capabilityIds: [], status: 'draft', updatedAt: Date.now()
    });
    const [designSystem, setDesignSystem] = useState(initialDesignSystem);
    const [tokenCategory, setTokenCategory] = useState('all');
    const [boardQuery, setBoardQuery] = useState('');
    const [fixtureFilter, setFixtureFilter] = useState('all');
    const [capabilityStage, setCapabilityStage] = useState('all');
    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(fieldworkStorage('favorites') ?? '[]');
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
    const runningProvidersRef = useRef(new Set());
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
        brief,
        designSystem,
        tokenCategory,
        boardQuery,
        fixtureFilter,
        capabilityStage,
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
    }), [boardQuery, brief, capabilityStage, captureName, captureNote, compare, designSystem, drawColor, drawNote, favorites, fixtureFilter, includeContext, input, selectedVersionId, tab, tokenCategory, versions, viewport]);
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
        setBrief(snapshot.brief);
        setDesignSystem(snapshot.designSystem);
        setTokenCategory(snapshot.tokenCategory);
        setBoardQuery(snapshot.boardQuery);
        setFixtureFilter(snapshot.fixtureFilter);
        setCapabilityStage(snapshot.capabilityStage);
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
        if (workspaceRef.current?.tab === nextTab)
            return;
        const label = TAB_ITEMS.find(([value]) => value === nextTab)?.[1] ?? nextTab;
        recordWorkspaceChange(`Open ${label}`);
        setTab(nextTab);
    }, [recordWorkspaceChange]);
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
        setContextPrompt((current) => current?.kind === 'drawing' ? null : current);
        setContextPromptText('');
        setIsOpen(true);
    }, []);
    const canUndo = historyRevision >= 0 && undoStackRef.current.length > 0;
    const canRedo = historyRevision >= 0 && redoStackRef.current.length > 0;
    const nextUndoLabel = undoStackRef.current[undoStackRef.current.length - 1]?.label;
    const nextRedoLabel = redoStackRef.current[redoStackRef.current.length - 1]?.label;
    useEffect(() => {
        if (!document.querySelector('style[data-fieldwork="css"]')) {
            const style = document.createElement('style');
            style.setAttribute('data-fieldwork', 'css');
            style.textContent = AGENT_DOCK_CSS;
            document.head.appendChild(style);
        }
    }, []);
    useEffect(() => {
        localStorage.setItem('fieldwork:open', String(isOpen));
        document.documentElement.classList.toggle('dide-docked', isOpen);
        window.dispatchEvent(new CustomEvent('fieldwork:state', { detail: { open: isOpen } }));
        return () => document.documentElement.classList.remove('dide-docked');
    }, [isOpen]);
    useEffect(() => {
        const openFrame = () => setIsOpen(true);
        const closeFrame = () => setIsOpen(false);
        const toggleFrame = () => setIsOpen((open) => !open);
        const reportFrame = () => window.dispatchEvent(new CustomEvent('fieldwork:state', { detail: { open: isOpen } }));
        window.addEventListener('fieldwork:open', openFrame);
        window.addEventListener('fieldwork:close', closeFrame);
        window.addEventListener('fieldwork:toggle', toggleFrame);
        window.addEventListener('fieldwork:query', reportFrame);
        return () => {
            window.removeEventListener('fieldwork:open', openFrame);
            window.removeEventListener('fieldwork:close', closeFrame);
            window.removeEventListener('fieldwork:toggle', toggleFrame);
            window.removeEventListener('fieldwork:query', reportFrame);
        };
    }, [isOpen]);
    useEffect(() => {
        document.documentElement.dataset.dideViewport = viewport;
        return () => { delete document.documentElement.dataset.dideViewport; };
    }, [viewport]);
    useEffect(() => {
        localStorage.setItem('fieldwork:favorites', JSON.stringify(favorites));
    }, [favorites]);
    useEffect(() => {
        const offMessage = client.onMessage((message) => {
            switch (message.type) {
                case 'hello':
                    setAgentAvailable(message.agentAvailable);
                    setAgentProvider(message.agentProvider);
                    setAgents(message.agents);
                    setProjectName(message.projectName);
                    break;
                case 'agents-configured': {
                    setAgents(message.agents);
                    const activeAgents = message.agents.filter((agent) => agent.active && agent.available);
                    setAgentAvailable(activeAgents.length > 0);
                    setAgentProvider(activeAgents[0]?.provider ?? 'none');
                    const busy = new Set(message.agents.filter((agent) => agent.busy).map((agent) => agent.provider));
                    runningProvidersRef.current = busy;
                    setStreaming(busy.size > 0);
                    break;
                }
                case 'session':
                    setMessages(message.messages);
                    break;
                case 'session-cleared':
                    setMessages([]);
                    runningProvidersRef.current.clear();
                    setStreaming(false);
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
                        const index = current.findIndex((entry) => entry.id === message.messageId);
                        if (index !== -1)
                            return current.map((entry, entryIndex) => entryIndex === index ? { ...entry, content: entry.content + message.content } : entry);
                        return [...current, { id: message.messageId, role: 'assistant', provider: message.provider, content: message.content, timestamp: Date.now(), status: 'streaming' }];
                    });
                    break;
                case 'agent-done':
                    runningProvidersRef.current.delete(message.provider);
                    setStreaming(runningProvidersRef.current.size > 0);
                    setMessages((current) => {
                        const exists = current.some((entry) => entry.id === message.messageId);
                        if (!exists)
                            return [...current, { id: message.messageId, role: 'assistant', provider: message.provider, content: message.content, timestamp: Date.now(), status: 'complete', artifacts: [{ kind: 'response', label: `${message.provider} response`, detail: message.sessionId }] }];
                        return current.map((entry) => entry.id === message.messageId ? { ...entry, content: message.content || entry.content, status: 'complete', artifacts: [{ kind: 'response', label: `${message.provider} response`, detail: message.sessionId }] } : entry);
                    });
                    break;
                case 'agent-error':
                    if (message.provider)
                        runningProvidersRef.current.delete(message.provider);
                    else
                        runningProvidersRef.current.clear();
                    setStreaming(runningProvidersRef.current.size > 0);
                    setSendingDrawing(false);
                    setCapturing(false);
                    setMessages((current) => {
                        if (message.messageId && current.some((entry) => entry.id === message.messageId)) {
                            return current.map((entry) => entry.id === message.messageId ? { ...entry, role: 'system', content: message.message, status: 'error', artifacts: [{ kind: 'error', label: `${message.provider ?? 'agent'} error` }] } : entry);
                        }
                        return [...current, { id: message.messageId ?? `error-${Date.now()}`, role: 'system', provider: message.provider, content: message.message, timestamp: Date.now(), status: 'error', artifacts: [{ kind: 'error', label: `${message.provider ?? 'agent'} error` }] }];
                    });
                    break;
                case 'drawing-saved':
                    setSendingDrawing(false);
                    setLastDrawingPath(message.path);
                    break;
                case 'brief':
                    setBrief({ ...message.brief, fixtureIds: message.brief.fixtureIds ?? [], capabilityIds: message.brief.capabilityIds ?? [] });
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
        const onKey = (event) => {
            const modified = event.metaKey || event.ctrlKey;
            const key = event.key.toLowerCase();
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
    const cancelPicking = useCallback(() => {
        picker.stop();
        setPicking(false);
    }, [picker]);
    const startDrawing = useCallback(() => {
        picker.stop();
        setPicking(false);
        setContextPrompt(null);
        setContextPromptText('');
        setDrawing(true);
        setIsOpen(true);
    }, [picker]);
    const startPicking = useCallback(() => {
        setDrawing(false);
        setContextPrompt(null);
        setContextPromptText('');
        setPicking(true);
        setIsOpen(true);
        picker.start(({ element, selector }) => {
            const audit = evaluator.auditElement(element, selector);
            const rect = element.getBoundingClientRect();
            const promptWidth = Math.min(320, window.innerWidth - 24);
            const promptHeight = 174;
            const proposedY = rect.bottom + 12 + promptHeight <= window.innerHeight ? rect.bottom + 12 : rect.top - promptHeight - 12;
            setSelectedSelector(selector);
            setSelectedTag(element.tagName.toLowerCase());
            setElementAudit(audit);
            setContextPrompt({
                kind: 'element',
                label: selector,
                x: Math.max(12, Math.min(rect.left, window.innerWidth - promptWidth - 12)),
                y: Math.max(12, Math.min(proposedY, window.innerHeight - promptHeight - 12))
            });
            setPicking(false);
            selectTab('inspect');
        }, () => setPicking(false));
    }, [picker, evaluator, selectTab]);
    const runPageAudit = useCallback(() => {
        const result = evaluator.evaluateViewport();
        setPageAudit(result);
        client.send({ type: 'audit-report', url: window.location.href, result });
        selectTab('inspect');
    }, [client, evaluator, selectTab]);
    const dispatchChat = useCallback((rawContent) => {
        const content = rawContent.trim();
        if (!content || streaming)
            return;
        const providers = agents.filter((agent) => agent.active && agent.available).map((agent) => agent.provider);
        if (providers.length === 0)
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
        runningProvidersRef.current = new Set(providers);
        setStreaming(true);
        client.send({
            type: 'agent-message',
            content,
            providers,
            context: includeContext ? { url: window.location.href, selectedElement: selectedSelector ?? undefined, audit: elementAudit, pageAudit, drawingPath: lastDrawingPath } : undefined
        });
    }, [agents, brief, client, elementAudit, includeContext, lastDrawingPath, pageAudit, selectedSelector, selectedTag, streaming]);
    const sendChat = useCallback(() => {
        if (!input.trim())
            return;
        dispatchChat(input);
        setInput('');
    }, [dispatchChat, input]);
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
    const toggleBriefCapability = useCallback((id) => {
        recordWorkspaceChange('Change capability loadout');
        setBrief((current) => ({
            ...current,
            capabilityIds: (current.capabilityIds ?? []).includes(id)
                ? current.capabilityIds.filter((capabilityId) => capabilityId !== id)
                : [...(current.capabilityIds ?? []), id],
            status: 'draft'
        }));
    }, [recordWorkspaceChange]);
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
    const finishDrawing = useCallback(async (sendToAgent, noteOverride) => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const note = (noteOverride ?? drawNote).trim();
        setSendingDrawing(true);
        try {
            const screenshot = await compositeWithAnnotations(canvas);
            client.send({ type: 'drawing-snapshot', screenshot, note: note || undefined, sendToAgent, url: window.location.href });
            if (sendToAgent) {
                const providers = agents.filter((agent) => agent.active && agent.available).map((agent) => agent.provider);
                runningProvidersRef.current = new Set(providers);
                setStreaming(providers.length > 0);
                selectTab('agent');
            }
        }
        catch (error) {
            setSendingDrawing(false);
            setMessages((current) => [...current, { id: `drawing-error-${Date.now()}`, role: 'system', content: `Annotation failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
        }
        closeDrawing();
        setDrawNote('');
    }, [agents, client, closeDrawing, drawNote, selectTab]);
    const promptForStroke = useCallback((stroke) => {
        if (stroke.points.length === 0)
            return;
        const xs = stroke.points.map((point) => point.x);
        const ys = stroke.points.map((point) => point.y);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        const promptWidth = Math.min(320, window.innerWidth - 24);
        const promptHeight = 174;
        const proposedY = maxY + 12 + promptHeight <= window.innerHeight ? maxY + 12 : minY - promptHeight - 12;
        setContextPrompt({
            kind: 'drawing',
            label: 'Marked area',
            x: Math.max(12, Math.min(maxX + 12, window.innerWidth - promptWidth - 12)),
            y: Math.max(12, Math.min(proposedY, window.innerHeight - promptHeight - 12))
        });
        setContextPromptText('');
    }, []);
    const updateToken = (name, value) => {
        const token = designSystem.tokens[name];
        if (!token)
            return;
        recordWorkspaceChange(`Edit ${name}`, true);
        setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [name]: { ...token, value } } }));
        document.documentElement.style.setProperty(tokenCssName(name), value);
        client.send({ type: 'token-update', name, value });
    };
    const configureAgent = (provider, patch) => {
        const next = agents.map((agent) => agent.provider === provider ? { ...agent, ...patch } : agent);
        setAgents(next);
        const active = next.filter((agent) => agent.active && agent.available);
        setAgentAvailable(active.length > 0);
        setAgentProvider(active[0]?.provider ?? 'none');
        client.send({
            type: 'configure-agents',
            agents: next.map((agent) => ({ provider: agent.provider, active: agent.active, model: agent.model, effort: agent.effort }))
        });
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
    const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean);
    const latestVersion = versions[versions.length - 1];
    const selectedVersion = versions.find((version) => version.id === selectedVersionId) ?? latestVersion;
    const activeAgentConfigs = agents.filter((agent) => agent.active && agent.available);
    const conversationPeek = messages.slice(-2);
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
            return [{ kind: 'response', label: `${message.provider ?? agentProvider} response`, detail: latestVersion ? `latest visual · ${latestVersion.name}` : undefined }];
        }
        return [{ kind: 'error', label: message.status === 'error' ? 'error' : 'system' }];
    };
    const renderConversationMessage = (message) => {
        const artifacts = messageArtifacts(message);
        return (_jsxs("article", { className: "dide-thread-message", "data-role": message.role, children: [_jsxs("header", { children: [_jsxs("span", { children: [message.provider && _jsx(AgentBrandIcon, { provider: message.provider, size: 12 }), message.role === 'assistant' ? (agents.find((agent) => agent.provider === message.provider)?.label ?? message.provider ?? agentProvider) : message.role] }), _jsx("time", { children: new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] }), _jsx("p", { children: message.content }), artifacts.length > 0 && _jsx("div", { className: "dide-message-artifacts", "aria-label": "Message artifacts", children: artifacts.map((artifact, index) => _jsxs("span", { "data-kind": artifact.kind, title: artifact.detail, children: [_jsx(ArtifactGlyph, { kind: artifact.kind }), _jsx("strong", { children: artifact.label }), artifact.detail && _jsx("small", { children: artifact.detail })] }, `${artifact.kind}-${artifact.label}-${index}`)) })] }, message.id));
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
    const visibleCapabilities = FIELDWORK_CAPABILITIES.filter((capability) => {
        const matchesStage = capabilityStage === 'all' || capability.stage === capabilityStage;
        return matchesStage && `${capability.name} ${capability.description} ${capability.invocation} ${capability.tags.join(' ')}`.toLowerCase().includes(normalizedBoardQuery);
    });
    const renderViolations = (violations) => (_jsxs("div", { children: [violations.length === 0 && _jsxs("div", { className: "dide-card", children: [_jsx(CheckCircle, { size: 13 }), " Clean. No violations in this pass."] }), violations.map((violation, index) => (_jsxs("div", { className: "dide-card dide-violation", "data-severity": violation.severity, children: [_jsxs("div", { className: "dide-violation-kind", children: [violation.severity === 'error' ? _jsx(AlertCircle, { size: 11 }) : violation.severity === 'warning' ? _jsx(AlertTriangle, { size: 11 }) : _jsx(Info, { size: 11 }), violation.type, " \u00B7 ", violation.severity] }), _jsx("div", { children: violation.message }), violation.suggestion && _jsx("div", { className: "dide-violation-suggestion", children: violation.suggestion })] }, `${violation.type}-${index}`)))] }));
    const drawingLayer = drawing ? (_jsxs("div", { "data-fieldwork": "draw", children: [_jsx("canvas", { ref: canvasRef, "data-fieldwork": "canvas", style: { display: 'none' } }), _jsx("svg", { "data-fieldwork": "drawing-surface", "aria-label": "Annotation drawing surface", style: { position: 'fixed', inset: 0, width: '100vw', height: '100vh', zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }, onPointerDown: (event) => {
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
                    if (activeStrokeRef.current) {
                        drawStrokesRef.current.push(activeStrokeRef.current);
                        promptForStroke(activeStrokeRef.current);
                    }
                    activeStrokeRef.current = null;
                    event.currentTarget.releasePointerCapture(event.pointerId);
                    setHistoryRevision((revision) => revision + 1);
                }, onPointerCancel: () => {
                    strokingRef.current = false;
                    if (activeStrokeRef.current) {
                        drawStrokesRef.current.push(activeStrokeRef.current);
                        promptForStroke(activeStrokeRef.current);
                    }
                    activeStrokeRef.current = null;
                    setHistoryRevision((revision) => revision + 1);
                }, children: [...drawStrokesRef.current, ...(activeStrokeRef.current ? [activeStrokeRef.current] : [])].map((stroke, index) => (_jsx("polyline", { points: stroke.points.map((point) => `${point.x},${point.y}`).join(' '), fill: "none", stroke: stroke.color, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }, `${index}-${stroke.points.length}`))) }), _jsxs("div", { className: "dide-draw-toolbar", "data-fieldwork": "draw-toolbar", children: [_jsx("button", { className: "dide-btn-ghost", disabled: drawStrokesRef.current.length === 0, onClick: undoDrawing, "aria-label": "Undo drawing stroke", title: "Undo stroke (\u2318Z)", children: _jsx(Undo2, { size: 13 }) }), _jsx("button", { className: "dide-btn-ghost", disabled: drawRedoRef.current.length === 0, onClick: redoDrawing, "aria-label": "Redo drawing stroke", title: "Redo stroke (\u2318\u21E7Z / Ctrl+Y)", children: _jsx(Redo2, { size: 13 }) }), DRAW_COLORS.map((color) => _jsx("button", { className: "dide-swatch", "data-selected": drawColor === color, style: { background: color }, onClick: () => setDrawColor(color), "aria-label": `Draw with ${color}` }, color)), _jsxs("button", { className: "dide-btn-ghost", disabled: sendingDrawing || drawStrokesRef.current.length === 0, onClick: () => finishDrawing(false), children: [sendingDrawing ? _jsx(Loader2, { size: 13 }) : _jsx(Check, { size: 13 }), " Done"] }), _jsx("button", { className: "dide-btn-ghost", onClick: closeDrawing, "aria-label": "Cancel annotation", children: _jsx(X, { size: 13 }) })] })] })) : null;
    const contextPromptLayer = contextPrompt ? (_jsxs("form", { className: "dide-context-prompt", "data-fieldwork": "context-prompt", "data-kind": contextPrompt.kind, style: { left: contextPrompt.x, top: contextPrompt.y }, "aria-label": contextPrompt.kind === 'drawing' ? 'Describe marked change' : 'Describe selected element change', onSubmit: (event) => {
            event.preventDefault();
            if (!contextPromptText.trim() || streaming || !agentAvailable)
                return;
            if (contextPrompt.kind === 'drawing')
                void finishDrawing(true, contextPromptText);
            else {
                dispatchChat(contextPromptText);
                setContextPrompt(null);
                setContextPromptText('');
                selectTab('agent');
            }
        }, children: [_jsxs("header", { children: [_jsxs("span", { children: [contextPrompt.kind === 'drawing' ? _jsx(Pencil, { size: 13 }) : _jsx(MousePointer2, { size: 13 }), _jsx("strong", { children: contextPrompt.kind === 'drawing' ? 'What should change here?' : 'Change this element' })] }), _jsx("button", { type: "button", onClick: () => { setContextPrompt(null); setContextPromptText(''); }, "aria-label": "Close contextual prompt", children: _jsx(X, { size: 13 }) })] }), _jsx("div", { className: "dide-context-prompt-target", title: contextPrompt.label, children: contextPrompt.label }), _jsx("textarea", { autoFocus: true, value: contextPromptText, onChange: (event) => setContextPromptText(event.target.value), onKeyDown: (event) => {
                    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey))
                        event.currentTarget.form?.requestSubmit();
                }, placeholder: agentAvailable ? 'Describe the fix…' : 'Activate a local agent in the dock', disabled: !agentAvailable }), _jsxs("footer", { children: [contextPrompt.kind === 'drawing' && _jsx("button", { type: "button", onClick: () => finishDrawing(false, contextPromptText), children: "Save note" }), _jsxs("button", { type: "submit", className: "dide-context-send", disabled: !agentAvailable || !contextPromptText.trim() || streaming, children: [_jsx(Send, { size: 12 }), "Send to ", activeAgentConfigs.length || 0] })] })] })) : null;
    if (!isOpen) {
        if (window.__FIELDWORK_SHOW_HANDLE__ === false)
            return null;
        return _jsx("button", { "data-fieldwork": "handle", className: "dide-handle", onClick: () => setIsOpen(true), title: "Open Fieldwork", children: "FIELDWORK" });
    }
    return (_jsxs(_Fragment, { children: [drawingLayer, contextPromptLayer, _jsxs("aside", { "data-fieldwork": "root", className: "dide-rail", "data-interaction-mode": drawing ? 'draw' : picking ? 'select' : 'idle', "aria-label": "Fieldwork", children: [_jsxs("header", { className: "dide-header", children: [_jsxs("div", { className: "dide-brand", children: [_jsx("div", { className: "dide-mark", children: _jsx(FieldworkMark, {}) }), _jsxs("div", { className: "dide-brand-copy", children: [_jsx("div", { className: "dide-wordmark", children: "Fieldwork" }), _jsxs("div", { className: "dide-project", children: [projectName, " \u00B7 ", designSystem.name] })] })] }), _jsxs("div", { className: "dide-status-cluster", children: [activeAgentConfigs.length > 0 && _jsx("div", { className: "dide-header-agents", "aria-label": `Active agents: ${activeAgentConfigs.map((agent) => agent.label).join(', ')}`, children: activeAgentConfigs.map((agent) => _jsx("span", { title: `${agent.label} · ${agent.model} · ${agent.effort}`, children: _jsx(AgentBrandIcon, { provider: agent.provider, size: 13 }) }, agent.provider)) }), _jsxs("div", { className: "dide-status-pill", title: `Daemon ${connection}`, children: [_jsx(Dot, { ok: connection === 'open' }), connection === 'open' ? 'Connected' : connection] }), _jsx("button", { className: "dide-iconbtn", disabled: !canUndo, onClick: undoWorkspace, "aria-label": `Undo${nextUndoLabel ? ` ${nextUndoLabel}` : ''}`, title: nextUndoLabel ? `Undo ${nextUndoLabel} (⌘Z)` : 'Nothing to undo', children: _jsx(Undo2, { size: 14 }) }), _jsx("button", { className: "dide-iconbtn", disabled: !canRedo, onClick: redoWorkspace, "aria-label": `Redo${nextRedoLabel ? ` ${nextRedoLabel}` : ''}`, title: nextRedoLabel ? `Redo ${nextRedoLabel} (⌘⇧Z / Ctrl+Y)` : 'Nothing to redo', children: _jsx(Redo2, { size: 14 }) }), _jsx("button", { className: "dide-iconbtn dide-frame-close", onClick: () => setIsOpen(false), "aria-label": "Close Fieldwork", title: "Close Fieldwork", children: _jsx(X, { size: 14 }) })] })] }), (drawing || picking) && _jsxs("div", { className: "dide-mode-indicator", "data-mode": drawing ? 'draw' : 'select', role: "status", children: [drawing ? _jsx(Pencil, { size: 13 }) : _jsx(MousePointer2, { size: 13 }), _jsxs("span", { children: [_jsx("strong", { children: drawing ? 'Draw mode' : 'Select mode' }), _jsx("small", { children: drawing ? 'Mark the page. Chat stays live.' : 'Choose any page element. Fieldwork stays open.' })] }), _jsx("button", { type: "button", onClick: drawing ? closeDrawing : cancelPicking, "aria-label": `Exit ${drawing ? 'draw' : 'select'} mode`, children: _jsx(X, { size: 12 }) })] }), _jsxs("section", { className: "dide-context-panel", "aria-label": "Fieldwork workspace", children: [_jsxs("div", { className: "dide-context-head", children: [_jsxs("label", { className: "dide-view-picker", children: [_jsx("span", { children: "View" }), _jsx("select", { "aria-label": "Fieldwork view", value: tab, onChange: (event) => selectTab(event.target.value), children: TAB_ITEMS.map(([value, label]) => _jsx("option", { value: value, children: label }, value)) })] }), _jsxs("nav", { className: "dide-actionbar", "aria-label": "Page tools", children: [_jsxs("button", { type: "button", "data-active": picking, onClick: startPicking, children: [_jsx(MousePointer2, { size: 13 }), "Select"] }), _jsxs("button", { type: "button", "data-active": drawing, onClick: startDrawing, children: [_jsx(Pencil, { size: 13 }), "Draw"] }), _jsxs("button", { type: "button", disabled: capturing, onClick: captureVersion, children: [capturing ? _jsx(Loader2, { size: 13 }) : _jsx(Camera, { size: 13 }), "Capture"] }), _jsxs("button", { type: "button", onClick: runPageAudit, children: [_jsx(Zap, { size: 13 }), "Audit"] })] })] }), _jsx("main", { className: "dide-body", "data-view": tab, "aria-label": `${TAB_ITEMS.find(([value]) => value === tab)?.[1]} workspace`, children: _jsxs("div", { className: "dide-view", "data-view": tab, children: [tab === 'overview' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section dide-frame-overview", children: [_jsxs("div", { className: "dide-home-title", children: [_jsxs("span", { children: [_jsx("i", {}), "Live canvas"] }), _jsx("strong", { children: projectName })] }), _jsx("div", { className: "dide-viewport-switch", "aria-label": "Preview width", children: [['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]].map(([value, Icon]) => _jsxs("button", { "aria-label": `${value} preview`, "aria-pressed": viewport === value, "data-active": viewport === value, onClick: () => changeViewport(value), title: `${value} preview`, children: [_jsx(Icon, { size: 13 }), _jsx("span", { children: value })] }, value)) })] }), _jsxs("section", { className: "dide-section dide-home-context", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Attached context" }), _jsx("button", { className: "dide-text-link", onClick: () => selectTab('inspect'), children: "View" })] }), _jsxs("div", { className: "dide-home-stats", children: [_jsxs("button", { onClick: startPicking, children: [_jsx("span", { children: "Target" }), _jsx("strong", { children: selectedSelector ? selectedTag : 'Page' })] }), _jsxs("button", { onClick: runPageAudit, children: [_jsx("span", { children: "Health" }), _jsx("strong", { children: pageAudit?.health ?? '—' })] }), _jsxs("button", { onClick: () => selectTab('versions'), children: [_jsx("span", { children: "Proof" }), _jsx("strong", { children: versions.length })] })] })] }), _jsxs("section", { className: "dide-section dide-thread-peek", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Chat" }), _jsx("button", { className: "dide-text-link", onClick: () => selectTab('agent'), children: "Open" })] }), conversationPeek.length === 0
                                                            ? _jsxs("button", { className: "dide-home-chat-empty", onClick: () => selectTab('agent'), children: [_jsx(MessageSquare, { size: 14 }), _jsxs("span", { children: [_jsx("strong", { children: "Ask Fieldwork" }), _jsx("small", { children: "Current context is ready." })] })] })
                                                            : _jsxs("button", { className: "dide-home-chat-last", onClick: () => selectTab('agent'), children: [_jsx("span", { children: conversationPeek[conversationPeek.length - 1].role === 'assistant' ? agentProvider : 'You' }), _jsx("p", { children: conversationPeek[conversationPeek.length - 1].content })] })] }), _jsxs("section", { className: "dide-section dide-capture-peek", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Latest proof" }), _jsx("button", { className: "dide-text-link", onClick: () => selectTab('versions'), children: "All" })] }), selectedVersion ? (_jsxs("button", { className: "dide-latest-capture", onClick: () => selectTab('versions'), children: [_jsx("img", { src: `${daemonBase}${selectedVersion.screenshotPath}`, alt: `Open ${selectedVersion.name}` }), _jsxs("span", { children: [_jsx("strong", { children: selectedVersion.name }), _jsxs("small", { children: [selectedVersion.status ?? 'draft', " \u00B7 ", selectedVersion.audit ? `${selectedVersion.audit.health}/100` : 'visual proof'] })] })] })) : (_jsxs("button", { className: "dide-empty-capture", onClick: captureVersion, children: [_jsx(Camera, { size: 18 }), _jsx("span", { children: "Capture first proof" })] }))] })] })), tab === 'brief' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section dide-brief-hero", children: [_jsxs("div", { className: "dide-kicker", children: ["Vision constructor \u00B7 ", brief.status] }), _jsx("h2", { className: "dide-title", children: "Name the taste before the agent writes code." }), _jsx("p", { className: "dide-copy", children: "The locked brief travels with every agent request and version receipt." })] }), _jsxs("section", { className: "dide-section dide-form-stack", children: [_jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Objective" }), _jsx("textarea", { className: "dide-textarea", value: brief.objective, onChange: (event) => updateBriefDraft({ objective: event.target.value }), placeholder: "What must this interface enable?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Audience" }), _jsx("input", { className: "dide-input", value: brief.audience, onChange: (event) => updateBriefDraft({ audience: event.target.value }), placeholder: "Who is making which decision?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Art direction" }), _jsx("textarea", { className: "dide-textarea", value: brief.direction, onChange: (event) => updateBriefDraft({ direction: event.target.value }), placeholder: "Describe the visual system, not a mood-board adjective." })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Product tension" }), _jsx("input", { className: "dide-input", value: brief.tension, onChange: (event) => updateBriefDraft({ tension: event.target.value }), placeholder: "Dense yet calm; technical yet warm\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Forbidden clich\u00E9s" }), _jsx("textarea", { className: "dide-textarea", value: brief.forbidden, onChange: (event) => updateBriefDraft({ forbidden: event.target.value }), placeholder: "Generic gradients, floating cards, decorative copy\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Acceptance criteria \u00B7 one per line" }), _jsx("textarea", { className: "dide-textarea", value: brief.acceptanceCriteria.join('\n'), onChange: (event) => updateBriefDraft({ acceptanceCriteria: event.target.value.split('\n').map((line) => line.trim()).filter(Boolean) }), placeholder: 'Keyboard-complete workflow\nNo horizontal overflow at 390px\nEvidence attached to every iteration' })] })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Fixtures + capability loadout" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => selectTab('board'), children: "Choose in board" })] }), _jsxs("div", { className: "dide-evidence-strip", children: [_jsx("span", { children: favorites.length + (brief.capabilityIds?.length ?? 0) }), _jsxs("p", { children: [favorites.length, " fixtures \u00B7 ", brief.capabilityIds?.length ?? 0, " executable capabilities"] })] })] }), _jsxs("section", { className: "dide-section dide-btn-row", children: [_jsx("button", { className: "dide-btn-secondary", onClick: () => saveBrief('draft'), children: "Save draft" }), _jsxs("button", { className: "dide-btn", onClick: () => saveBrief('locked'), disabled: !brief.objective.trim() || brief.acceptanceCriteria.length === 0, children: [_jsx(Check, { size: 12 }), "Lock brief"] })] })] })), tab === 'inspect' && (_jsxs(_Fragment, { children: [elementAudit && (_jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Selected DOM" }), _jsx("span", { className: "dide-badge", children: selectedTag })] }), _jsx("div", { className: "dide-selector", children: selectedSelector }), _jsx("div", { className: "dide-property-strip", "aria-label": "Adjust selected element", children: ['spacing', 'color', 'motion'].map((property) => _jsx("button", { className: "dide-filter", onClick: () => adjustSelected(property), children: property }, property)) }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", "data-tone": scoreTone(elementAudit.score), children: elementAudit.score }), _jsx("div", { className: "dide-metric-label", children: "element score" })] }), _jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", children: elementAudit.violations.length }), _jsx("div", { className: "dide-metric-label", children: "findings" })] })] }), _jsx("div", { children: renderViolations(elementAudit.violations) })] })), recommendedLibraries.length > 0 && (_jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Routed sources" }), _jsx("button", { className: "dide-iconbtn", onClick: () => selectTab('board'), children: _jsx(ExternalLink, { size: 12 }) })] }), recommendedLibraries.slice(0, 3).map((library) => _jsxs("div", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: library.name }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description })] }, library.name))] })), pageAudit && (_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-label", children: "Page system" }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("div", { className: "dide-metric-value", "data-tone": scoreTone(pageAudit.health), children: pageAudit.health }), _jsx("div", { className: "dide-metric-label", children: "health" })] }), _jsxs("div", { className: "dide-metric", children: [_jsxs("div", { className: "dide-metric-value", children: [pageAudit.tokenCoverage, "%"] }), _jsx("div", { className: "dide-metric-label", children: "token coverage" })] })] }), renderViolations(pageAudit.violations.slice(0, 12))] })), !elementAudit && !pageAudit && _jsxs("div", { className: "dide-empty", children: ["Select an element or audit the page.", _jsx("br", {}), "Findings stay attached to the exact visual context."] })] })), tab === 'agent' && (_jsxs("section", { className: "dide-chat", children: [_jsx(AgentSwitcher, { agents: agents, onChange: configureAgent }), _jsxs("div", { className: "dide-thread-heading", children: [_jsxs("div", { children: [_jsx("span", { className: "dide-eyebrow", children: "Local conversation" }), _jsx("strong", { children: activeAgentConfigs.length === 0 ? 'No agent selected' : activeAgentConfigs.map((agent) => agent.label).join(' + ') })] }), messages.length > 0 && _jsx("button", { className: "dide-iconbtn", "aria-label": "Start new conversations", onClick: () => { if (window.confirm('Start new local agent conversations?'))
                                                                client.send({ type: 'clear-session' }); }, title: "New conversations", children: _jsx(Trash2, { size: 12 }) })] }), _jsxs("div", { className: "dide-chat-log", "aria-live": "polite", "aria-busy": streaming, children: [messages.length === 0 && _jsxs("div", { className: "dide-agent-empty", children: [_jsx(MessageSquare, { size: 18 }), _jsx("strong", { children: agentAvailable ? 'What should change on this page?' : 'Activate a local agent above' }), _jsx("span", { children: agentAvailable ? 'Fieldwork will open a persistent conversation in each selected CLI and attach the live page context.' : 'Codex and Claude Code are detected directly from your machine.' })] }), messages.map((message) => renderConversationMessage(message)), streaming && _jsxs("div", { className: "dide-thinking", children: [[...runningProvidersRef.current].map((provider) => agents.find((agent) => agent.provider === provider)?.label ?? provider).join(' + '), " working on localhost"] }), _jsx("div", { ref: chatEndRef })] }), _jsxs("div", { className: "dide-composer", children: [_jsxs("div", { className: "dide-context-line", children: [_jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: includeContext, onChange: (event) => { recordWorkspaceChange('Toggle visual context'); setIncludeContext(event.target.checked); } }), " attach live page context"] }), _jsx("span", { children: selectedSelector ? 'DOM selected' : pageAudit ? 'audit attached' : 'page attached' })] }), _jsxs("div", { className: "dide-composer-row", children: [_jsx("textarea", { "aria-label": "Message local coding agents", className: "dide-textarea", value: input, onChange: (event) => setInput(event.target.value), onKeyDown: (event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey))
                                                                        sendChat(); }, placeholder: agentAvailable ? 'Describe the fix you want to see on localhost…' : 'Choose an available agent above', disabled: !agentAvailable }), streaming ? _jsx("button", { "aria-label": "Stop agents", className: "dide-btn-ghost", onClick: () => { client.send({ type: 'abort-agent' }); runningProvidersRef.current.clear(); setStreaming(false); }, children: _jsx(X, { size: 14 }) }) : _jsx("button", { "aria-label": `Send to ${activeAgentConfigs.length} agent${activeAgentConfigs.length === 1 ? '' : 's'}`, className: "dide-btn", onClick: sendChat, disabled: !agentAvailable || !input.trim(), children: _jsx(Send, { size: 14 }) })] }), _jsxs("div", { className: "dide-composer-foot", children: [_jsx("span", { children: "\u2318\u21B5 send \u00B7 edits land in this project" }), _jsx("strong", { children: activeAgentConfigs.map((agent) => `${agent.label} · ${agent.model === 'default' ? 'CLI model' : agent.model} · ${agent.effort}`).join('  /  ') })] })] })] })), tab === 'versions' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-label", children: "Capture iteration" }), _jsxs("div", { className: "dide-grid-2", children: [_jsx("input", { "aria-label": "Iteration name", className: "dide-input", value: captureName, onChange: (event) => { recordWorkspaceChange('Edit capture details', true); setCaptureName(event.target.value); }, placeholder: `Iteration ${versions.length + 1}` }), _jsx("input", { "aria-label": "Iteration note", className: "dide-input", value: captureNote, onChange: (event) => { recordWorkspaceChange('Edit capture details', true); setCaptureNote(event.target.value); }, placeholder: "What changed?" })] }), _jsxs("button", { className: "dide-btn", onClick: captureVersion, disabled: capturing, children: [capturing ? _jsx(Loader2, { size: 12 }) : _jsx(Camera, { size: 12 }), capturing ? 'Capturing…' : 'Capture screenshot + source'] })] }), compareVersions.length === 2 && _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Comparison" }), _jsx("button", { className: "dide-iconbtn", onClick: () => { recordWorkspaceChange('Clear comparison'); setCompare([]); }, children: _jsx(X, { size: 12 }) })] }), _jsx("div", { className: "dide-compare", children: compareVersions.map((version) => _jsxs("div", { children: [_jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: version.name }), _jsx("div", { className: "dide-meta", children: version.name })] }, version.id)) })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Timeline" }), _jsx("span", { className: "dide-meta", children: "choose two to compare" })] }), versions.length === 0 && _jsx("div", { className: "dide-empty", children: "No iterations yet. Capture before a meaningful design change." }), [...versions].reverse().map((version) => (_jsxs("article", { className: "dide-version", "data-selected": compare.includes(version.id), children: [_jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: "" }), _jsxs("div", { className: "dide-version-main", children: [_jsxs("div", { children: [_jsxs("div", { className: "dide-card-row", children: [_jsx("span", { className: "dide-version-title", children: version.name }), _jsx("span", { className: "dide-badge", "data-status": version.status, children: version.status ?? 'draft' })] }), _jsxs("div", { className: "dide-meta", children: [new Date(version.timestamp).toLocaleString(), " ", version.audit ? `· ${version.audit.health}/100` : ''] }), version.note && _jsx("div", { className: "dide-copy", children: version.note }), version.evidence && _jsxs("div", { className: "dide-receipt", children: [_jsx("span", { children: version.evidence.briefId ? 'brief' : 'no brief' }), _jsx("span", { children: version.evidence.selectedElement ? 'DOM' : 'page' }), _jsx("span", { children: version.evidence.drawingPath ? 'drawing' : 'visual' }), _jsxs("span", { children: [version.evidence.messageCount, " msgs"] })] })] }), _jsxs("div", { className: "dide-version-actions", children: [_jsx("button", { className: "dide-btn-ghost", "aria-pressed": compare.includes(version.id), onClick: () => { recordWorkspaceChange(`Compare ${version.name}`); setCompare((current) => current.includes(version.id) ? current.filter((id) => id !== version.id) : [...current.slice(-1), version.id]); }, children: "Compare" }), _jsx("button", { className: "dide-btn-ghost", onClick: () => reviseVersion(version), children: "Revise" }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => changeVersionStatus(version, 'approved'), children: [_jsx(Check, { size: 10 }), "Approve"] }), _jsx("button", { className: "dide-btn-ghost", onClick: () => client.send({ type: 'promote-version', id: version.id }), children: "Promote" }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => changeVersionStatus(version, 'rejected'), children: [_jsx(Ban, { size: 10 }), "Reject"] }), version.workspaceCaptured && _jsxs("button", { className: "dide-btn-ghost", onClick: () => { if (window.confirm(`Restore captured files from ${version.name}? A rescue snapshot will be created first.`))
                                                                                        client.send({ type: 'restore-version', id: version.id, confirm: true }); }, children: [_jsx(RotateCcw, { size: 10 }), "Restore"] }), _jsx("button", { className: "dide-btn-ghost", "aria-label": `Delete ${version.name}`, onClick: () => { if (window.confirm(`Delete ${version.name}?`))
                                                                                        client.send({ type: 'delete-version', id: version.id }); }, children: _jsx(Trash2, { size: 10 }) })] })] })] }, version.id)))] })] })), tab === 'board' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "References + executable routes" }), _jsx("h2", { className: "dide-title", children: "Fieldwork capability board" }), _jsx("p", { className: "dide-copy", children: "Fixtures set the quality bar. Capabilities load the skills, tools, scripts, workflows, and proof artifacts needed to reach it." })] }), _jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 13 }), _jsx("input", { "aria-label": "Search fixtures, capabilities, and libraries", className: "dide-input", value: boardQuery, onChange: (event) => { recordWorkspaceChange('Search sources', true); setBoardQuery(event.target.value); }, placeholder: "Search fixtures, capabilities, and libraries" })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Capability loadout" }), _jsxs("span", { className: "dide-meta", children: [brief.capabilityIds?.length ?? 0, " selected"] })] }), _jsx("div", { className: "dide-filter-row", children: ['all', 'build', 'motion', 'improve', 'verify', 'artifact'].map((stage) => _jsx("button", { className: "dide-filter", "aria-pressed": capabilityStage === stage, "data-active": capabilityStage === stage, onClick: () => { recordWorkspaceChange(`Filter ${stage} capabilities`); setCapabilityStage(stage); }, children: stage }, stage)) }), visibleCapabilities.map((capability) => {
                                                            const selected = (brief.capabilityIds ?? []).includes(capability.id);
                                                            return _jsxs("article", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: capability.name }), _jsxs("span", { className: "dide-library-tier", children: [capability.stage, " \u00B7 ", capability.status] })] }), _jsx("p", { children: capability.description }), _jsxs("div", { className: "dide-card-row", children: [_jsxs("div", { className: "dide-tags", children: [_jsx("span", { className: "dide-tag", children: capability.kind }), _jsx("span", { className: "dide-tag", children: capability.invocation })] }), _jsxs("div", { className: "dide-card-row", children: [_jsxs("button", { className: "dide-btn-ghost", "aria-pressed": selected, onClick: () => toggleBriefCapability(capability.id), children: [selected ? _jsx(Check, { size: 10 }) : null, selected ? 'Loaded' : 'Load'] }), _jsx("a", { "aria-label": `Open source for ${capability.name}`, href: capability.sources[0].url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] })] }, capability.id);
                                                        })] }), _jsx("div", { className: "dide-filter-row", children: ['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'].map((filter) => _jsx("button", { className: "dide-filter", "aria-pressed": fixtureFilter === filter, "data-active": fixtureFilter === filter, onClick: () => { recordWorkspaceChange(`Filter ${filter}`); setFixtureFilter(filter); }, children: filter }, filter)) }), _jsx("section", { className: "dide-section", children: _jsx("div", { className: "dide-board", children: visibleFixtures.map((fixture) => _jsxs("article", { className: "dide-fixture", "data-kind": fixture.kind, children: [_jsx("button", { className: "dide-star", "data-active": favorites.includes(fixture.id), "aria-pressed": favorites.includes(fixture.id), onClick: () => { recordWorkspaceChange(`Toggle ${fixture.title}`); setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id]); }, "aria-label": `Use ${fixture.title} in the brief`, children: _jsx(Star, { size: 13, fill: favorites.includes(fixture.id) ? 'currentColor' : 'none' }) }), _jsx("div", { className: "dide-kicker", children: fixture.kind }), _jsx("h3", { className: "dide-fixture-title", children: fixture.title }), _jsx("p", { className: "dide-fixture-use", children: fixture.use }), _jsxs("div", { className: "dide-fixture-foot", children: [_jsx("div", { className: "dide-tags", children: fixture.tags.slice(0, 2).map((tag) => _jsx("span", { className: "dide-tag", children: tag }, tag)) }), _jsx("a", { "aria-label": `Open ${fixture.title}`, href: fixture.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, fixture.id)) }) }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsx("div", { className: "dide-label", children: "Component routes" }), _jsx("span", { className: "dide-meta", children: "one source per family" })] }), visibleLibraries.map((library) => _jsxs("article", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsx("span", { className: "dide-library-name", children: library.name }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description }), _jsxs("div", { className: "dide-card-row", children: [_jsx("div", { className: "dide-tags", children: library.bestFor.slice(0, 2).map((use) => _jsx("span", { className: "dide-tag", children: use }, use)) }), _jsx("a", { href: library.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, library.name))] })] })), tab === 'tokens' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-kicker", children: "Constraints over context" }), _jsx("h2", { className: "dide-title", children: "Live tokens" }), _jsx("p", { className: "dide-copy", children: "Changes preview as CSS variables and persist to fieldwork.config.json for agent-readable writeback." })] }), _jsx("div", { className: "dide-filter-row", children: tokenCategories.map((category) => _jsx("button", { className: "dide-filter", "aria-pressed": tokenCategory === category, "data-active": tokenCategory === category, onClick: () => { recordWorkspaceChange(`Filter ${category} tokens`); setTokenCategory(category); }, children: category }, category)) }), _jsx("section", { className: "dide-section", children: visibleTokens.map((token) => _jsxs("label", { className: "dide-token", children: [_jsx("span", { className: "dide-token-name", children: token.name }), _jsxs("span", { className: "dide-token-control", children: [token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && _jsx("input", { "aria-label": `${token.name} color`, type: "color", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) }), _jsx("input", { "aria-label": `${token.name} value`, className: "dide-input", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) })] })] }, token.name)) }), _jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-card", "data-tone": "signal", children: [_jsx("strong", { children: "Writeback contract" }), _jsx("p", { className: "dide-copy", children: "The daemon owns persistence. Your coding agent should promote stable values into the project\u2019s real DESIGN.md or token compiler after approval." })] }) })] }))] }, tab) })] })] })] }));
}
//# sourceMappingURL=FieldworkPanel.js.map