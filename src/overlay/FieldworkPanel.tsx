import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Ban,
  Camera,
  Check,
  CheckCircle,
  Compass,
  ExternalLink,
  Info,
  Loader2,
  MessageSquare,
  Monitor,
  MousePointer2,
  Pencil,
  Redo2,
  RotateCcw,
  Search,
  Send,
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
import { FIELDWORK_CAPABILITIES, type FieldworkCapabilityStage } from '../fieldworkCapabilities.js';
import type { AgentProvider, AgentRuntimeConfig, SupportedAgentProvider } from '../agentAdapter.js';
import { FieldworkMark } from '../brand.js';
import type { ConversationArtifact, ConversationMessage, DesignBrief, VersionRecord } from '../protocol.js';
import type { DesignSystemConfig, DesignSystemEvaluationResult, UIElementAudit } from '../types.js';
import { OverlayClient, type ConnectionState } from './client.js';
import { ElementPicker } from './elementPicker.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { AGENT_DOCK_CSS } from './agent-dock-theme.css.js';
import { AgentBrandIcon, AgentSwitcher } from './AgentSwitcher.js';

interface FieldworkPanelProps {
  designSystem: DesignSystemConfig;
  client: OverlayClient;
  port: number;
}

type Tab = 'overview' | 'brief' | 'inspect' | 'agent' | 'versions' | 'board' | 'tokens';
type Viewport = 'desktop' | 'tablet' | 'mobile';
type FixtureFilter = 'all' | 'workflow' | 'interface' | 'motion' | 'typography' | 'system' | 'favorites';

const DRAW_COLORS = ['#ef4f32', '#2364ff', '#171512', '#f3b61f', '#ffffff'];

const TAB_ITEMS: Array<[Tab, string]> = [
  ['agent', 'Conversation'],
  ['inspect', 'Inspect'],
  ['versions', 'History'],
  ['overview', 'Overview'],
  ['brief', 'Brief'],
  ['board', 'Library'],
  ['tokens', 'Tokens']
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
  brief: DesignBrief;
  designSystem: DesignSystemConfig;
  tokenCategory: string;
  boardQuery: string;
  fixtureFilter: FixtureFilter;
  capabilityStage: FieldworkCapabilityStage | 'all';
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

interface ContextPrompt {
  kind: 'element' | 'drawing';
  label: string;
  x: number;
  y: number;
}

function cloneWorkspace(snapshot: WorkspaceSnapshot): WorkspaceSnapshot {
  return JSON.parse(JSON.stringify(snapshot)) as WorkspaceSnapshot;
}

function fieldworkStorage(key: string): string | null {
  return localStorage.getItem(`fieldwork:${key}`) ?? localStorage.getItem(`design-ide:${key}`);
}

export function FieldworkPanel({ designSystem: initialDesignSystem, client, port }: FieldworkPanelProps) {
  const [isOpen, setIsOpen] = useState(() => {
    const configured = (window as Window & { __FIELDWORK_INITIAL_OPEN__?: boolean }).__FIELDWORK_INITIAL_OPEN__;
    return typeof configured === 'boolean' ? configured : fieldworkStorage('open') !== 'false';
  });
  const [tab, setTab] = useState<Tab>('agent');
  const [connection, setConnection] = useState<ConnectionState>('connecting');
  const [agentAvailable, setAgentAvailable] = useState(false);
  const [agentProvider, setAgentProvider] = useState<AgentProvider>('none');
  const [agents, setAgents] = useState<AgentRuntimeConfig[]>([]);
  const [projectName, setProjectName] = useState('project');
  const [viewport, setViewport] = useState<Viewport>('desktop');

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
  const [contextPrompt, setContextPrompt] = useState<ContextPrompt | null>(null);
  const [contextPromptText, setContextPromptText] = useState('');

  const [brief, setBrief] = useState<DesignBrief>({
    id: `brief-${Date.now()}`,
    objective: '', audience: '', direction: '', tension: '', forbidden: '',
    acceptanceCriteria: [], fixtureIds: [], capabilityIds: [], status: 'draft', updatedAt: Date.now()
  });

  const [designSystem, setDesignSystem] = useState(initialDesignSystem);
  const [tokenCategory, setTokenCategory] = useState<string>('all');
  const [boardQuery, setBoardQuery] = useState('');
  const [fixtureFilter, setFixtureFilter] = useState<FixtureFilter>('all');
  const [capabilityStage, setCapabilityStage] = useState<FieldworkCapabilityStage | 'all'>('all');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(fieldworkStorage('favorites') ?? '[]'); } catch { return []; }
  });
  const [historyRevision, setHistoryRevision] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokingRef = useRef(false);
  const drawStrokesRef = useRef<DrawStroke[]>([]);
  const drawRedoRef = useRef<DrawStroke[]>([]);
  const activeStrokeRef = useRef<DrawStroke | null>(null);
  const runningProvidersRef = useRef(new Set<SupportedAgentProvider>());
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
    if (workspaceRef.current?.tab === nextTab) return;
    const label = TAB_ITEMS.find(([value]) => value === nextTab)?.[1] ?? nextTab;
    recordWorkspaceChange(`Open ${label}`);
    setTab(nextTab);
  }, [recordWorkspaceChange]);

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
            if (index !== -1) return current.map((entry, entryIndex) => entryIndex === index ? { ...entry, content: entry.content + message.content } : entry);
            return [...current, { id: message.messageId, role: 'assistant', provider: message.provider, content: message.content, timestamp: Date.now(), status: 'streaming' }];
          });
          break;
        case 'agent-done':
          runningProvidersRef.current.delete(message.provider);
          setStreaming(runningProvidersRef.current.size > 0);
          setMessages((current) => {
            const exists = current.some((entry) => entry.id === message.messageId);
            if (!exists) return [...current, { id: message.messageId, role: 'assistant', provider: message.provider, content: message.content, timestamp: Date.now(), status: 'complete', artifacts: [{ kind: 'response', label: `${message.provider} response`, detail: message.sessionId }] }];
            return current.map((entry) => entry.id === message.messageId ? { ...entry, content: message.content || entry.content, status: 'complete', artifacts: [{ kind: 'response', label: `${message.provider} response`, detail: message.sessionId }] } : entry);
          });
          break;
        case 'agent-error':
          if (message.provider) runningProvidersRef.current.delete(message.provider);
          else runningProvidersRef.current.clear();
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
    const onKey = (event: KeyboardEvent) => {
      const modified = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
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
    picker.start(
      ({ element, selector }) => {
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
      },
      () => setPicking(false)
    );
  }, [picker, evaluator, selectTab]);

  const runPageAudit = useCallback(() => {
    const result = evaluator.evaluateViewport();
    setPageAudit(result);
    client.send({ type: 'audit-report', url: window.location.href, result });
    selectTab('inspect');
  }, [client, evaluator, selectTab]);

  const dispatchChat = useCallback((rawContent: string) => {
    const content = rawContent.trim();
    if (!content || streaming) return;
    const providers = agents.filter((agent) => agent.active && agent.available).map((agent) => agent.provider);
    if (providers.length === 0) return;
    const artifacts: ConversationArtifact[] = [];
    if (brief.objective || brief.direction || brief.acceptanceCriteria.length) artifacts.push({ kind: 'brief', label: `brief · ${brief.status}`, detail: brief.objective || undefined });
    if (includeContext) {
      if (selectedSelector) artifacts.push({ kind: 'dom', label: `DOM · ${selectedTag ?? 'selected'}`, detail: selectedSelector });
      else artifacts.push({ kind: 'page', label: 'live page', detail: window.location.href });
      if (pageAudit || elementAudit) artifacts.push({ kind: 'audit', label: pageAudit ? `audit · ${pageAudit.health}/100` : `element audit · ${elementAudit?.score}/100` });
      if (lastDrawingPath) artifacts.push({ kind: 'drawing', label: 'annotation', path: lastDrawingPath });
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
    if (!input.trim()) return;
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
    } catch (error) {
      setCapturing(false);
      setMessages((current) => [...current, { id: `capture-error-${Date.now()}`, role: 'system', content: `Capture failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
    }
  }, [captureName, captureNote, client, lastDrawingPath, pageAudit, selectedSelector, selectTab, versions.length]);

  const saveBrief = useCallback((status: DesignBrief['status']) => {
    recordWorkspaceChange(status === 'locked' ? 'Lock brief' : 'Save brief');
    client.send({ type: 'brief-update', brief: { ...brief, fixtureIds: favorites, status, updatedAt: Date.now() } });
  }, [brief, client, favorites, recordWorkspaceChange]);

  const toggleBriefCapability = useCallback((id: string) => {
    recordWorkspaceChange('Change capability loadout');
    setBrief((current) => ({
      ...current,
      capabilityIds: (current.capabilityIds ?? []).includes(id)
        ? current.capabilityIds.filter((capabilityId) => capabilityId !== id)
        : [...(current.capabilityIds ?? []), id],
      status: 'draft'
    }));
  }, [recordWorkspaceChange]);

  const reviseVersion = useCallback((version: VersionRecord) => {
    setInput(`Revise ${version.name}: `);
    selectTab('agent');
  }, [selectTab]);

  const adjustSelected = useCallback((property: 'spacing' | 'color' | 'motion') => {
    if (!selectedSelector) return;
    setInput(`Adjust the ${property} of ${selectedSelector}. Preserve the locked brief, use existing project tokens, and explain the evidence you will verify.`);
    selectTab('agent');
  }, [selectedSelector, selectTab]);

  const finishDrawing = useCallback(async (sendToAgent: boolean, noteOverride?: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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
    } catch (error) {
      setSendingDrawing(false);
      setMessages((current) => [...current, { id: `drawing-error-${Date.now()}`, role: 'system', content: `Annotation failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
    }
    closeDrawing();
    setDrawNote('');
  }, [agents, client, closeDrawing, drawNote, selectTab]);

  const promptForStroke = useCallback((stroke: DrawStroke) => {
    if (stroke.points.length === 0) return;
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

  const updateToken = (name: string, value: string) => {
    const token = designSystem.tokens[name];
    if (!token) return;
    recordWorkspaceChange(`Edit ${name}`, true);
    setDesignSystem((current) => ({ ...current, tokens: { ...current.tokens, [name]: { ...token, value } } }));
    document.documentElement.style.setProperty(tokenCssName(name), value);
    client.send({ type: 'token-update', name, value });
  };

  const configureAgent = (
    provider: SupportedAgentProvider,
    patch: Partial<Pick<AgentRuntimeConfig, 'active' | 'model' | 'effort'>>
  ) => {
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

  const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean) as VersionRecord[];
  const latestVersion = versions[versions.length - 1];
  const selectedVersion = versions.find((version) => version.id === selectedVersionId) ?? latestVersion;
  const activeAgentConfigs = agents.filter((agent) => agent.active && agent.available);
  const conversationPeek = messages.slice(-2);
  const messageArtifacts = (message: ConversationMessage): ConversationArtifact[] => {
    if (message.artifacts?.length) return message.artifacts;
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
  const renderConversationMessage = (message: ConversationMessage) => {
    const artifacts = messageArtifacts(message);
    return (
      <article key={message.id} className="dide-thread-message" data-role={message.role}>
        <header><span>{message.provider && <AgentBrandIcon provider={message.provider} size={12} />}{message.role === 'assistant' ? (agents.find((agent) => agent.provider === message.provider)?.label ?? message.provider ?? agentProvider) : message.role}</span><time>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time></header>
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
  const visibleCapabilities = FIELDWORK_CAPABILITIES.filter((capability) => {
    const matchesStage = capabilityStage === 'all' || capability.stage === capabilityStage;
    return matchesStage && `${capability.name} ${capability.description} ${capability.invocation} ${capability.tags.join(' ')}`.toLowerCase().includes(normalizedBoardQuery);
  });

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

  const drawingLayer = drawing ? (
      <div data-fieldwork="draw">
        <canvas
          ref={canvasRef}
          data-fieldwork="canvas"
          style={{ display: 'none' }}
        />
        <svg
          data-fieldwork="drawing-surface"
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
            if (activeStrokeRef.current) {
              drawStrokesRef.current.push(activeStrokeRef.current);
              promptForStroke(activeStrokeRef.current);
            }
            activeStrokeRef.current = null;
            event.currentTarget.releasePointerCapture(event.pointerId);
            setHistoryRevision((revision) => revision + 1);
          }}
          onPointerCancel={() => {
            strokingRef.current = false;
            if (activeStrokeRef.current) {
              drawStrokesRef.current.push(activeStrokeRef.current);
              promptForStroke(activeStrokeRef.current);
            }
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
        <div className="dide-draw-toolbar" data-fieldwork="draw-toolbar">
          <button className="dide-btn-ghost" disabled={drawStrokesRef.current.length === 0} onClick={undoDrawing} aria-label="Undo drawing stroke" title="Undo stroke (⌘Z)"><Undo2 size={13} /></button>
          <button className="dide-btn-ghost" disabled={drawRedoRef.current.length === 0} onClick={redoDrawing} aria-label="Redo drawing stroke" title="Redo stroke (⌘⇧Z / Ctrl+Y)"><Redo2 size={13} /></button>
          {DRAW_COLORS.map((color) => <button key={color} className="dide-swatch" data-selected={drawColor === color} style={{ background: color }} onClick={() => setDrawColor(color)} aria-label={`Draw with ${color}`} />)}
          <button className="dide-btn-ghost" disabled={sendingDrawing || drawStrokesRef.current.length === 0} onClick={() => finishDrawing(false)}>{sendingDrawing ? <Loader2 size={13} /> : <Check size={13} />} Done</button>
          <button className="dide-btn-ghost" onClick={closeDrawing} aria-label="Cancel annotation"><X size={13} /></button>
        </div>
      </div>
  ) : null;

  const contextPromptLayer = contextPrompt ? (
    <form
      className="dide-context-prompt"
      data-fieldwork="context-prompt"
      data-kind={contextPrompt.kind}
      style={{ left: contextPrompt.x, top: contextPrompt.y }}
      aria-label={contextPrompt.kind === 'drawing' ? 'Describe marked change' : 'Describe selected element change'}
      onSubmit={(event) => {
        event.preventDefault();
        if (!contextPromptText.trim() || streaming || !agentAvailable) return;
        if (contextPrompt.kind === 'drawing') void finishDrawing(true, contextPromptText);
        else {
          dispatchChat(contextPromptText);
          setContextPrompt(null);
          setContextPromptText('');
          selectTab('agent');
        }
      }}
    >
      <header>
        <span>{contextPrompt.kind === 'drawing' ? <Pencil size={13} /> : <MousePointer2 size={13} />}<strong>{contextPrompt.kind === 'drawing' ? 'What should change here?' : 'Change this element'}</strong></span>
        <button type="button" onClick={() => { setContextPrompt(null); setContextPromptText(''); }} aria-label="Close contextual prompt"><X size={13} /></button>
      </header>
      <div className="dide-context-prompt-target" title={contextPrompt.label}>{contextPrompt.label}</div>
      <textarea
        autoFocus
        value={contextPromptText}
        onChange={(event) => setContextPromptText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) event.currentTarget.form?.requestSubmit();
        }}
        placeholder={agentAvailable ? 'Describe the fix…' : 'Activate a local agent in the dock'}
        disabled={!agentAvailable}
      />
      <footer>
        {contextPrompt.kind === 'drawing' && <button type="button" onClick={() => finishDrawing(false, contextPromptText)}>Save note</button>}
        <button type="submit" className="dide-context-send" disabled={!agentAvailable || !contextPromptText.trim() || streaming}><Send size={12} />Send to {activeAgentConfigs.length || 0}</button>
      </footer>
    </form>
  ) : null;

  if (!isOpen) {
    if ((window as Window & { __FIELDWORK_SHOW_HANDLE__?: boolean }).__FIELDWORK_SHOW_HANDLE__ === false) return null;
    return <button data-fieldwork="handle" className="dide-handle" onClick={() => setIsOpen(true)} title="Open Fieldwork">FIELDWORK</button>;
  }

  return (
    <>
      {drawingLayer}
      {contextPromptLayer}
      <aside
        data-fieldwork="root"
        className="dide-rail"
        data-interaction-mode={drawing ? 'draw' : picking ? 'select' : 'idle'}
        aria-label="Fieldwork"
      >
        <header className="dide-header">
          <div className="dide-brand">
            <div className="dide-mark"><FieldworkMark /></div>
            <div className="dide-brand-copy">
              <div className="dide-wordmark">Fieldwork</div>
              <div className="dide-project">{projectName} · {designSystem.name}</div>
            </div>
          </div>
          <div className="dide-status-cluster">
            {activeAgentConfigs.length > 0 && <div className="dide-header-agents" aria-label={`Active agents: ${activeAgentConfigs.map((agent) => agent.label).join(', ')}`}>{activeAgentConfigs.map((agent) => <span key={agent.provider} title={`${agent.label} · ${agent.model} · ${agent.effort}`}><AgentBrandIcon provider={agent.provider} size={13} /></span>)}</div>}
            <div className="dide-status-pill" title={`Daemon ${connection}`}><Dot ok={connection === 'open'} />{connection === 'open' ? 'Connected' : connection}</div>
            <button className="dide-iconbtn" disabled={!canUndo} onClick={undoWorkspace} aria-label={`Undo${nextUndoLabel ? ` ${nextUndoLabel}` : ''}`} title={nextUndoLabel ? `Undo ${nextUndoLabel} (⌘Z)` : 'Nothing to undo'}><Undo2 size={14} /></button>
            <button className="dide-iconbtn" disabled={!canRedo} onClick={redoWorkspace} aria-label={`Redo${nextRedoLabel ? ` ${nextRedoLabel}` : ''}`} title={nextRedoLabel ? `Redo ${nextRedoLabel} (⌘⇧Z / Ctrl+Y)` : 'Nothing to redo'}><Redo2 size={14} /></button>
            <button className="dide-iconbtn dide-frame-close" onClick={() => setIsOpen(false)} aria-label="Close Fieldwork" title="Close Fieldwork"><X size={14} /></button>
          </div>
        </header>

        {(drawing || picking) && <div className="dide-mode-indicator" data-mode={drawing ? 'draw' : 'select'} role="status">
          {drawing ? <Pencil size={13} /> : <MousePointer2 size={13} />}
          <span><strong>{drawing ? 'Draw mode' : 'Select mode'}</strong><small>{drawing ? 'Mark the page. Chat stays live.' : 'Choose any page element. Fieldwork stays open.'}</small></span>
          <button type="button" onClick={drawing ? closeDrawing : cancelPicking} aria-label={`Exit ${drawing ? 'draw' : 'select'} mode`}><X size={12} /></button>
        </div>}

        <section className="dide-context-panel" aria-label="Fieldwork workspace">
          <div className="dide-context-head">
            <label className="dide-view-picker">
              <span>View</span>
              <select aria-label="Fieldwork view" value={tab} onChange={(event) => selectTab(event.target.value as Tab)}>
                {TAB_ITEMS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <nav className="dide-actionbar" aria-label="Page tools">
              <button type="button" data-active={picking} onClick={startPicking}><MousePointer2 size={13} />Select</button>
              <button type="button" data-active={drawing} onClick={startDrawing}><Pencil size={13} />Draw</button>
              <button type="button" disabled={capturing} onClick={captureVersion}>{capturing ? <Loader2 size={13} /> : <Camera size={13} />}Capture</button>
              <button type="button" onClick={runPageAudit}><Zap size={13} />Audit</button>
            </nav>
          </div>

          <main className="dide-body" data-view={tab} aria-label={`${TAB_ITEMS.find(([value]) => value === tab)?.[1]} workspace`}>
          <div key={tab} className="dide-view" data-view={tab}>
          {tab === 'overview' && (
            <>
              <section className="dide-section dide-frame-overview">
                <div className="dide-home-title"><span><i />Live canvas</span><strong>{projectName}</strong></div>
                <div className="dide-viewport-switch" aria-label="Preview width">
                  {([['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]] as const).map(([value, Icon]) => <button key={value} aria-label={`${value} preview`} aria-pressed={viewport === value} data-active={viewport === value} onClick={() => changeViewport(value)} title={`${value} preview`}><Icon size={13} /><span>{value}</span></button>)}
                </div>
              </section>

              <section className="dide-section dide-home-context">
                <div className="dide-section-head"><div className="dide-label">Attached context</div><button className="dide-text-link" onClick={() => selectTab('inspect')}>View</button></div>
                <div className="dide-home-stats">
                  <button onClick={startPicking}><span>Target</span><strong>{selectedSelector ? selectedTag : 'Page'}</strong></button>
                  <button onClick={runPageAudit}><span>Health</span><strong>{pageAudit?.health ?? '—'}</strong></button>
                  <button onClick={() => selectTab('versions')}><span>Proof</span><strong>{versions.length}</strong></button>
                </div>
              </section>

              <section className="dide-section dide-thread-peek">
                <div className="dide-section-head"><div className="dide-label">Chat</div><button className="dide-text-link" onClick={() => selectTab('agent')}>Open</button></div>
                {conversationPeek.length === 0
                  ? <button className="dide-home-chat-empty" onClick={() => selectTab('agent')}><MessageSquare size={14} /><span><strong>Ask Fieldwork</strong><small>Current context is ready.</small></span></button>
                  : <button className="dide-home-chat-last" onClick={() => selectTab('agent')}><span>{conversationPeek[conversationPeek.length - 1].role === 'assistant' ? agentProvider : 'You'}</span><p>{conversationPeek[conversationPeek.length - 1].content}</p></button>}
              </section>

              <section className="dide-section dide-capture-peek">
                <div className="dide-section-head"><div className="dide-label">Latest proof</div><button className="dide-text-link" onClick={() => selectTab('versions')}>All</button></div>
                {selectedVersion ? (
                  <button className="dide-latest-capture" onClick={() => selectTab('versions')}>
                    <img src={`${daemonBase}${selectedVersion.screenshotPath}`} alt={`Open ${selectedVersion.name}`} />
                    <span><strong>{selectedVersion.name}</strong><small>{selectedVersion.status ?? 'draft'} · {selectedVersion.audit ? `${selectedVersion.audit.health}/100` : 'visual proof'}</small></span>
                  </button>
                ) : (
                  <button className="dide-empty-capture" onClick={captureVersion}><Camera size={18} /><span>Capture first proof</span></button>
                )}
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
                <div className="dide-section-head"><div className="dide-label">Fixtures + capability loadout</div><button className="dide-btn-ghost" onClick={() => selectTab('board')}>Choose in board</button></div>
                <div className="dide-evidence-strip"><span>{favorites.length + (brief.capabilityIds?.length ?? 0)}</span><p>{favorites.length} fixtures · {brief.capabilityIds?.length ?? 0} executable capabilities</p></div>
              </section>
              <section className="dide-section dide-btn-row">
                <button className="dide-btn-secondary" onClick={() => saveBrief('draft')}>Save draft</button>
                <button className="dide-btn" onClick={() => saveBrief('locked')} disabled={!brief.objective.trim() || brief.acceptanceCriteria.length === 0}><Check size={12} />Lock brief</button>
              </section>
            </>
          )}

          {tab === 'inspect' && (
            <>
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
              <AgentSwitcher agents={agents} onChange={configureAgent} />
              <div className="dide-thread-heading">
                <div>
                  <span className="dide-eyebrow">Local conversation</span>
                  <strong>{activeAgentConfigs.length === 0 ? 'No agent selected' : activeAgentConfigs.map((agent) => agent.label).join(' + ')}</strong>
                </div>
                {messages.length > 0 && <button className="dide-iconbtn" aria-label="Start new conversations" onClick={() => { if (window.confirm('Start new local agent conversations?')) client.send({ type: 'clear-session' }); }} title="New conversations"><Trash2 size={12} /></button>}
              </div>
              <div className="dide-chat-log" aria-live="polite" aria-busy={streaming}>
                {messages.length === 0 && <div className="dide-agent-empty"><MessageSquare size={18} /><strong>{agentAvailable ? 'What should change on this page?' : 'Activate a local agent above'}</strong><span>{agentAvailable ? 'Fieldwork will open a persistent conversation in each selected CLI and attach the live page context.' : 'Codex and Claude Code are detected directly from your machine.'}</span></div>}
                {messages.map((message) => renderConversationMessage(message))}
                {streaming && <div className="dide-thinking">{[...runningProvidersRef.current].map((provider) => agents.find((agent) => agent.provider === provider)?.label ?? provider).join(' + ')} working on localhost</div>}
                <div ref={chatEndRef} />
              </div>
              <div className="dide-composer">
                <div className="dide-context-line"><label><input type="checkbox" checked={includeContext} onChange={(event) => { recordWorkspaceChange('Toggle visual context'); setIncludeContext(event.target.checked); }} /> attach live page context</label><span>{selectedSelector ? 'DOM selected' : pageAudit ? 'audit attached' : 'page attached'}</span></div>
                <div className="dide-composer-row"><textarea aria-label="Message local coding agents" className="dide-textarea" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) sendChat(); }} placeholder={agentAvailable ? 'Describe the fix you want to see on localhost…' : 'Choose an available agent above'} disabled={!agentAvailable} />{streaming ? <button aria-label="Stop agents" className="dide-btn-ghost" onClick={() => { client.send({ type: 'abort-agent' }); runningProvidersRef.current.clear(); setStreaming(false); }}><X size={14} /></button> : <button aria-label={`Send to ${activeAgentConfigs.length} agent${activeAgentConfigs.length === 1 ? '' : 's'}`} className="dide-btn" onClick={sendChat} disabled={!agentAvailable || !input.trim()}><Send size={14} /></button>}</div>
                <div className="dide-composer-foot"><span>⌘↵ send · edits land in this project</span><strong>{activeAgentConfigs.map((agent) => `${agent.label} · ${agent.model === 'default' ? 'CLI model' : agent.model} · ${agent.effort}`).join('  /  ')}</strong></div>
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
                <div className="dide-kicker">References + executable routes</div><h2 className="dide-title">Fieldwork capability board</h2><p className="dide-copy">Fixtures set the quality bar. Capabilities load the skills, tools, scripts, workflows, and proof artifacts needed to reach it.</p>
              </section>
              <div className="dide-search"><Search size={13} /><input aria-label="Search fixtures, capabilities, and libraries" className="dide-input" value={boardQuery} onChange={(event) => { recordWorkspaceChange('Search sources', true); setBoardQuery(event.target.value); }} placeholder="Search fixtures, capabilities, and libraries" /></div>
              <section className="dide-section">
                <div className="dide-section-head"><div className="dide-label">Capability loadout</div><span className="dide-meta">{brief.capabilityIds?.length ?? 0} selected</span></div>
                <div className="dide-filter-row">{(['all', 'build', 'motion', 'improve', 'verify', 'artifact'] as Array<FieldworkCapabilityStage | 'all'>).map((stage) => <button key={stage} className="dide-filter" aria-pressed={capabilityStage === stage} data-active={capabilityStage === stage} onClick={() => { recordWorkspaceChange(`Filter ${stage} capabilities`); setCapabilityStage(stage); }}>{stage}</button>)}</div>
                {visibleCapabilities.map((capability) => {
                  const selected = (brief.capabilityIds ?? []).includes(capability.id);
                  return <article className="dide-library-card" key={capability.id}>
                    <div className="dide-library-head"><span className="dide-library-name">{capability.name}</span><span className="dide-library-tier">{capability.stage} · {capability.status}</span></div>
                    <p>{capability.description}</p>
                    <div className="dide-card-row"><div className="dide-tags"><span className="dide-tag">{capability.kind}</span><span className="dide-tag">{capability.invocation}</span></div><div className="dide-card-row"><button className="dide-btn-ghost" aria-pressed={selected} onClick={() => toggleBriefCapability(capability.id)}>{selected ? <Check size={10} /> : null}{selected ? 'Loaded' : 'Load'}</button><a aria-label={`Open source for ${capability.name}`} href={capability.sources[0].url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></div>
                  </article>;
                })}
              </section>
              <div className="dide-filter-row">{(['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'] as FixtureFilter[]).map((filter) => <button key={filter} className="dide-filter" aria-pressed={fixtureFilter === filter} data-active={fixtureFilter === filter} onClick={() => { recordWorkspaceChange(`Filter ${filter}`); setFixtureFilter(filter); }}>{filter}</button>)}</div>
              <section className="dide-section"><div className="dide-board">{visibleFixtures.map((fixture) => <article className="dide-fixture" data-kind={fixture.kind} key={fixture.id}><button className="dide-star" data-active={favorites.includes(fixture.id)} aria-pressed={favorites.includes(fixture.id)} onClick={() => { recordWorkspaceChange(`Toggle ${fixture.title}`); setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id]); }} aria-label={`Use ${fixture.title} in the brief`}><Star size={13} fill={favorites.includes(fixture.id) ? 'currentColor' : 'none'} /></button><div className="dide-kicker">{fixture.kind}</div><h3 className="dide-fixture-title">{fixture.title}</h3><p className="dide-fixture-use">{fixture.use}</p><div className="dide-fixture-foot"><div className="dide-tags">{fixture.tags.slice(0, 2).map((tag) => <span className="dide-tag" key={tag}>{tag}</span>)}</div><a aria-label={`Open ${fixture.title}`} href={fixture.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></article>)}</div></section>
              <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Component routes</div><span className="dide-meta">one source per family</span></div>{visibleLibraries.map((library) => <article className="dide-library-card" key={library.name}><div className="dide-library-head"><span className="dide-library-name">{library.name}</span><span className="dide-library-tier">tier {library.tier}</span></div><p>{library.description}</p><div className="dide-card-row"><div className="dide-tags">{library.bestFor.slice(0, 2).map((use) => <span className="dide-tag" key={use}>{use}</span>)}</div><a href={library.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></article>)}</section>
            </>
          )}

          {tab === 'tokens' && (
            <>
              <section className="dide-section"><div className="dide-kicker">Constraints over context</div><h2 className="dide-title">Live tokens</h2><p className="dide-copy">Changes preview as CSS variables and persist to fieldwork.config.json for agent-readable writeback.</p></section>
              <div className="dide-filter-row">{tokenCategories.map((category) => <button key={category} className="dide-filter" aria-pressed={tokenCategory === category} data-active={tokenCategory === category} onClick={() => { recordWorkspaceChange(`Filter ${category} tokens`); setTokenCategory(category); }}>{category}</button>)}</div>
              <section className="dide-section">{visibleTokens.map((token) => <label className="dide-token" key={token.name}><span className="dide-token-name">{token.name}</span><span className="dide-token-control">{token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && <input aria-label={`${token.name} color`} type="color" value={token.value} onChange={(event) => updateToken(token.name, event.target.value)} />}<input aria-label={`${token.name} value`} className="dide-input" value={token.value} onChange={(event) => updateToken(token.name, event.target.value)} /></span></label>)}</section>
              <section className="dide-section"><div className="dide-card" data-tone="signal"><strong>Writeback contract</strong><p className="dide-copy">The daemon owns persistence. Your coding agent should promote stable values into the project’s real DESIGN.md or token compiler after approval.</p></div></section>
            </>
          )}
          </div>
          </main>
        </section>
      </aside>
    </>
  );
}
