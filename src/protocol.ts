// WebSocket protocol shared between daemon and overlay client.
import type { DesignSystemEvaluationResult, UIElementAudit } from './types.js';

export const DEFAULT_DAEMON_PORT = 9876;

/** Stored version record (screenshot lives on disk, served over HTTP). */
export interface VersionRecord {
  id: string;
  name: string;
  timestamp: number;
  url: string;
  /** HTTP path on the daemon serving the screenshot png. */
  screenshotPath: string;
  note?: string;
}

// ---- Client -> Server ----

export interface AgentMessageIn {
  type: 'agent-message';
  content: string;
  /** Optional context injected into the prompt (selected element, audit, etc). */
  context?: {
    url?: string;
    selectedElement?: string;
    audit?: UIElementAudit | null;
    pageAudit?: DesignSystemEvaluationResult | null;
    /** HTTP path of an annotated drawing saved on the daemon. */
    drawingPath?: string;
  };
}

export interface CaptureVersionIn {
  type: 'capture-version';
  name: string;
  url: string;
  /** data:image/png;base64,... */
  screenshot: string;
  note?: string;
}

export interface DrawingSnapshotIn {
  type: 'drawing-snapshot';
  /** data:image/png;base64,... — page screenshot with annotations baked in. */
  screenshot: string;
  note?: string;
  /** If true, forward straight to the agent with the note as instruction. */
  sendToAgent?: boolean;
  url?: string;
}

export interface ListVersionsIn {
  type: 'list-versions';
}

export interface AuditReportIn {
  type: 'audit-report';
  url: string;
  result: DesignSystemEvaluationResult;
}

export interface AbortAgentIn {
  type: 'abort-agent';
}

export type ClientMessage =
  | AgentMessageIn
  | CaptureVersionIn
  | DrawingSnapshotIn
  | ListVersionsIn
  | AuditReportIn
  | AbortAgentIn;

// ---- Server -> Client ----

export interface AgentChunkOut {
  type: 'agent-chunk';
  content: string;
}

export interface AgentDoneOut {
  type: 'agent-done';
  /** Full final response text. */
  content: string;
  sessionId?: string;
}

export interface AgentErrorOut {
  type: 'agent-error';
  message: string;
}

export interface VersionSavedOut {
  type: 'version-saved';
  version: VersionRecord;
}

export interface VersionsOut {
  type: 'versions';
  versions: VersionRecord[];
}

export interface DrawingSavedOut {
  type: 'drawing-saved';
  path: string;
}

export interface HelloOut {
  type: 'hello';
  agentAvailable: boolean;
  projectRoot: string;
}

export type ServerMessage =
  | AgentChunkOut
  | AgentDoneOut
  | AgentErrorOut
  | VersionSavedOut
  | VersionsOut
  | DrawingSavedOut
  | HelloOut;
