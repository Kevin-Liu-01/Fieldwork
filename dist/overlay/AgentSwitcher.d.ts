import React from 'react';
import type { AgentRuntimeConfig, SupportedAgentProvider } from '../agentAdapter.js';
interface AgentSwitcherProps {
    agents: AgentRuntimeConfig[];
    onChange: (provider: SupportedAgentProvider, patch: Partial<Pick<AgentRuntimeConfig, 'active' | 'model' | 'effort'>>) => void;
}
export declare function AgentBrandIcon({ provider, size }: {
    provider: SupportedAgentProvider;
    size?: number;
}): React.JSX.Element;
export declare function AgentSwitcher({ agents, onChange }: AgentSwitcherProps): React.JSX.Element;
export {};
//# sourceMappingURL=AgentSwitcher.d.ts.map