import React from 'react';
import codex from '@lobehub/icons-static-svg/icons/codex-color.svg';
import claude from '@lobehub/icons-static-svg/icons/claudecode-color.svg';
import type {AgentProvider} from '../agentAdapter.js';
import {Terminal} from './StudioIcons.js';

export const agentName = {codex:'Codex',claude:'Claude Code',none:'No agent'};

export function AgentMark({provider,size=18}: {provider:AgentProvider;size?:number}) {
  if (provider==='none') return <Terminal size={size}/>;
  return <img className="dide-agent-mark" data-provider={provider} alt="" aria-hidden="true"
    width={size} height={size} src={provider==='claude'?claude:codex} />;
}
