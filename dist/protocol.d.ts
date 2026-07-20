import type { DesignSystemEvaluationResult, UIElementAudit } from './types.js';
import type { AgentProvider } from './agentAdapter.js';
export declare const DEFAULT_DAEMON_PORT = 9876;
export interface DesignBrief {
    id: string;
    objective: string;
    audience: string;
    direction: string;
    tension: string;
    forbidden: string;
    acceptanceCriteria: string[];
    fixtureIds: string[];
    status: 'draft' | 'locked';
    updatedAt: number;
}
/** Stored version record (screenshot lives on disk, served over HTTP). */
export interface VersionRecord {
    id: string;
    name: string;
    timestamp: number;
    url: string;
    /** HTTP path on the daemon serving the screenshot png. */
    screenshotPath: string;
    note?: string;
    status?: 'draft' | 'approved' | 'rejected';
    /** A source-tree snapshot was captured and can be restored deliberately. */
    workspaceCaptured?: boolean;
    audit?: {
        health: number;
        tokenCoverage: number;
    };
    parentVersionId?: string;
    evidence?: {
        selectedElement?: string;
        drawingPath?: string;
        briefId?: string;
        brief?: DesignBrief;
        messageCount: number;
    };
}
export interface ConversationArtifact {
    kind: 'page' | 'dom' | 'audit' | 'drawing' | 'brief' | 'response' | 'error';
    label: string;
    detail?: string;
    path?: string;
}
export interface ConversationMessage {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: number;
    status?: 'streaming' | 'complete' | 'error';
    artifacts?: ConversationArtifact[];
}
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
    audit?: {
        health: number;
        tokenCoverage: number;
    };
    context?: {
        selectedElement?: string;
        drawingPath?: string;
    };
}
export interface BriefUpdateIn {
    type: 'brief-update';
    brief: DesignBrief;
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
export interface TokenUpdateIn {
    type: 'token-update';
    name: string;
    value: string;
}
export interface ClearSessionIn {
    type: 'clear-session';
}
export interface UpdateVersionIn {
    type: 'update-version';
    id: string;
    status?: VersionRecord['status'];
    name?: string;
    note?: string;
}
export interface DeleteVersionIn {
    type: 'delete-version';
    id: string;
}
export interface RestoreVersionIn {
    type: 'restore-version';
    id: string;
    confirm: true;
}
export interface PromoteVersionIn {
    type: 'promote-version';
    id: string;
}
export type ClientMessage = AgentMessageIn | CaptureVersionIn | DrawingSnapshotIn | ListVersionsIn | AuditReportIn | AbortAgentIn | TokenUpdateIn | ClearSessionIn | UpdateVersionIn | DeleteVersionIn | RestoreVersionIn | PromoteVersionIn | BriefUpdateIn;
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
export interface VersionUpdatedOut {
    type: 'version-updated';
    version: VersionRecord;
}
export interface VersionDeletedOut {
    type: 'version-deleted';
    id: string;
}
export interface VersionRestoredOut {
    type: 'version-restored';
    id: string;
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
    agentProvider: AgentProvider;
    projectRoot: string;
    projectName: string;
}
export interface SessionOut {
    type: 'session';
    messages: ConversationMessage[];
}
export interface SessionClearedOut {
    type: 'session-cleared';
}
export interface TokenUpdatedOut {
    type: 'token-updated';
    name: string;
    value: string;
}
export interface BriefOut {
    type: 'brief';
    brief: DesignBrief;
}
export type ServerMessage = AgentChunkOut | AgentDoneOut | AgentErrorOut | VersionSavedOut | VersionUpdatedOut | VersionDeletedOut | VersionRestoredOut | VersionsOut | DrawingSavedOut | HelloOut | SessionOut | SessionClearedOut | TokenUpdatedOut | BriefOut;
//# sourceMappingURL=protocol.d.ts.map