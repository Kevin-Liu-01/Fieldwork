import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Ban,
  Camera,
  Check,
  CheckCircle,
  ChevronRight,
  Command,
  Compass,
  ExternalLink,
  History,
  Info,
  LayoutGrid,
  Loader2,
  MessageSquare,
  Monitor,
  MousePointer2,
  Palette,
  Pencil,
  Redo2,
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  Smartphone,
  Star,
  Tablet,
  Trash2,
  Undo2,
  X,
  Zap
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { COMPONENT_LIBRARIES, getComponentLibrariesFor } from '../componentLibrary-v2.js';
import { DESIGN_FIXTURES } from '../designFixtures.js';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import type { AgentProvider } from '../agentAdapter.js';
import type { ConversationArtifact, ConversationMessage, DesignBrief, VersionRecord } from '../protocol.js';
import type { DesignSystemConfig, DesignSystemEvaluationResult, UIElementAudit } from '../types.js';
import { OverlayClient, type ConnectionState } from './client.js';
import { CREAM_CSS } from './cream-theme.css.js';
import { ElementPicker } from './elementPicker.js';
import { FrameChassis } from './frame/FrameChassis.js';
import { VersionRail } from './frame/VersionRail.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { STUDIO_CSS } from './studio-theme.css.js';

interface DesignIDEPanelProps {
  designSystem: DesignSystemConfig;
  client: OverlayClient;
  port: number;
}

type Tab = 'overview' | 'brief' | 'inspect' | 'agent' | 'versions' | 'board' | 'tokens';
type Viewport = 'desktop' | 'tablet' | 'mobile';
type FixtureFilter = 'all' | 'workflow' | 'interface' | 'motion' | 'typography' | 'system' | 'favorites';

const DRAW_COLORS = ['#ef4f32', '#2364ff', '#171512', '#f3b61f', '#ffffff'];

const TAB_ITEMS: Array<[Tab, string, LucideIcon]> = [
  ['overview', 'Frame', Monitor],
  ['brief', 'Brief', Compass],
  ['inspect', 'Inspect', MousePointer2],
  ['agent', 'Thread', MessageSquare],
  ['versions', 'Evidence', History],
  ['board', 'Sources', LayoutGrid],
  ['tokens', 'Colors', SlidersHorizontal]
];

function scoreTone(score: number): 'good' | 'warn' | 'bad' {
  if (score >= 80) return 'good';
  if (score >= 55) return 'warn';
  return 'bad';
}

function tokenCssName(name: string): string {
  return `--${name.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}`;
}

function Dot({ ok }: { ok: boolean }) {
  return <span className="dide-dot" data-ok={ok} />;
}

function ArtifactGlyph({ kind }: { kind: ConversationArtifact['kind'] }) {
  const icons: Record<ConversationArtifact['kind'], LucideIcon> = {
    page: Monitor,
    dom: MousePointer2,
    audit: Zap,
    drawing: Pencil,
    brief: Compass,
    response: CheckCircle,
    error: AlertCircle
  };
  const Icon = icons[kind];
  return <Icon size={9} />;
}

interface WorkspaceSnapshot {
  tab: Tab;
  viewport: Viewport;
  panelWidth: number;
  sidebarOpen: boolean;
  chatTrayOpen: boolean;
  chatTrayExpanded: boolean;
  brief: DesignBrief;
  designSystem: DesignSystemConfig;
  tokenCategory: string;
  boardQuery: string;
  fixtureFilter: FixtureFilter;
  favorites: string[];
  compare: string[];
  captureName: string;
  captureNote: string;
  includeContext: boolean;
  input: string;
  drawColor: string;
  drawNote: string;
  selectedVersionId: string | null;
  versionStatuses: Record<string, VersionRecord['status']>;
}

interface WorkspaceCheckpoint {
  label: string;
  snapshot: WorkspaceSnapshot;
  timestamp: number;
}

interface DrawStroke {
  color: string;
  points: Array<{ x: number; y: number }>;
}

function cloneWorkspace(snapshot: WorkspaceSnapshot): WorkspaceSnapshot {
  return JSON.parse(JSON.stringify(snapshot)) as WorkspaceSnapshot;
}

export function DesignIDEPanel({ designSystem: initialDesignSystem, client, port }: DesignIDEPanelProps) {
  const [isOpen, setIsOpen] = useState(() => localStorage.getItem('design-ide:open') !== 'false');
  const [sidebarOpen, setSidebarOpen] = useState(() => localStorage.getItem('design-ide:sidebar-open') !== 'false');
  const [chatTrayOpen, setChatTrayOpen] = useState(() => localStorage.getItem('design-ide:chat-tray-open') !== 'false');
  const [chatTrayExpanded, setChatTrayExpanded] = useState(false);
  const [tab, setTab] = useState<Tab>('overview');
  const [connection, setConnection] = useState<ConnectionState>('connecting');
  const [agentAvailable, setAgentAvailable] = useState(false);
  const [agentProvider, setAgentProvider] = useState<AgentProvider>('none');
  const [projectName, setProjectName] = useState('project');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [panelWidth, setPanelWidth] = useState(() => Math.min(380, Math.max(300, Number(localStorage.getItem('design-ide:width') ?? 344))));
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');
  const commandDialogRef = useRef<HTMLDialogElement>(null);

  const [picking, setPicking] = useState(false);
  const [selectedSelector, setSelectedSelector] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [elementAudit, setElementAudit] = useState<UIElementAudit | null>(null);
  const [pageAudit, setPageAudit] = useState<DesignSystemEvaluationResult | null>(null);

  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [includeContext, setIncludeContext] = useState(true);
  const [versions, setVersions] = useState<VersionRecord[]>([]);
  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(null);
  const [compare, setCompare] = useState<string[]>([]);
  const [captureName, setCaptureName] = useState('');
  const [captureNote, setCaptureNote] = useState('');
  const [capturing, setCapturing] = useState(false);

  const [drawing, setDrawing] = useState(false);
  const [, setDrawRenderRevision] = useState(0);
  const [drawColor, setDrawColor] = useState(DRAW_COLORS[0]);
  const [drawNote, setDrawNote] = useState('');
  const [sendingDrawing, setSendingDrawing] = useState(false);
  const [lastDrawingPath, setLastDrawingPath] = useState<string | undefined>();

  const [brief, setBrief] = useState<DesignBrief>({
    id: `brief-${Date.now()}`,
    objective: '', audience: '', direction: '', tension: '', forbidden: '',
    acceptanceCriteria: [], fixtureIds: [], status: 'draft', updatedAt: Date.now()
  });

  const [designSystem, setDesignSystem] = useState(initialDesignSystem);
  const [tokenCategory, setTokenCategory] = useState<string>('all');
  const [boardQuery, setBoardQuery] = useState('');
  const [fixtureFilter, setFixtureFilter] = useState<FixtureFilter>('all');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('design-ide:favorites') ?? '[]'); } catch { return []; }
  });
  const [historyRevision, setHistoryRevision] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokingRef = useRef(false);
  const drawStrokesRef = useRef<DrawStroke[]>([]);
  const drawRedoRef = useRef<DrawStroke[]>([]);
  const activeStrokeRef = useRef<DrawStroke | null>(null);
  const undoStackRef = useRef<WorkspaceCheckpoint[]>([]);
  const redoStackRef = useRef<WorkspaceCheckpoint[]>([]);
  const workspaceRef = useRef<WorkspaceSnapshot | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const evaluator = useMemo(() => new DesignSystemEvaluator(designSystem), [designSystem]);
  const picker = useMemo(() => new ElementPicker(), []);
  const daemonBase = `http://127.0.0.1:${port}`;

  const workspaceSnapshot = useMemo<WorkspaceSnapshot>(() => ({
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

  const recordWorkspaceChange = useCallback((label: string, coalesce = false) => {
    const current = workspaceRef.current;
    if (!current) return;
    const timestamp = Date.now();
    const previous = undoStackRef.current[undoStackRef.current.length - 1];
    if (coalesce && previous?.label === label && timestamp - previous.timestamp < 700) return;
    undoStackRef.current.push({ label, snapshot: cloneWorkspace(current), timestamp });
    if (undoStackRef.current.length > 100) undoStackRef.current.shift();
    redoStackRef.current = [];
    setHistoryRevision((revision) => revision + 1);
  }, []);

  const restoreWorkspace = useCallback((snapshot: WorkspaceSnapshot) => {
    const current = workspaceRef.current;
    if (current) {
      Object.entries(snapshot.designSystem.tokens).forEach(([name, token]) => {
        if (current.designSystem.tokens[name]?.value === token.value) return;
        document.documentElement.style.setProperty(tokenCssName(name), token.value);
        client.send({ type: 'token-update', name, value: token.value });
      });
      if (JSON.stringify(current.brief) !== JSON.stringify(snapshot.brief)) {
        client.send({ type: 'brief-update', brief: snapshot.brief });
      }
    }
    setVersions((currentVersions) => currentVersions.map((version) => {
      const status = snapshot.versionStatuses[version.id];
      if (status === undefined || status === version.status) return version;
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
    if (!checkpoint || !current) return;
    redoStackRef.current.push({ label: checkpoint.label, snapshot: cloneWorkspace(current), timestamp: Date.now() });
    restoreWorkspace(checkpoint.snapshot);
    setHistoryRevision((revision) => revision + 1);
  }, [restoreWorkspace]);

  const redoWorkspace = useCallback(() => {
    const checkpoint = redoStackRef.current.pop();
    const current = workspaceRef.current;
    if (!checkpoint || !current) return;
    undoStackRef.current.push({ label: checkpoint.label, snapshot: cloneWorkspace(current), timestamp: Date.now() });
    restoreWorkspace(checkpoint.snapshot);
    setHistoryRevision((revision) => revision + 1);
  }, [restoreWorkspace]);

  const selectTab = useCallback((nextTab: Tab) => {
    if (workspaceRef.current?.tab === nextTab && sidebarOpen) return;
    const label = TAB_ITEMS.find(([value]) => value === nextTab)?.[1] ?? nextTab;
    recordWorkspaceChange(`Open ${label}`);
    setSidebarOpen(true);
    setTab(nextTab);
  }, [recordWorkspaceChange, sidebarOpen]);

  const redrawAnnotations = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.lineWidth = 3;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    drawStrokesRef.current.forEach((stroke) => {
      if (stroke.points.length === 0) return;
      context.strokeStyle = stroke.color;
      context.beginPath();
      context.moveTo(stroke.points[0].x, stroke.points[0].y);
      stroke.points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
      context.stroke();
    });
  }, []);

  const undoDrawing = useCallback(() => {
    const stroke = drawStrokesRef.current.pop();
    if (!stroke) return;
    drawRedoRef.current.push(stroke);
    redrawAnnotations();
    setHistoryRevision((revision) => revision + 1);
  }, [redrawAnnotations]);

  const redoDrawing = useCallback(() => {
    const stroke = drawRedoRef.current.pop();
    if (!stroke) return;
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
    if (!dialog) return;
    if (commandOpen && !dialog.open) dialog.showModal();
    if (!commandOpen && dialog.open) dialog.close();
  }, [commandOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const modified = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      if (modified && key === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (modified && (key === 'z' || key === 'y')) {
        if (drawing) {
          event.preventDefault();
          if (key === 'y' || event.shiftKey) redoDrawing();
          else undoDrawing();
          return;
        }
        const target = event.target as HTMLElement | null;
        const editing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
        if (!editing) {
          event.preventDefault();
          if (key === 'y' || event.shiftKey) redoWorkspace();
          else undoWorkspace();
        }
      }
      if (event.key === 'Escape') {
        setCommandOpen(false);
        if (drawing) closeDrawing();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeDrawing, drawing, redoDrawing, redoWorkspace, undoDrawing, undoWorkspace]);

  useEffect(() => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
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
    picker.start(
      ({ element, selector }) => {
        const audit = evaluator.auditElement(element, selector);
        setSelectedSelector(selector);
        setSelectedTag(element.tagName.toLowerCase());
        setElementAudit(audit);
        setPicking(false);
        setIsOpen(true);
        selectTab('inspect');
      },
      () => { setPicking(false); setIsOpen(true); }
    );
  }, [picker, evaluator, selectTab]);

  const runPageAudit = useCallback(() => {
    const result = evaluator.evaluateViewport();
    setPageAudit(result);
    client.send({ type: 'audit-report', url: window.location.href, result });
    selectTab('inspect');
  }, [client, evaluator, selectTab]);

  const sendChat = useCallback(() => {
    const content = input.trim();
    if (!content || streaming) return;
    const artifacts: ConversationArtifact[] = [];
    if (brief.objective || brief.direction || brief.acceptanceCriteria.length) artifacts.push({ kind: 'brief', label: `brief · ${brief.status}`, detail: brief.objective || undefined });
    if (includeContext) {
      if (selectedSelector) artifacts.push({ kind: 'dom', label: `DOM · ${selectedTag ?? 'selected'}`, detail: selectedSelector });
      else artifacts.push({ kind: 'page', label: 'live page', detail: window.location.href });
      if (pageAudit || elementAudit) artifacts.push({ kind: 'audit', label: pageAudit ? `audit · ${pageAudit.health}/100` : `element audit · ${elementAudit?.score}/100` });
      if (lastDrawingPath) artifacts.push({ kind: 'drawing', label: 'annotation', path: lastDrawingPath });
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
    } catch (error) {
      setCapturing(false);
      setMessages((current) => [...current, { id: `capture-error-${Date.now()}`, role: 'system', content: `Capture failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
    }
  }, [captureName, captureNote, client, lastDrawingPath, pageAudit, selectedSelector, selectTab, versions.length]);

  const saveBrief = useCallback((status: DesignBrief['status']) => {
    recordWorkspaceChange(status === 'locked' ? 'Lock brief' : 'Save brief');
    client.send({ type: 'brief-update', brief: { ...brief, fixtureIds: favorites, status, updatedAt: Date.now() } });
  }, [brief, client, favorites, recordWorkspaceChange]);

  const reviseVersion = useCallback((version: VersionRecord) => {
    setInput(`Revise ${version.name}: `);
    selectTab('agent');
  }, [selectTab]);

  const adjustSelected = useCallback((property: 'spacing' | 'color' | 'motion') => {
    if (!selectedSelector) return;
    setInput(`Adjust the ${property} of ${selectedSelector}. Preserve the locked brief, use existing project tokens, and explain the evidence you will verify.`);
    selectTab('agent');
  }, [selectedSelector, selectTab]);

  const finishDrawing = useCallback(async (sendToAgent: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSendingDrawing(true);
    try {
      const screenshot = await compositeWithAnnotations(canvas);
      client.send({ type: 'drawing-snapshot', screenshot, note: drawNote || undefined, sendToAgent, url: window.location.href });
      if (sendToAgent) {
        setStreaming(true);
        selectTab('agent');
      }
    } catch (error) {
      setSendingDrawing(false);
      setMessages((current) => [...current, { id: `drawing-error-${Date.now()}`, role: 'system', content: `Annotation failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
    }
    closeDrawing();
    setDrawNote('');
  }, [client, closeDrawing, drawNote, selectTab]);

  const updateToken = (name: string, value: string) => {
    const token = designSystem.tokens[name];
    if (!token) return;
    recordWorkspaceChange(`Edit ${name}`, true);
    setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [name]: { ...token, value } } }));
    document.documentElement.style.setProperty(tokenCssName(name), value);
    client.send({ type: 'token-update', name, value });
  };

  const updateBriefDraft = (patch: Partial<DesignBrief>) => {
    recordWorkspaceChange('Edit brief', true);
    setBrief((current) => ({ ...current, ...patch, status: 'draft' }));
  };

  const changeViewport = (nextViewport: Viewport) => {
    if (viewport === nextViewport) return;
    recordWorkspaceChange(`Preview ${nextViewport}`);
    setViewport(nextViewport);
  };

  const changeVersionStatus = (version: VersionRecord, status: NonNullable<VersionRecord['status']>) => {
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
      if (!open) setChatTrayExpanded(false);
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
  const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean) as VersionRecord[];
  const latestVersion = versions[versions.length - 1];
  const selectedVersion = versions.find((version) => version.id === selectedVersionId) ?? latestVersion;
  const conversationPeek = messages.slice(-2);
  const trayMessages = messages.slice(-4);
  const messageArtifacts = (message: ConversationMessage): ConversationArtifact[] => {
    if (message.artifacts?.length) return message.artifacts;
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
  const renderConversationMessage = (message: ConversationMessage, compact = false) => {
    const artifacts = messageArtifacts(message);
    return (
      <article key={message.id} className="dide-thread-message" data-role={message.role} data-compact={compact}>
        <header><span>{message.role === 'assistant' ? agentProvider : message.role}</span><time>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time></header>
        <p>{message.content}</p>
        {artifacts.length > 0 && <div className="dide-message-artifacts" aria-label="Message artifacts">{artifacts.map((artifact, index) => <span key={`${artifact.kind}-${artifact.label}-${index}`} data-kind={artifact.kind} title={artifact.detail}><ArtifactGlyph kind={artifact.kind} /><strong>{artifact.label}</strong>{artifact.detail && <small>{artifact.detail}</small>}</span>)}</div>}
      </article>
    );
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

  const renderViolations = (violations: UIElementAudit['violations']) => (
    <div>
      {violations.length === 0 && <div className="dide-card"><CheckCircle size={13} /> Clean. No violations in this pass.</div>}
      {violations.map((violation, index) => (
        <div key={`${violation.type}-${index}`} className="dide-card dide-violation" data-severity={violation.severity}>
          <div className="dide-violation-kind">
            {violation.severity === 'error' ? <AlertCircle size={11} /> : violation.severity === 'warning' ? <AlertTriangle size={11} /> : <Info size={11} />}
            {violation.type} · {violation.severity}
          </div>
          <div>{violation.message}</div>
          {violation.suggestion && <div className="dide-violation-suggestion">{violation.suggestion}</div>}
        </div>
      ))}
    </div>
  );

  if (drawing) {
    return (
      <div data-design-ide="draw">
        <canvas
          ref={canvasRef}
          data-design-ide="canvas"
          style={{ display: 'none' }}
        />
        <svg
          data-design-ide="drawing-surface"
          aria-label="Annotation drawing surface"
          style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={(event) => {
            const context = canvasRef.current?.getContext('2d');
            if (!context) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            strokingRef.current = true;
            const stroke: DrawStroke = { color: drawColor, points: [{ x: event.clientX, y: event.clientY }] };
            activeStrokeRef.current = stroke;
            drawRedoRef.current = [];
            context.strokeStyle = drawColor;
            context.beginPath();
            context.moveTo(event.clientX, event.clientY);
            setDrawRenderRevision((revision) => revision + 1);
          }}
          onPointerMove={(event) => {
            if (!strokingRef.current) return;
            const context = canvasRef.current?.getContext('2d');
            if (!context) return;
            activeStrokeRef.current?.points.push({ x: event.clientX, y: event.clientY });
            context.lineTo(event.clientX, event.clientY);
            context.stroke();
            setDrawRenderRevision((revision) => revision + 1);
          }}
          onPointerUp={(event) => {
            strokingRef.current = false;
            if (activeStrokeRef.current) drawStrokesRef.current.push(activeStrokeRef.current);
            activeStrokeRef.current = null;
            event.currentTarget.releasePointerCapture(event.pointerId);
            setHistoryRevision((revision) => revision + 1);
          }}
          onPointerCancel={() => {
            strokingRef.current = false;
            if (activeStrokeRef.current) drawStrokesRef.current.push(activeStrokeRef.current);
            activeStrokeRef.current = null;
            setHistoryRevision((revision) => revision + 1);
          }}
        >
          {[...drawStrokesRef.current, ...(activeStrokeRef.current ? [activeStrokeRef.current] : [])].map((stroke, index) => (
            <polyline
              key={`${index}-${stroke.points.length}`}
              points={stroke.points.map((point) => `${point.x},${point.y}`).join(' ')}
              fill="none"
              stroke={stroke.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>
        <div className="dide-draw-toolbar" data-design-ide="draw-toolbar">
          <button className="dide-btn-ghost" disabled={drawStrokesRef.current.length === 0} onClick={undoDrawing} aria-label="Undo drawing stroke" title="Undo stroke (⌘Z)"><Undo2 size={13} /></button>
          <button className="dide-btn-ghost" disabled={drawRedoRef.current.length === 0} onClick={redoDrawing} aria-label="Redo drawing stroke" title="Redo stroke (⌘⇧Z / Ctrl+Y)"><Redo2 size={13} /></button>
          {DRAW_COLORS.map((color) => <button key={color} className="dide-swatch" data-selected={drawColor === color} style={{ background: color }} onClick={() => setDrawColor(color)} aria-label={`Draw with ${color}`} />)}
          <input aria-label="Annotation note" className="dide-input" value={drawNote} onChange={(event) => setDrawNote(event.target.value)} placeholder="Describe the intended change" />
          <button className="dide-btn" disabled={sendingDrawing} onClick={() => finishDrawing(true)}>{sendingDrawing ? <Loader2 size={13} /> : <Send size={13} />} Send</button>
          <button className="dide-btn-ghost" onClick={() => finishDrawing(false)}>Save</button>
          <button className="dide-btn-ghost" onClick={closeDrawing} aria-label="Cancel annotation"><X size={13} /></button>
        </div>
      </div>
    );
  }

  if (picking) return null;

  if (!isOpen) {
    return <button data-design-ide="handle" className="dide-handle" onClick={() => setIsOpen(true)} title="Open Design IDE">DESIGN / IDE</button>;
  }

  return (
    <>
      <aside data-design-ide="root" className="dide-rail" data-sidebar-open={sidebarOpen} data-chat-open={chatTrayOpen} aria-label="Design IDE">
        <FrameChassis
          sidebarOpen={sidebarOpen}
          sidebarWidth={panelWidth}
          chatOpen={chatTrayOpen}
          chatExpanded={chatTrayExpanded}
        />
        {sidebarOpen && <div
          className="dide-resize"
          role="separator"
          aria-label="Resize Design IDE panel"
          aria-orientation="vertical"
          aria-valuemin={300}
          aria-valuemax={380}
          aria-valuenow={panelWidth}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') recordWorkspaceChange('Resize context rail', true);
            if (event.key === 'ArrowLeft') setPanelWidth((width) => Math.min(380, width + 16));
            if (event.key === 'ArrowRight') setPanelWidth((width) => Math.max(300, width - 16));
          }}
          onPointerDown={(event) => {
            recordWorkspaceChange('Resize context rail');
            const startX = event.clientX;
            const startWidth = panelWidth;
            const onMove = (moveEvent: PointerEvent) => setPanelWidth(Math.min(380, Math.max(300, startWidth + startX - moveEvent.clientX)));
            const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
          }}
        />}
        <header className="dide-header">
          <div className="dide-brand">
            <div className="dide-mark">D/</div>
            <div className="dide-brand-copy">
              <div className="dide-wordmark">Design IDE</div>
              <div className="dide-project">{projectName} · {designSystem.name}</div>
            </div>
          </div>
          <div className="dide-frame-title"><span>Website</span><strong>live frame</strong></div>
            <div className="dide-status-cluster">
              <div className="dide-status-pill" title={`Daemon ${connection}`}><Dot ok={connection === 'open'} />{connection === 'open' ? 'live' : connection}</div>
            <button className="dide-feedback" onClick={() => selectTab('agent')}><MessageSquare size={12} />Feedback</button>
            <button className="dide-iconbtn" disabled={!canUndo} onClick={undoWorkspace} aria-label={`Undo${nextUndoLabel ? ` ${nextUndoLabel}` : ''}`} title={nextUndoLabel ? `Undo ${nextUndoLabel} (⌘Z)` : 'Nothing to undo'}><Undo2 size={14} /></button>
            <button className="dide-iconbtn" disabled={!canRedo} onClick={redoWorkspace} aria-label={`Redo${nextRedoLabel ? ` ${nextRedoLabel}` : ''}`} title={nextRedoLabel ? `Redo ${nextRedoLabel} (⌘⇧Z / Ctrl+Y)` : 'Nothing to redo'}><Redo2 size={14} /></button>
            <button className="dide-iconbtn" onClick={() => setCommandOpen(true)} aria-label="Open commands" title="Commands (⌘K)"><Command size={14} /></button>
            <button className="dide-iconbtn dide-sidebar-toggle" data-open={sidebarOpen} onClick={toggleSidebar} aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'} aria-pressed={sidebarOpen} title={sidebarOpen ? 'Hide connected sidebar' : 'Show connected sidebar'}><ChevronRight size={15} /></button>
          </div>
        </header>

        <VersionRail
          versions={versions}
          selectedId={selectedVersion?.id}
          daemonBase={daemonBase}
          onSelect={(version) => {
            if (version.id === selectedVersionId) return;
            recordWorkspaceChange(`Select ${version.name}`);
            setSelectedVersionId(version.id);
          }}
          onOpenEvidence={(version) => {
            if (version.id !== selectedVersionId) {
              recordWorkspaceChange(`Open evidence for ${version.name}`);
              setSelectedVersionId(version.id);
            }
            selectTab('versions');
          }}
          onCompare={(version) => {
            recordWorkspaceChange(`Compare ${version.name}`);
            setCompare((current) => current.includes(version.id)
              ? current.filter((id) => id !== version.id)
              : [...current.slice(-1), version.id]);
          }}
          onRevise={reviseVersion}
        />

        {sidebarOpen && <section className="dide-context-panel" aria-label="Design context rail">
          <div className="dide-context-head">
            <div><span>Context rail</span><strong>{TAB_ITEMS.find(([value]) => value === tab)?.[1]}</strong></div>
            <nav className="dide-view-switcher" aria-label="Context views">
              {([['overview', 'Frame'], ['brief', 'Brief'], ['versions', 'Evidence'], ['board', 'Sources']] as Array<[Tab, string]>).map(([value, label]) => (
                <button key={value} aria-pressed={tab === value} data-active={tab === value} onClick={() => selectTab(value)}>{label}</button>
              ))}
            </nav>
          </div>

          <main className="dide-body" aria-label={`${TAB_ITEMS.find(([value]) => value === tab)?.[1]} workspace`}>
          <div key={tab} className="dide-view" data-view={tab}>
          {tab === 'overview' && (
            <>
              <section className="dide-section dide-frame-overview">
                <div className="dide-kicker">Current website</div>
                <h2 className="dide-title">{projectName}</h2>
                <p className="dide-copy">The page stays primary. Design context, feedback, and proof live at its edge.</p>
                <div className="dide-viewport-switch" aria-label="Preview width">
                  {([['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]] as const).map(([value, Icon]) => <button key={value} aria-label={`${value} preview`} aria-pressed={viewport === value} data-active={viewport === value} onClick={() => changeViewport(value)} title={`${value} preview`}><Icon size={13} /><span>{value}</span></button>)}
                </div>
              </section>

              <section className="dide-section dide-thread-peek">
                <div className="dide-section-head"><div className="dide-label">Last conversation</div><button className="dide-text-link" onClick={() => selectTab('agent')}>Full thread</button></div>
                <div className="dide-peek-log">
                  {conversationPeek.length === 0 && <div className="dide-empty">No feedback yet. Start from the dock.</div>}
                  {conversationPeek.map((message) => <div key={message.id} className="dide-peek-message" data-role={message.role}><span>{message.role === 'assistant' ? agentProvider : message.role}</span><p>{message.content}</p></div>)}
                </div>
              </section>

              <section className="dide-section dide-context-ledger">
                <div className="dide-section-head"><div className="dide-label">Context before impact</div><button className="dide-text-link" onClick={runPageAudit}>Run audit</button></div>
                <div className="dide-ledger-row"><span>Brief</span><strong>{brief.status}</strong></div>
                <div className="dide-ledger-row"><span>Selected DOM</span><strong>{selectedSelector ? selectedTag : 'page'}</strong></div>
                <div className="dide-ledger-row"><span>Page health</span><strong>{pageAudit?.health ?? 'not audited'}</strong></div>
                <div className="dide-ledger-row"><span>Agent</span><strong>{agentAvailable ? `${agentProvider} ready` : 'not configured'}</strong></div>
              </section>

              <section className="dide-section dide-capture-peek">
                <div className="dide-section-head"><div className="dide-label">Selection picture</div><button className="dide-text-link" onClick={() => selectTab('versions')}>{versions.length} versions</button></div>
                {selectedVersion ? (
                  <button className="dide-latest-capture" onClick={() => selectTab('versions')}>
                    <img src={`${daemonBase}${selectedVersion.screenshotPath}`} alt={`Open ${selectedVersion.name}`} />
                    <span><strong>{selectedVersion.name}</strong><small>{selectedVersion.status ?? 'draft'} · {selectedVersion.audit ? `${selectedVersion.audit.health}/100` : 'visual proof'}</small></span>
                  </button>
                ) : (
                  <button className="dide-empty-capture" onClick={captureVersion}><Camera size={18} /><span>Capture the first visual receipt</span></button>
                )}
              </section>

              <section className="dide-section">
                <div className="dide-frame-note">
                  <strong>{connection === 'open' ? 'Frame connected' : 'Connecting frame'}</strong>
                  <span>⌘K opens every capability without crowding the canvas.</span>
                </div>
              </section>
            </>
          )}

          {tab === 'brief' && (
            <>
              <section className="dide-section dide-brief-hero">
                <div className="dide-kicker">Vision constructor · {brief.status}</div>
                <h2 className="dide-title">Name the taste before the agent writes code.</h2>
                <p className="dide-copy">The locked brief travels with every agent request and version receipt.</p>
              </section>
              <section className="dide-section dide-form-stack">
                <label className="dide-field"><span>Objective</span><textarea className="dide-textarea" value={brief.objective} onChange={(event) => updateBriefDraft({ objective: event.target.value })} placeholder="What must this interface enable?" /></label>
                <label className="dide-field"><span>Audience</span><input className="dide-input" value={brief.audience} onChange={(event) => updateBriefDraft({ audience: event.target.value })} placeholder="Who is making which decision?" /></label>
                <label className="dide-field"><span>Art direction</span><textarea className="dide-textarea" value={brief.direction} onChange={(event) => updateBriefDraft({ direction: event.target.value })} placeholder="Describe the visual system, not a mood-board adjective." /></label>
                <label className="dide-field"><span>Product tension</span><input className="dide-input" value={brief.tension} onChange={(event) => updateBriefDraft({ tension: event.target.value })} placeholder="Dense yet calm; technical yet warm…" /></label>
                <label className="dide-field"><span>Forbidden clichés</span><textarea className="dide-textarea" value={brief.forbidden} onChange={(event) => updateBriefDraft({ forbidden: event.target.value })} placeholder="Generic gradients, floating cards, decorative copy…" /></label>
                <label className="dide-field"><span>Acceptance criteria · one per line</span><textarea className="dide-textarea" value={brief.acceptanceCriteria.join('\n')} onChange={(event) => updateBriefDraft({ acceptanceCriteria: event.target.value.split('\n').map((line) => line.trim()).filter(Boolean) })} placeholder={'Keyboard-complete workflow\nNo horizontal overflow at 390px\nEvidence attached to every iteration'} /></label>
              </section>
              <section className="dide-section">
                <div className="dide-section-head"><div className="dide-label">Reference fixtures</div><button className="dide-btn-ghost" onClick={() => selectTab('board')}>Choose in board</button></div>
                <div className="dide-evidence-strip"><span>{favorites.length}</span><p>favorited fixtures will be attached when this brief is saved</p></div>
              </section>
              <section className="dide-section dide-btn-row">
                <button className="dide-btn-secondary" onClick={() => saveBrief('draft')}>Save draft</button>
                <button className="dide-btn" onClick={() => saveBrief('locked')} disabled={!brief.objective.trim() || brief.acceptanceCriteria.length === 0}><Check size={12} />Lock brief</button>
              </section>
            </>
          )}

          {tab === 'inspect' && (
            <>
              <section className="dide-section">
                <div className="dide-btn-row"><button className="dide-btn" onClick={startPicking}><MousePointer2 size={12} />Select element</button><button className="dide-btn-secondary" onClick={runPageAudit}><Zap size={12} />Audit page</button></div>
              </section>
              {elementAudit && (
                <section className="dide-section">
                  <div className="dide-section-head"><div className="dide-label">Selected DOM</div><span className="dide-badge">{selectedTag}</span></div>
                  <div className="dide-selector">{selectedSelector}</div>
                  <div className="dide-property-strip" aria-label="Adjust selected element">
                    {(['spacing', 'color', 'motion'] as const).map((property) => <button key={property} className="dide-filter" onClick={() => adjustSelected(property)}>{property}</button>)}
                  </div>
                  <div className="dide-grid-2"><div className="dide-metric"><div className="dide-metric-value" data-tone={scoreTone(elementAudit.score)}>{elementAudit.score}</div><div className="dide-metric-label">element score</div></div><div className="dide-metric"><div className="dide-metric-value">{elementAudit.violations.length}</div><div className="dide-metric-label">findings</div></div></div>
                  <div>{renderViolations(elementAudit.violations)}</div>
                </section>
              )}
              {recommendedLibraries.length > 0 && (
                <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Routed sources</div><button className="dide-iconbtn" onClick={() => selectTab('board')}><ExternalLink size={12} /></button></div>{recommendedLibraries.slice(0, 3).map((library) => <div className="dide-library-card" key={library.name}><div className="dide-library-head"><span className="dide-library-name">{library.name}</span><span className="dide-library-tier">tier {library.tier}</span></div><p>{library.description}</p></div>)}</section>
              )}
              {pageAudit && (
                <section className="dide-section">
                  <div className="dide-label">Page system</div>
                  <div className="dide-grid-2"><div className="dide-metric"><div className="dide-metric-value" data-tone={scoreTone(pageAudit.health)}>{pageAudit.health}</div><div className="dide-metric-label">health</div></div><div className="dide-metric"><div className="dide-metric-value">{pageAudit.tokenCoverage}%</div><div className="dide-metric-label">token coverage</div></div></div>
                  {renderViolations(pageAudit.violations.slice(0, 12))}
                </section>
              )}
              {!elementAudit && !pageAudit && <div className="dide-empty">Select an element or audit the page.<br />Findings stay attached to the exact visual context.</div>}
            </>
          )}

          {tab === 'agent' && (
            <section className="dide-chat">
              <div className="dide-section-head"><div className="dide-label">Persistent thread · {agentProvider}</div>{messages.length > 0 && <button className="dide-iconbtn" aria-label="Clear conversation" onClick={() => { if (window.confirm('Clear this Design IDE conversation?')) client.send({ type: 'clear-session' }); }} title="Clear conversation"><Trash2 size={12} /></button>}</div>
              <div className="dide-chat-log" aria-live="polite" aria-busy={streaming}>
                {messages.length === 0 && <div className="dide-empty">{agentAvailable ? 'Describe the outcome. The current DOM and audit can travel with your prompt.' : `Start the daemon with --agent codex or --agent claude.`}</div>}
                {messages.map((message) => renderConversationMessage(message))}
                {streaming && <div className="dide-thinking">{agentProvider} is working</div>}
                <div ref={chatEndRef} />
              </div>
              <div className="dide-composer">
                <div className="dide-context-line"><label><input type="checkbox" checked={includeContext} onChange={(event) => { recordWorkspaceChange('Toggle visual context'); setIncludeContext(event.target.checked); }} /> include live visual context</label><span>{selectedSelector ? 'DOM selected' : pageAudit ? 'page audit attached' : 'page only'}</span></div>
                <div className="dide-composer-row"><textarea aria-label="Message coding agent" className="dide-textarea" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) sendChat(); }} placeholder={agentAvailable ? 'Describe the intended visual outcome…' : 'Agent unavailable'} disabled={!agentAvailable} />{streaming ? <button aria-label="Stop agent" className="dide-btn-ghost" onClick={() => { client.send({ type: 'abort-agent' }); setStreaming(false); }}><X size={14} /></button> : <button aria-label="Send to agent" className="dide-btn" onClick={sendChat} disabled={!agentAvailable || !input.trim()}><Send size={14} /></button>}</div>
                <div className="dide-meta">⌘↵ send · every response persists under .design-ide</div>
              </div>
            </section>
          )}

          {tab === 'versions' && (
            <>
              <section className="dide-section">
                <div className="dide-label">Capture iteration</div>
                <div className="dide-grid-2"><input aria-label="Iteration name" className="dide-input" value={captureName} onChange={(event) => { recordWorkspaceChange('Edit capture details', true); setCaptureName(event.target.value); }} placeholder={`Iteration ${versions.length + 1}`} /><input aria-label="Iteration note" className="dide-input" value={captureNote} onChange={(event) => { recordWorkspaceChange('Edit capture details', true); setCaptureNote(event.target.value); }} placeholder="What changed?" /></div>
                <button className="dide-btn" onClick={captureVersion} disabled={capturing}>{capturing ? <Loader2 size={12} /> : <Camera size={12} />}{capturing ? 'Capturing…' : 'Capture screenshot + source'}</button>
              </section>
              {compareVersions.length === 2 && <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Comparison</div><button className="dide-iconbtn" onClick={() => { recordWorkspaceChange('Clear comparison'); setCompare([]); }}><X size={12} /></button></div><div className="dide-compare">{compareVersions.map((version) => <div key={version.id}><img src={`${daemonBase}${version.screenshotPath}`} alt={version.name} /><div className="dide-meta">{version.name}</div></div>)}</div></section>}
              <section className="dide-section">
                <div className="dide-section-head"><div className="dide-label">Timeline</div><span className="dide-meta">choose two to compare</span></div>
                {versions.length === 0 && <div className="dide-empty">No iterations yet. Capture before a meaningful design change.</div>}
                {[...versions].reverse().map((version) => (
                  <article key={version.id} className="dide-version" data-selected={compare.includes(version.id)}>
                    <img src={`${daemonBase}${version.screenshotPath}`} alt="" />
                    <div className="dide-version-main">
                      <div>
                        <div className="dide-card-row"><span className="dide-version-title">{version.name}</span><span className="dide-badge" data-status={version.status}>{version.status ?? 'draft'}</span></div>
                        <div className="dide-meta">{new Date(version.timestamp).toLocaleString()} {version.audit ? `· ${version.audit.health}/100` : ''}</div>
                        {version.note && <div className="dide-copy">{version.note}</div>}
                        {version.evidence && <div className="dide-receipt"><span>{version.evidence.briefId ? 'brief' : 'no brief'}</span><span>{version.evidence.selectedElement ? 'DOM' : 'page'}</span><span>{version.evidence.drawingPath ? 'drawing' : 'visual'}</span><span>{version.evidence.messageCount} msgs</span></div>}
                      </div>
                      <div className="dide-version-actions">
                        <button className="dide-btn-ghost" aria-pressed={compare.includes(version.id)} onClick={() => { recordWorkspaceChange(`Compare ${version.name}`); setCompare((current) => current.includes(version.id) ? current.filter((id) => id !== version.id) : [...current.slice(-1), version.id]); }}>Compare</button>
                        <button className="dide-btn-ghost" onClick={() => reviseVersion(version)}>Revise</button>
                        <button className="dide-btn-ghost" onClick={() => changeVersionStatus(version, 'approved')}><Check size={10} />Approve</button>
                        <button className="dide-btn-ghost" onClick={() => client.send({ type: 'promote-version', id: version.id })}>Promote</button>
                        <button className="dide-btn-ghost" onClick={() => changeVersionStatus(version, 'rejected')}><Ban size={10} />Reject</button>
                        {version.workspaceCaptured && <button className="dide-btn-ghost" onClick={() => { if (window.confirm(`Restore captured files from ${version.name}? A rescue snapshot will be created first.`)) client.send({ type: 'restore-version', id: version.id, confirm: true }); }}><RotateCcw size={10} />Restore</button>}
                        <button className="dide-btn-ghost" aria-label={`Delete ${version.name}`} onClick={() => { if (window.confirm(`Delete ${version.name}?`)) client.send({ type: 'delete-version', id: version.id }); }}><Trash2 size={10} /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            </>
          )}

          {tab === 'board' && (
            <>
              <section className="dide-section">
                <div className="dide-kicker">First-class references</div><h2 className="dide-title">Design Board</h2><p className="dide-copy">These references define behavior or quality. They are not a passive bookmark shelf.</p>
              </section>
              <div className="dide-search"><Search size={13} /><input aria-label="Search fixtures and libraries" className="dide-input" value={boardQuery} onChange={(event) => { recordWorkspaceChange('Search sources', true); setBoardQuery(event.target.value); }} placeholder="Search fixtures and libraries" /></div>
              <div className="dide-filter-row">{(['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'] as FixtureFilter[]).map((filter) => <button key={filter} className="dide-filter" aria-pressed={fixtureFilter === filter} data-active={fixtureFilter === filter} onClick={() => { recordWorkspaceChange(`Filter ${filter}`); setFixtureFilter(filter); }}>{filter}</button>)}</div>
              <section className="dide-section"><div className="dide-board">{visibleFixtures.map((fixture) => <article className="dide-fixture" data-kind={fixture.kind} key={fixture.id}><button className="dide-star" data-active={favorites.includes(fixture.id)} aria-pressed={favorites.includes(fixture.id)} onClick={() => { recordWorkspaceChange(`Toggle ${fixture.title}`); setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id]); }} aria-label={`Use ${fixture.title} in the brief`}><Star size={13} fill={favorites.includes(fixture.id) ? 'currentColor' : 'none'} /></button><div className="dide-kicker">{fixture.kind}</div><h3 className="dide-fixture-title">{fixture.title}</h3><p className="dide-fixture-use">{fixture.use}</p><div className="dide-fixture-foot"><div className="dide-tags">{fixture.tags.slice(0, 2).map((tag) => <span className="dide-tag" key={tag}>{tag}</span>)}</div><a aria-label={`Open ${fixture.title}`} href={fixture.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></article>)}</div></section>
              <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Component routes</div><span className="dide-meta">one source per family</span></div>{visibleLibraries.map((library) => <article className="dide-library-card" key={library.name}><div className="dide-library-head"><span className="dide-library-name">{library.name}</span><span className="dide-library-tier">tier {library.tier}</span></div><p>{library.description}</p><div className="dide-card-row"><div className="dide-tags">{library.bestFor.slice(0, 2).map((use) => <span className="dide-tag" key={use}>{use}</span>)}</div><a href={library.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></article>)}</section>
            </>
          )}

          {tab === 'tokens' && (
            <>
              <section className="dide-section"><div className="dide-kicker">Constraints over context</div><h2 className="dide-title">Live tokens</h2><p className="dide-copy">Changes preview as CSS variables and persist to design-ide.config.json for agent-readable writeback.</p></section>
              <div className="dide-filter-row">{tokenCategories.map((category) => <button key={category} className="dide-filter" aria-pressed={tokenCategory === category} data-active={tokenCategory === category} onClick={() => { recordWorkspaceChange(`Filter ${category} tokens`); setTokenCategory(category); }}>{category}</button>)}</div>
              <section className="dide-section">{visibleTokens.map((token) => <label className="dide-token" key={token.name}><span className="dide-token-name">{token.name}</span><span className="dide-token-control">{token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && <input aria-label={`${token.name} color`} type="color" value={token.value} onChange={(event) => updateToken(token.name, event.target.value)} />}<input aria-label={`${token.name} value`} className="dide-input" value={token.value} onChange={(event) => updateToken(token.name, event.target.value)} /></span></label>)}</section>
              <section className="dide-section"><div className="dide-card" data-tone="signal"><strong>Writeback contract</strong><p className="dide-copy">The daemon owns persistence. Your coding agent should promote stable values into the project’s real DESIGN.md or token compiler after approval.</p></div></section>
            </>
          )}
          </div>
          </main>
        </section>}

        {chatTrayOpen && <section className="dide-chat-tray" data-expanded={chatTrayExpanded} aria-label="Conversation and artifacts">
          <div className="dide-chat-tray-head">
            <button className="dide-chat-tray-trigger" onClick={toggleChatTrayExpanded} aria-expanded={chatTrayExpanded}>
              <MessageSquare size={11} /><span>Thread · {messages.length}</span><ChevronRight size={11} />
            </button>
            <div>{chatTrayExpanded && <button onClick={() => selectTab('agent')}>Full thread</button>}<button onClick={toggleChatTray} aria-label="Hide conversation tray"><X size={11} /></button></div>
          </div>
          {chatTrayExpanded && <div className="dide-chat-tray-log" aria-live="polite">
              {trayMessages.length === 0 && <div className="dide-empty">No messages yet. Open Chat to start the thread.</div>}
              {trayMessages.map((message) => renderConversationMessage(message, true))}
              {streaming && <div className="dide-thinking">{agentProvider} is working</div>}
          </div>}
        </section>}

        <div className="dide-bottom-rail" aria-hidden="true" />
        <nav className="dide-tool-dock" aria-label="Website frame tools">
          <button data-active={tab === 'tokens'} onClick={() => selectTab('tokens')} aria-label="Colors and tokens" title="Colors and tokens"><Palette size={16} /><span>Colors</span></button>
          <button data-active={chatTrayOpen || tab === 'agent'} aria-pressed={chatTrayOpen} onClick={toggleChatTray} aria-label={chatTrayOpen ? 'Hide chat tray' : 'Show chat tray'} title={chatTrayOpen ? 'Hide chat and artifacts' : 'Show chat and artifacts'}><MessageSquare size={16} /><span>Chat</span></button>
          <button onClick={startPicking} aria-label="Select DOM element" title="Select DOM element"><MousePointer2 size={16} /><span>DOM</span></button>
          <button onClick={captureVersion} aria-label="Capture new screenshot" title="Capture screenshot"><Camera size={16} /><span>Capture</span></button>
          <button onClick={() => { setDrawing(true); setIsOpen(false); }} aria-label="Draw on website" title="Draw on website"><Pencil size={16} /><span>Draw</span></button>
          <button data-active={tab === 'inspect'} onClick={runPageAudit} aria-label="Audit page context" title="Audit page context"><Zap size={16} /><span>Audit</span></button>
          <button onClick={() => setCommandOpen(true)} aria-label="More Design IDE tools" title="More tools"><Command size={16} /><span>More</span></button>
        </nav>
      </aside>

      {commandOpen && (
        <dialog ref={commandDialogRef} className="dide-command-backdrop" data-design-ide="commands" aria-label="Design IDE commands" onCancel={() => setCommandOpen(false)} onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
          <div className="dide-command"><div className="dide-search"><Search size={14} /><input aria-label="Search commands" autoFocus className="dide-input" value={commandQuery} onChange={(event) => setCommandQuery(event.target.value)} placeholder="Run a Design IDE command…" /></div><div className="dide-command-list">{visibleCommands.map((command) => <button className="dide-command-item" key={command.name} onClick={() => { command.action(); setCommandOpen(false); setCommandQuery(''); }}><command.icon size={15} /><span><strong>{command.name}</strong><span>{command.detail}</span></span></button>)}</div></div>
        </dialog>
      )}
    </>
  );
}
