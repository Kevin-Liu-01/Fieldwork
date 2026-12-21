import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AgentMark} from '../src/overlay/AgentMark';
import {ReplayEditor} from '../src/overlay/CodePanel';
import {Check,Code,Pencil,Play,RotateCcw,ArrowUp,User,X} from '../src/overlay/StudioIcons';
import type {DemoHistory} from '../src/overlay/frame/DemoHistory';
import {milestones,steps} from './milestones';
import {atTime,timeline,unit,type Timeline} from './replay';

type Props=React.ComponentProps<DemoHistory['Replay']>&{sheets:Record<string,string>};
type Frame=ReturnType<typeof atTime>;
const grid=milestones[0].id;
const clock=(time:number)=>'0:'+String(Math.floor(time)).padStart(2,'0');

function Canvas({plan,frame,ready,fail}:{plan:Timeline;frame:Frame;ready:()=>void;fail:()=>void}){
  const tray=useRef<HTMLDivElement>(null);
  const [doc,setDoc]=useState<Document>();
  const [scale,setScale]=useState(1);
  const [target,setTarget]=useState({x:0,y:0,w:0,h:0});
  const {css,search,renamed,query,index,phase,drawing}=frame;
  const first=plan.id===grid;
  const width=390,height=first?480:606;
  useLayoutEffect(()=>{
    const ro=new ResizeObserver(([entry])=>{
      const box=entry.contentRect;
      setScale(Math.min(box.width/width,box.height/height,1.25));
    });
    ro.observe(tray.current!);
    return ()=>ro.disconnect();
  },[]);
  useLayoutEffect(()=>{
    if(!doc)return;
    const sheet=doc.querySelector('style[data-replay]');
    if(!sheet)return;
    if(sheet.textContent!==css)sheet.textContent=css;
    const field=doc.querySelector<HTMLElement>('.trail-search')!;
    const input=doc.querySelector<HTMLInputElement>('#trail-query')!;
    doc.querySelector<HTMLElement>('.trail-filters')!.style.marginBottom=first && !css.includes('.trail-search +')?'0':'';
    field.style.display=search?'':'none';
    if(input.value!==query){
      input.value=query;
      input.dispatchEvent(new Event('input'));
    }
    const picker=doc.querySelector<HTMLElement>('#trail-picker')!;
    const card=picker.querySelector<HTMLElement>(first?'[data-trail=lavaredo]':'[data-trail=seceda]')!;
    const name=card.querySelector('strong')!;
    if(plan.turns.length>1){
      name.textContent=first?(renamed?'Tre Cime':'Lavaredo'):(renamed?'Seceda Ridge':'Granis');
      if(first)doc.querySelector('#title')!.textContent=name.textContent;
    }
    const anchor=search?field:doc.querySelector<HTMLElement>('.trail-filters')!;
    const win=doc.defaultView!;
    win.scrollTo(0,win.scrollY+anchor.getBoundingClientRect().top-(search?76:136));
    const focus=index?name:first && phase==='Editing' && search?field:picker;
    const rect=focus.getBoundingClientRect();
    setTarget({x:rect.left,y:rect.top,w:rect.width,h:rect.height});
  },[doc,css,search,renamed,query,phase,index,plan,first]);
  const x=target.x+target.w*.50,y=target.y+(first?54:target.h*.5);
  const dx=first?-154:172,dy=first?78:-188;
  const progress=unit(drawing*1.23);
  const ink=!!frame.step.drawing && drawing>0 && (phase==='Drawing'||phase==='Prompt'||phase==='Sent');
  return <div className="rp-stage" ref={tray}>
    <div className="rp-device" style={{width,height,transform:'scale('+scale+')'}}>
      <iframe title="Altura replay canvas" tabIndex={-1} src={'/?version='+plan.base+'#lavaredo'}
        onLoad={async e=>{
          const page=e.currentTarget.contentDocument;
          if(!page?.querySelector('.trail-search'))return fail();
          const sheet=page.createElement('style');
          sheet.dataset.replay='';
          sheet.textContent=plan.css;
          page.querySelector('link[href$="guide.css"]')!.replaceWith(sheet);
          page.documentElement.style.overflow='hidden';
          await page.fonts.ready;
          setDoc(page);
          ready();
        }}/>
      {ink && <svg className="rp-ink" width={width} height={height} aria-hidden="true">
        <g transform={'translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')'}
          fill="none" stroke="#339fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
          <path d={'M'+Math.hypot(dx,dy)+' 0H0'} pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress}/>
          <path d="M16 -8L0 0L16 8" pathLength="1" strokeDasharray="1" strokeDashoffset={1-unit((drawing-.8)*5)}/>
        </g>
        {drawing<1 && <circle cx={x+dx*(1-progress)} cy={y+dy*(1-progress)} r="5" fill="#2498ff" stroke="white" strokeWidth={2}/>}
      </svg>}
      {phase==='Editing' && <div className="rp-focus" style={{left:target.x,top:target.y,width:target.w,height:target.h}}/>}
    </div>
  </div>;
}

function Chat({plan,frame}:{plan:Timeline;frame:Frame}){
  const {phase,index,typed}=frame;
  const chat=useRef<HTMLDivElement>(null);
  const sent=phase!=='Drawing' && phase!=='Prompt';
  useLayoutEffect(()=>{
    const el=chat.current!;
    el.scrollTop=el.scrollHeight;
  },[index,sent,typed,phase]);
  return <div className="rp-chat" ref={chat}>
    {steps[plan.id].slice(0,index+1).map((turn,i)=>{
      const draft=i===index && !sent;
      const done=i<index || phase==='Done';
      return <React.Fragment key={i}>
        <div className="rp-request" data-draft={draft}>
          <strong><User size={14}/>You
            {turn.drawing && <a href={turn.drawing} target="_blank" rel="noreferrer"><Pencil size={12}/>Drawing</a>}
            {draft?<ArrowUp size={15}/>:<Check size={14}/>}
          </strong>
          {draft && !typed?<p>{turn.drawing?'Mark the trail list…':'Describe a change…'}</p>:<span>{turn.prompt.slice(0,draft?Math.floor(turn.prompt.length*typed):undefined)}</span>}
        </div>
        {!draft && <div className="rp-response">
          <AgentMark provider="codex" size={17}/>
          <div><strong>Codex</strong>{done?<p>{turn.change}</p>:<small>{phase==='Sent'?'Reading the request…':'Writing '+frame.file}</small>}</div>
        </div>}
      </React.Fragment>;
    })}
  </div>;
}

function Player({plan}:{plan:Timeline}){
  const [time,setTime]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [speed,setSpeed]=useState(1);
  const [loaded,setLoaded]=useState(false);
  const [failed,setFailed]=useState(false);
  const end=time>=plan.duration;
  const frame=atTime(plan,time);
  const pause=()=>setPlaying(false);
  const toggle=()=>{
    if(end)setTime(0);
    setPlaying(!playing || end);
  };
  useEffect(()=>{
    if(!playing || !loaded || end)return;
    let last=performance.now(),raf=0;
    function tick(now:number){
      const dt=now-last;
      if(dt>=32){
        last=now;
        if(!document.hidden)setTime(t=>Math.min(plan.duration,t+Math.min(dt,125)*speed/1000));
      }
      raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[playing,speed,loaded,end,plan]);
  if(failed)return <p role="alert">The Altura canvas couldn’t load. Close and try replaying again.</p>;
  return <>
    <div className="rp-workspace">
      <Canvas plan={plan} frame={frame} ready={()=>setLoaded(true)} fail={()=>setFailed(true)}/>
      <aside>
        <Chat plan={plan} frame={frame}/>
        <div className="rp-file" data-editing={frame.phase==='Editing'}><Code size={15}/>{frame.file}
          <small role="status">{end?'Complete':frame.phase}</small>
        </div>
        <ReplayEditor file={frame.file} text={frame.text} cursor={frame.cursor} pause={pause}/>
      </aside>
    </div>
    <footer>
      <button className="dide-btn" disabled={!loaded} aria-label={end?'Play again':playing?'Pause replay':'Resume replay'} onClick={toggle}>
        {end?<RotateCcw size={16}/>:playing?<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>:<Play size={16}/>}
      </button>
      <time>{clock(time)} / {clock(plan.duration)}</time>
      <input type="range" aria-label="Replay position" min={0} max={plan.duration} step=".01" value={time}
        aria-valuetext={clock(time)+' · '+frame.phase} onChange={e=>{pause();setTime(e.currentTarget.valueAsNumber);}}/>
      <button aria-label="Playback speed" onClick={()=>setSpeed(speed===2 ? .5 : speed===.5 ? 1 : 2)}>{speed}×</button>
    </footer>
  </>;
}

export function Replay({sheets,version,close,edit}:Props){
  const dialog=useRef<HTMLDialogElement>(null);
  const [plan,setPlan]=useState<Timeline>();
  const [error,setError]=useState(false);
  useLayoutEffect(()=>{
    const element=dialog.current!;
    element.showModal();
    return ()=>element.close();
  },[]);
  useEffect(()=>{
    const controller=new AbortController();
    const file=version.id===milestones[milestones.length-1].id?'/guide.js':'/guide-'+version.id+'.js';
    fetch(file,{signal:controller.signal}).then(r=>r.text()).then(js=>{
      if(!controller.signal.aborted)setPlan(timeline(version.id,sheets,js));
    }).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>controller.abort();
  },[version,sheets]);
  return <dialog ref={dialog} className="rp-player" aria-label="Version replay" data-design-ide="replay"
    onCancel={close} onKeyDown={e=>e.stopPropagation()} onWheel={e=>e.stopPropagation()}>
    <header>
      <div><strong>{version.name}</strong><small>Reconstructed replay</small></div>
      <button onClick={edit}><Pencil size={14}/>Edit on canvas</button>
      <button aria-label="Close replay" onClick={close}><X size={16}/></button>
    </header>
    {plan?<Player plan={plan}/>:<p role="status">{error?'Replay unavailable. Refresh the page to try again.':'Opening replay…'}</p>}
  </dialog>;
}
