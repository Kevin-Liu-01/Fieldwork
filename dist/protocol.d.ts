import type { DesignSystemEvaluationResult, UIElementAudit } from './types.js';
import type { AgentProvider, AgentActivity, SavedStyle, StyleChange } from './agentAdapter.js';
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
    recording?: {
        duration: number;
        events: number;
        incomplete: boolean;
    };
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
    kind: 'page' | 'dom' | 'audit' | 'drawing' | 'brief' | 'response' | 'error' | 'source' | 'file';
    changes?: StyleChange[];
    label: string;
    detail?: string;
    path?: string;
}
export interface ConversationMessage {
    id: string;
    provider?: AgentProvider;
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: number;
    status?: 'streaming' | 'complete' | 'error';
    artifacts?: ConversationArtifact[];
}
export interface AgentMessageIn {
    type: 'agent-message';
    explore?: boolean;
    references?: string[];
    content: string;
    /** Optional context injected into the prompt (selected element, audit, etc). */
    context?: {
        url?: string;
        selectedElement?: string;
        viewport?: {
            width: number;
            height: number;
            scrollX: number;
            scrollY: number;
        };
        /** Matched rules from the preview, for locating the source quickly. */
        styleHint?: string;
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
    ink?: InkEvent[];
    references?: string[];
    styleHint?: string;
    /** data:image/png;base64,... — page screenshot with annotations baked in. */
    screenshot: string;
    note?: string;
    /** If true, forward straight to the agent with the note as instruction. */
    sendToAgent?: boolean;
    marks?: Array<{
        tool: 'pen' | 'box' | 'arrow';
        selector: string;
        x: number;
        y: number;
        width: number;
        height: number;
    }>;
    viewport?: {
        width: number;
        height: number;
        scrollX: number;
        scrollY: number;
    };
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
export type ClientMessage = {
    type: 'discover-components';
} | {
    type: 'record-page';
    at: number;
    page: ReplayPage;
} | {
    type: 'record-frame';
    at: number;
    screenshot: string;
} | AgentMessageIn | CaptureVersionIn | DrawingSnapshotIn | ListVersionsIn | AuditReportIn | AbortAgentIn | TokenUpdateIn | ClearSessionIn | UpdateVersionIn | DeleteVersionIn | RestoreVersionIn | PromoteVersionIn | BriefUpdateIn;
export type AgentPhase = 'starting' | AgentActivity;
export interface AgentActivityOut {
    type: 'agent-activity';
    phase: AgentPhase;
    detail?: string;
    target?: string;
    targets?: string[];
    startedAt?: number;
}
export interface AgentChunkOut {
    type: 'agent-chunk';
    content: string;
}
export interface AgentDoneOut {
    type: 'agent-done';
    artifacts?: ConversationArtifact[];
    /** Full final response text. */
    content: string;
    sessionId?: string;
    saved?: SavedStyle;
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
export type ClientComponent = {
    file: string;
    name: string;
    exportName: string;
};
export interface HelloOut {
    autoDiscover?: boolean;
    clientComponents?: ClientComponent[];
    type: 'hello';
    canExplore?: boolean;
    agentBusy?: boolean;
    agentAvailable: boolean;
    agentProvider: AgentProvider;
    projectRoot: string;
    projectName: string;
}
export interface SessionOut {
    type: 'session';
    messages: ConversationMessage[];
    agentBusy?: boolean;
    stopped?: boolean;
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
export interface EditRange {
    from: number;
    to: number;
    removed?: number;
}
export interface Writing {
    file: string;
    text: string;
    cursor: number;
    before: string;
    files: string[];
}
export interface AgentEdit {
    type: 'agent-edit';
    file: string;
    line: number;
    code: string;
    text: string;
    ranges: EditRange[];
    files: string[];
}
export type ServerMessage = {
    type: 'client-components';
    components: ClientComponent[];
} | {
    type: 'capture-error';
    message: string;
} | {
    type: 'agent-writing';
    draft?: Writing;
} | {
    type: 'agent-append';
    added: string;
} | AgentEdit | {
    type: 'agent-styles';
    target: string;
    changes: StyleChange[];
} | {
    type: 'agent-artifacts';
    artifacts: ConversationArtifact[];
} | AgentActivityOut | AgentChunkOut | AgentDoneOut | AgentErrorOut | VersionSavedOut | VersionUpdatedOut | VersionDeletedOut | VersionRestoredOut | VersionsOut | DrawingSavedOut | HelloOut | SessionOut | SessionClearedOut | TokenUpdatedOut | BriefOut;
export type InkEvent = {
    at: number;
} & ({
    type: 'down';
    tool: 'pen' | 'box' | 'arrow';
    color: string;
    x: number;
    y: number;
} | {
    type: 'move';
    x: number;
    y: number;
} | {
    type: 'up' | 'undo' | 'redo' | 'clear';
} | {
    type: 'project';
    offsets: [number, number][];
});
export interface ReplayPage {
    width: number;
    height: number;
    x: number;
    y: number;
    path: string;
    html: string;
    scripts?: string[];
    components?: string[];
    sheets: {
        file: string;
        css: string;
        media: string;
    }[];
}
export type ReplayEvent = {
    at: number;
    program?: string;
    equivalentDraft?: string;
} & (InkEvent | {
    type: 'page';
    page: ReplayPage;
} | {
    type: 'source-save';
    file: string;
    text: string;
    line: number;
} | {
    type: 'frame';
    image: string;
} | {
    type: 'prompt';
    content: string;
    provider: AgentProvider;
} | {
    type: 'delta';
    content: string;
} | {
    type: 'stopped';
} | Extract<ServerMessage, {
    type: `agent-${string}`;
}>);
export interface Recording {
    format: 1;
    runtime?: string;
    program?: string;
    scripts?: Record<string, string>;
    playbackDuration?: number;
    events: ReplayEvent[];
    duration: number;
    incomplete: boolean;
}
//# sourceMappingURL=protocol.d.ts.map