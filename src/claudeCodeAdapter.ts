// Claude Code adapter: streams agent responses by spawning the `claude` CLI
// in headless mode (`-p --output-format stream-json`). Session continuity is
// kept via `--resume <session_id>` so the chat has memory across messages.

import { spawn, spawnSync, type ChildProcess } from 'node:child_process';

export interface ClaudeCodeAdapterOptions {
  /** Working directory the agent operates in (the app's project root). */
  cwd: string;
  /** CLI binary name/path. Defaults to `claude`. */
  binary?: string;
  /** Permission mode passed to the CLI. Defaults to `acceptEdits` so design iterations apply. */
  permissionMode?: string;
  /** Extra system prompt appended to every session. */
  systemPromptAppend?: string;
}

export interface StreamHandlers {
  onChunk: (text: string) => void;
  onDone: (fullText: string, sessionId?: string) => void;
  onError: (message: string) => void;
}

const DEFAULT_SYSTEM_APPEND = [
  'You are embedded in Design IDE, a browser overlay for design-system iteration.',
  'The user is looking at their running app. Messages may include a selected element,',
  'audit findings (design token violations), or paths to annotated screenshots.',
  'When asked to change UI, edit the project source files directly. Keep replies concise.'
].join(' ');

export class ClaudeCodeAdapter {
  private sessionId: string | undefined;
  private current: ChildProcess | null = null;
  private readonly binary: string;
  private readonly cwd: string;
  private readonly permissionMode: string;
  private readonly systemPromptAppend: string;

  constructor(opts: ClaudeCodeAdapterOptions) {
    this.cwd = opts.cwd;
    this.binary = opts.binary ?? 'claude';
    this.permissionMode = opts.permissionMode ?? 'acceptEdits';
    this.systemPromptAppend = opts.systemPromptAppend ?? DEFAULT_SYSTEM_APPEND;
  }

  /** True if the CLI binary is reachable. */
  isAvailable(): boolean {
    try {
      const res = spawnSync(this.binary, ['--version'], { timeout: 10_000, encoding: 'utf8' });
      return res.status === 0;
    } catch {
      return false;
    }
  }

  get busy(): boolean {
    return this.current !== null;
  }

  abort(): void {
    if (this.current) {
      this.current.kill('SIGTERM');
      this.current = null;
    }
  }

  /**
   * Send one user message; streams text deltas via handlers.
   * Only one in-flight message at a time.
   */
  send(prompt: string, handlers: StreamHandlers): void {
    if (this.current) {
      handlers.onError('Agent is still working on the previous message.');
      return;
    }

    const args = [
      '-p',
      prompt,
      '--output-format',
      'stream-json',
      '--verbose',
      '--include-partial-messages',
      '--permission-mode',
      this.permissionMode,
      '--append-system-prompt',
      this.systemPromptAppend
    ];
    if (this.sessionId) args.push('--resume', this.sessionId);

    const child = spawn(this.binary, args, {
      cwd: this.cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env }
    });
    this.current = child;

    let fullText = '';
    let streamedViaDeltas = false;
    let buffer = '';
    let stderrTail = '';

    child.stdout!.setEncoding('utf8');
    child.stdout!.on('data', (data: string) => {
      buffer += data;
      let nl: number;
      while ((nl = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line) continue;
        let event: any;
        try {
          event = JSON.parse(line);
        } catch {
          continue;
        }
        this.handleEvent(event, handlers, (text) => {
          fullText += text;
          streamedViaDeltas = true;
        });
        // Non-delta fallback: whole assistant messages (when partial events absent).
        if (!streamedViaDeltas && event.type === 'assistant' && event.message?.content) {
          for (const block of event.message.content) {
            if (block.type === 'text' && block.text) {
              fullText += block.text;
              handlers.onChunk(block.text);
            }
          }
        }
        if (event.type === 'result') {
          if (event.session_id) this.sessionId = event.session_id;
          if (!fullText && typeof event.result === 'string') {
            fullText = event.result;
            handlers.onChunk(event.result);
          }
        }
      }
    });

    child.stderr!.setEncoding('utf8');
    child.stderr!.on('data', (d: string) => {
      stderrTail = (stderrTail + d).slice(-2000);
    });

    child.on('error', (err) => {
      this.current = null;
      handlers.onError(`Failed to launch ${this.binary}: ${err.message}`);
    });

    child.on('close', (code) => {
      this.current = null;
      if (code === 0 || fullText) {
        handlers.onDone(fullText, this.sessionId);
      } else {
        handlers.onError(`Agent exited with code ${code}. ${stderrTail.trim()}`.trim());
      }
    });
  }

  private handleEvent(event: any, handlers: StreamHandlers, accumulate: (t: string) => void): void {
    // Partial message stream events (Anthropic SSE shapes wrapped by the CLI).
    if (event.type === 'stream_event') {
      const inner = event.event;
      if (inner?.type === 'content_block_delta' && inner.delta?.type === 'text_delta' && inner.delta.text) {
        accumulate(inner.delta.text);
        handlers.onChunk(inner.delta.text);
      }
    }
  }
}
