import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Hand, PanelRight, ChevronUp, ArrowUpRight, Layers, Ellipsis, Sparkles, Eye, Square, Save, ArrowUp, AlertCircle, AlertTriangle, Ban, Camera, Check, CheckCircle, ChevronRight, Command, Compass, ExternalLink, History, Info, LayoutGrid, Loader2, MessageSquare, Monitor, MousePointer2, Palette, Pencil, Play, Redo2, RotateCcw, Search, SlidersHorizontal, Smartphone, Star, Tablet, Trash2, Undo2, X, Zap, GitCompareArrows, Pin, User, Code, Brief, Link, PanelsTopLeft, Type, Motion, Space, Corner, ChevronDown } from './StudioIcons.js';
import { AgentMark, agentName } from './AgentMark.js';
import { COMPONENT_LIBRARIES } from '../componentLibrary-v2.js';
import { DESIGN_FIXTURES, ideasFor } from '../designFixtures.js';
import { referenceURL } from '../designPrompts.js';
import { Dictation } from './Dictation.js';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FRAME_FADE, FRAME_SPRING, FRAME_REDUCED } from './frame/frame-motion.js';
import { Compare } from './Compare.js';
import { recoverEditor, useSourceEditor } from './sourceEditor.js';
import { CodePanel } from './CodePanel.js';
import { MarkupSession } from './markup.js';
import { elementVariables } from './elementTokens.js';
import { PageStyles, StyleEditor } from './StyleEditor.js';
import { previewCSS } from './liveStyles.js';
import { prepareEdit, matchesPage } from './quickPreview.js';
import { StreamLabel, StreamTarget } from './StreamStatus.js';
import { cssSelectorFor, elementFor, componentName } from './elementPicker.js';
import { CanvasTools } from './CanvasTools.js';
import { inkPoint, pageViewport, scrollCanvas } from './frame/canvasSpace.js';
import { fitScale, viewportSize, rulerValue } from './frame/viewport.js';
import { CanvasRulers, IdeMark } from './frame/FrameChassis.js';
import { VersionRail } from './frame/VersionRail.js';
import { DemoSteps, DemoVersion } from './frame/DemoHistory.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { CanvasRecorder } from './recordCanvas.js';
import { RecordedReplay } from './RecordedReplay.js';
import { anchorStroke, locate, paint, projectStroke } from './marks.js';
import { STUDIO_CSS } from './studio-theme.css.js';
const DRAW_COLORS = ['#259bff', '#fb5273', '#171512', '#f3b61f', '#ffffff'];
// Use text nodes for CLI output. Never execute Markdown or make file paths navigable.
function Reply({ text }) {
    const parts = text.split(/(\[[^\]\n]+\]\((?:https:\/\/|\/|\.\/)[^)\n]+\)|`[^`\n]+`|\*\*[^*\n]+\*\*)/g);
    return _jsx(_Fragment, { children: parts.map((part, index) => {
            if (!(index % 2))
                return part;
            if (part.startsWith('[')) {
                const split = part.indexOf('](');
                const href = referenceURL(part.slice(split + 2, -1));
                if (href)
                    return _jsx("a", { href: href, target: "_blank", rel: "noreferrer", children: part.slice(1, split) }, index);
                return _jsx("code", { title: part.slice(split + 2, -1), children: part.slice(1, split) }, index);
            }
            if (part.startsWith('**'))
                return _jsx("strong", { children: part.slice(2, -2) }, index);
            const value = part.slice(1, -1);
            return _jsxs("code", { children: [/^#([\da-f]{3}|[\da-f]{6})$/i.test(value) && _jsx("i", { style: { backgroundColor: value } }), value] }, index);
        }) });
}
const PRIMARY_VIEWS = [
    ['overview', 'Styles', Palette],
    ['code', 'Code', Code],
    ['board', 'Ideas', LayoutGrid],
    ['tokens', 'Tokens', Layers]
];
const TAB_ITEMS = [
    ...PRIMARY_VIEWS,
    ['settings', 'Project settings', SlidersHorizontal],
    ['brief', 'Brief', Brief],
];
const categories = new Map([
    ['all', LayoutGrid], ['favorites', Star], ['workflow', SlidersHorizontal], ['interface', PanelsTopLeft],
    ['motion', Motion], ['system', Layers], ['typography', Type], ['color', Palette], ['space', Space],
    ['spacing', Space], ['radius', Corner], ['font', Type]
]);
function CategoryIcon({ name }) {
    const Icon = categories.get(name) || Layers;
    return _jsx(Icon, { size: 14 });
}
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
        source: Link,
        file: Code,
        brief: Brief,
        response: CheckCircle,
        error: AlertCircle
    };
    const Icon = icons[kind];
    return _jsx(Icon, { size: 12 });
}
function cloneWorkspace(snapshot) {
    return JSON.parse(JSON.stringify(snapshot));
}
export function DesignIDEPanel({ designSystem: initialDesignSystem, client, port, sandbox, demo, resetDemo }) {
    const daemonBase = sandbox ? '' : `http://127.0.0.1:${port}`;
    const editorBase = demo ? 'demo:' + demo.active : daemonBase;
    const [recovery] = useState(() => recoverEditor(editorBase));
    const [initialURL] = useState(() => location.href);
    const [showRevision, setShowRevision] = useState(() => !!demo && new URL(initialURL).searchParams.has('version'));
    const [isOpen, setIsOpen] = useState(() => !!demo?.initialReplay || localStorage.getItem('design-ide:open') !== 'false');
    const [sidebarOpen, setSidebarOpen] = useState(() => sandbox ? innerWidth >= 980 : localStorage.getItem('design-ide:sidebar-open') === 'true');
    const [chatTrayExpanded, setChatTrayExpanded] = useState(false);
    const [tab, setTab] = useState(recovery?.visible ? 'code' : 'overview');
    const [canExplore, setCanExplore] = useState(false);
    const [explore, setExplore] = useState(false);
    const [pins, setPins] = useState([]);
    const [working, setWorking] = useState([]);
    const promptRef = useRef(null);
    const [connection, setConnection] = useState('connecting');
    const [agentAvailable, setAgentAvailable] = useState(false);
    const [agentProvider, setAgentProvider] = useState('none');
    const [projectName, setProjectName] = useState('project');
    const [viewport, setViewport] = useState(showRevision && innerWidth > 680 ? 'mobile' : 'desktop');
    const [panelWidth, setPanelWidth] = useState(() => Math.min(620, Math.max(300, Number(localStorage.getItem('design-ide:width') ?? 344))));
    const [commandOpen, setCommandOpen] = useState(false);
    const [commandQuery, setCommandQuery] = useState('');
    const commandDialogRef = useRef(null);
    const [picking, setPicking] = useState(false);
    const [elementOnly, setElementOnly] = useState(true);
    const [selectedSelector, setSelectedSelector] = useState(showRevision ? '#trail-picker' : sandbox && innerWidth >= 980 ? '#view' : null);
    const [original, setOriginal] = useState(false);
    const [peek, setPeek] = useState(false);
    const suppressPeek = useRef(false);
    const [presenting, setPresenting] = useState(false);
    const [rulers, setRulers] = useState(() => localStorage.getItem('design-ide:rulers') !== 'false');
    useEffect(() => { localStorage.setItem('design-ide:rulers', String(rulers)); }, [rulers]);
    const previewButton = useRef(null);
    const modeButton = useRef(null);
    const [modeOpen, setModeOpen] = useState(false);
    const [showSaved, setShowSaved] = useState(false);
    const exitPreview = useCallback(() => {
        suppressPeek.current = true;
        setPresenting(false);
        setShowSaved(false);
        requestAnimationFrame(() => previewButton.current?.focus({ preventScroll: true }));
    }, []);
    const [notice, setNotice] = useState('');
    const [commandIndex, setCommandIndex] = useState(0);
    const reduced = useReducedMotion();
    const fade = reduced ? FRAME_REDUCED : FRAME_FADE;
    const [dimensions, setDimensions] = useState(() => [innerWidth, innerHeight]);
    const [browsing, setBrowsing] = useState(false);
    const [framePage, setFramePage] = useState(null);
    const [unavailable, setUnavailable] = useState(false);
    const [zoom, setZoom] = useState(null);
    const responsive = viewport !== 'desktop' || zoom !== null;
    const enterScroll = useRef();
    const page = responsive && framePage || document;
    const ready = !responsive || !!framePage;
    const selectedElement = ready ? elementFor(selectedSelector, page) : null;
    const markup = useMemo(() => demo?.markup ?? new MarkupSession('fieldwork:html:' + editorBase + location.pathname), [editorBase, demo?.markup]);
    const [, refreshMarkup] = React.useReducer(n => n + 1, 0);
    const compareHTML = peek || (presenting && showSaved);
    React.useLayoutEffect(() => {
        if (!ready)
            return;
        markup.apply(page, compareHTML);
        // A hidden desktop canvas outlives its mobile iframe. Don't leave a
        // preview behind there if its draft gets discarded in the other view.
        return () => { if (!compareHTML && (!demo || demo.markup === markup))
            markup.apply(page, true); };
    }, [markup, page, ready, compareHTML]);
    const view = page.defaultView ?? window;
    const selectedTag = selectedElement?.localName;
    const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 799px)').matches);
    React.useLayoutEffect(() => {
        if (!sandbox || !isOpen || presenting || !sidebarOpen || compact || responsive || peek)
            return;
        document.documentElement.style.setProperty('--playground-panel', panelWidth + 'px');
        return () => { document.documentElement.style.removeProperty('--playground-panel'); };
    }, [sandbox, isOpen, presenting, sidebarOpen, compact, responsive, peek, panelWidth]);
    const [contextAction, setContextAction] = useState(false);
    const [elementAudit, setElementAudit] = useState(null);
    const [pageAudit, setPageAudit] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [streaming, setStreaming] = useState(false);
    const [run, setRun] = useState();
    const trayVisible = !(compact && sidebarOpen) && (streaming || chatTrayExpanded || !!run);
    const [liveLine, setLiveLine] = useState('');
    const pending = useRef();
    const [quickCSS, setQuickCSS] = useState('');
    const startedAt = useRef(0);
    const waitingForRender = useRef(false);
    useEffect(() => {
        const message = 'Waiting for matching files · showing the last working page';
        const wait = () => {
            waitingForRender.current = true;
            setNotice(message);
            setRun(prev => prev && (prev.phase === 'success' || prev.phase === 'review') ? { ...prev, phase: 'warning', detail: 'Page not updated' } : prev);
        };
        const render = () => {
            waitingForRender.current = false;
            setNotice(prev => prev === message ? '' : prev);
        };
        window.addEventListener('design-ide:waiting', wait);
        window.addEventListener('design-ide:render', render);
        return () => {
            window.removeEventListener('design-ide:waiting', wait);
            window.removeEventListener('design-ide:render', render);
        };
    }, []);
    const beginRun = useCallback((edit) => {
        agentEditor.current.begin();
        setLiveLine('');
        setWorking([]);
        startedAt.current = Date.now();
        pending.current = undefined;
        setRun({ phase: 'starting', start: startedAt.current, target: edit?.key });
        setQuickCSS(edit?.css ?? '');
        setNotice('');
        setStreaming(true);
    }, []);
    const endRun = useCallback((phase, detail) => {
        agentEditor.current.clearStream();
        setLiveLine('');
        setWorking([]);
        if ((phase === 'success' || phase === 'review') && waitingForRender.current) {
            phase = 'warning';
            detail = 'Page not updated';
        }
        const now = Date.now();
        const start = startedAt.current || now;
        setRun(prev => phase ? { phase, start, elapsed: now - start, detail, target: prev?.target, targets: prev?.targets } : undefined);
        pending.current = undefined;
        startedAt.current = 0;
        setQuickCSS('');
        setStreaming(false);
    }, []);
    useEffect(() => {
        if (!run || run.elapsed === undefined)
            return;
        const timer = setTimeout(() => setRun(undefined), run.phase === 'success' ? 3200 : 6000);
        return () => clearTimeout(timer);
    }, [run]);
    const [includeContext, setIncludeContext] = useState(true);
    const [historyTarget, setHistoryTarget] = useState();
    const [replay, setReplay] = useState(demo?.initialReplay);
    const closeReplay = () => {
        setReplay(undefined);
        const url = new URL(location.href);
        if (!url.searchParams.has('replay'))
            return;
        url.searchParams.delete('replay');
        history.replaceState(history.state, '', url);
    };
    const [filterVersions, setFilterVersions] = useState(false);
    const historyDialog = useRef(null);
    const viewHistory = useCallback((id = '') => {
        setFilterVersions(false);
        setHistoryTarget(id);
    }, []);
    React.useLayoutEffect(() => {
        const dialog = historyDialog.current;
        if (!dialog)
            return;
        if (!dialog.open)
            dialog.showModal();
        if (historyTarget)
            dialog.querySelector('[data-current=true]')?.scrollIntoView({ block: 'nearest' });
    }, [historyTarget]);
    const [versions, setVersions] = useState([]);
    const [selectedVersionId, setSelectedVersionId] = useState(demo?.active ?? null);
    const [compare, setCompare] = useState([]);
    const [captureName, setCaptureName] = useState('');
    const [captureNote, setCaptureNote] = useState('');
    const [capturing, setCapturing] = useState(false);
    const [drawing, setDrawing] = useState(false);
    const [tool, setTool] = useState('pen');
    const [drawError, setDrawError] = useState('');
    const [markTarget, setMarkTarget] = useState('');
    const prepared = useRef();
    const composite = useRef();
    const requested = useRef(false);
    const drawingTarget = useRef();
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
    const recorder = useMemo(() => sandbox ? undefined : new CanvasRecorder(event => client.send(event), 'fieldwork:recording:' + port), [client, sandbox, port]);
    const [autoDiscover, setAutoDiscover] = useState(false);
    useEffect(() => {
        if (!autoDiscover || !recorder)
            return;
        // App Router navigation keeps the same overlay and WebSocket. Refresh
        // after Next has emitted the new route's client reference manifest.
        let route = page.location.pathname;
        let refresh = 0;
        const interval = window.setInterval(() => {
            if (route === page.location.pathname)
                return;
            route = page.location.pathname;
            clearTimeout(refresh);
            refresh = window.setTimeout(() => client.send({ type: 'discover-components' }), 800);
        }, 300);
        return () => { clearInterval(interval); clearTimeout(refresh); };
    }, [autoDiscover, page, recorder, client]);
    useEffect(() => { if (streaming && ready)
        return recorder?.watch(page); }, [recorder, streaming, page, ready]);
    const drawStrokesRef = useRef([]);
    const drawRedoRef = useRef([]);
    const activeStrokeRef = useRef(null);
    const undoStackRef = useRef([]);
    const redoStackRef = useRef([]);
    const workspaceRef = useRef(null);
    const chatEndRef = useRef(null);
    const followChat = useRef(true);
    const onLogScroll = (event) => {
        const el = event.currentTarget;
        followChat.current = el.scrollHeight - el.scrollTop - el.clientHeight < 42;
    };
    const evaluator = useMemo(() => new DesignSystemEvaluator(designSystem), [designSystem]);
    const [checkRevision, recheck] = useState(0);
    const codeOpen = sidebarOpen && tab === 'code';
    const source = useSourceEditor(editorBase, page, codeOpen, peek || (presenting ? showSaved : original && tab === 'code') || (!isOpen && !picking && !drawing), selectedElement, streaming, recovery, !!(sidebarOpen && tab === 'overview' && selectedElement), selectedSelector ?? '', original && !presenting, sandbox, () => recorder?.capture(page, true));
    const synced = source.selection;
    const changeStyle = (key, value) => {
        if (!selectedSelector)
            return;
        recordWorkspaceChange(key && value ? 'Edit ' + key : 'Reset style', Boolean(value));
        setOriginal(false);
        if (synced)
            source.change(synced.change(key, value));
    };
    const agentEditor = useRef(source);
    agentEditor.current = source;
    const openCode = () => {
        setSidebarOpen(true);
        setTab('code');
        setOriginal(false);
    };
    const workspaceBody = useRef(null);
    React.useLayoutEffect(() => {
        // Selection changes update the existing view, including its editor and
        // input state. Bring the new target into view without moving the canvas.
        const body = workspaceBody.current;
        if (!body)
            return;
        body.scrollTop = 0;
        if (reduced || tab === 'code')
            return;
        body.firstElementChild?.animate([{ opacity: .62, translate: '0 3px' }, { opacity: 1, translate: '0 0' }], { duration: 155, easing: 'cubic-bezier(.22,1,.36,1)' });
    }, [selectedSelector]);
    const workspaceSnapshot = useMemo(() => ({
        selector: selectedSelector,
        cssDraft: source.css ? source.buffer : undefined,
        tab,
        viewport, zoom, browsing,
        panelWidth,
        rulers,
        sidebarOpen,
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
    }), [source.buffer, selectedSelector, boardQuery, brief, captureName, captureNote, chatTrayExpanded, compare, designSystem, drawColor, drawNote, favorites, fixtureFilter, includeContext, input, panelWidth, selectedVersionId, rulers, sidebarOpen, tab, tokenCategory, versions, viewport, zoom, browsing]);
    workspaceRef.current = workspaceSnapshot;
    const recordWorkspaceChange = useCallback((label, coalesce = false) => {
        const current = workspaceRef.current;
        if (!current)
            return;
        const timestamp = Date.now();
        const previous = undoStackRef.current[undoStackRef.current.length - 1];
        if (coalesce && previous?.label === label && !redoStackRef.current.length && timestamp - previous.timestamp < 700) {
            previous.timestamp = timestamp;
            return;
        }
        undoStackRef.current.push({ label, snapshot: cloneWorkspace(current), timestamp });
        if (undoStackRef.current.length > 100)
            undoStackRef.current.shift();
        redoStackRef.current = [];
        setHistoryRevision((revision) => revision + 1);
    }, []);
    const chooseMode = useCallback((browse) => {
        if (browse === browsing)
            return;
        recordWorkspaceChange(browse ? 'Browse website' : 'Select components');
        setBrowsing(browse);
    }, [browsing, recordWorkspaceChange]);
    const restoreWorkspace = useCallback((snapshot) => {
        const current = workspaceRef.current;
        if (current) {
            Object.entries(snapshot.designSystem.tokens).forEach(([name, token]) => {
                if (current.designSystem.tokens[name]?.value === token.value)
                    return;
                page.documentElement.style.setProperty(tokenCssName(name), token.value);
                client.send({ type: 'token-update', name, value: token.value });
            });
            if (JSON.stringify(current.brief) !== JSON.stringify(snapshot.brief)) {
                client.send({ type: 'brief-update', brief: snapshot.brief });
            }
        }
        setVersions((currentVersions) => currentVersions.map((version) => {
            const status = snapshot.versionStatuses[version.id];
            if (status === undefined || status === (version.status ?? 'draft'))
                return version;
            client.send({ type: 'update-version', id: version.id, status });
            return { ...version, status };
        }));
        workspaceRef.current = cloneWorkspace(snapshot);
        const saved = snapshot.cssDraft, editor = agentEditor.current;
        if (saved && editor.buffer?.file === saved.file && editor.buffer.before === saved.before && editor.buffer.text !== saved.text) {
            editor.change(saved.text);
        }
        setSelectedSelector(snapshot.selector);
        setElementOnly(true);
        setContextAction(!!snapshot.selector);
        setOriginal(false);
        setTab(snapshot.tab);
        setViewport(snapshot.viewport);
        setZoom(snapshot.zoom);
        setBrowsing(snapshot.browsing);
        setPanelWidth(snapshot.panelWidth);
        setRulers(snapshot.rulers);
        setSidebarOpen(snapshot.sidebarOpen);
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
    }, [client, page]);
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
        setOriginal(false);
        setSidebarOpen(true);
        setTab(nextTab);
    }, [recordWorkspaceChange, sidebarOpen]);
    const redrawAnnotations = useCallback(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !context)
            return;
        context.clearRect(0, 0, canvas.width, canvas.height);
        drawStrokesRef.current.forEach(stroke => paint(context, projectStroke(stroke, page)));
        if (activeStrokeRef.current)
            paint(context, activeStrokeRef.current);
    }, [page]);
    const undoDrawing = useCallback(() => {
        const stroke = drawStrokesRef.current.pop();
        if (!stroke)
            return;
        drawRedoRef.current.push(stroke);
        recorder?.mark({ type: 'undo' });
        redrawAnnotations();
        setHistoryRevision((revision) => revision + 1);
    }, [redrawAnnotations]);
    const redoDrawing = useCallback(() => {
        const stroke = drawRedoRef.current.pop();
        if (!stroke)
            return;
        drawStrokesRef.current.push(stroke);
        recorder?.mark({ type: 'redo' });
        recorder?.project(drawStrokesRef.current, page);
        redrawAnnotations();
        setHistoryRevision((revision) => revision + 1);
    }, [redrawAnnotations]);
    React.useLayoutEffect(() => {
        const strokes = drawStrokesRef.current;
        composite.current = undefined;
        if (!drawing || !strokes.length) {
            setMarkTarget('');
            return;
        }
        // Start baking the mark while the designer types. A new stroke, undo or
        // viewport change invalidates this exact canvas revision.
        if (canvasRef.current && prepared.current) {
            composite.current = compositeWithAnnotations(canvasRef.current, prepared.current, page).catch(() => null);
        }
        const last = strokes[strokes.length - 1];
        const selector = last.anchor?.selector ?? locate(last, page).selector;
        const el = selector ? page.querySelector(selector) : null;
        const label = el?.getAttribute('aria-label') || el?.textContent?.trim().replace(/\s+/g, ' ');
        setMarkTarget(el ? (label && label.length <= 48 ? el.localName + ' · ' + label : selector) : '');
    }, [drawing, historyRevision, dimensions, page]);
    const closeDrawing = useCallback(() => {
        setDrawing(false);
        setIsOpen(true);
    }, []);
    const canUndo = historyRevision >= 0 && undoStackRef.current.length > 0;
    const canRedo = historyRevision >= 0 && redoStackRef.current.length > 0;
    const nextUndoLabel = undoStackRef.current[undoStackRef.current.length - 1]?.label;
    const nextRedoLabel = redoStackRef.current[redoStackRef.current.length - 1]?.label;
    React.useLayoutEffect(() => {
        const style = document.createElement('style');
        style.dataset.designIde = 'css';
        style.textContent = STUDIO_CSS;
        document.head.appendChild(style);
        return () => style.remove();
    }, []);
    React.useLayoutEffect(() => {
        if (!quickCSS || peek || (presenting && showSaved))
            return;
        const style = page.createElement('style');
        style.dataset.designIde = 'pending-edit';
        style.textContent = quickCSS;
        page.head.append(style);
        return () => style.remove();
    }, [page, quickCSS, peek, presenting, showSaved]);
    React.useLayoutEffect(() => {
        const audit = () => {
            const target = ready ? elementFor(selectedSelector, page) : null;
            setElementAudit(target ? evaluator.auditElement(target, selectedSelector) : null);
        };
        audit();
        const onEnd = (event) => { if (event.target === elementFor(selectedSelector, page))
            audit(); };
        const onLoad = (event) => { if (event.target?.localName === 'link')
            audit(); };
        const target = selectedSelector && elementFor(selectedSelector, page);
        const observer = new ResizeObserver(audit);
        if (target)
            observer.observe(target);
        view.addEventListener('design-ide:render', audit);
        view.addEventListener('resize', audit);
        page.addEventListener('transitionend', onEnd, true);
        page.addEventListener('load', onLoad, true);
        return () => {
            observer.disconnect();
            view.removeEventListener('design-ide:render', audit);
            view.removeEventListener('resize', audit);
            page.removeEventListener('transitionend', onEnd, true);
            page.removeEventListener('load', onLoad, true);
        };
    }, [page, ready, view, selectedSelector, evaluator, isOpen, sidebarOpen, original, checkRevision, source.revision]);
    useEffect(() => {
        if (!notice)
            return;
        const id = setTimeout(() => setNotice(''), 3000);
        return () => clearTimeout(id);
    }, [notice]);
    useEffect(() => {
        const resize = () => {
            setDimensions([innerWidth, innerHeight]);
            setCompact(window.matchMedia('(max-width: 799px)').matches);
        };
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, []);
    useEffect(() => {
        if (!picking && !drawing)
            localStorage.setItem('design-ide:open', String(isOpen));
    }, [isOpen, picking, drawing]);
    useEffect(() => { localStorage.setItem('design-ide:sidebar-open', String(sidebarOpen)); }, [sidebarOpen]);
    useEffect(() => { localStorage.setItem('design-ide:width', String(panelWidth)); }, [panelWidth]);
    useEffect(() => {
        localStorage.setItem('design-ide:favorites', JSON.stringify(favorites));
    }, [favorites]);
    useEffect(() => {
        const offMessage = client.onMessage((message) => {
            switch (message.type) {
                case 'client-components':
                    if (recorder)
                        recorder.components = message.components;
                    break;
                case 'hello':
                    setAutoDiscover(!!message.autoDiscover);
                    if (recorder)
                        recorder.components = message.clientComponents ?? [];
                    recorder?.reconnect(!!message.agentBusy);
                    setCanExplore(!!message.canExplore);
                    if (!message.canExplore)
                        setExplore(false);
                    if (message.agentBusy)
                        beginRun();
                    else
                        endRun();
                    setAgentAvailable(message.agentAvailable);
                    setAgentProvider(message.agentProvider);
                    setProjectName(message.projectName);
                    break;
                case 'session':
                    setMessages(message.messages);
                    if (message.agentBusy && !startedAt.current)
                        beginRun();
                    if (message.agentBusy === false)
                        endRun(message.stopped ? 'stopped' : undefined);
                    break;
                case 'agent-activity':
                    if (message.phase !== 'persisted')
                        setLiveLine('');
                    if (message.startedAt && (!startedAt.current || message.startedAt < startedAt.current))
                        startedAt.current = message.startedAt;
                    setRun(prev => ({ phase: message.phase, detail: message.phase === 'persisted' ? undefined : message.detail, start: startedAt.current || prev?.start || Date.now(),
                        target: message.target || prev?.target, targets: message.targets }));
                    break;
                case 'agent-artifacts':
                    setWorking(message.artifacts);
                    break;
                case 'agent-writing':
                    if (agentEditor.current.write(message.draft) && innerWidth >= 800)
                        openCode();
                    if (message.draft)
                        setLiveLine('Writing · ' + message.draft.file);
                    break;
                case 'agent-append':
                    agentEditor.current.append(message.added);
                    break;
                case 'agent-edit': {
                    const editor = agentEditor.current;
                    const first = !editor.latest && !editor.pending;
                    if (message.text !== undefined && editor.follow(message) && first && innerWidth >= 800)
                        openCode();
                    const kind = message.file.endsWith('.css') ? 'Styles' : message.file.endsWith('.html') ? 'Markup' : 'Component';
                    setLiveLine(kind + ' saved · ' + message.file + ':' + message.line);
                    break;
                }
                case 'agent-styles': {
                    if (!/^#[\w-]+$/.test(message.target))
                        break;
                    const drafts = {};
                    for (const { property, value, hover } of message.changes) {
                        const selector = message.target + (hover ? ':hover' : '');
                        (drafts[selector] ?? (drafts[selector] = {}))[property] = value;
                    }
                    setQuickCSS(previewCSS(drafts, true));
                    setWorking(message.changes.length ? [{ kind: 'file', label: 'Live changes', changes: message.changes }] : []);
                    const latest = message.changes[message.changes.length - 1];
                    if (latest)
                        setRun(prev => prev && { ...prev, phase: 'editing', detail: latest.property });
                    break;
                }
                case 'session-cleared':
                    recorder?.reset();
                    setPins([]);
                    setLastDrawingPath(undefined);
                    setMessages([]);
                    break;
                case 'versions':
                    setVersions(message.versions);
                    setSelectedVersionId((current) => current && message.versions.some((version) => version.id === current)
                        ? current
                        : message.versions[message.versions.length - 1]?.id ?? null);
                    break;
                case 'capture-error':
                    setCapturing(false);
                    setNotice(message.message);
                    break;
                case 'version-saved':
                    recorder?.reset();
                    setVersions((current) => [...current, message.version]);
                    if (!demo)
                        setSelectedVersionId(message.version.id);
                    setCapturing(false);
                    setNotice('Version saved');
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
                    setWorking([]);
                    if (message.saved && startedAt.current) {
                        pending.current = message.saved;
                        setRun(prev => prev && { ...prev, phase: 'checking', detail: message.saved?.file, target: message.saved?.target });
                    }
                    else if (message.artifacts?.some(artifact => artifact.kind === 'file')) {
                        endRun('review', 'Review changes');
                    }
                    else
                        endRun('success');
                    setMessages(current => {
                        const last = current[current.length - 1];
                        const partial = last?.status === 'streaming';
                        return [...(partial ? current.slice(0, -1) : current), {
                                id: `response-${Date.now()}`, role: 'assistant', timestamp: Date.now(),
                                content: message.content || (partial ? last.content : ''), status: 'complete',
                                artifacts: message.artifacts ?? [{ kind: 'response', label: message.saved?.file || 'agent response', detail: message.sessionId }]
                            }];
                    });
                    break;
                case 'agent-error':
                    endRun('error', message.message);
                    setNotice(message.message.slice(0, 160));
                    setDrawError(message.message);
                    setSendingDrawing(false);
                    setCapturing(false);
                    setMessages((current) => [...current.filter(entry => entry.status !== 'streaming'), { id: `error-${Date.now()}`, role: 'system', content: message.message, timestamp: Date.now(), status: 'error', artifacts: [{ kind: 'error', label: 'agent error' }] }]);
                    break;
                case 'drawing-saved':
                    // Implement can unmount directly under the preview button. Wait for
                    // the pointer to leave before allowing another hover preview.
                    suppressPeek.current = true;
                    setPeek(false);
                    setContextAction(false);
                    setSelectedSelector(drawingTarget.current ?? null);
                    setElementOnly(true);
                    setIncludeContext(true);
                    setExplore(false);
                    setSendingDrawing(false);
                    if (!requested.current)
                        setNotice('Drawing saved');
                    setDrawing(false);
                    setIsOpen(true);
                    setDrawNote('');
                    if (requested.current) {
                        setSidebarOpen(false);
                        setChatTrayExpanded(false);
                    }
                    requested.current = false;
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
        const offState = client.onStateChange(state => {
            setConnection(state);
            if (state === 'closed') {
                endRun();
                setCapturing(false);
                setSendingDrawing(false);
                setNotice('Connection lost · reconnecting');
            }
        });
        client.connect();
        return () => { offMessage(); offState(); };
    }, [client, beginRun, endRun, demo]);
    // Wait for the matching host sheet to be replaced before dropping live values.
    // Always remove them before checking the rendered result, even without HMR.
    useEffect(() => {
        if (run?.phase !== 'checking' || !quickCSS || !pending.current)
            return;
        const file = pending.current.file;
        const release = () => setQuickCSS('');
        const changed = (node) => {
            if (node instanceof view.HTMLLinkElement)
                return node.rel === 'stylesheet' && new URL(node.href).pathname.endsWith('/' + file);
            if (node instanceof view.HTMLStyleElement)
                return node.dataset.viteDevId?.endsWith('/' + file);
            return false;
        };
        const observer = new MutationObserver(records => {
            if (records.some(r => changed(r.target) || [...r.removedNodes].some(changed)))
                release();
        });
        observer.observe(page.head, { childList: true, subtree: true });
        const timer = setTimeout(release, 250);
        return () => { observer.disconnect(); clearTimeout(timer); };
    }, [run, quickCSS, page, view]);
    useEffect(() => {
        const edit = pending.current;
        if (run?.phase !== 'checking' || !edit || quickCSS)
            return;
        const deadline = performance.now() + 1800;
        const timer = setInterval(() => {
            if (pending.current !== edit)
                return;
            if (matchesPage(edit, page))
                endRun('success', run.detail);
            else if (performance.now() > deadline) {
                endRun('warning', 'Saved · not visible');
                setNotice('Source saved. Check the page for an overriding style or reload.');
            }
        }, 45);
        return () => clearInterval(timer);
    }, [run, endRun, quickCSS, page]);
    React.useLayoutEffect(() => {
        const log = chatEndRef.current?.parentElement;
        if (!log || !followChat.current)
            return;
        const align = () => { log.scrollTop = log.scrollHeight; };
        align();
        // Keep the latest message visible as the dock changes width.
        if (!chatTrayExpanded)
            return;
        const observer = new ResizeObserver(align);
        observer.observe(log);
        const timeout = window.setTimeout(() => observer.disconnect(), 350);
        return () => { observer.disconnect(); clearTimeout(timeout); };
    }, [messages, working, chatTrayExpanded, trayVisible, isOpen]);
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
        const release = () => { setPeek(false); };
        window.addEventListener('blur', release);
        return () => window.removeEventListener('blur', release);
    }, []);
    useEffect(() => {
        const onKey = (event) => {
            const modified = event.metaKey || event.ctrlKey;
            const key = event.key.toLowerCase();
            if (picking) {
                if (event.key === 'Escape') {
                    setPicking(false);
                    setIsOpen(true);
                }
                return;
            }
            if (peek && event.key === 'Escape') {
                event.preventDefault();
                setPeek(false);
                return;
            }
            if (modeOpen && event.key === 'Escape') {
                event.preventDefault();
                setModeOpen(false);
                modeButton.current?.focus();
                return;
            }
            if (presenting) {
                if (event.key === 'Escape' && !event.defaultPrevented) {
                    event.preventDefault();
                    exitPreview();
                }
                return;
            }
            if (modified && key === 'k' && !drawing) {
                setIsOpen(true);
                setCommandIndex(0);
                setCommandQuery('');
                event.preventDefault();
                setCommandOpen((open) => !open);
            }
            if ((!isOpen && !drawing) || event.defaultPrevented)
                return;
            if (modified && (key === 'z' || key === 'y')) {
                const target = event.target;
                const emptyNote = drawing && target instanceof HTMLInputElement && !target.value && target.closest('.dide-draw-prompt');
                if (!emptyNote && (target?.matches('input:not([type=range],[type=color],[type=checkbox]),textarea') || target?.isContentEditable))
                    return;
                if (drawing) {
                    if (sendingDrawing)
                        return;
                    event.preventDefault();
                    if (key === 'y' || event.shiftKey)
                        redoDrawing();
                    else
                        undoDrawing();
                    return;
                }
                event.preventDefault();
                if (key === 'y' || event.shiftKey)
                    redoWorkspace();
                else
                    undoWorkspace();
            }
            if (event.key === 'Escape') {
                setCommandOpen(false);
                if (drawing) {
                    if (!sendingDrawing)
                        closeDrawing();
                }
                else if (commandOpen)
                    return;
                else if (browsing)
                    setBrowsing(false);
                else if (chatTrayExpanded && trayVisible)
                    setChatTrayExpanded(false);
                else if (sidebarOpen)
                    setSidebarOpen(false);
            }
        };
        document.addEventListener('keydown', onKey);
        if (page !== document)
            page.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            page.removeEventListener('keydown', onKey);
        };
    }, [browsing, page, peek, modeOpen, presenting, exitPreview, isOpen, picking, sendingDrawing, commandOpen, sidebarOpen, viewport, chatTrayExpanded, trayVisible, closeDrawing, drawing, redoDrawing, redoWorkspace, undoDrawing, undoWorkspace]);
    React.useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (!drawing || !canvas || !ready)
            return;
        const prepare = () => {
            const { innerWidth, innerHeight } = view;
            composite.current = undefined;
            if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
                canvas.width = innerWidth;
                canvas.height = innerHeight;
            }
            redrawAnnotations();
            prepared.current = capturePage(page).catch(() => null);
            recorder?.prepare(prepared.current, drawStrokesRef.current, page);
        };
        let frame = 0, timer = 0;
        const invalidate = () => {
            prepared.current = undefined;
            composite.current = undefined;
            if (!frame)
                frame = requestAnimationFrame(() => { frame = 0; redrawAnnotations(); });
            clearTimeout(timer);
            timer = window.setTimeout(prepare, 180);
        };
        prepare();
        view.addEventListener('resize', prepare);
        view.addEventListener('scroll', invalidate, true);
        return () => {
            view.removeEventListener('resize', prepare);
            view.removeEventListener('scroll', invalidate, true);
            cancelAnimationFrame(frame);
            clearTimeout(timer);
            prepared.current = undefined;
            composite.current = undefined;
        };
    }, [drawing, page, view, ready, redrawAnnotations]);
    const startPicking = useCallback(() => {
        if (!ready)
            return;
        if (streaming)
            agentEditor.current.pause();
        setPicking(true);
    }, [ready, streaming]);
    const runPageAudit = useCallback(() => {
        if (!ready)
            return;
        const result = evaluator.evaluateViewport(page);
        setPageAudit(result);
        client.send({ type: 'audit-report', url: page.URL, result });
        selectTab('settings');
    }, [client, evaluator, selectTab, page, ready]);
    const sendChat = useCallback(() => {
        if (!ready || !agentAvailable || connection !== 'open')
            return;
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
                artifacts.push({ kind: 'page', label: 'live page', detail: page.URL });
            if (pageAudit || elementAudit)
                artifacts.push({ kind: 'audit', label: pageAudit ? `audit · ${pageAudit.health}/100` : `element audit · ${elementAudit?.score}/100` });
            if (lastDrawingPath)
                artifacts.push({ kind: 'drawing', label: 'annotation', path: lastDrawingPath });
        }
        setMessages((current) => [...current, { id: `local-${Date.now()}`, role: 'user', content, timestamp: Date.now(), status: 'complete', artifacts }]);
        setInput('');
        const target = selectedElement ? selectedSelector || undefined : undefined;
        const edit = includeContext && !explore ? prepareEdit(content, target, page) : undefined;
        followChat.current = true;
        setContextAction(false);
        recorder?.chat(page);
        beginRun(edit);
        client.send({
            type: 'agent-message',
            explore, references: pins,
            content,
            context: includeContext ? { url: page.URL, viewport: pageViewport(page), selectedElement: target, audit: target ? elementAudit : null, pageAudit, drawingPath: lastDrawingPath, styleHint: edit?.hint } : undefined
        });
    }, [connection, agentAvailable, brief, client, elementAudit, includeContext, input, lastDrawingPath, pageAudit, selectedSelector, selectedTag, streaming, beginRun, explore, pins, page, ready, selectedElement]);
    const captureVersion = useCallback(async () => {
        if (!ready || capturing || connection !== 'open')
            return;
        if (startedAt.current) {
            setNotice('Wait for the agent to finish before saving a version.');
            return;
        }
        setCapturing(true);
        try {
            demo?.capture(agentEditor.current.buffer, viewport, page);
            recorder?.capture(page, true);
            const screenshot = await capturePage(page);
            await recorder?.flush();
            client.send({
                type: 'capture-version',
                name: captureName.trim() || `Iteration ${versions.length + 1}`,
                note: captureNote.trim() || undefined,
                url: page.URL,
                screenshot,
                audit: pageAudit ? { health: pageAudit.health, tokenCoverage: pageAudit.tokenCoverage } : undefined,
                context: { selectedElement: selectedSelector ?? undefined, drawingPath: lastDrawingPath }
            });
        }
        catch (error) {
            setCapturing(false);
            setNotice('Could not capture the page');
            setMessages((current) => [...current, { id: `capture-error-${Date.now()}`, role: 'system', content: `Capture failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
        }
    }, [capturing, connection, captureName, captureNote, client, lastDrawingPath, pageAudit, selectedSelector, versions.length, page, ready, demo, viewport]);
    const saveBrief = useCallback((status) => {
        recordWorkspaceChange(status === 'locked' ? 'Lock brief' : 'Save brief');
        client.send({ type: 'brief-update', brief: { ...brief, acceptanceCriteria: brief.acceptanceCriteria.map(line => line.trim()).filter(Boolean), fixtureIds: favorites, status, updatedAt: Date.now() } });
    }, [brief, client, favorites, recordWorkspaceChange]);
    const openChat = useCallback(() => {
        recordWorkspaceChange('Open chat');
        setChatTrayExpanded(true);
        followChat.current = true;
        if (compact)
            setSidebarOpen(false);
        requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
    }, [compact, recordWorkspaceChange]);
    const reviseVersion = useCallback((version) => {
        setHistoryTarget(undefined);
        setInput(`Revise ${version.name}: `);
        openChat();
    }, [openChat]);
    const finishDrawing = useCallback(async (sendToAgent) => {
        const canvas = canvasRef.current;
        if (!canvas || sendingDrawing || !drawStrokesRef.current.length || activeStrokeRef.current)
            return;
        if (connection !== 'open' || (sendToAgent && (!agentAvailable || streaming)))
            return;
        setSendingDrawing(true);
        requested.current = sendToAgent;
        setDrawError('');
        try {
            const marks = drawStrokesRef.current.slice(-20).map(stroke => locate(projectStroke(stroke, page), page))
                .filter(m => m.x + m.width >= 0 && m.y + m.height >= 0 && m.x < page.defaultView.innerWidth && m.y < page.defaultView.innerHeight);
            if (!marks.length)
                throw Error('Scroll back to a mark before capturing this view.');
            drawingTarget.current = marks.length === 1 ? marks[0].selector : undefined;
            const edit = sendToAgent && drawingTarget.current && !pins.length ? prepareEdit(drawNote, drawingTarget.current, page) : undefined;
            const viewport = pageViewport(page);
            // Freeze the original before installing the temporary preview.
            const cached = composite.current;
            const base = cached ? null : await prepared.current || await capturePage(page);
            const screenshot = await cached || await compositeWithAnnotations(canvas, Promise.resolve(base), page);
            if (sendToAgent)
                beginRun(edit);
            if (client.state !== 'open')
                throw new Error('Disconnected. Reconnect to retry.');
            recorder?.project(drawStrokesRef.current, page);
            client.send({ type: 'drawing-snapshot', screenshot, marks, viewport, ink: recorder?.submit(sendToAgent), note: drawNote.trim() || undefined,
                sendToAgent, references: sendToAgent ? pins : undefined, url: page.URL, styleHint: edit?.hint });
        }
        catch (error) {
            if (sendToAgent)
                endRun();
            requested.current = false;
            setSendingDrawing(false);
            setDrawError(error instanceof Error ? error.message : 'Capture failed. Try again.');
        }
    }, [agentAvailable, connection, sendingDrawing, client, drawNote, streaming, beginRun, endRun, pins, page]);
    const startDrawing = useCallback(() => {
        if (!ready)
            return;
        recorder?.beginDrawing();
        drawStrokesRef.current = [];
        drawRedoRef.current = [];
        activeStrokeRef.current = null;
        setMarkTarget('');
        setDrawError('');
        setPicking(false);
        setDrawing(true);
        setIsOpen(false);
    }, [ready]);
    const selectComponent = (el) => {
        if (sandbox && el && !picking && !sidebarOpen)
            setSidebarOpen(true);
        if (picking) {
            setPicking(false);
            if (!el)
                return;
            setSidebarOpen(true);
        }
        if (el && (source.latest || source.pending || streaming))
            source.pause();
        if (el)
            setTokenCategory('all');
        setOriginal(false);
        const selector = el ? cssSelectorFor(el) : null;
        if (selector !== selectedSelector)
            recordWorkspaceChange(selector ? 'Select component' : 'Clear selection');
        setSelectedSelector(selector);
        setElementOnly(true);
        setIncludeContext(true);
        setContextAction(!!el);
        setLastDrawingPath(undefined);
    };
    const editStyles = (el) => {
        selectComponent(el);
        selectTab('overview');
        setBrowsing(false);
    };
    const enterPreview = useCallback((saved = true) => {
        setPeek(false);
        setShowSaved(saved && !!(quickCSS || source.dirty || markup.drafts.size));
        setPresenting(true);
    }, [quickCSS, source.dirty, markup]);
    useEffect(() => {
        const shortcuts = (event) => {
            if (presenting || event.defaultPrevented || event.repeat || event.isComposing || commandOpen || picking)
                return;
            if (drawing && event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                void finishDrawing(true);
            }
            const el = event.target;
            if (el.isContentEditable || el.matches('textarea,input,select') || event.metaKey || event.ctrlKey || event.altKey)
                return;
            if (!drawing && isOpen && event.key.toLowerCase() === 'p') {
                event.preventDefault();
                enterPreview(false);
            }
            if (!drawing && isOpen && ['v', 'h'].includes(event.key.toLowerCase())) {
                event.preventDefault();
                chooseMode(event.key.toLowerCase() === 'h');
            }
            if (!drawing && isOpen && event.key.toLowerCase() === 'd') {
                event.preventDefault();
                startDrawing();
            }
        };
        document.addEventListener('keydown', shortcuts);
        if (page !== document)
            page.addEventListener('keydown', shortcuts);
        return () => {
            document.removeEventListener('keydown', shortcuts);
            page.removeEventListener('keydown', shortcuts);
        };
    }, [chooseMode, page, enterPreview, presenting, commandOpen, drawing, finishDrawing, isOpen, picking, startDrawing, viewport]);
    const updateToken = (name, value) => {
        const token = designSystem.tokens[name];
        if (!token)
            return;
        recordWorkspaceChange(`Edit ${name}`, true);
        setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [name]: { ...token, value } } }));
        page.documentElement.style.setProperty(tokenCssName(name), value);
        client.send({ type: 'token-update', name, value });
    };
    const updateBriefDraft = (patch) => {
        recordWorkspaceChange('Edit brief', true);
        setBrief((current) => ({ ...current, ...patch, status: 'draft' }));
    };
    const size = viewportSize(viewport, dimensions);
    const occupied = sidebarOpen && !compact ? panelWidth : 0;
    // Reserve the same footprint for drawing and selection, including the
    // annotation target strip. Tool changes must never move the page under a pen.
    const fit = fitScale(size, [dimensions[0] - occupied, dimensions[1] - (compact ? 148 : 126)]);
    const scale = zoom ?? (responsive ? fit : 1);
    const [dragAxis, setDragAxis] = useState();
    const deviceCanvas = useRef(null);
    const priorBounds = useRef();
    const resizeMotion = useRef();
    // Presets change the layout once. Animate the frame and its rulers together
    // from the previous painted bounds, including an interrupted transition.
    React.useLayoutEffect(() => {
        const canvas = deviceCanvas.current;
        const before = priorBounds.current;
        priorBounds.current = undefined;
        resizeMotion.current?.cancel();
        if (!canvas || !before || reduced || dragAxis || typeof viewport !== 'string')
            return;
        const after = canvas.getBoundingClientRect();
        resizeMotion.current = canvas.animate([
            { scale: (before.width / after.width) + ' ' + (before.height / after.height), opacity: .72 },
            { scale: '1 1', opacity: 1 }
        ], { duration: 210, easing: 'cubic-bezier(.22,1,.36,1)' });
    }, [viewport, dragAxis, reduced]);
    useEffect(() => { if (!responsive) {
        setFramePage(null);
        setUnavailable(false);
    } }, [responsive]);
    const zoomAnchor = useRef();
    const adjustZoom = useCallback((value, point) => {
        if (sendingDrawing || activeStrokeRef.current)
            return;
        const next = value === null ? null : Math.min(4, Math.max(.1, value));
        if (next === zoom)
            return;
        const rect = deviceCanvas.current?.getBoundingClientRect();
        const x = point?.x ?? (innerWidth - occupied) / 2, y = point?.y ?? innerHeight / 2;
        zoomAnchor.current = next === null ? undefined : {
            x, y, u: (x - (rect?.left ?? 0)) / scale, v: (y - (rect?.top ?? 0)) / scale
        };
        if (!responsive)
            enterScroll.current = { x: window.scrollX, y: window.scrollY };
        if (value === null && viewport === 'desktop' && framePage)
            window.scrollTo(framePage.defaultView.scrollX, framePage.defaultView.scrollY);
        if (!drawing)
            recordWorkspaceChange('Zoom canvas', true);
        setZoom(next);
    }, [sendingDrawing, responsive, viewport, framePage, drawing, recordWorkspaceChange, scale, occupied, zoom]);
    const zoomBar = _jsxs("div", { className: "dide-zoom", role: "group", "aria-label": "Canvas zoom", children: [_jsx("button", { "aria-label": "Zoom out", title: "Zoom out (\u2212)", disabled: scale <= .1, onClick: () => adjustZoom(scale / 1.25), children: "\u2212" }), _jsxs("button", { "aria-label": "Reset zoom", title: "Fit canvas (0)", onClick: () => adjustZoom(null), children: [Math.round(scale * 100), "%"] }), _jsx("button", { "aria-label": "Zoom in", title: "Zoom in (+)", disabled: scale >= 4, onClick: () => adjustZoom(scale * 1.25), children: "+" })] });
    React.useLayoutEffect(() => {
        const canvas = deviceCanvas.current;
        const tray = canvas?.parentElement;
        if (!tray || zoom === null)
            return;
        const anchor = zoomAnchor.current;
        if (anchor) {
            zoomAnchor.current = undefined;
            const box = canvas.getBoundingClientRect();
            tray.scrollBy(box.left + anchor.u * zoom - anchor.x, box.top + anchor.v * zoom - anchor.y);
            return;
        }
        tray.scrollLeft = (tray.scrollWidth - tray.clientWidth) / 2;
        tray.scrollTop = (tray.scrollHeight - tray.clientHeight) / 2;
    }, [zoom, occupied, dimensions]);
    useEffect(() => {
        if (presenting || (!drawing && !isOpen && !picking))
            return;
        const wheel = (event) => {
            if (event.defaultPrevented || sendingDrawing)
                return;
            const target = event.target;
            if (target?.closest?.('.dide-draw-toolbar,.dide-context-panel,.dide-bottom,.dide-command,.dide-header'))
                return;
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
            if (event.ctrlKey || event.metaKey) {
                event.preventDefault();
                const rect = event.currentTarget === window ? null : deviceCanvas.current?.getBoundingClientRect();
                const point = rect ? { x: rect.left + event.clientX * scale, y: rect.top + event.clientY * scale } : { x: event.clientX, y: event.clientY };
                adjustZoom(scale * Math.exp(-Math.max(-.23, Math.min(.23, event.deltaY * unit * .009))), point);
                return;
            }
            if (!drawing && zoom === null)
                return;
            if (!responsive && !drawing)
                return;
            event.preventDefault();
            if (activeStrokeRef.current)
                return;
            const stage = deviceCanvas.current?.parentElement;
            let dx = event.deltaX * unit, dy = event.deltaY * unit;
            if (stage && zoom !== null) {
                const top = stage.scrollTop, left = stage.scrollLeft;
                stage.scrollBy(dx, dy);
                dx -= stage.scrollLeft - left;
                dy -= stage.scrollTop - top;
            }
            if (dx || dy) {
                const rect = event.currentTarget === window ? deviceCanvas.current?.getBoundingClientRect() : null;
                const x = rect ? (event.clientX - rect.left) / scale : event.clientX;
                const y = rect ? (event.clientY - rect.top) / scale : event.clientY;
                scrollCanvas(view.document, x, y, dx / scale, dy / scale);
            }
        };
        const key = (event) => {
            if (event.defaultPrevented || event.altKey)
                return;
            const field = event.target?.closest?.('input,textarea,[contenteditable=true],select');
            if (field && !((event.metaKey || event.ctrlKey) && field.closest('.dide-draw-prompt')))
                return;
            if (['+', '=', '-', '0'].includes(event.key)) {
                event.preventDefault();
                adjustZoom(event.key === '0' ? null : scale * (event.key === '-' ? .8 : 1.25));
            }
        };
        const stop = new AbortController();
        for (const win of new Set([view, window])) {
            win.addEventListener('wheel', wheel, { passive: false, signal: stop.signal });
            win.addEventListener('keydown', key, { signal: stop.signal });
        }
        return () => stop.abort();
    }, [adjustZoom, scale, zoom, drawing, view, responsive, presenting, isOpen, picking, sendingDrawing]);
    const gesture = useRef(null);
    useEffect(() => () => gesture.current?.abort(), []);
    // The first resize swaps the live canvas for an isolated responsive iframe.
    // Track the gesture on the window so it survives the original ruler unmounting.
    function resizeViewport(axis, start, event) {
        const keyboard = !event;
        const centered = responsive;
        let last = size[axis];
        let changed = false;
        function apply(value) {
            if (value === last)
                return;
            if (!changed) {
                recordWorkspaceChange('Resize viewport', keyboard);
                if (!centered)
                    requestAnimationFrame(() => {
                        document.querySelector(axis === 'width' ? '.dide-device-view .dide-x' : '.dide-device-view .dide-y')?.focus({ preventScroll: true });
                    });
            }
            changed = true;
            last = value;
            setViewport({ ...size, [axis]: value });
        }
        apply(start);
        if (!event)
            return;
        gesture.current?.abort();
        const controller = gesture.current = new AbortController();
        const { signal } = controller;
        const { clientX, clientY, pointerId } = event;
        setDragAxis(axis);
        const end = () => {
            controller.abort();
            gesture.current = null;
            setDragAxis(undefined);
        };
        window.addEventListener('pointermove', e => {
            if (e.pointerId !== pointerId)
                return;
            const delta = axis === 'width' ? e.clientX - clientX : e.clientY - clientY;
            apply(rulerValue(start, delta, scale, centered));
        }, { signal });
        const finish = (e) => { if (e.pointerId === pointerId)
            end(); };
        window.addEventListener('pointerup', finish, { signal });
        window.addEventListener('pointercancel', finish, { signal });
        window.addEventListener('blur', end, { signal });
        window.addEventListener('keydown', e => {
            if (e.key !== 'Escape')
                return;
            e.preventDefault();
            end();
            if (changed)
                undoWorkspace();
        }, { signal, capture: true });
    }
    const canvasRulers = _jsx(CanvasRulers, { page: page, ...size, scale: scale, onResize: resizeViewport });
    const changeViewport = useCallback((nextViewport) => {
        if (viewport === nextViewport && zoom === null)
            return;
        if (compact)
            setSidebarOpen(false);
        priorBounds.current = deviceCanvas.current?.getBoundingClientRect();
        recordWorkspaceChange(`Preview ${nextViewport}`);
        setZoom(null);
        setViewport(nextViewport);
    }, [compact, recordWorkspaceChange, viewport, zoom]);
    const changeVersionStatus = (version, status) => {
        recordWorkspaceChange(`${status === 'approved' ? 'Approve' : 'Reject'} ${version.name}`);
        client.send({ type: 'update-version', id: version.id, status });
    };
    const toggleSidebar = useCallback(() => {
        recordWorkspaceChange(sidebarOpen ? 'Hide sidebar' : 'Show sidebar');
        setSidebarOpen((open) => !open);
    }, [recordWorkspaceChange, sidebarOpen]);
    const toggleChatTrayExpanded = useCallback(() => {
        recordWorkspaceChange(chatTrayExpanded ? 'Collapse conversation tray' : 'Expand conversation tray');
        setChatTrayExpanded((expanded) => !expanded);
    }, [chatTrayExpanded, recordWorkspaceChange]);
    const commands = useMemo(() => [
        { name: 'Preview website', detail: 'Hide the studio · P to enter, Esc to return', icon: Eye, action: () => enterPreview(false) },
        { name: 'Page styles', detail: 'Find elements by color or typography', icon: Layers, action: () => selectTab('overview') },
        { name: 'Project code', detail: 'Edit files and follow Codex', icon: Code, action: openCode },
        { name: 'Version history', detail: 'Compare saved screenshots', icon: History, action: () => viewHistory() },
        { name: 'Mobile preview', detail: '390 × 844', icon: Smartphone, action: () => changeViewport('mobile') },
        { name: 'Tablet preview', detail: '820 × 1024', icon: Tablet, action: () => changeViewport('tablet') },
        { name: 'Select an element', detail: 'Pick a component for the current view', icon: MousePointer2, action: startPicking },
        { name: 'Define the design brief', detail: 'Lock the objective, tension, references, and proof criteria', icon: Brief, action: () => selectTab('brief') },
        { name: 'Audit the page', detail: 'Run token, spacing, typography, and motion checks', icon: Zap, action: runPageAudit },
        { name: 'Capture an iteration', detail: 'Save screenshot, audit scores, and source snapshot', icon: Camera, action: captureVersion },
        { name: 'Annotate the canvas', detail: 'Draw feedback directly over the running app', icon: Pencil, action: startDrawing },
        { name: 'Open the Design Board', detail: 'Browse first-class references and component sources', icon: LayoutGrid, action: () => selectTab('board') },
        { name: 'Edit design tokens', detail: 'Preview and persist project constraints', icon: Palette, action: () => selectTab('tokens') },
        { name: chatTrayExpanded ? 'Collapse chat' : 'Open chat', detail: 'Conversation history and artifacts', icon: MessageSquare, action: chatTrayExpanded ? toggleChatTrayExpanded : openChat },
        { name: sidebarOpen ? 'Hide context sidebar' : 'Show context sidebar', detail: 'Show or hide the sidebar without resizing the website', icon: ChevronRight, action: toggleSidebar },
        { name: 'Undo workspace action', detail: nextUndoLabel ?? 'No reversible action available', icon: Undo2, action: undoWorkspace },
        { name: 'Redo workspace action', detail: nextRedoLabel ?? 'No reversible action available', icon: Redo2, action: redoWorkspace }
    ], [viewHistory, enterPreview, openChat, startDrawing, changeViewport, captureVersion, chatTrayExpanded, nextRedoLabel, nextUndoLabel, redoWorkspace, runPageAudit, selectTab, sidebarOpen, startPicking, toggleChatTrayExpanded, toggleSidebar, undoWorkspace]);
    const visibleCommands = commands.filter((command) => `${command.name} ${command.detail}`.toLowerCase().includes(commandQuery.toLowerCase()));
    const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean);
    const latestVersion = versions[versions.length - 1];
    const selectedVersion = versions.find((version) => version.id === selectedVersionId) ?? latestVersion;
    const loadVersion = (version, reset = false) => {
        if (!demo || capturing)
            return;
        setHistoryTarget(undefined);
        if (reset)
            resetDemo?.();
        const next = demo.load(version.id, reset ? undefined : source.buffer);
        source.loadCSS(next);
        setSelectedVersionId(version.id);
        setSelectedSelector(version.evidence?.selectedElement ?? '#trail-picker');
        setShowRevision(true);
        setPageAudit(null);
        setContextAction(false);
        setOriginal(false);
        setBrowsing(false);
        setZoom(null);
        enterScroll.current = undefined;
        setViewport(demo.viewport(version.id) ?? (innerWidth > 680 ? 'mobile' : 'desktop'));
        if (compact)
            setSidebarOpen(false);
        else
            setSidebarOpen(true);
        if (tab !== 'code')
            setTab('overview');
        // A workspace checkpoint can contain CSS, DOM selectors and undoable
        // controls for another revision. Never replay it onto this one.
        undoStackRef.current = [];
        redoStackRef.current = [];
        setHistoryRevision(v => v + 1);
        setNotice(next.issue ? 'Draft restored · check CSS' : next.before !== next.text ? 'Draft restored · ' + version.name : '');
    };
    React.useLayoutEffect(() => {
        if (!showRevision || !ready)
            return;
        const target = page.querySelector('.trail-search');
        if (!target)
            return;
        const frame = requestAnimationFrame(() => {
            view.scrollTo({ top: view.scrollY + target.getBoundingClientRect().top - (responsive ? 30 : 90), behavior: 'instant' });
            setShowRevision(false);
        });
        return () => cancelAnimationFrame(frame);
    }, [showRevision, ready, page, responsive, view, selectedVersionId]);
    const pin = (url) => {
        if (pins.includes(url)) {
            setPins(pins.filter(p => p !== url));
            return;
        }
        if (pins.length >= 4) {
            setNotice('Remove a reference before attaching another.');
            return;
        }
        setPins([...pins, url]);
    };
    const cards = (artifacts) => artifacts.map((artifact, i) => {
        const href = referenceURL(artifact.path);
        if (artifact.kind === 'source' && href)
            return _jsxs("div", { className: "dide-source", children: [_jsxs("a", { href: href, rel: "noreferrer", target: "_blank", children: [_jsx(ExternalLink, { size: 14 }), _jsxs("span", { children: [artifact.label, _jsx("small", { children: new URL(href).hostname })] })] }), _jsxs("button", { "aria-pressed": pins.includes(href), onClick: () => pin(href), children: [_jsx(Pin, { size: 13 }), pins.includes(href) ? 'Pinned' : 'Pin'] })] }, href);
        if (artifact.kind !== 'file')
            return null;
        return _jsxs("div", { className: "dide-change", children: [_jsxs("div", { children: [_jsx(Code, { size: 15 }), artifact.label] }), artifact.changes?.map(({ property, value, before, hover }) => _jsxs("div", { title: before ? before + ' → ' + value : value, children: [_jsx("small", { children: hover ? 'hover' : property.replace('-color', '').replace('border-radius', 'radius') }), before && _jsx("del", { children: before }), _jsx("code", { children: _jsx(Reply, { text: '`' + value + '`' }) })] }, property + !!hover))] }, i);
    });
    const renderWorking = working.length ? _jsx("div", { className: "dide-working", "aria-label": "Live artifacts", children: cards(working) }) : null;
    const renderConversationMessage = (message) => {
        const artifacts = message.artifacts ?? [];
        const metadata = artifacts.filter(a => !['file', 'source', 'drawing'].includes(a.kind));
        const author = message.provider ?? agentProvider;
        const extras = message.role === 'assistant' ? artifacts.filter(a => a.kind === 'source' && a.path && !message.content.includes(a.path)) : [];
        return (_jsxs("article", { className: "dide-thread-message", "data-role": message.role, children: [_jsxs("header", { children: [_jsxs("span", { children: [message.role === 'assistant' ? _jsx(AgentMark, { provider: author, size: 17 }) : message.role === 'user' ? _jsx(User, { size: 14 }) : _jsx(Info, { size: 14 }), message.role === 'assistant' ? agentName[author] : message.role === 'user' ? 'You' : 'Studio'] }), _jsx("time", { children: new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] }), _jsx("p", { children: message.role === 'assistant' ? _jsx(Reply, { text: message.content }) : message.content }), artifacts.map(artifact => artifact.kind === 'drawing' && artifact.path?.startsWith('/files/drawings/') &&
                    _jsx("a", { className: "dide-sketch", href: daemonBase + artifact.path, target: "_blank", rel: "noreferrer", children: _jsx("img", { src: daemonBase + artifact.path, alt: "Open annotated screenshot" }) }, artifact.path)), cards(artifacts.filter(a => !extras.includes(a) && (a.kind !== 'file' || a.changes?.length || !message.content.includes(a.label)))), !!extras.length && _jsxs("details", { className: "dide-other-sources", children: [_jsxs("summary", { children: ["Other search results \u00B7 ", extras.length] }), cards(extras)] }), !!metadata.length && _jsxs("details", { className: "dide-other-sources", children: [_jsxs("summary", { children: ["Context \u00B7 ", metadata.length] }), _jsx("div", { className: "dide-message-artifacts", "aria-label": "Message artifacts", children: metadata.map((artifact, index) => _jsxs("span", { "data-kind": artifact.kind, title: artifact.detail, children: [_jsx(ArtifactGlyph, { kind: artifact.kind }), _jsx("strong", { children: artifact.label }), artifact.kind !== 'response' && artifact.detail && _jsx("small", { children: artifact.detail })] }, index)) })] }), message.role === 'system' && message.status === 'error' && !streaming && _jsx("button", { onClick: () => {
                        const previous = messages.slice(0, messages.indexOf(message)).reverse().find(m => m.role === 'user');
                        if (previous) {
                            setInput(previous.content);
                            promptRef.current?.focus();
                        }
                    }, children: "Edit request" })] }, message.id));
    };
    const tokenCategories = ['all', ...new Set(Object.values(designSystem.tokens).map((token) => token.category))];
    const focusElement = !!(elementOnly && selectedElement);
    const viewLabel = TAB_ITEMS.find(([id]) => id === tab)[1];
    const activeView = PRIMARY_VIEWS.some(([id]) => id === tab) ? tab : 'overview';
    const variables = useMemo(() => tab === 'tokens' && selectedElement ? elementVariables(selectedElement) : new Map(), [tab, selectedElement, elementAudit]);
    const tokenMatches = new Set(elementAudit?.appliedTokens);
    const visibleTokens = Object.values(designSystem.tokens).filter(token => (!focusElement || tokenMatches.has(token.name) || variables.has(tokenCssName(token.name))) && (tokenCategory === 'all' || token.category === tokenCategory));
    const normalizedBoardQuery = boardQuery.toLowerCase();
    const visibleFixtures = ideasFor(DESIGN_FIXTURES.filter((fixture) => {
        const matchesFilter = fixtureFilter === 'all' || (fixtureFilter === 'favorites' ? favorites.includes(fixture.id) : fixture.kind === fixtureFilter);
        return matchesFilter && `${fixture.title} ${fixture.tags.join(' ')} ${fixture.use}`.toLowerCase().includes(normalizedBoardQuery);
    }), tab === 'board' && fixtureFilter === 'all' ? selectedElement : null);
    const visibleLibraries = COMPONENT_LIBRARIES.filter((library) => `${library.name} ${library.description} ${library.bestFor.join(' ')}`.toLowerCase().includes(normalizedBoardQuery)).slice(0, 14);
    const renderViolations = (violations) => (_jsxs("div", { children: [violations.length === 0 && _jsxs("div", { className: "dide-card", children: [_jsx(CheckCircle, { size: 13 }), " Clean. No violations in this pass."] }), violations.map((violation, index) => (_jsxs("div", { className: "dide-card dide-violation", "data-severity": violation.severity, children: [_jsxs("div", { className: "dide-violation-kind", children: [violation.severity === 'error' ? _jsx(AlertCircle, { size: 11 }) : violation.severity === 'warning' ? _jsx(AlertTriangle, { size: 11 }) : _jsx(Info, { size: 11 }), violation.type, " \u00B7 ", violation.severity] }), _jsx("div", { children: violation.message }), violation.suggestion && _jsx("div", { className: "dide-violation-suggestion", children: violation.suggestion })] }, `${violation.type}-${index}`)))] }));
    function openCommands() {
        setCommandIndex(0);
        setCommandQuery('');
        setCommandOpen(true);
    }
    function toggleCompare(id) {
        recordWorkspaceChange('Compare versions');
        setCompare(current => current.includes(id) ? current.filter(key => key !== id) : [...current.slice(-1), id]);
        if (historyTarget === undefined)
            viewHistory();
    }
    const devices = _jsx("div", { className: "dide-segments dide-devices", role: "group", "aria-label": "Viewport preview", children: [['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]].map(([value, Icon]) => _jsxs("button", { "aria-label": value + ' preview', "aria-pressed": viewport === value, onClick: () => changeViewport(value), title: value + ' preview', children: [viewport === value && _jsx(motion.i, { layoutId: "dide-device", transition: reduced ? FRAME_REDUCED : FRAME_SPRING }), _jsx(Icon, { size: 16 })] }, value)) });
    const stopRun = () => {
        if (run?.phase === 'checking')
            return;
        client.send({ type: 'abort-agent' });
    };
    const showContext = !sandbox && (!trayVisible || chatTrayExpanded) && !!(includeContext && (selectedElement || lastDrawingPath) || pins.length || chatTrayExpanded);
    const activity = run && _jsx(StreamLabel, { run: run, preview: !!quickCSS });
    const latest = messages[messages.length - 1];
    const showReply = latest?.role === 'assistant' && (latest.status === 'streaming' || run?.phase === 'success' || run?.phase === 'review');
    const liveReply = liveLine && !chatTrayExpanded ? liveLine : showReply && !chatTrayExpanded
        ? latest.content.trim().split('\n\n').pop()?.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*]/g, '') : '';
    const elementEditor = selectedSelector && selectedElement && elementAudit && _jsx(StyleEditor, { onCode: () => selectTab('code'), audit: elementAudit, refresh: () => recheck(v => v + 1), onFix: edits => {
            recordWorkspaceChange('Preview audit fix');
            setOriginal(false);
            if (synced)
                return source.change(synced.write(edits));
        }, page: page, selector: selectedSelector, source: source, original: original, onCompare: setOriginal, onPick: selectComponent, onChange: changeStyle, onHandoff: sandbox ? undefined : css => {
            openChat();
            setExplore(false);
            setInput('Apply these preview styles to the corresponding components using project tokens. Verify the responsive layout.\n\n' + css);
        } }, selectedSelector);
    const pageFindings = pageAudit && _jsxs("section", { className: "dide-section", children: [_jsxs("h3", { children: [_jsx(Zap, { size: 16 }), "Page audit"] }), _jsxs("div", { className: "dide-grid-2", children: [_jsxs("div", { className: "dide-metric", children: [_jsx("strong", { "data-tone": scoreTone(pageAudit.health), children: pageAudit.health }), "Health"] }), _jsxs("div", { className: "dide-metric", children: [_jsxs("strong", { children: [pageAudit.tokenCoverage, "%"] }), "Token coverage"] })] }), renderViolations(pageAudit.violations.slice(0, 12))] });
    const ink = _jsx("canvas", { ref: canvasRef, "aria-label": "Annotation drawing surface", className: "dide-ink", onPointerDown: event => {
            if (event.button !== 0 || !event.isPrimary || sendingDrawing)
                return;
            composite.current = undefined;
            event.currentTarget.setPointerCapture(event.pointerId);
            activeStrokeRef.current = { tool, color: drawColor, points: [inkPoint(event.currentTarget, event.clientX, event.clientY)] };
            recorder?.mark({ type: 'down', tool, color: drawColor, ...activeStrokeRef.current.points[0] });
            redrawAnnotations();
        }, onPointerMove: event => {
            const stroke = activeStrokeRef.current;
            if (!stroke || !event.isPrimary)
                return;
            if (stroke.tool !== 'pen')
                stroke.points.length = 1;
            stroke.points.push(inkPoint(event.currentTarget, event.clientX, event.clientY));
            recorder?.mark({ type: 'move', ...stroke.points[stroke.points.length - 1] });
            redrawAnnotations();
        }, onLostPointerCapture: event => {
            const stroke = activeStrokeRef.current;
            if (!stroke || !event.isPrimary)
                return;
            drawRedoRef.current = [];
            anchorStroke(stroke, page);
            recorder?.mark({ type: 'up' });
            drawStrokesRef.current.push(stroke);
            activeStrokeRef.current = null;
            setHistoryRevision(revision => revision + 1);
            if (event.pointerType === 'mouse')
                document.querySelector('.dide-draw-prompt input')?.focus({ preventScroll: true });
        } });
    const { width, height } = size;
    const showRulers = rulers && isOpen && !peek && !presenting && !drawing && !picking;
    // Keep the same browsing context mounted while the surrounding tools change.
    const stage = responsive && _jsx("div", { className: "dide-device-view", "data-design-ide": "device", "data-drag": dragAxis, "data-drawing": drawing, "data-zoom": zoom !== null, style: { '--occupied': occupied + 'px' }, children: _jsxs("div", { ref: deviceCanvas, className: "dide-device-canvas", "data-ready": ready || unavailable, style: { width: width * scale, height: height * scale }, children: [showRulers && canvasRulers, _jsx("div", { className: "dide-screen", children: _jsx("iframe", { title: "Responsive canvas", "data-design-ide": "responsive", src: demo ? initialURL : window.location.href, onLoad: event => {
                            const next = event.currentTarget.contentDocument;
                            if (next)
                                demo?.mount(next);
                            if (next && enterScroll.current) {
                                next.defaultView?.scrollTo(enterScroll.current.x, enterScroll.current.y);
                                enterScroll.current = undefined;
                            }
                            setFramePage(next);
                            setUnavailable(!next);
                            if (!next)
                                setNotice('This page is outside the project. Return to the project to edit.');
                        }, style: { width, height, transform: 'scale(' + scale + ')', transformOrigin: 'top left' } }) }), drawing && ink] }) });
    function editor() {
        if (drawing) {
            const empty = drawStrokesRef.current.length === 0;
            const disabled = sendingDrawing || connection !== 'open' || empty;
            const status = drawError || (connection !== 'open' ? 'Reconnecting…' : sandbox ? 'Save downloads your sketch as a PNG' : !agentAvailable ? 'Agent offline · save your sketch locally' : streaming && !sendingDrawing ? 'Agent busy' : '');
            return (_jsxs("div", { "data-design-ide": "draw", "data-sending": sendingDrawing, children: [!responsive && ink, zoomBar, _jsxs("div", { className: "dide-draw-toolbar", "data-design-ide": "draw-toolbar", children: [markTarget && !empty && !sendingDrawing && _jsxs("div", { className: "dide-target", role: "status", children: [_jsx(MousePointer2, { size: 12 }), _jsx("span", { children: markTarget }), drawStrokesRef.current.length > 1 && _jsxs("small", { children: ["Last of ", drawStrokesRef.current.length] })] }, markTarget), status && _jsx("div", { role: "status", className: "dide-draw-status", children: status }), !!pins.length && _jsxs("button", { onClick: () => setPins([]), children: [pins.length, " pinned \u00B7 remove references ", _jsx(X, { size: 12 })] }), _jsxs("div", { className: "dide-pen-tools", children: [_jsx("div", { className: "dide-segments", children: [['pen', Pencil], ['box', Square], ['arrow', ArrowUpRight]].map(([mode, Icon]) => _jsxs("button", { "aria-label": 'Draw ' + mode, title: mode, "aria-pressed": tool === mode, onClick: () => setTool(mode), children: [tool === mode && _jsx(motion.i, { layoutId: "dide-tool", transition: reduced ? FRAME_REDUCED : FRAME_SPRING }), _jsx(Icon, { size: 16 })] }, mode)) }), DRAW_COLORS.map(color => _jsx("button", { className: "dide-swatch", "data-selected": drawColor === color, style: { background: color }, onClick: () => setDrawColor(color), "aria-label": 'Draw with ' + color }, color)), _jsx("button", { disabled: sendingDrawing || empty, onClick: undoDrawing, "aria-label": "Undo drawing stroke", children: _jsx(Undo2, { size: 16 }) }), _jsx("button", { disabled: sendingDrawing || !drawRedoRef.current.length, onClick: redoDrawing, "aria-label": "Redo drawing stroke", children: _jsx(Redo2, { size: 16 }) }), _jsx("button", { disabled: disabled, onClick: () => finishDrawing(false), "aria-label": "Save drawing", title: "Save drawing only", children: _jsx(Save, { size: 15 }) }), _jsx("button", { disabled: sendingDrawing, onClick: closeDrawing, "aria-label": "Cancel annotation", children: _jsx(X, { size: 16 }) })] }), _jsxs("div", { className: "dide-draw-prompt", children: [_jsx("input", { "aria-label": "Annotation note", className: "dide-input", readOnly: sendingDrawing, value: drawNote, onChange: event => setDrawNote(event.target.value), placeholder: "What should change?" }), _jsx(Dictation, { disabled: sendingDrawing, value: drawNote, update: setDrawNote, notice: setDrawError }), !sandbox && _jsxs("button", { className: "dide-btn", disabled: disabled || !agentAvailable || streaming, title: "Implement drawing in source (\u2318/Ctrl + Enter)", onClick: () => finishDrawing(true), children: [sendingDrawing ? _jsx(Loader2, { className: "dide-loading", size: 16 }) : _jsx(Sparkles, { size: 15 }), " ", sendingDrawing ? 'Sending…' : 'Implement', " ", _jsx("kbd", { children: "\u2318\u21B5" })] })] })] })] }));
        }
        if (presenting)
            return _jsxs("div", { className: "dide-preview-strip", role: "group", "aria-label": "Website preview", children: [(quickCSS || (source.dirty && source.css) || markup.drafts.size > 0) && _jsxs("div", { className: "dide-segments", children: [_jsxs("button", { "aria-pressed": showSaved, onClick: () => setShowSaved(true), children: [_jsx(Eye, { size: 15 }), "Original"] }), _jsxs("button", { "aria-pressed": !showSaved, onClick: () => setShowSaved(false), children: [_jsx(Pencil, { size: 15 }), "Edits"] })] }), _jsxs("button", { autoFocus: true, className: "dide-back", onClick: exitPreview, children: [_jsx(IdeMark, { size: 17 }), "Back to editor ", _jsx("kbd", { children: "Esc" })] })] });
        if (!isOpen) {
            return _jsx("button", { "data-design-ide": "handle", className: "dide-handle", onClick: () => setIsOpen(true), title: "Open Fieldwork", "aria-label": "Open Fieldwork", children: _jsx(IdeMark, { size: 21 }) });
        }
        return (_jsxs(_Fragment, { children: [picking && _jsxs("div", { className: "dide-picking", "data-design-ide": "picking", role: "status", children: [_jsx(MousePointer2, { size: 15 }), "Pick for ", viewLabel, _jsx("button", { onClick: () => setPicking(false), children: "Cancel" })] }), _jsxs("aside", { "data-design-ide": "root", "data-picking": picking, className: "dide-rail", "data-drag": dragAxis, "data-peek": peek, "data-sidebar-open": sidebarOpen, "data-responsive": responsive, style: { '--panel': panelWidth + 'px' }, "aria-label": "Fieldwork", children: [ready && (picking || (!browsing && !peek && !commandOpen && !streaming)) && _jsx(CanvasTools, { page: page, selected: selectedSelector, highlight: !picking && (contextAction || sidebarOpen), panelOpen: sidebarOpen, picking: picking, onSelect: selectComponent, onStyles: editStyles, onPreview: enterPreview, notice: setNotice, onAsk: sandbox ? undefined : el => {
                                selectComponent(el);
                                setExplore(false);
                                if (compact)
                                    setSidebarOpen(false);
                                requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
                            }, onDraw: el => { selectComponent(el); startDrawing(); } }), !responsive && showRulers && canvasRulers, run && _jsx(StreamTarget, { page: page, run: run }, run.start), sidebarOpen && _jsx("div", { className: "dide-resize", role: "separator", "aria-label": "Resize Fieldwork panel", "aria-orientation": "vertical", "aria-valuemin": 300, "aria-valuemax": 620, "aria-valuenow": panelWidth, tabIndex: 0, onKeyDown: (event) => {
                                if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
                                    recordWorkspaceChange('Resize context rail', true);
                                if (event.key === 'ArrowLeft')
                                    setPanelWidth((width) => Math.min(620, width + 16));
                                if (event.key === 'ArrowRight')
                                    setPanelWidth((width) => Math.max(300, width - 16));
                            }, onPointerDown: (event) => {
                                recordWorkspaceChange('Resize context rail');
                                const startX = event.clientX;
                                const startWidth = panelWidth;
                                const onMove = (moveEvent) => setPanelWidth(Math.min(620, Math.max(300, startWidth + startX - moveEvent.clientX)));
                                const onUp = () => {
                                    window.removeEventListener('pointermove', onMove);
                                    window.removeEventListener('pointerup', onUp);
                                    window.removeEventListener('pointercancel', onUp);
                                };
                                window.addEventListener('pointercancel', onUp);
                                window.addEventListener('pointermove', onMove);
                                window.addEventListener('pointerup', onUp);
                            } }), _jsxs("header", { className: "dide-header", children: [_jsxs("div", { className: "dide-brand", children: [_jsx("button", { className: "dide-logo", title: "Minimize Fieldwork", "aria-label": "Minimize Fieldwork", onClick: () => setIsOpen(false), children: _jsx(IdeMark, { size: 23 }) }), sandbox ? _jsx("a", { className: "dide-wordmark", href: "/about/", title: "About Fieldwork", target: "_blank", rel: "noopener", children: "Fieldwork" })
                                            : _jsx("span", { className: "dide-project", title: projectName, children: projectName }), _jsx(VersionRail, { onCapture: captureVersion, onHistory: () => viewHistory(), disabled: streaming || capturing || connection !== 'open', versions: versions, selectedId: selectedVersion?.id, demo: !!demo, onReplay: setReplay, canReplay: v => !!v.recording, daemonBase: daemonBase, onSelect: (version) => {
                                                if (demo)
                                                    return loadVersion(version);
                                                if (version.id === selectedVersionId)
                                                    return;
                                                recordWorkspaceChange(`Select ${version.name}`);
                                                setSelectedVersionId(version.id);
                                            }, onOpenEvidence: (version) => {
                                                if (!demo && version.id !== selectedVersionId) {
                                                    recordWorkspaceChange(`Open evidence for ${version.name}`);
                                                    setSelectedVersionId(version.id);
                                                }
                                                viewHistory(version.id);
                                            }, onCompare: version => toggleCompare(version.id), onRevise: sandbox ? undefined : reviseVersion }), _jsxs("span", { className: "dide-status-pill", title: sandbox ? 'Saves stay in your browser' : connection === 'open' ? 'Connected' : 'Connecting to the studio', children: [_jsx(Dot, { ok: connection === 'open' }), sandbox ? 'Demo' : connection === 'open' ? 'Live' : 'Offline'] })] }), _jsxs("div", { className: "dide-frame-title", children: [!compact && devices, zoomBar, responsive ? _jsxs("button", { className: "dide-reset-size", "aria-label": "Reset canvas size", onClick: () => changeViewport('desktop'), title: "Reset canvas size", children: [_jsx(RotateCcw, { size: 13 }), _jsxs("output", { "aria-label": "Viewport size", children: [width, " \u00D7 ", height] })] }) :
                                            _jsxs("span", { children: [width, " \u00D7 ", height] }), _jsx("button", { className: "dide-ruler-button", "aria-label": "Canvas rulers", title: "Canvas rulers", "aria-pressed": rulers, onClick: () => { recordWorkspaceChange("Toggle rulers"); setRulers(v => !v); }, children: _jsx("svg", { width: "18", height: "18", viewBox: "0 0 18 18", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round", "aria-hidden": "true", children: _jsx("path", { d: "M2 2h14v5H7v9H2zM6 2v2m3-2v3m3-3v2M2 9h3m-3 3h2" }) }) })] }), _jsxs("div", { className: "dide-status-cluster", children: [_jsxs("div", { className: "dide-history", children: [_jsx("button", { disabled: !canUndo, onClick: undoWorkspace, "aria-label": "Undo", title: nextUndoLabel ? 'Undo ' + nextUndoLabel : 'Nothing to undo', children: _jsx(Undo2, { size: 16 }) }), _jsx("button", { disabled: !canRedo, onClick: redoWorkspace, "aria-label": "Redo", title: nextRedoLabel ? 'Redo ' + nextRedoLabel : 'Nothing to redo', children: _jsx(Redo2, { size: 16 }) })] }), _jsxs("button", { className: "dide-command-key", onClick: openCommands, "aria-label": "Open commands", title: "Commands (\u2318K)", children: [_jsx(Command, { size: 15 }), _jsx("span", { children: "K" })] }), _jsx("button", { className: "dide-settings", "aria-pressed": sidebarOpen && tab === 'settings', "aria-label": "Design settings", title: "Project settings and page audit", onClick: () => sidebarOpen && tab === 'settings' ? toggleSidebar() : selectTab('settings'), children: _jsx(SlidersHorizontal, { size: 17 }) }), _jsxs("button", { className: "dide-open-code", "aria-pressed": codeOpen, title: "Project code", "aria-label": "Toggle code editor", "data-live": streaming && !!(source.pending || source.latest), onClick: () => codeOpen ? toggleSidebar() : openCode(), children: [_jsx(Code, { size: 17 }), _jsx("span", { children: "Code" }), (streaming && (source.pending || source.latest) || source.dirty || markup.drafts.size > 0) && _jsx("i", {})] }), _jsx("button", { className: "dide-sidebar-toggle", onClick: toggleSidebar, "aria-label": sidebarOpen ? 'Hide sidebar' : 'Show sidebar', "aria-pressed": sidebarOpen, title: sidebarOpen ? 'Hide sidebar' : 'Show sidebar', children: _jsx(PanelRight, { size: 19 }) })] })] }), _jsx("section", { className: "dide-context-panel", "aria-label": "Design context rail", "aria-hidden": !sidebarOpen, children: _jsx(AnimatePresence, { initial: false, children: sidebarOpen && _jsxs(motion.div, { className: "dide-panel-content", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: reduced ? FRAME_REDUCED : FRAME_FADE, children: [_jsx("nav", { className: "dide-view-switcher dide-segments", "aria-label": "Context views", children: PRIMARY_VIEWS.map(([value, label, Icon]) => _jsxs("button", { "aria-label": label, title: label, "aria-pressed": activeView === value, onClick: () => selectTab(value), children: [activeView === value && _jsx(motion.i, { layoutId: "dide-view", transition: reduced ? FRAME_REDUCED : FRAME_SPRING }), _jsx(Icon, { size: 18 }), _jsx("span", { children: label })] }, value)) }), _jsxs("div", { className: "dide-scope", children: [_jsxs("button", { disabled: !ready, "aria-label": "Pick element", title: "Pick an element on the canvas", onClick: startPicking, children: [_jsx(MousePointer2, { size: 16 }), "Pick element"] }), selectedSelector ? _jsxs(_Fragment, { children: [_jsx("span", { title: selectedSelector, children: selectedElement ? componentName(selectedElement) : 'Selection lost' }, selectedSelector), _jsx("button", { "aria-label": "Clear element filter", title: "Back to page", onClick: () => selectComponent(null), children: _jsx(X, { size: 14 }) })] }) :
                                                    _jsx("span", { children: "Whole page" })] }), _jsx("div", { className: "dide-workspace", children: _jsx("main", { ref: workspaceBody, className: "dide-body", "aria-label": viewLabel + ' workspace', children: _jsxs("div", { className: "dide-view", "data-view": tab, children: [selectedElement && tab === 'tokens' && _jsxs("div", { className: "dide-btn-row", children: [_jsx("button", { "aria-pressed": elementOnly, onClick: () => setElementOnly(true), children: "This element" }), _jsx("button", { "aria-pressed": !elementOnly, onClick: () => setElementOnly(false), children: "All tokens" })] }), (tab === 'brief' || tab === 'tokens') && _jsxs("div", { className: "dide-view-title", children: [_jsx("h2", { children: viewLabel }), tab === 'brief' && _jsx("span", { className: "dide-badge", children: brief.status }), tab === 'tokens' && _jsx("span", { className: "dide-meta", children: designSystem.name })] }), tab === 'overview' && _jsx(_Fragment, { children: selectedElement ? elementEditor : ready && _jsx(PageStyles, { page: page, onPick: selectComponent }) }), tab === 'settings' && _jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-section-head", children: _jsx("h2", { children: "Project settings" }) }), compact && _jsxs("div", { className: "dide-section-head", children: [_jsx("span", { children: "Screen size" }), devices] }), _jsxs("div", { className: "dide-btn-row", children: [_jsxs("button", { onClick: () => selectTab('tokens'), children: [_jsx(Palette, { size: 15 }), "Tokens"] }), _jsxs("button", { onClick: () => selectTab('brief'), children: [_jsx(Brief, { size: 15 }), "Brief"] })] }), _jsxs("button", { disabled: !ready, onClick: runPageAudit, children: [_jsx(Zap, { size: 15 }), pageAudit ? 'Recheck page' : 'Audit page'] })] }), pageFindings] }), tab === 'brief' && selectedElement && _jsx("button", { onClick: () => updateBriefDraft({ acceptanceCriteria: [...brief.acceptanceCriteria, componentName(selectedElement) + ' (' + selectedSelector + '): '] }), children: "Add selection to criteria" }), tab === 'brief' && (_jsxs(_Fragment, { children: [_jsxs("section", { className: "dide-section dide-form-stack", children: [_jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Objective" }), _jsx("textarea", { className: "dide-textarea", value: brief.objective, onChange: (event) => updateBriefDraft({ objective: event.target.value }), placeholder: "What must this interface enable?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Audience" }), _jsx("input", { className: "dide-input", value: brief.audience, onChange: (event) => updateBriefDraft({ audience: event.target.value }), placeholder: "Who is making which decision?" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Art direction" }), _jsx("textarea", { className: "dide-textarea", value: brief.direction, onChange: (event) => updateBriefDraft({ direction: event.target.value }), placeholder: "Describe the visual system, not a mood-board adjective." })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Product tension" }), _jsx("input", { className: "dide-input", value: brief.tension, onChange: (event) => updateBriefDraft({ tension: event.target.value }), placeholder: "Dense yet calm; technical yet warm\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Forbidden clich\u00E9s" }), _jsx("textarea", { className: "dide-textarea", value: brief.forbidden, onChange: (event) => updateBriefDraft({ forbidden: event.target.value }), placeholder: "Generic gradients, floating cards, decorative copy\u2026" })] }), _jsxs("label", { className: "dide-field", children: [_jsx("span", { children: "Acceptance criteria \u00B7 one per line" }), _jsx("textarea", { className: "dide-textarea", value: brief.acceptanceCriteria.join('\n'), onChange: (event) => updateBriefDraft({ acceptanceCriteria: event.target.value.split('\n') }), placeholder: 'Keyboard-complete workflow\nNo horizontal overflow at 390px\nEvidence attached to every iteration' })] })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("div", { className: "dide-label", children: [_jsx(Pin, { size: 14 }), "References"] }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => selectTab('board'), children: [_jsx(LayoutGrid, { size: 13 }), "Choose in board"] })] }), _jsxs("div", { className: "dide-evidence-strip", children: [_jsx("span", { children: favorites.length }), _jsx("p", { children: "favorited fixtures will be attached when this brief is saved" })] })] }), _jsxs("section", { className: "dide-section dide-btn-row", children: [_jsxs("button", { className: "dide-btn-secondary", onClick: () => saveBrief('draft'), children: [_jsx(Save, { size: 13 }), "Save draft"] }), _jsxs("button", { className: "dide-btn", onClick: () => saveBrief('locked'), disabled: !brief.objective.trim() || !brief.acceptanceCriteria.some(line => line.trim()), children: [_jsx(Check, { size: 12 }), "Lock brief"] })] })] })), tab === 'code' && _jsx(CodePanel, { source: source, el: selectedElement, page: ready ? page : undefined, selector: selectedSelector ?? '', session: markup, refreshHTML: () => {
                                                                if (selectedElement && elementFor(selectedSelector, page) !== selectedElement)
                                                                    setSelectedSelector(cssSelectorFor(selectedElement));
                                                                refreshMarkup();
                                                            }, original: original, compare: setOriginal }), selectedElement && tab === 'board' && _jsxs("button", { className: "dide-idea-pick", disabled: !canExplore, onClick: () => {
                                                                setIncludeContext(true);
                                                                setExplore(true);
                                                                setInput('Find design references for ' + componentName(selectedElement) + ' and explain which details could improve this ' + selectedElement.localName + '.');
                                                                openChat();
                                                            }, children: [_jsx(Sparkles, { size: 15 }), _jsxs("span", { children: ["Find ideas for ", componentName(selectedElement)] })] }), tab === 'board' && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 13 }), _jsx("input", { "aria-label": "Search fixtures and libraries", className: "dide-input", value: boardQuery, onChange: (event) => { recordWorkspaceChange('Search sources', true); setBoardQuery(event.target.value); }, placeholder: "Search references and libraries" })] }), _jsx("div", { className: "dide-filter-row", children: ['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'].map((filter) => _jsxs("button", { className: "dide-filter", "aria-pressed": fixtureFilter === filter, "data-active": fixtureFilter === filter, onClick: () => { recordWorkspaceChange(`Filter ${filter}`); setFixtureFilter(filter); }, children: [_jsx(CategoryIcon, { name: filter }), filter] }, filter)) }), _jsx("section", { className: "dide-section", children: _jsxs("div", { className: "dide-board", children: [!visibleFixtures.length && _jsx("div", { className: "dide-empty", children: "No references match these filters." }), visibleFixtures.map((fixture) => _jsxs("article", { className: "dide-fixture", "data-kind": fixture.kind, children: [_jsx("button", { className: "dide-star", "data-active": favorites.includes(fixture.id), "aria-pressed": favorites.includes(fixture.id), onClick: () => { recordWorkspaceChange(`Toggle ${fixture.title}`); setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id]); }, "aria-label": `Use ${fixture.title} in the brief`, children: _jsx(Star, { size: 13, fill: favorites.includes(fixture.id) ? 'currentColor' : 'none' }) }), _jsxs("div", { className: "dide-kicker", children: [_jsx(CategoryIcon, { name: fixture.kind }), fixture.kind] }), _jsx("h3", { className: "dide-fixture-title", children: fixture.title }), _jsx("p", { className: "dide-fixture-use", children: fixture.use }), _jsxs("div", { className: "dide-fixture-foot", children: [_jsxs("button", { "aria-pressed": pins.includes(fixture.url), onClick: () => pin(fixture.url), children: [_jsx(Pin, { size: 13 }), pins.includes(fixture.url) ? 'Pinned' : 'Pin to chat'] }), _jsx("div", { className: "dide-tags", children: fixture.tags.slice(0, 2).map((tag) => _jsx("span", { className: "dide-tag", children: tag }, tag)) }), _jsx("a", { "aria-label": `Open ${fixture.title}`, href: fixture.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, fixture.id))] }) }), fixtureFilter === 'all' && _jsxs("section", { className: "dide-section", children: [_jsx("div", { className: "dide-section-head", children: _jsxs("div", { className: "dide-label", children: [_jsx(Code, { size: 14 }), "Libraries"] }) }), visibleLibraries.map((library) => _jsxs("article", { className: "dide-library-card", children: [_jsxs("div", { className: "dide-library-head", children: [_jsxs("span", { className: "dide-library-name", children: [_jsx(Code, { size: 14 }), library.name] }), _jsxs("span", { className: "dide-library-tier", children: ["tier ", library.tier] })] }), _jsx("p", { children: library.description }), _jsxs("div", { className: "dide-card-row", children: [_jsx("div", { className: "dide-tags", children: library.bestFor.slice(0, 2).map((use) => _jsx("span", { className: "dide-tag", children: use }, use)) }), referenceURL(library.url) && _jsxs("button", { "aria-pressed": pins.includes(library.url), onClick: () => pin(library.url), children: [_jsx(Pin, { size: 13 }), pins.includes(library.url) ? 'Pinned' : 'Pin'] }), _jsx("a", { href: library.url, target: "_blank", rel: "noreferrer", children: _jsx(ExternalLink, { size: 11 }) })] })] }, library.name))] })] })), tab === 'tokens' && (_jsxs(_Fragment, { children: [_jsx("div", { className: "dide-filter-row", children: tokenCategories.map((category) => _jsxs("button", { className: "dide-filter", "aria-pressed": tokenCategory === category, "data-active": tokenCategory === category, onClick: () => { recordWorkspaceChange(`Filter ${category} tokens`); setTokenCategory(category); }, children: [_jsx(CategoryIcon, { name: category }), category] }, category)) }), focusElement && variables.size > 0 && _jsxs("section", { className: "dide-section", children: [_jsx("h3", { children: "CSS references" }), [...variables].map(([key, props]) => _jsxs("div", { className: "dide-section-head", children: [_jsx("code", { children: key }), _jsx("span", { className: "dide-meta", children: [...props].join(', ') })] }, key))] }), focusElement && _jsx("p", { className: "dide-meta", children: visibleTokens.length ? 'Project tokens · referenced or matching values' : 'No matching project tokens in this category.' }), _jsx("section", { className: "dide-section", children: visibleTokens.map((token) => _jsxs("label", { className: "dide-token", children: [_jsxs("span", { className: "dide-token-name", children: [_jsx(CategoryIcon, { name: token.category }), token.name] }), _jsxs("span", { className: "dide-token-control", children: [token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && _jsx("input", { "aria-label": `${token.name} color`, type: "color", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) }), _jsx("input", { "aria-label": `${token.name} value`, className: "dide-input", value: token.value, onChange: (event) => updateToken(token.name, event.target.value) })] })] }, token.name)) }), _jsx("p", { className: "dide-meta", children: sandbox ? 'Token changes last until reload.' : 'Edits save to design-ide.config.json and update matching CSS variables.' })] }))] }) }, tab) })] }) }) }), _jsx(AnimatePresence, { children: notice && _jsx(motion.div, { role: "status", className: "dide-notice", initial: reduced ? false : { opacity: 0, y: -5 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: reduced ? FRAME_REDUCED : FRAME_FADE, children: notice }, notice) }), _jsxs("div", { className: "dide-bottom", "data-chat": trayVisible, "data-expanded": trayVisible && chatTrayExpanded, "data-busy": streaming, "data-phase": run?.phase, children: [_jsx(AnimatePresence, { initial: false, children: (trayVisible || showContext) && _jsxs(motion.div, { className: "dide-dock-stack", initial: { opacity: 0, y: 7, clipPath: 'inset(32% -24px 0 round 16px)' }, animate: { opacity: 1, y: 0, clipPath: 'inset(-32px -24px 0 round 16px)' }, exit: { opacity: 0, y: 5, clipPath: 'inset(18% -24px 0 round 16px)' }, transition: fade, children: [trayVisible && _jsxs("section", { className: "dide-chat-tray", "aria-label": "Conversation and artifacts", children: [_jsxs("div", { className: "dide-chat-tray-head", children: [_jsxs("button", { className: "dide-chat-tray-trigger", onClick: toggleChatTrayExpanded, "aria-expanded": chatTrayExpanded, children: [run ? activity : _jsxs(_Fragment, { children: [_jsx(MessageSquare, { size: 16 }), _jsx("span", { children: "Conversation" }), _jsx("small", { children: messages.length })] }), _jsx(ChevronUp, { size: 14 })] }), !streaming && run && _jsx("button", { "aria-label": "Dismiss result", onClick: () => setRun(undefined), children: _jsx(X, { size: 14 }) }), !streaming && !run && !!messages.length && _jsx("button", { "aria-label": "Clear chat history", title: "Clear chat history", onClick: () => {
                                                                    if (window.confirm('Permanently clear chat history for this project?'))
                                                                        client.send({ type: 'clear-session' });
                                                                }, children: _jsx(Trash2, { size: 14 }) })] }), liveReply && _jsx("div", { className: "dide-live-reply", "data-code": !!liveLine, "data-running": streaming, title: liveReply, children: liveReply.length > 90 ? '…' + liveReply.slice(-87) : liveReply }), chatTrayExpanded && _jsx("div", { className: "dide-tray-content", children: _jsxs("div", { className: "dide-chat-tray-log", onScroll: onLogScroll, "aria-live": "polite", children: [!messages.length && _jsx("div", { className: "dide-empty", children: agentAvailable ? "Pick an element or draw to add visual context." : "No agent connected. Start with --agent codex or --agent claude." }), messages.map(renderConversationMessage), renderWorking, _jsx("div", { ref: chatEndRef })] }) })] }), showContext && _jsxs("div", { className: "dide-dock-context", children: [selectedElement && includeContext && _jsxs("button", { className: "dide-component-chip", title: selectedSelector, onClick: () => selectComponent(null), "aria-label": "Clear component selection", children: [_jsx(MousePointer2, { size: 14 }), _jsx("span", { children: componentName(selectedElement) }), _jsx(X, { size: 12 })] }), includeContext && lastDrawingPath && _jsxs("button", { onClick: () => setLastDrawingPath(undefined), "aria-label": "Remove drawing", children: [_jsx(Pencil, { size: 13 }), "Drawing", _jsx(X, { size: 12 })] }), pins.map(url => _jsxs("button", { onClick: () => pin(url), title: url, "aria-label": 'Remove ' + url, children: [_jsx(Pin, { size: 13 }), _jsx("span", { children: DESIGN_FIXTURES.find(f => f.url === url)?.title || new URL(url).hostname }), _jsx(X, { size: 12 })] }, url)), chatTrayExpanded && _jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: includeContext, onChange: event => setIncludeContext(event.target.checked) }), "Page context"] })] })] }, chatTrayExpanded ? 'chat' : trayVisible ? 'activity' : 'context') }), _jsxs("div", { className: "dide-dock-row", "data-demo": !!sandbox, children: [_jsxs("div", { className: "dide-tools", role: "group", "aria-label": "Canvas mode", children: [_jsxs("button", { "aria-label": "Select components", "data-tip": "Select a component \u00B7 V", "aria-pressed": !browsing, "aria-keyshortcuts": "V", onClick: () => chooseMode(false), children: [_jsx(MousePointer2, { size: 18 }), _jsx("span", { children: "Select" })] }), _jsxs("button", { className: "dide-draw", onClick: startDrawing, disabled: !ready, "data-tip": "Annotate the page \u00B7 D", "aria-keyshortcuts": "D", "aria-label": "Draw on website", children: [_jsx(Pencil, { size: 18 }), _jsx("span", { children: "Draw" })] }), _jsxs("button", { "aria-label": "Browse website", "data-tip": "Use links and controls \u00B7 H", "aria-pressed": browsing, "aria-keyshortcuts": "H", onClick: () => chooseMode(true), children: [_jsx(Hand, { size: 18 }), _jsx("span", { children: "Browse" })] })] }), sandbox ? _jsxs(_Fragment, { children: [_jsx("span", { className: "dide-demo-tip", children: selectedElement ? 'HTML & CSS save here' : 'Select any element to edit' }), _jsx("button", { "aria-label": "Reset demo", title: "Reset this version", onClick: () => {
                                                        if (confirm('Reset HTML and CSS for this version only?')) {
                                                            if (demo && selectedVersion)
                                                                loadVersion(selectedVersion, true);
                                                            else
                                                                resetDemo?.();
                                                        }
                                                    }, children: _jsx(RotateCcw, { size: 16 }) }), _jsxs("a", { className: "dide-demo-repo", href: "https://github.com/Kevin-Liu-01/fieldwork#run-locally", target: "_blank", rel: "noreferrer", children: ["Run locally ", _jsx(ArrowUpRight, { size: 14 })] })] }) : _jsxs(_Fragment, { children: [_jsxs("form", { className: "dide-quick-command", onSubmit: event => {
                                                        event.preventDefault();
                                                        if (streaming || !input.trim())
                                                            return;
                                                        if (explore)
                                                            setChatTrayExpanded(true);
                                                        sendChat();
                                                    }, children: [_jsxs("div", { className: "dide-mode", onBlur: event => { if (!event.currentTarget.contains(event.relatedTarget))
                                                                setModeOpen(false); }, children: [_jsxs("button", { type: "button", ref: modeButton, "aria-label": 'Agent mode: ' + (explore ? 'Explore' : agentName[agentProvider]), "aria-expanded": modeOpen, disabled: !canExplore || streaming, onClick: () => setModeOpen(v => !v), children: [explore ? _jsx(Compass, { size: 17 }) : _jsx(AgentMark, { provider: agentProvider, size: 19 }), _jsx("span", { children: explore ? 'Explore' : agentName[agentProvider] }), canExplore && _jsx(ChevronDown, { size: 12 })] }), canExplore && modeOpen && _jsx("div", { role: "group", "aria-label": "Choose agent mode", className: "dide-mode-picker", children: [false, true].map(readOnly => _jsxs("button", { type: "button", "aria-pressed": explore === readOnly, onClick: () => {
                                                                            setExplore(readOnly);
                                                                            setModeOpen(false);
                                                                            promptRef.current?.focus();
                                                                        }, children: [readOnly ? _jsx(Compass, { size: 18 }) : _jsx(AgentMark, { provider: agentProvider, size: 18 }), _jsxs("span", { children: [readOnly ? 'Explore' : 'Edit with ' + agentName[agentProvider], _jsx("small", { children: readOnly ? 'Research only' : 'Change project files' })] }), explore === readOnly && _jsx(Check, { size: 15 })] }, String(readOnly))) })] }), _jsx("textarea", { ref: promptRef, value: input, rows: 1, onChange: event => setInput(event.target.value), onKeyDown: event => {
                                                                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                                                                    event.preventDefault();
                                                                    if (!streaming)
                                                                        event.currentTarget.form?.requestSubmit();
                                                                }
                                                            }, "aria-label": "Quick prompt", placeholder: streaming ? 'Draft a follow-up…' : explore ? 'Find a reference…' : 'Describe a change…' }), _jsx(Dictation, { disabled: streaming, value: input, update: setInput, notice: setNotice }), streaming ?
                                                            _jsx("button", { type: "button", className: "dide-stop", disabled: run?.phase === 'checking', "aria-label": "Stop implementation", title: "Stop implementation", onClick: stopRun, children: _jsx(Square, { fill: "currentColor", size: 12 }) }) :
                                                            _jsx("button", { type: "submit", className: "dide-btn", "aria-label": "Submit quick prompt", disabled: !ready || connection !== 'open' || !agentAvailable || !input.trim(), children: _jsx(ArrowUp, { size: 17 }) })] }), _jsxs("button", { className: "dide-chat-toggle", "aria-label": chatTrayExpanded ? 'Collapse chat' : 'Open chat', title: "Chat history", "aria-expanded": chatTrayExpanded, onClick: chatTrayExpanded ? toggleChatTrayExpanded : openChat, children: [_jsx(MessageSquare, { size: 18 }), _jsx("span", { children: "Chat" })] })] }), _jsxs("button", { className: "dide-peek", ref: previewButton, "aria-label": "Preview website", "aria-keyshortcuts": "P", "aria-describedby": "dide-preview-tip", onPointerEnter: event => { if (event.pointerType !== 'touch' && !event.buttons && !suppressPeek.current)
                                                setPeek(true); }, onPointerMove: event => { if (event.pointerType !== 'touch' && !event.buttons && !peek && (event.movementX || event.movementY))
                                                setPeek(true); }, onPointerLeave: () => { suppressPeek.current = false; setPeek(false); }, onClick: () => enterPreview(), children: [_jsx(Eye, { size: 18 }), _jsx("span", { children: "Preview" }), _jsxs("span", { id: "dide-preview-tip", role: "tooltip", children: ["Click to keep preview ", _jsx("kbd", { children: "P" })] })] })] })] })] }), !demo && replay?.recording && _jsx(RecordedReplay, { version: replay, base: daemonBase, close: () => setReplay(undefined) }), demo && replay && _jsx(RecordedReplay, { version: replay, base: "", close: closeReplay, edit: () => { setReplay(undefined); loadVersion(replay); } }), historyTarget !== undefined && _jsx("dialog", { ref: historyDialog, "data-design-ide": "history", className: "dide-history-dialog", "aria-label": "Version history", onCancel: () => setHistoryTarget(undefined), onKeyDown: e => e.stopPropagation(), onClick: e => { if (e.target === e.currentTarget)
                        setHistoryTarget(undefined); }, children: _jsxs("div", { className: "dide-timeline", children: [_jsxs("header", { children: [_jsx("h2", { children: "Version history" }), selectedElement && !demo && _jsx("button", { "aria-pressed": filterVersions, onClick: () => setFilterVersions(!filterVersions), children: "This element" }), _jsx("button", { "aria-label": "Close version history", onClick: () => setHistoryTarget(undefined), children: _jsx(X, { size: 16 }) })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-label", children: [_jsx(Camera, { size: 15 }), "New version"] }), _jsxs("div", { className: "dide-grid-2", children: [_jsx("input", { "aria-label": "Iteration name", className: "dide-input", value: captureName, onChange: (event) => { recordWorkspaceChange('Edit capture details', true); setCaptureName(event.target.value); }, placeholder: `Iteration ${versions.length + 1}` }), _jsx("input", { "aria-label": "Iteration note", className: "dide-input", value: captureNote, onChange: (event) => { recordWorkspaceChange('Edit capture details', true); setCaptureNote(event.target.value); }, placeholder: "What changed?" })] }), _jsxs("button", { className: "dide-btn", onClick: captureVersion, disabled: streaming || capturing || connection !== 'open', children: [capturing ? _jsx(Loader2, { className: "dide-loading", size: 12 }) : _jsx(Camera, { size: 12 }), capturing ? 'Capturing…' : sandbox ? 'Save editable copy for this session' : 'Capture screenshot + source + replay'] })] }), compareVersions.length === 2 && _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("div", { className: "dide-label", children: [_jsx(GitCompareArrows, { size: 15 }), "Comparison"] }), _jsx("button", { className: "dide-iconbtn", "aria-label": "Clear comparison", onClick: () => { recordWorkspaceChange('Clear comparison'); setCompare([]); }, children: _jsx(X, { size: 12 }) })] }), _jsx(Compare, { versions: compareVersions, base: daemonBase })] }), _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("div", { className: "dide-label", children: [_jsx(History, { size: 15 }), "Timeline"] }), _jsx("span", { className: "dide-meta", children: "choose two to compare" })] }), versions.length === 0 && _jsx("div", { className: "dide-empty", children: "No iterations yet. Capture before a meaningful design change." }), filterVersions && selectedElement && !versions.some(v => v.evidence?.selectedElement === selectedSelector) && _jsx("p", { className: "dide-meta", children: "No snapshots captured with this element selected." }), [...versions].reverse().filter(v => !(filterVersions && selectedElement) || v.evidence?.selectedElement === selectedSelector).map((version) => (_jsxs("article", { className: "dide-version", "data-current": version.id === historyTarget, "data-selected": compare.includes(version.id), children: [demo ? _jsx(DemoVersion, { version: version, index: versions.indexOf(version), active: version.id === selectedVersionId, onLoad: () => loadVersion(version) })
                                                : _jsx("img", { src: `${daemonBase}${version.screenshotPath}`, alt: "" }), _jsxs("div", { className: "dide-version-main", children: [demo?.steps[version.id] && _jsx(DemoSteps, { version: version, steps: demo.steps[version.id], expanded: version.id === (historyTarget || selectedVersionId) }), !demo && _jsxs("div", { children: [_jsxs("div", { className: "dide-card-row", children: [_jsx("span", { className: "dide-version-title", children: version.name }), _jsx("span", { className: "dide-badge", "data-status": version.status, children: version.status ?? 'draft' })] }), _jsxs("div", { className: "dide-meta", children: [new Date(version.timestamp).toLocaleString(), " ", version.audit ? `· ${version.audit.health}/100` : ''] }), version.note && _jsx("div", { className: "dide-copy", children: version.note }), version.evidence && _jsxs("div", { className: "dide-receipt", children: [_jsxs("span", { children: [_jsx(Brief, { size: 12 }), version.evidence.briefId ? 'brief' : 'no brief'] }), _jsxs("span", { children: [_jsx(MousePointer2, { size: 12 }), version.evidence.selectedElement ? 'DOM' : 'page'] }), _jsxs("span", { children: [_jsx(Pencil, { size: 12 }), version.evidence.drawingPath ? 'drawing' : 'visual'] }), _jsxs("span", { children: [_jsx(MessageSquare, { size: 12 }), version.evidence.messageCount, " msgs"] })] })] }), _jsxs("div", { className: "dide-version-actions", "data-demo": !!demo, children: [version.recording && _jsxs("button", { disabled: capturing, "aria-label": 'Replay ' + version.name, onClick: () => { setHistoryTarget(undefined); setReplay(version); }, children: [_jsx(Play, { size: 13 }), "Replay"] }), _jsxs("button", { className: "dide-btn-ghost", "aria-pressed": compare.includes(version.id), onClick: () => toggleCompare(version.id), children: [_jsx(GitCompareArrows, { size: 13 }), "Compare"] }), !sandbox && _jsxs("button", { className: "dide-btn-ghost", onClick: () => reviseVersion(version), children: [_jsx(Pencil, { size: 13 }), "Revise"] }), demo && _jsx("button", { disabled: capturing, className: "dide-btn", onClick: () => loadVersion(version), children: "Edit on canvas" }), !demo && _jsxs("details", { className: "dide-version-more", children: [_jsx("summary", { "aria-label": 'More actions for ' + version.name, children: _jsx(Ellipsis, { size: 17 }) }), _jsxs("div", { children: [_jsxs("button", { className: "dide-btn-ghost", onClick: () => changeVersionStatus(version, 'approved'), children: [_jsx(Check, { size: 10 }), "Approve"] }), !sandbox && _jsxs("button", { className: "dide-btn-ghost", onClick: () => client.send({ type: 'promote-version', id: version.id }), children: [_jsx(ArrowUp, { size: 13 }), "Promote"] }), _jsxs("button", { className: "dide-btn-ghost", onClick: () => changeVersionStatus(version, 'rejected'), children: [_jsx(Ban, { size: 10 }), "Reject"] }), version.workspaceCaptured && _jsxs("button", { className: "dide-btn-ghost", onClick: () => { if (window.confirm(`Restore captured files from ${version.name}? A rescue snapshot will be created first.`))
                                                                                    client.send({ type: 'restore-version', id: version.id, confirm: true }); }, children: [_jsx(RotateCcw, { size: 10 }), "Restore"] }), _jsxs("button", { className: "dide-btn-ghost", "aria-label": `Delete ${version.name}`, onClick: () => { if (window.confirm(`Delete ${version.name}?`))
                                                                                    client.send({ type: 'delete-version', id: version.id }); }, children: [_jsx(Trash2, { size: 13 }), "Delete"] })] })] }), demo && !demo.steps[version.id] && _jsx("button", { "aria-label": 'Delete ' + version.name, disabled: version.id === selectedVersionId, title: version.id === selectedVersionId ? 'Switch versions before deleting' : 'Delete copy', onClick: () => { if (confirm('Delete this session copy?'))
                                                                    client.send({ type: 'delete-version', id: version.id }); }, children: _jsx(Trash2, { size: 14 }) })] })] })] }, version.id)))] })] }) }), commandOpen && (_jsx("dialog", { ref: commandDialogRef, className: "dide-command-backdrop", "data-design-ide": "commands", "aria-label": "Fieldwork commands", onCancel: () => setCommandOpen(false), onMouseDown: (event) => { if (event.target === event.currentTarget)
                        setCommandOpen(false); }, children: _jsxs("div", { className: "dide-command", children: [_jsxs("div", { className: "dide-search", children: [_jsx(Search, { size: 14 }), _jsx("input", { "aria-label": "Search commands", autoFocus: true, className: "dide-input", value: commandQuery, onChange: event => { setCommandIndex(0); setCommandQuery(event.target.value); }, onKeyDown: event => {
                                            if (!visibleCommands.length)
                                                return;
                                            if (event.key === 'Enter') {
                                                event.preventDefault();
                                                visibleCommands[commandIndex]?.action();
                                                setCommandOpen(false);
                                            }
                                            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                                                event.preventDefault();
                                                const index = (commandIndex + (event.key === 'ArrowDown' ? 1 : -1) + visibleCommands.length) % visibleCommands.length;
                                                setCommandIndex(index);
                                                commandDialogRef.current?.querySelectorAll('.dide-command-item')[index]?.scrollIntoView({ block: 'nearest' });
                                            }
                                        }, placeholder: "Run a Fieldwork command\u2026" })] }), _jsxs("div", { className: "dide-command-list", children: [!visibleCommands.length && _jsx("div", { className: "dide-empty", children: "No matching tools" }), visibleCommands.map((command, index) => _jsxs("button", { "data-active": commandIndex === index, className: "dide-command-item", onClick: () => { command.action(); setCommandOpen(false); setCommandQuery(''); }, children: [_jsx(command.icon, { size: 15 }), _jsxs("span", { children: [_jsx("strong", { children: command.name }), _jsx("span", { children: command.detail })] })] }, command.name))] })] }) }))] }));
    }
    return _jsxs(_Fragment, { children: [stage, editor()] });
}
//# sourceMappingURL=DesignIDEPanel.js.map