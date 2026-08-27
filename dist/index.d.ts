export type { TokenDefinition, DesignSystemConfig, UIElementAudit, AuditViolation, ComponentSuggestion, UIStateSnapshot, DrawingAnnotation, DrawingSnapshot, AgentInstruction, FieldworkState, DesignIDEState, DesignSystemEvaluationResult } from './types.js';
export { ComponentLibrary } from './types.js';
export { DesignSystemEvaluator } from './designSystemEvaluator.js';
export { COMPONENT_LIBRARY_INDEX, COMPONENT_CATEGORIES, getComponentLibraryByNeed, getComponentsByCategory, type ComponentLibraryEntry } from './componentLibrary.js';
export { startDaemon, daemonAlive, daemonHealth, type DaemonOptions, type Daemon, type DaemonHealth } from './daemon.js';
export { fieldwork, type FieldworkPluginOptions, designIDE, type DesignIDEPluginOptions } from './vite-plugin.js';
export { ClaudeCodeAdapter, type ClaudeCodeAdapterOptions } from './claudeCodeAdapter.js';
export { CodexAdapter, type CodexAdapterOptions } from './codexAdapter.js';
export type { AgentAdapter, AgentEffort, AgentProvider, AgentRunOptions, AgentRuntimeConfig, StreamHandlers, SupportedAgentProvider } from './agentAdapter.js';
export { DESIGN_FIXTURES, type DesignFixture } from './designFixtures.js';
export { FIELDWORK_CAPABILITIES, formatCapabilitiesForAgent, getFieldworkCapabilities, getFieldworkCapability, type FieldworkCapability, type FieldworkCapabilityKind, type FieldworkCapabilitySource, type FieldworkCapabilityStage, type FieldworkCapabilityStatus } from './fieldworkCapabilities.js';
export { DEFAULT_DAEMON_PORT, type AgentSelection, type ClientMessage, type ConversationMessage, type ServerMessage, type VersionRecord, type DesignBrief } from './protocol.js';
import type { DesignSystemConfig } from './types.js';
/** Inject the overlay into any running page by loading the daemon's bundle. */
export declare function injectOverlay(options?: {
    port?: number;
}): void;
/** Parse a DESIGN.md-style token table into a DesignSystemConfig. */
export declare function parseDesignSystemMarkdown(markdown: string): DesignSystemConfig;
//# sourceMappingURL=index.d.ts.map