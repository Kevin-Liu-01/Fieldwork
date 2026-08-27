import React from 'react';
import { ClaudeCode, CodexOpenai } from '@thesvg/react';
import { BrainCircuit, ChevronDown, Power, Settings2 } from 'lucide-react';
import type { AgentEffort, AgentRuntimeConfig, SupportedAgentProvider } from '../agentAdapter.js';

interface AgentSwitcherProps {
  agents: AgentRuntimeConfig[];
  onChange: (provider: SupportedAgentProvider, patch: Partial<Pick<AgentRuntimeConfig, 'active' | 'model' | 'effort'>>) => void;
}

export function AgentBrandIcon({ provider, size = 20 }: { provider: SupportedAgentProvider; size?: number }) {
  const props = { width: size, height: size, 'aria-hidden': true } as const;
  return provider === 'codex'
    ? <CodexOpenai {...props} variant="mono" />
    : <ClaudeCode {...props} variant="color" />;
}

function settingLabel(value: string | undefined, fallback: string): string {
  return !value || value === 'default' ? fallback : value;
}

export function AgentSwitcher({ agents, onChange }: AgentSwitcherProps) {
  const active = agents.filter((agent) => agent.active && agent.available);
  return (
    <section className="dide-agent-switchboard" aria-label="Local coding agents">
      <header className="dide-agent-switchboard-head">
        <div>
          <span className="dide-eyebrow">Local agents</span>
          <strong>{active.length === 0 ? 'Choose a worker' : active.length === 1 ? active[0].label : `${active.length} agents active`}</strong>
        </div>
        <span className="dide-agent-count" data-active={active.length > 0}>
          <i />{active.length > 0 ? `${active.length} connected` : 'offline'}
        </span>
      </header>

      <div className="dide-agent-list">
        {agents.map((agent) => (
          <article className="dide-agent-card" data-active={agent.active} data-available={agent.available} key={agent.provider}>
            <div className="dide-agent-card-main">
              <span className="dide-agent-brand" data-provider={agent.provider}>
                <AgentBrandIcon provider={agent.provider} size={22} />
              </span>
              <span className="dide-agent-identity">
                <strong>{agent.label}</strong>
                <small>{agent.available ? agent.busy ? 'working on this localhost' : 'CLI ready' : 'CLI not installed'}</small>
              </span>
              <button
                type="button"
                className="dide-agent-power"
                role="switch"
                aria-checked={agent.active}
                aria-label={`${agent.active ? 'Deactivate' : 'Activate'} ${agent.label}`}
                disabled={!agent.available}
                onClick={() => onChange(agent.provider, { active: !agent.active })}
              >
                <Power size={13} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {active.map((agent) => (
        <div className="dide-agent-settings" key={`${agent.provider}-settings`}>
          <label>
            <span><Settings2 size={10} />{agent.label} model</span>
            <span className="dide-agent-select">
              <select
                aria-label={`${agent.label} model`}
                value={agent.model ?? 'default'}
                onChange={(event) => onChange(agent.provider, { model: event.target.value })}
              >
                {agent.models.map((model) => <option value={model} key={model}>{settingLabel(model, 'Use CLI default')}</option>)}
              </select>
              <ChevronDown size={10} />
            </span>
          </label>
          <label>
            <span><BrainCircuit size={10} />Thinking</span>
            <span className="dide-effort-picker">
              {agent.efforts.map((effort: AgentEffort) => (
                <button
                  type="button"
                  key={effort}
                  aria-label={`${agent.label} ${effort} thinking`}
                  aria-pressed={agent.effort === effort}
                  data-active={agent.effort === effort}
                  onClick={() => onChange(agent.provider, { effort })}
                >
                  {effort === 'medium' ? 'med' : effort}
                </button>
              ))}
            </span>
          </label>
        </div>
      ))}
    </section>
  );
}
