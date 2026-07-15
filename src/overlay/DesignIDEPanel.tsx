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
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
  Trash2,
  X,
  Zap
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { COMPONENT_LIBRARIES, getComponentLibrariesFor } from '../componentLibrary-v2.js';
import { DESIGN_FIXTURES } from '../designFixtures.js';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import type { AgentProvider } from '../agentAdapter.js';
import type { ConversationMessage, DesignBrief, VersionRecord } from '../protocol.js';
import type { DesignSystemConfig, DesignSystemEvaluationResult, UIElementAudit } from '../types.js';
import { OverlayClient, type ConnectionState } from './client.js';
import { CREAM_CSS } from './cream-theme.css.js';
import { ElementPicker } from './elementPicker.js';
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
  ['overview', 'Studio', Sparkles],
  ['brief', 'Brief', Compass],
  ['inspect', 'Inspect', MousePointer2],
  ['agent', 'Agent', MessageSquare],
  ['versions', 'History', History],
  ['board', 'Board', LayoutGrid],
  ['tokens', 'Tokens', SlidersHorizontal]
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

export function DesignIDEPanel({ designSystem: initialDesignSystem, client, port }: DesignIDEPanelProps) {
  const [isOpen, setIsOpen] = useState(() => localStorage.getItem('design-ide:open') !== 'false');
  const [tab, setTab] = useState<Tab>('overview');
  const [connection, setConnection] = useState<ConnectionState>('connecting');
  const [agentAvailable, setAgentAvailable] = useState(false);
  const [agentProvider, setAgentProvider] = useState<AgentProvider>('none');
  const [projectName, setProjectName] = useState('project');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [panelWidth, setPanelWidth] = useState(() => Number(localStorage.getItem('design-ide:width') ?? 468));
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
  const [compare, setCompare] = useState<string[]>([]);
  const [captureName, setCaptureName] = useState('');
  const [captureNote, setCaptureNote] = useState('');
  const [capturing, setCapturing] = useState(false);

  const [drawing, setDrawing] = useState(false);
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

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokingRef = useRef(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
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
    if (!dialog) return;
    if (commandOpen && !dialog.open) dialog.showModal();
    if (!commandOpen && dialog.open) dialog.close();
  }, [commandOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (event.key === 'Escape') {
        setCommandOpen(false);
        if (drawing) setDrawing(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawing]);

  useEffect(() => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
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
    picker.start(
      ({ element, selector }) => {
        const audit = evaluator.auditElement(element, selector);
        setSelectedSelector(selector);
        setSelectedTag(element.tagName.toLowerCase());
        setElementAudit(audit);
        setPicking(false);
        setIsOpen(true);
        setTab('inspect');
      },
      () => { setPicking(false); setIsOpen(true); }
    );
  }, [picker, evaluator]);

  const runPageAudit = useCallback(() => {
    const result = evaluator.evaluateViewport();
    setPageAudit(result);
    client.send({ type: 'audit-report', url: window.location.href, result });
    setTab('inspect');
  }, [client, evaluator]);

  const sendChat = useCallback(() => {
    const content = input.trim();
    if (!content || streaming) return;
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
    } catch (error) {
      setCapturing(false);
      setMessages((current) => [...current, { id: `capture-error-${Date.now()}`, role: 'system', content: `Capture failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
    }
  }, [captureName, captureNote, client, lastDrawingPath, pageAudit, selectedSelector, versions.length]);

  const saveBrief = useCallback((status: DesignBrief['status']) => {
    client.send({ type: 'brief-update', brief: { ...brief, fixtureIds: favorites, status, updatedAt: Date.now() } });
  }, [brief, client, favorites]);

  const reviseVersion = useCallback((version: VersionRecord) => {
    setInput(`Revise ${version.name}: `);
    setTab('agent');
  }, []);

  const adjustSelected = useCallback((property: 'spacing' | 'color' | 'motion') => {
    if (!selectedSelector) return;
    setInput(`Adjust the ${property} of ${selectedSelector}. Preserve the locked brief, use existing project tokens, and explain the evidence you will verify.`);
    setTab('agent');
  }, [selectedSelector]);

  const finishDrawing = useCallback(async (sendToAgent: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSendingDrawing(true);
    try {
      const screenshot = await compositeWithAnnotations(canvas);
      client.send({ type: 'drawing-snapshot', screenshot, note: drawNote || undefined, sendToAgent, url: window.location.href });
      if (sendToAgent) {
        setStreaming(true);
        setTab('agent');
      }
    } catch (error) {
      setSendingDrawing(false);
      setMessages((current) => [...current, { id: `drawing-error-${Date.now()}`, role: 'system', content: `Annotation failed: ${error}`, timestamp: Date.now(), status: 'error' }]);
    }
    setDrawing(false);
    setIsOpen(true);
    setDrawNote('');
  }, [client, drawNote]);

  const updateToken = (name: string, value: string) => {
    const token = designSystem.tokens[name];
    if (!token) return;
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
  const compareVersions = compare.map((id) => versions.find((version) => version.id === id)).filter(Boolean) as VersionRecord[];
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
          style={{ position: 'fixed', inset: 0, zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={(event) => {
            const context = canvasRef.current?.getContext('2d');
            if (!context) return;
            strokingRef.current = true;
            context.strokeStyle = drawColor;
            context.beginPath();
            context.moveTo(event.clientX, event.clientY);
          }}
          onPointerMove={(event) => {
            if (!strokingRef.current) return;
            const context = canvasRef.current?.getContext('2d');
            if (!context) return;
            context.lineTo(event.clientX, event.clientY);
            context.stroke();
          }}
          onPointerUp={() => { strokingRef.current = false; }}
        />
        <div className="dide-draw-toolbar" data-design-ide="draw-toolbar">
          {DRAW_COLORS.map((color) => <button key={color} className="dide-swatch" data-selected={drawColor === color} style={{ background: color }} onClick={() => setDrawColor(color)} aria-label={`Draw with ${color}`} />)}
          <input aria-label="Annotation note" className="dide-input" value={drawNote} onChange={(event) => setDrawNote(event.target.value)} placeholder="Describe the intended change" />
          <button className="dide-btn" disabled={sendingDrawing} onClick={() => finishDrawing(true)}>{sendingDrawing ? <Loader2 size={13} /> : <Send size={13} />} Send</button>
          <button className="dide-btn-ghost" onClick={() => finishDrawing(false)}>Save</button>
          <button className="dide-btn-ghost" onClick={() => { setDrawing(false); setIsOpen(true); }} aria-label="Cancel annotation"><X size={13} /></button>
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
      <aside data-design-ide="root" className="dide-rail" aria-label="Design IDE">
        <div
          className="dide-resize"
          role="separator"
          aria-label="Resize Design IDE panel"
          aria-orientation="vertical"
          aria-valuemin={390}
          aria-valuemax={680}
          aria-valuenow={panelWidth}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') setPanelWidth((width) => Math.min(680, width + 16));
            if (event.key === 'ArrowRight') setPanelWidth((width) => Math.max(390, width - 16));
          }}
          onPointerDown={(event) => {
            const startX = event.clientX;
            const startWidth = panelWidth;
            const onMove = (moveEvent: PointerEvent) => setPanelWidth(Math.min(680, Math.max(390, startWidth + startX - moveEvent.clientX)));
            const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
          }}
        />
        <header className="dide-header">
          <div className="dide-brand">
            <div className="dide-mark">D/</div>
            <div className="dide-brand-copy">
              <div className="dide-wordmark">Design IDE</div>
              <div className="dide-project">{projectName} · {designSystem.name}</div>
            </div>
          </div>
          <div className="dide-status-cluster">
            <div className="dide-status-pill"><Dot ok={connection === 'open'} />{connection === 'open' ? 'live' : connection}</div>
            <div className="dide-status-pill"><Dot ok={agentAvailable} />{agentProvider}</div>
            <button className="dide-iconbtn" onClick={() => setCommandOpen(true)} aria-label="Open commands" title="Commands (⌘K)"><Command size={14} /></button>
            <button className="dide-iconbtn" onClick={() => setIsOpen(false)} aria-label="Collapse Design IDE" title="Collapse"><ChevronRight size={15} /></button>
          </div>
        </header>

        <nav className="dide-tabs" aria-label="Studio sections" role="tablist" aria-orientation="vertical">
          {TAB_ITEMS.map(([value, label, Icon]) => (
            <button key={value} className="dide-tab" role="tab" aria-selected={tab === value} data-active={tab === value} onClick={() => setTab(value)}><Icon size={14} /><span>{label}</span></button>
          ))}
        </nav>

        <main className="dide-body" role="tabpanel" aria-label={`${TAB_ITEMS.find(([value]) => value === tab)?.[1]} workspace`}>
          {tab === 'overview' && (
            <>
              <section className="dide-section">
                <div className="dide-kicker">Live visual development</div>
                <h2 className="dide-title">Shape the interface.<br />Keep the evidence.</h2>
                <p className="dide-copy">Select the exact DOM, route the right design sources, direct your coding agent, compare iterations, and write durable constraints back into the project.</p>
              </section>

              <section className="dide-section">
                <div className="dide-section-head"><div className="dide-label">Canvas</div><div className="dide-viewport-switch">
                  {([['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]] as const).map(([value, Icon]) => <button key={value} aria-label={`${value} preview`} aria-pressed={viewport === value} data-active={viewport === value} onClick={() => setViewport(value)} title={`${value} preview`}><Icon size={13} /></button>)}
                </div></div>
                <div className="dide-action-grid">
                  <button className="dide-action" onClick={startPicking}><span className="dide-action-icon"><MousePointer2 size={13} /></span><span><strong>Select DOM</strong><span>Attach precise element and audit context.</span></span></button>
                  <button className="dide-action" onClick={runPageAudit}><span className="dide-action-icon"><Zap size={13} /></span><span><strong>Audit page</strong><span>Check tokens, rhythm, type, and motion.</span></span></button>
                  <button className="dide-action" onClick={() => { setDrawing(true); setIsOpen(false); }}><span className="dide-action-icon"><Pencil size={13} /></span><span><strong>Draw feedback</strong><span>Mark a region directly over the app.</span></span></button>
                  <button className="dide-action" onClick={captureVersion}><span className="dide-action-icon"><Camera size={13} /></span><span><strong>Capture state</strong><span>Save visual, audit, and source evidence.</span></span></button>
                </div>
              </section>

              <section className="dide-section">
                <div className="dide-section-head"><div className="dide-label">Current proof</div><button className="dide-iconbtn" onClick={() => setTab('versions')}><History size={13} /></button></div>
                <div className="dide-grid-2">
                  <div className="dide-metric"><div className="dide-metric-value">{pageAudit?.health ?? '—'}</div><div className="dide-metric-label">page health</div></div>
                  <div className="dide-metric"><div className="dide-metric-value">{versions.length}</div><div className="dide-metric-label">iterations</div></div>
                </div>
              </section>

              <section className="dide-section">
                <div className="dide-card" data-tone="ink">
                  <div className="dide-card-row"><strong>{agentAvailable ? `${agentProvider} is ready` : 'Agent needs configuration'}</strong><span className="dide-badge">{connection}</span></div>
                  <p className="dide-meta">The agent receives selected DOM, current audit, page URL, and annotated screenshots only when you include that context.</p>
                  <button className="dide-btn-secondary" onClick={() => setTab('agent')}>Open agent thread</button>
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
                <label className="dide-field"><span>Objective</span><textarea className="dide-textarea" value={brief.objective} onChange={(event) => setBrief((current) => ({ ...current, objective: event.target.value, status: 'draft' }))} placeholder="What must this interface enable?" /></label>
                <label className="dide-field"><span>Audience</span><input className="dide-input" value={brief.audience} onChange={(event) => setBrief((current) => ({ ...current, audience: event.target.value, status: 'draft' }))} placeholder="Who is making which decision?" /></label>
                <label className="dide-field"><span>Art direction</span><textarea className="dide-textarea" value={brief.direction} onChange={(event) => setBrief((current) => ({ ...current, direction: event.target.value, status: 'draft' }))} placeholder="Describe the visual system, not a mood-board adjective." /></label>
                <label className="dide-field"><span>Product tension</span><input className="dide-input" value={brief.tension} onChange={(event) => setBrief((current) => ({ ...current, tension: event.target.value, status: 'draft' }))} placeholder="Dense yet calm; technical yet warm…" /></label>
                <label className="dide-field"><span>Forbidden clichés</span><textarea className="dide-textarea" value={brief.forbidden} onChange={(event) => setBrief((current) => ({ ...current, forbidden: event.target.value, status: 'draft' }))} placeholder="Generic gradients, floating cards, decorative copy…" /></label>
                <label className="dide-field"><span>Acceptance criteria · one per line</span><textarea className="dide-textarea" value={brief.acceptanceCriteria.join('\n')} onChange={(event) => setBrief((current) => ({ ...current, acceptanceCriteria: event.target.value.split('\n').map((line) => line.trim()).filter(Boolean), status: 'draft' }))} placeholder={'Keyboard-complete workflow\nNo horizontal overflow at 390px\nEvidence attached to every iteration'} /></label>
              </section>
              <section className="dide-section">
                <div className="dide-section-head"><div className="dide-label">Reference fixtures</div><button className="dide-btn-ghost" onClick={() => setTab('board')}>Choose in board</button></div>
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
                <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Routed sources</div><button className="dide-iconbtn" onClick={() => setTab('board')}><ExternalLink size={12} /></button></div>{recommendedLibraries.slice(0, 3).map((library) => <div className="dide-library-card" key={library.name}><div className="dide-library-head"><span className="dide-library-name">{library.name}</span><span className="dide-library-tier">tier {library.tier}</span></div><p>{library.description}</p></div>)}</section>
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
                {messages.map((message) => <div key={message.id} className="dide-msg" data-role={message.role}>{message.content}</div>)}
                {streaming && <div className="dide-thinking">{agentProvider} is working</div>}
                <div ref={chatEndRef} />
              </div>
              <div className="dide-composer">
                <div className="dide-context-line"><label><input type="checkbox" checked={includeContext} onChange={(event) => setIncludeContext(event.target.checked)} /> include live visual context</label><span>{selectedSelector ? 'DOM selected' : pageAudit ? 'page audit attached' : 'page only'}</span></div>
                <div className="dide-composer-row"><textarea aria-label="Message coding agent" className="dide-textarea" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) sendChat(); }} placeholder={agentAvailable ? 'Describe the intended visual outcome…' : 'Agent unavailable'} disabled={!agentAvailable} />{streaming ? <button aria-label="Stop agent" className="dide-btn-ghost" onClick={() => { client.send({ type: 'abort-agent' }); setStreaming(false); }}><X size={14} /></button> : <button aria-label="Send to agent" className="dide-btn" onClick={sendChat} disabled={!agentAvailable || !input.trim()}><Send size={14} /></button>}</div>
                <div className="dide-meta">⌘↵ send · every response persists under .design-ide</div>
              </div>
            </section>
          )}

          {tab === 'versions' && (
            <>
              <section className="dide-section">
                <div className="dide-label">Capture iteration</div>
                <div className="dide-grid-2"><input aria-label="Iteration name" className="dide-input" value={captureName} onChange={(event) => setCaptureName(event.target.value)} placeholder={`Iteration ${versions.length + 1}`} /><input aria-label="Iteration note" className="dide-input" value={captureNote} onChange={(event) => setCaptureNote(event.target.value)} placeholder="What changed?" /></div>
                <button className="dide-btn" onClick={captureVersion} disabled={capturing}>{capturing ? <Loader2 size={12} /> : <Camera size={12} />}{capturing ? 'Capturing…' : 'Capture screenshot + source'}</button>
              </section>
              {compareVersions.length === 2 && <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Comparison</div><button className="dide-iconbtn" onClick={() => setCompare([])}><X size={12} /></button></div><div className="dide-compare">{compareVersions.map((version) => <div key={version.id}><img src={`${daemonBase}${version.screenshotPath}`} alt={version.name} /><div className="dide-meta">{version.name}</div></div>)}</div></section>}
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
                        <button className="dide-btn-ghost" aria-pressed={compare.includes(version.id)} onClick={() => setCompare((current) => current.includes(version.id) ? current.filter((id) => id !== version.id) : [...current.slice(-1), version.id])}>Compare</button>
                        <button className="dide-btn-ghost" onClick={() => reviseVersion(version)}>Revise</button>
                        <button className="dide-btn-ghost" onClick={() => client.send({ type: 'update-version', id: version.id, status: 'approved' })}><Check size={10} />Approve</button>
                        <button className="dide-btn-ghost" onClick={() => client.send({ type: 'promote-version', id: version.id })}>Promote</button>
                        <button className="dide-btn-ghost" onClick={() => client.send({ type: 'update-version', id: version.id, status: 'rejected' })}><Ban size={10} />Reject</button>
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
              <div className="dide-search"><Search size={13} /><input aria-label="Search fixtures and libraries" className="dide-input" value={boardQuery} onChange={(event) => setBoardQuery(event.target.value)} placeholder="Search fixtures and libraries" /></div>
              <div className="dide-filter-row">{(['all', 'favorites', 'workflow', 'interface', 'motion', 'typography', 'system'] as FixtureFilter[]).map((filter) => <button key={filter} className="dide-filter" aria-pressed={fixtureFilter === filter} data-active={fixtureFilter === filter} onClick={() => setFixtureFilter(filter)}>{filter}</button>)}</div>
              <section className="dide-section"><div className="dide-board">{visibleFixtures.map((fixture) => <article className="dide-fixture" data-kind={fixture.kind} key={fixture.id}><button className="dide-star" data-active={favorites.includes(fixture.id)} aria-pressed={favorites.includes(fixture.id)} onClick={() => setFavorites((current) => current.includes(fixture.id) ? current.filter((id) => id !== fixture.id) : [...current, fixture.id])} aria-label={`Use ${fixture.title} in the brief`}><Star size={13} fill={favorites.includes(fixture.id) ? 'currentColor' : 'none'} /></button><div className="dide-kicker">{fixture.kind}</div><h3 className="dide-fixture-title">{fixture.title}</h3><p className="dide-fixture-use">{fixture.use}</p><div className="dide-fixture-foot"><div className="dide-tags">{fixture.tags.slice(0, 2).map((tag) => <span className="dide-tag" key={tag}>{tag}</span>)}</div><a aria-label={`Open ${fixture.title}`} href={fixture.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></article>)}</div></section>
              <section className="dide-section"><div className="dide-section-head"><div className="dide-label">Component routes</div><span className="dide-meta">one source per family</span></div>{visibleLibraries.map((library) => <article className="dide-library-card" key={library.name}><div className="dide-library-head"><span className="dide-library-name">{library.name}</span><span className="dide-library-tier">tier {library.tier}</span></div><p>{library.description}</p><div className="dide-card-row"><div className="dide-tags">{library.bestFor.slice(0, 2).map((use) => <span className="dide-tag" key={use}>{use}</span>)}</div><a href={library.url} target="_blank" rel="noreferrer"><ExternalLink size={11} /></a></div></article>)}</section>
            </>
          )}

          {tab === 'tokens' && (
            <>
              <section className="dide-section"><div className="dide-kicker">Constraints over context</div><h2 className="dide-title">Live tokens</h2><p className="dide-copy">Changes preview as CSS variables and persist to design-ide.config.json for agent-readable writeback.</p></section>
              <div className="dide-filter-row">{tokenCategories.map((category) => <button key={category} className="dide-filter" aria-pressed={tokenCategory === category} data-active={tokenCategory === category} onClick={() => setTokenCategory(category)}>{category}</button>)}</div>
              <section className="dide-section">{visibleTokens.map((token) => <label className="dide-token" key={token.name}><span className="dide-token-name">{token.name}</span><span className="dide-token-control">{token.category === 'color' && /^#[0-9a-f]{6}$/i.test(token.value) && <input aria-label={`${token.name} color`} type="color" value={token.value} onChange={(event) => updateToken(token.name, event.target.value)} />}<input aria-label={`${token.name} value`} className="dide-input" value={token.value} onChange={(event) => updateToken(token.name, event.target.value)} /></span></label>)}</section>
              <section className="dide-section"><div className="dide-card" data-tone="signal"><strong>Writeback contract</strong><p className="dide-copy">The daemon owns persistence. Your coding agent should promote stable values into the project’s real DESIGN.md or token compiler after approval.</p></div></section>
            </>
          )}
        </main>
      </aside>

      {commandOpen && (
        <dialog ref={commandDialogRef} className="dide-command-backdrop" data-design-ide="commands" aria-label="Design IDE commands" onCancel={() => setCommandOpen(false)} onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
          <div className="dide-command"><div className="dide-search"><Search size={14} /><input aria-label="Search commands" autoFocus className="dide-input" value={commandQuery} onChange={(event) => setCommandQuery(event.target.value)} placeholder="Run a Design IDE command…" /></div><div className="dide-command-list">{visibleCommands.map((command) => <button className="dide-command-item" key={command.name} onClick={() => { command.action(); setCommandOpen(false); setCommandQuery(''); }}><command.icon size={15} /><span><strong>{command.name}</strong><span>{command.detail}</span></span></button>)}</div></div>
        </dialog>
      )}
    </>
  );
}
