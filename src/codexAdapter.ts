import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import type { AgentAdapter, AgentRunOptions, StreamHandlers } from './agentAdapter.js';
import { FIELDWORK_SYSTEM_PROMPT } from './agentAdapter.js';

export interface CodexAdapterOptions {
  cwd: string;
  binary?: string;
  model?: string;
  sandbox?: 'read-only' | 'workspace-write' | 'danger-full-access';
  systemPromptAppend?: string;
}

export class CodexAdapter implements AgentAdapter {
  readonly provider = 'codex' as const;
  private threadId: string | undefined;
  private current: ChildProcess | null = null;
  private readonly binary: string;
  private readonly cwd: string;
  private readonly model?: string;
  private readonly sandbox: NonNullable<CodexAdapterOptions['sandbox']>;
  private readonly systemPromptAppend: string;

  constructor(options: CodexAdapterOptions) {
    this.cwd = options.cwd;
    this.binary = options.binary ?? 'codex';
    this.model = options.model;
    this.sandbox = options.sandbox ?? 'workspace-write';
    this.systemPromptAppend = options.systemPromptAppend ?? FIELDWORK_SYSTEM_PROMPT;
  }

  isAvailable(): boolean {
    try {
      return spawnSync(this.binary, ['--version'], { cwd: this.cwd, timeout: 10_000, encoding: 'utf8' }).status === 0;
    } catch {
      return false;
    }
  }

  get busy(): boolean {
    return this.current !== null;
  }

  abort(): void {
    this.current?.kill('SIGTERM');
    this.current = null;
  }

  reset(): void {
    this.abort();
    this.threadId = undefined;
  }

  send(prompt: string, handlers: StreamHandlers, options: AgentRunOptions = {}): void {
    if (this.current) {
      handlers.onError('Agent is still working on the previous message.');
      return;
    }

    const fullPrompt = `${this.systemPromptAppend}\n\n${prompt}`;
    const model = options.model && options.model !== 'default' ? options.model : this.model;
    const runOptions = [
      ...(model ? ['-m', model] : []),
      ...(options.effort ? ['-c', `model_reasoning_effort="${options.effort}"`] : [])
    ];
    const args = this.threadId
      ? ['exec', 'resume', '--json', ...runOptions, this.threadId, fullPrompt]
      : ['exec', '--json', '-C', this.cwd, '-s', this.sandbox, ...runOptions, fullPrompt];
    const child = spawn(this.binary, args, { cwd: this.cwd, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env } });
    this.current = child;

    let buffer = '';
    let fullText = '';
    let stderrTail = '';

    child.stdout!.setEncoding('utf8');
    child.stdout!.on('data', (data: string) => {
      buffer += data;
      let newline = buffer.indexOf('\n');
      while (newline !== -1) {
        const line = buffer.slice(0, newline).trim();
        buffer = buffer.slice(newline + 1);
        newline = buffer.indexOf('\n');
        if (!line) continue;
        try {
          const event = JSON.parse(line) as any;
          if (event.type === 'thread.started' && event.thread_id) this.threadId = event.thread_id;
          if (event.type === 'item.completed' && event.item?.type === 'agent_message' && event.item.text) {
            const text = String(event.item.text);
            fullText += text;
            handlers.onChunk(text);
          }
        } catch {
          // Ignore non-JSON diagnostic lines from the CLI.
        }
      }
    });
    child.stderr!.setEncoding('utf8');
    child.stderr!.on('data', (data: string) => (stderrTail = (stderrTail + data).slice(-2_000)));
    child.on('error', (error) => {
      this.current = null;
      handlers.onError(`Failed to launch ${this.binary}: ${error.message}`);
    });
    child.on('close', (code) => {
      this.current = null;
      if (code === 0 || fullText) handlers.onDone(fullText, this.threadId);
      else handlers.onError(`Agent exited with code ${code}. ${stderrTail.trim()}`.trim());
    });
  }
}
