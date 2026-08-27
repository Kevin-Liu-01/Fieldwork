export type SupportedAgentProvider = 'claude' | 'codex';
export type AgentProvider = SupportedAgentProvider | 'none';
export type AgentEffort = 'low' | 'medium' | 'high' | 'xhigh' | 'max';

export interface AgentRunOptions {
  model?: string;
  effort?: AgentEffort;
}

export interface AgentRuntimeConfig extends AgentRunOptions {
  provider: SupportedAgentProvider;
  label: string;
  active: boolean;
  available: boolean;
  busy: boolean;
  models: string[];
  efforts: AgentEffort[];
}

export interface StreamHandlers {
  onChunk: (text: string) => void;
  onDone: (fullText: string, sessionId?: string) => void;
  onError: (message: string) => void;
}

export interface AgentAdapter {
  readonly provider: SupportedAgentProvider;
  isAvailable(): boolean;
  readonly busy: boolean;
  abort(): void;
  reset(): void;
  send(prompt: string, handlers: StreamHandlers, options?: AgentRunOptions): void;
}

export const FIELDWORK_SYSTEM_PROMPT = [
  'You are embedded in Fieldwork, a browser-native visual development environment.',
  'The user is looking at the running app and may provide a selected DOM element, design audit,',
  'token changes, source fixtures, or an annotated screenshot. Read the project instructions first.',
  'When asked to change the interface, edit the project source directly, preserve its product identity,',
  'verify the real app, and report the files and checks that prove the visible result.'
].join(' ');
