import React from 'react';
import {AgentMark} from '../AgentMark.js';
import {ArrowUpRight, Check, ChevronDown, Code, Pencil, User} from '../StudioIcons.js';
import type {EditorBuffer} from '../sourceEditor.js';
import type {VersionRecord} from '../../protocol.js';
import type {Viewport} from './viewport.js';

export type VersionStep = {
  prompt:string; drawing?:string; change:string; files:string[]; code:string; commit?:string;
};
export type DemoHistory = {
  active:string;
  steps:Record<string,VersionStep[]>;
  initialReplay?:VersionRecord;
  Replay:React.ComponentType<{version:VersionRecord;close:()=>void;edit:()=>void}>;
  load(id:string,buffer?:EditorBuffer):EditorBuffer;
  mount(doc:Document):void;
  capture(buffer:EditorBuffer|undefined,viewport:Viewport,page:Document):void;
  viewport(id:string):Viewport | undefined;
};

export function DemoSteps({version,steps,expanded}:{
  version:VersionRecord; steps:VersionStep[]; expanded:boolean;
}) {
  return <details className="dide-process" open={expanded}>
    <summary><AgentMark provider="codex" size={16}/>Prompts &amp; changes
      <small>{steps.length} {steps.length===1?'step':'steps'}</small><ChevronDown size={14}/></summary>
    {steps.map(step=><section key={step.prompt}>
      <div className="dide-process-label"><User size={15}/>Prompt</div>
      <p>{step.prompt}</p>
      {step.drawing && <a className="dide-drawing-link" href={step.drawing} target="_blank" rel="noreferrer">
        <img loading="lazy" src={step.drawing} alt="Original arrow pointing at the Altura trail list"/>
        <span><Pencil size={13}/>View drawing<ArrowUpRight size={13}/></span>
      </a>}
      <div className="dide-process-label"><AgentMark provider="codex" size={16}/>Codex
        <a target="_blank" rel="noreferrer" href={step.commit?version.url.replace(version.id,step.commit):version.url}>
          {step.commit??version.id}<ArrowUpRight size={13}/>
        </a>
      </div>
      <p>{step.change}</p>
      <details className="dide-excerpt">
        <summary><Code size={15}/>{step.files.join(' · ')}<ChevronDown size={14}/></summary>
        <pre>{step.code}</pre>
      </details>
    </section>)}
  </details>;
}

export function DemoVersion({version,index,active,onLoad}:{
  version:VersionRecord;index:number;active:boolean;onLoad:()=>void;
}) {
  return <button className="dide-load-version" onClick={onLoad} aria-label={'Edit '+version.name+' on canvas'}>
    <img src={version.screenshotPath} alt=""/>
    <span>
      <small>V{index+1}{active && <><Check size={12}/>On canvas</>}</small>
      <strong>{version.name}</strong>
      <span>{version.note}</span>
    </span>
  </button>;
}
