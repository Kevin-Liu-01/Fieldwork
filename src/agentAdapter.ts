export type AgentProvider = 'claude' | 'codex' | 'none';

export interface StreamHandlers {
  onChunk: (text: string) => void;
  onDone: (fullText: string, sessionId?: string) => void;
  onError: (message: string) => void;
}

export interface AgentAdapter {
  readonly provider: Exclude<AgentProvider, 'none'>;
  isAvailable(): boolean;
  readonly busy: boolean;
  abort(): void;
  send(prompt: string, handlers: StreamHandlers): void;
}

export const DESIGN_IDE_SYSTEM_PROMPT = [
  'You are embedded in Design IDE, a browser-native visual development environment.',
  'The user is looking at the running app and may provide a selected DOM element, design audit,',
  'token changes, source fixtures, or an annotated screenshot. Read the project instructions first.',
  'When asked to change the interface, edit the project source directly, preserve its product identity,',
  'verify the real app, and report the files and checks that prove the visible result.'
].join(' ');
