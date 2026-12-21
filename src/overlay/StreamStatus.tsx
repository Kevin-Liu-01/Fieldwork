import React, {useLayoutEffect, useRef, useState} from 'react';
import { AlertCircle, Check, CircleStop, Eye } from './StudioIcons.js';
import {elementFor,cssSelectorFor} from './elementPicker.js';
import {canvasSpace} from './frame/canvasSpace.js';
import {glide,workPoint,type Point} from './cursorPath.js';
import type {AgentPhase} from '../protocol.js';

export type RunState = {
  phase: AgentPhase | 'review' | 'success' | 'error' | 'stopped' | 'warning';
  target?: string;
  targets?: string[];
  detail?: string;
  start: number;
  elapsed?: number;
};

const names: Record<RunState['phase'],string> = {
  composing:'Composing',persisted:'Editing live',
  starting:'Starting', matching:'Codex working', generating:'Building patch', reading:'Checking source',
  editing:'Editing', changed:'Saved', checking:'Checking page', replying:'Replying', searching:'Finding references',
  review:'Agent finished', success:'Done', error:'Failed', stopped:'Stopped', warning:'Check preview'
};

export function StreamLabel({run,preview}: {run:RunState;preview?:boolean}) {
  const [now,setNow] = useState(Date.now);
  useLayoutEffect(() => {
    if (run.elapsed !== undefined) return;
    const timer = setInterval(() => setNow(Date.now()),200);
    return () => clearInterval(timer);
  },[run.elapsed,run.start]);
  const duration = (run.elapsed ?? Math.max(0,now - run.start))/1000;
  const Icon = run.phase === 'review' ? Eye : run.phase === 'success' ? Check : run.phase === 'stopped' ? CircleStop : AlertCircle;
  return <span className="dide-stream" data-phase={run.phase} title={run.detail}>
    {run.elapsed === undefined ? <span className="dide-pulse" aria-hidden="true"><i/><i/><i/></span> : <Icon size={14}/>}
    <span className="dide-phase" key={run.phase}>{preview ? 'Preview · ' : ''}{names[run.phase]}</span>
    {run.detail && <span className="dide-stream-detail">{run.detail}</span>}
    <small>{duration.toFixed(duration < 10 ? 1 : 0)}s</small>
  </span>;
}

export function StreamTarget({run,page}: {run:RunState;page:Document}) {
  const pointer=useRef<HTMLDivElement>(null);
  const outline=useRef<HTMLDivElement>(null);
  const current=useRef(run);
  useLayoutEffect(()=>{current.current=run;});
  useLayoutEffect(()=>{
    const view=page.defaultView!;
    const cursor=pointer.current!,ring=outline.current!;
    const panel=document.querySelector('.dide-context-panel');
    const dock=document.querySelector('.dide-bottom');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let changed:HTMLElement|null=null;
    let replacement:string|undefined;
    let selected:HTMLElement|null=null;
    let lastSelector:string|undefined;
    let active:HTMLElement|null=null;
    let position:Point,from:Point;
    let started=0,departed=0,duration=0,frame=0,returning=false;
    const onRender=(event:Event)=>{
      const node=(event as CustomEvent).detail;
      if (!(node instanceof view.HTMLElement) || !node.isConnected || node.closest('[data-design-ide]') ||
          node.matches('html,body,main,[role=main],#root,#app')) return;
      changed=node;
      replacement=cssSelectorFor(node);
    };
    const draw=(now:number)=>{
      const state=current.current;
      const elapsed=now-(started || now);
      const done=state.elapsed!==undefined;
      const limit=panel?.getAttribute('aria-hidden')==='false' ? panel.getBoundingClientRect().left : innerWidth;
      const base=dock?.getBoundingClientRect();
      const tray=dock?.querySelector<HTMLElement>('.dide-dock-stack');
      const origin={x:base?.width ? base.left+base.width*.65 : limit/2,y:base?.height ? base.top-(tray?.offsetHeight ?? 0)+10 : innerHeight-20};
      if (!started) {started=now;position=from=origin;}
      const marks=state.targets;
      const selector=marks?.length ? marks[Math.floor(elapsed/2300)%marks.length] : state.target;
      if (selector!==lastSelector || !selected?.isConnected) {
        lastSelector=selector;
        selected=elementFor(selector,page);
      }
      if (replacement && !changed?.isConnected) changed=elementFor(replacement,page);
      const el=changed?.getClientRects().length ? changed : selected;
      const rect=el && canvasSpace(page).bounds(el);
      const style=el && view.getComputedStyle(el);
      const visible=rect && rect.width && rect.height && style?.visibility==='visible' && style.opacity!=='0' &&
        rect.top<innerHeight && rect.bottom>62 && rect.right>16 && rect.left<limit;
      // No inferred page-wide target. An untargeted edit stays at the dock
      // until a real component is supplied by a render event.
      const box=visible ? {
        left:Math.max(16,rect.left),top:Math.max(62,rect.top),
        width:Math.min(limit,rect.right)-Math.max(16,rect.left),
        height:Math.min(innerHeight,rect.bottom)-Math.max(62,rect.top)
      } : null;
      const target=box && box.width>0 && box.height>0 ? el : null;
      const next=done && !reduced.matches ? null : target;
      let aim=next && box ? workPoint(box,reduced.matches ? 0 : elapsed) : origin;
      if (active!==next || done!==returning) {
        departed=now;
        from=position;
        active=next;
        returning=done;
        duration=Math.min(done?420:660,220+Math.hypot(aim.x-from.x,aim.y-from.y)*.46);
      }
      const progress=reduced.matches || !duration ? 1 : Math.min(1,(now-departed)/duration);
      position=glide(from,aim,progress);
      const opacity=next ? Math.min(1,elapsed/140) : 1-progress;
      cursor.style.opacity=String(reduced.matches ? 0 : opacity);
      cursor.style.transform='translate3d('+(position.x-2)+'px,'+(position.y-2)+'px,0)';
      cursor.dataset.flip=String(position.x>limit-144);
      cursor.dataset.above=String(position.y>innerHeight-68);
      if (visible && rect && style) {
        ring.style.transform='translate3d('+rect.left+'px,'+rect.top+'px,0)';
        ring.style.width=rect.width+'px';
        ring.style.height=rect.height+'px';
        ring.style.borderRadius=style.borderRadius;
      }
      ring.style.opacity=String(!target ? 0 : done ? 1-progress : Math.min(1,progress*2));
      if (!done || progress<1) frame=requestAnimationFrame(draw);
    };
    view.addEventListener('design-ide:render',onRender);
    frame=requestAnimationFrame(draw);
    return ()=>{
      view.removeEventListener('design-ide:render',onRender);
      cancelAnimationFrame(frame);
    };
  },[page]);
  return <>
    <div ref={outline} className="dide-stream-target" aria-hidden="true" data-phase={run.phase} data-running={run.elapsed===undefined}/>
    <div ref={pointer} className="dide-agent-pointer" aria-hidden="true" data-phase={run.phase}>
      <svg width="23" height="26" viewBox="0 0 23 26" fill="currentColor">
        <path d="M2 2 21 14 12 15 7 23Z" stroke="#15161a" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
      <span>{names[run.phase]}</span>
    </div>
  </>;
}
