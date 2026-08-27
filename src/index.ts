// Fieldwork public API.

export type {
  TokenDefinition,
  DesignSystemConfig,
  UIElementAudit,
  AuditViolation,
  ComponentSuggestion,
  UIStateSnapshot,
  DrawingAnnotation,
  DrawingSnapshot,
  AgentInstruction,
  FieldworkState,
  DesignIDEState,
  DesignSystemEvaluationResult
} from './types.js';
export { ComponentLibrary } from './types.js';

export { DesignSystemEvaluator } from './designSystemEvaluator.js';

export {
  COMPONENT_LIBRARY_INDEX,
  COMPONENT_CATEGORIES,
  getComponentLibraryByNeed,
  getComponentsByCategory,
  type ComponentLibraryEntry
} from './componentLibrary.js';

export { startDaemon, daemonAlive, daemonHealth, type DaemonOptions, type Daemon, type DaemonHealth } from './daemon.js';
export { fieldwork, type FieldworkPluginOptions, designIDE, type DesignIDEPluginOptions } from './vite-plugin.js';
export { ClaudeCodeAdapter, type ClaudeCodeAdapterOptions } from './claudeCodeAdapter.js';
export { CodexAdapter, type CodexAdapterOptions } from './codexAdapter.js';
export type {
  AgentAdapter,
  AgentEffort,
  AgentProvider,
  AgentRunOptions,
  AgentRuntimeConfig,
  StreamHandlers,
  SupportedAgentProvider
} from './agentAdapter.js';
export { DESIGN_FIXTURES, type DesignFixture } from './designFixtures.js';
export {
  FIELDWORK_CAPABILITIES,
  formatCapabilitiesForAgent,
  getFieldworkCapabilities,
  getFieldworkCapability,
  type FieldworkCapability,
  type FieldworkCapabilityKind,
  type FieldworkCapabilitySource,
  type FieldworkCapabilityStage,
  type FieldworkCapabilityStatus
} from './fieldworkCapabilities.js';
export {
  DEFAULT_DAEMON_PORT,
  type AgentSelection,
  type ClientMessage,
  type ConversationMessage,
  type ServerMessage,
  type VersionRecord,
  type DesignBrief
} from './protocol.js';

import type { DesignSystemConfig, TokenDefinition } from './types.js';

/** Inject the overlay into any running page by loading the daemon's bundle. */
export function injectOverlay(options: { port?: number } = {}): void {
  const port = options.port ?? 9876;
  (window as any).__FIELDWORK_PORT__ = port;
  const script = document.createElement('script');
  script.src = `http://127.0.0.1:${port}/overlay.js`;
  script.defer = true;
  document.head.appendChild(script);
}

/** Parse a DESIGN.md-style token table into a DesignSystemConfig. */
export function parseDesignSystemMarkdown(markdown: string): DesignSystemConfig {
  const lines = markdown.split('\n');
  const tokens: Record<string, TokenDefinition> = {};

  let inTokensSection = false;
  for (const line of lines) {
    if (line.includes('## Token')) {
      inTokensSection = true;
      continue;
    }
    if (inTokensSection && line.startsWith('| `')) {
      const match = line.match(/\| `([^`]+)` \| ([^|]+) \| ([^|]+) \|/);
      if (match) {
        const [, name, value, category] = match;
        tokens[name.trim()] = {
          name: name.trim(),
          value: value.trim(),
          category: category.trim() as TokenDefinition['category'],
          tier: 'primitive'
        };
      }
    }
  }

  return {
    name: 'Custom Design System',
    version: '1.0.0',
    tokens,
    presets: {},
    enforceRules: {
      banHardcodedColors: true,
      banArbitrarySpacing: true,
      banRandomZIndex: true,
      requireTokenDocumentation: true
    }
  };
}
