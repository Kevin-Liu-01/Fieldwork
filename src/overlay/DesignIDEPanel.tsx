// Design IDE overlay: Premium redesign with icons, commands palette,
// smooth animations, and component library patterns (Radix-inspired).

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Zap,
  MessageSquare,
  Package,
  Pencil,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  Send,
  Loader,
  X,
  Home
} from 'lucide-react';
import { DesignSystemEvaluator } from '../designSystemEvaluator.js';
import type { DesignSystemConfig, DesignSystemEvaluationResult, UIElementAudit } from '../types.js';
import type { VersionRecord } from '../protocol.js';
import { OverlayClient, type ConnectionState } from './client.js';
import { ElementPicker } from './elementPicker.js';
import { capturePage, compositeWithAnnotations } from './screenshot.js';
import { CREAM_CSS } from './cream-theme.css.js';

interface DesignIDEPanelProps {
  designSystem: DesignSystemConfig;
  client: OverlayClient;
  port: number;
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

type Tab = 'home' | 'audit' | 'chat' | 'versions' | 'draw';

const DRAW_COLORS = ['#ff4757', '#f5a623', '#2dd48f', '#5b9bff', '#ffffff'];

function Dot({ ok }: { ok: boolean }) {
  return <span className="dide-dot" data-ok={ok} />;
}

function Icon({ icon: IconComponent, size = 16 }: { icon: any; size?: number }) {
  return <IconComponent size={size} />;
}

const COMMANDS: Array<{ id: string; name: string; desc: string; icon: any; action: string }> = [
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

export const DesignIDEPanel: React.FC<DesignIDEPanelProps> = ({ designSystem, client, port }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('home');
  const [connection, setConnection] = useState<ConnectionState>('connecting');
  const [agentAvailable, setAgentAvailable] = useState(false);

  // audit state
  const [picking, setPicking] = useState(false);
  const [selectedSelector, setSelectedSelector] = useState<string | null>(null);
  const [elementAudit, setElementAudit] = useState<UIElementAudit | null>(null);
  const [pageAudit, setPageAudit] = useState<DesignSystemEvaluationResult | null>(null);

  // chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [includeContext, setIncludeContext] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // versions state
  const [versions, setVersions] = useState<VersionRecord[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [capturing, setCapturing] = useState(false);

  // draw state
  const [drawing, setDrawing] = useState(false);
  const [drawNote, setDrawNote] = useState('');
  const [drawColor, setDrawColor] = useState(DRAW_COLORS[0]);
  const [sendingDrawing, setSendingDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
    picker.start(
      ({ element, selector }) => {
        const audit = evaluator.auditElement(element, selector);
        setSelectedSelector(selector);
        setElementAudit(audit);
        setPicking(false);
        setIsOpen(true);
        setTab('audit');
      },
      () => setPicking(false)
    );
  }, [picker, evaluator]);

  const runPageAudit = useCallback(() => {
    const result = evaluator.evaluateViewport();
    setPageAudit(result);
    client.send({ type: 'audit-report', url: window.location.href, result });
    setTab('audit');
  }, [evaluator, client]);

  const sendChat = useCallback(() => {
    const content = input.trim();
    if (!content || streaming) return;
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
    } catch (e) {
      setCapturing(false);
      setMessages((prev) => [...prev, { role: 'system', content: `Screenshot failed: ${e}` }]);
    }
  }, [client, versions.length]);

  const handleCommand = (action: string) => {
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
    if (!drawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawing(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawing]);

  const finishDrawing = useCallback(
    async (sendToAgent: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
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
      } catch (e) {
        setSendingDrawing(false);
        setMessages((prev) => [...prev, { role: 'system', content: `Annotation capture failed: ${e}` }]);
      }
      setDrawing(false);
      setDrawNote('');
    },
    [client, drawNote]
  );

  // ---- Helpers ----
  const renderViolations = (violations: UIElementAudit['violations']) => (
    <div>
      {violations.length === 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--dide-oklch-ok)' }}>
          <CheckCircle size={16} /> Clean. No violations.
        </div>
      )}
      {violations.map((v, i) => (
        <div key={i} className="dide-card dide-violation" data-severity={v.severity}>
          <div className="dide-violation-kind" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {v.severity === 'error' && <AlertCircle size={12} />}
            {v.severity === 'warning' && <AlertTriangle size={12} />}
            {v.severity === 'info' && <Info size={12} />}
            <span>
              {v.type} · {v.severity}
            </span>
          </div>
          <div style={{ marginTop: 4 }}>{v.message}</div>
          {v.suggestion && <div className="dide-violation-suggestion">{v.suggestion}</div>}
        </div>
      ))}
    </div>
  );

  const compareVersions = compare.map((id) => versions.find((v) => v.id === id)).filter(Boolean) as VersionRecord[];

  // ---- Draw Mode ----
  if (drawing) {
    return (
      <div data-design-ide="draw">
        <canvas
          ref={canvasRef}
          data-design-ide="canvas"
          style={{ position: 'fixed', inset: 0, zIndex: 2147483643, cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={(e) => {
            const ctx = canvasRef.current?.getContext('2d');
            if (!ctx) return;
            strokingRef.current = true;
            ctx.strokeStyle = drawColor;
            ctx.beginPath();
            ctx.moveTo(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!strokingRef.current) return;
            const ctx = canvasRef.current?.getContext('2d');
            if (!ctx) return;
            ctx.lineTo(e.clientX, e.clientY);
            ctx.stroke();
          }}
          onPointerUp={() => (strokingRef.current = false)}
        />
        <div className="dide-draw-toolbar" data-design-ide="draw-toolbar">
          {DRAW_COLORS.map((c) => (
            <button
              key={c}
              className="dide-swatch"
              data-selected={drawColor === c}
              style={{ background: c }}
              onClick={() => setDrawColor(c)}
              title={`Color: ${c}`}
            />
          ))}
          <input
            className="dide-input"
            style={{ width: 220, flex: 'none' }}
            value={drawNote}
            onChange={(e) => setDrawNote(e.target.value)}
            placeholder="What should change?"
          />
          <button className="dide-btn" disabled={sendingDrawing} onClick={() => finishDrawing(true)}>
            {sendingDrawing && <Loader size={14} />}
            {sendingDrawing ? 'Sending...' : 'Send to agent'}
          </button>
          <button className="dide-btn-ghost" onClick={() => finishDrawing(false)}>
            Save
          </button>
          <button className="dide-btn-ghost" onClick={() => setDrawing(false)}>
            <X size={14} />
          </button>
        </div>
      </div>
    );
  }

  if (picking) return null;

  if (!isOpen) {
    return (
      <button data-design-ide="handle" className="dide-handle" onClick={() => setIsOpen(true)} title="Open Design IDE">
        ◐ DESIGN
      </button>
    );
  }

  return (
    <div data-design-ide="root" className="dide-rail">
      {/* Header */}
      <div className="dide-header">
        <span className="dide-wordmark">
          ◐ Design IDE <small>{designSystem.name}</small>
        </span>
        <span className="dide-status">
          <span>
            <Dot ok={connection === 'open'} />
            {connection === 'open' ? 'live' : connection}
          </span>
          <span>
            <Dot ok={agentAvailable} />
            agent
          </span>
          <button className="dide-iconbtn" onClick={() => setIsOpen(false)} title="Collapse">
            <ChevronRight size={16} />
          </button>
        </span>
      </div>

      {/* Tabs */}
      <div className="dide-tabs">
        {(
          [
            ['home', 'Home', Home],
            ['audit', 'Audit', Zap],
            ['chat', 'Chat', MessageSquare],
            ['versions', 'Versions', Package],
            ['draw', 'Draw', Pencil]
          ] as [Tab, string, any][]
        ).map(([t, label, IconComponent]) => (
          <button key={t} className="dide-tab" data-active={tab === t} onClick={() => setTab(t)}>
            <IconComponent size={13} />
            {label}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="dide-body">
        {tab === 'home' && (
          <div>
            <div className="dide-label" style={{ marginBottom: 12 }}>Quick Actions</div>
            <div className="dide-commands">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd.id}
                  className="dide-cmd"
                  onClick={() => handleCommand(cmd.action)}
                  style={{ background: 'transparent', border: 'none', padding: 0 }}
                >
                  <div className="dide-cmd-icon">
                    <Icon icon={cmd.icon} size={16} />
                  </div>
                  <div className="dide-cmd-text">
                    <div className="dide-cmd-name">{cmd.name}</div>
                    <div className="dide-cmd-desc">{cmd.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === 'audit' && (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button className="dide-btn" style={{ flex: 1 }} onClick={startPicking}>
                <Search size={13} /> Select element
              </button>
              <button className="dide-btn-secondary" style={{ flex: 1 }} onClick={runPageAudit}>
                <Zap size={13} /> Audit page
              </button>
            </div>

            {elementAudit && (
              <div style={{ marginBottom: 24 }}>
                <div className="dide-label">Selected Element</div>
                <div className="dide-mono" style={{ fontSize: 11, color: 'var(--dide-oklch-accent)', marginBottom: 8, wordBreak: 'break-all' }}>
                  {selectedSelector}
                </div>
                <div className="dide-scores">
                  <div>
                    <div
                      className="dide-score-value"
                      style={{
                        color:
                          elementAudit.score >= 80
                            ? 'var(--dide-oklch-ok)'
                            : elementAudit.score >= 50
                              ? 'var(--dide-oklch-warn)'
                              : 'var(--dide-oklch-error)'
                      }}
                    >
                      {elementAudit.score}
                    </div>
                    <div className="dide-score-label">/ 100</div>
                  </div>
                </div>
                {renderViolations(elementAudit.violations)}
              </div>
            )}

            {pageAudit && (
              <div>
                <div className="dide-label">Page Audit Results</div>
                <div className="dide-scores">
                  <div>
                    <div className="dide-score-value">{pageAudit.health}</div>
                    <div className="dide-score-label">health</div>
                  </div>
                  <div>
                    <div className="dide-score-value">{pageAudit.tokenCoverage}%</div>
                    <div className="dide-score-label">token coverage</div>
                  </div>
                </div>
                {pageAudit.insights.map((ins, i) => (
                  <div key={i} className="dide-muted" style={{ fontSize: 12, marginBottom: 4 }}>
                    · {ins}
                  </div>
                ))}
                <div style={{ marginTop: 12 }}>{renderViolations(pageAudit.violations.slice(0, 8))}</div>
              </div>
            )}

            {!elementAudit && !pageAudit && (
              <div className="dide-empty">
                Select an element or run an audit
                <br />
                to see design-system findings.
              </div>
            )}
          </div>
        )}

        {tab === 'chat' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ flex: 1, overflowY: 'auto', marginBottom: 8 }}>
              {messages.length === 0 && (
                <div className="dide-empty">
                  {agentAvailable
                    ? 'Ask the agent to improve your UI. Selected element context is sent automatically.'
                    : 'Claude Code CLI not detected on daemon host.'}
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className="dide-msg" data-role={m.role}>
                  {m.content}
                </div>
              ))}
              {streaming && <div className="dide-thinking">agent is working</div>}
              <div ref={chatEndRef} />
            </div>
            <label className="dide-checkbox">
              <input type="checkbox" checked={includeContext} onChange={(e) => setIncludeContext(e.target.checked)} />
              include element + audit context
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="dide-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                placeholder={agentAvailable ? 'Use semantic spacing tokens…' : 'Agent unavailable'}
                disabled={!agentAvailable}
              />
              {streaming ? (
                <button
                  className="dide-btn-ghost"
                  onClick={() => {
                    client.send({ type: 'abort-agent' });
                    setStreaming(false);
                  }}
                  title="Stop agent"
                >
                  <X size={14} />
                </button>
              ) : (
                <button className="dide-btn" onClick={sendChat} disabled={!agentAvailable} title="Send message">
                  <Send size={14} />
                </button>
              )}
            </div>
          </div>
        )}

        {tab === 'versions' && (
          <div>
            <button className="dide-btn" style={{ width: '100%', marginBottom: 16 }} onClick={captureVersion} disabled={capturing}>
              <Package size={13} />
              {capturing ? 'Capturing…' : 'Capture version'}
            </button>

            {compareVersions.length === 2 && (
              <div style={{ marginBottom: 16 }}>
                <div className="dide-label">Side-by-side Comparison</div>
                <div className="dide-compare">
                  {compareVersions.map((v) => (
                    <div key={v.id} style={{ flex: 1, minWidth: 0 }}>
                      <img src={`${daemonBase}${v.screenshotPath}`} />
                      <div className="dide-faint dide-num" style={{ fontSize: 10, marginTop: 3 }}>
                        {v.name} · {new Date(v.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {versions.length === 0 && (
              <div className="dide-empty">
                No versions captured yet.
                <br />
                Capture the current state to compare iterations.
              </div>
            )}
            {[...versions].reverse().map((v) => (
              <div
                key={v.id}
                className="dide-version"
                data-selected={compare.includes(v.id)}
                onClick={() => setCompare((prev) => (prev.includes(v.id) ? prev.filter((x) => x !== v.id) : [...prev.slice(-1), v.id]))}
              >
                <img src={`${daemonBase}${v.screenshotPath}`} />
                <div style={{ fontSize: 12, minWidth: 0 }}>
                  <div>{v.name}</div>
                  <div className="dide-faint dide-num" style={{ fontSize: 10.5 }}>
                    {new Date(v.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
            {versions.length > 0 && (
              <div className="dide-faint" style={{ fontSize: 10.5, marginTop: 8 }}>
                Click two to compare side by side.
              </div>
            )}
          </div>
        )}

        {tab === 'draw' && (
          <div>
            <button className="dide-btn" style={{ width: '100%', marginBottom: 12 }} onClick={() => setDrawing(true)}>
              <Pencil size={13} /> Start annotating
            </button>
            <p className="dide-muted" style={{ fontSize: 12, lineHeight: 1.6 }}>
              Draw directly on your app. Add a note, then send to Claude — it reads annotated screenshots and edits your source files.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
