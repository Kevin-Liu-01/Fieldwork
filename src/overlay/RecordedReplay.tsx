import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import type {Recording,VersionRecord} from '../protocol.js';
import {paint} from './marks.js';
import {playRecording,type ReplayState} from './replayState.js';
import {ReplayEditor} from './CodePanel.js';
import {AgentMark,agentName} from './AgentMark.js';
import {Code,Play,RotateCcw,User,X} from './StudioIcons.js';

const clock=(ms:number)=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
export function RecordedReplay({version,base,close}:{version:VersionRecord;base:string;close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [recording,setRecording]=useState<Recording>();
  const [error,setError]=useState(false);
  useLayoutEffect(()=>{
    const element=dialog.current!;
    element.showModal();
    const controller=new AbortController();
    fetch(base+'/api/recordings/'+version.id,{signal:controller.signal}).then(r=>r.json()).then(data=>{
      if(data.format!==1 || !Array.isArray(data.events))throw Error();
      setRecording(data);
    }).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>{controller.abort();element.close();};
  },[version.id,base]);
  return <dialog className="rp-player rp-recorded" aria-label="Version replay" ref={dialog} data-design-ide="replay"
    onKeyDown={e=>e.stopPropagation()} onWheel={e=>e.stopPropagation()} onCancel={close}>
    <header><div><strong>{version.name}</strong><small>{recording?.incomplete?'Partial recording':'Recorded'} · Local session</small></div>
      <button aria-label="Close replay" onClick={close}><X size={16}/></button></header>
    {recording?<Playback data={recording} base={base}/>:<p role="status">{error?'Recording unavailable.':'Opening recording…'}</p>}
  </dialog>;
}
function Surface({state,base}:{state:ReplayState;base:string}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [size,setSize]=useState([1,1]);
  useLayoutEffect(()=>{
    const ctx=canvas.current?.getContext('2d');
    if(!ctx)return;
    ctx.clearRect(0,0,size[0],size[1]);
    for(const stroke of state.strokes){
      ctx.save();
      if(stroke.anchor)ctx.translate(stroke.anchor.x,stroke.anchor.y);
      paint(ctx,stroke);
      ctx.restore();
    }
    if(state.active)paint(ctx,state.active);
  },[state,size]);
  return <div className="rp-stage">
    {state.image && <img alt="Recorded page" src={state.image.startsWith('data:')?state.image:base+state.image}
      onLoad={e=>setSize([e.currentTarget.naturalWidth,e.currentTarget.naturalHeight])}/>}
    <canvas ref={canvas} width={size[0]} height={size[1]} aria-label="Recorded drawing"/>
  </div>;
}

function Playback({data,base}:{data:Recording;base:string}){
  const play=useMemo(()=>playRecording(data),[data]);
  const [time,setTime]=useState(0);
  const [speed,setSpeed]=useState(1);
  const [running,setRunning]=useState(true);
  const [raw,setRaw]=useState(false);
  const chat=useRef<HTMLDivElement>(null);
  const end=time>=data.duration;
  const state=useMemo(()=>play(time),[play,time]);
  useLayoutEffect(()=>{
    const el=chat.current!;
    el.scrollTop=el.scrollHeight;
  },[state.chat.length,state.chat.at(-1)?.reply]);
  useEffect(()=>{
    if(!running || end)return;
    let last=performance.now(),raf=0;
    const tick=(now:number)=>{
      const dt=now-last;
      last=now;
      if(!document.hidden && dt>0)setTime(t=>Math.min(data.duration,t+dt*speed));
      raf=requestAnimationFrame(tick);
    };
    const reset=()=>{last=performance.now();};
    document.addEventListener('visibilitychange',reset);
    raf=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',reset);};
  },[running,speed,end,data]);
  const stream=!!state.raw && (raw || !state.file);
  return <>
    <div className="rp-workspace">
      <Surface base={base} state={state}/>
      <aside>
        <div className="rp-chat" ref={chat}>
          {!state.chat.length && <p>{end?'No prompts in this version.':'Recorded canvas'}</p>}
          {state.chat.map((turn,i)=><React.Fragment key={i}>
            <div className="rp-request"><strong><User size={14}/>You</strong>{turn.prompt}</div>
            <div className="rp-response"><AgentMark provider={turn.provider} size={17}/>
              <div><strong>{agentName[turn.provider]||'Agent'}</strong><p>{turn.reply}</p></div>
            </div>
          </React.Fragment>)}
        </div>
        <div className="rp-file" data-editing={state.status==='Writing'}>
          <Code size={15}/><span>{stream?'Model output':state.file||'Code'}</span>
          {state.raw && state.file && <button onClick={()=>setRaw(!raw)}>{raw?'Editor':'Raw stream'}</button>}
          <small>{state.status}</small>
        </div>
        {stream || state.file ? <ReplayEditor file={stream?'stream.txt':state.file} text={stream?state.raw:state.text}
          cursor={stream?state.raw.length:state.cursor} pause={()=>setRunning(false)}/>:
          <p className="rp-empty">{end?'No streamed code in this version.':'No code changes yet.'}</p>}
      </aside>
    </div>
    <footer>
      <button className="dide-btn" disabled={!data.duration} aria-label={end?'Play again':running?'Pause replay':'Resume replay'}
        onClick={()=>{if(end)setTime(0);setRunning(!running||end);}}>
        {end?<RotateCcw size={16}/>:running?'Ⅱ':<Play size={16}/>}
      </button>
      <time>{clock(time)} / {clock(data.duration)}</time>
      <input type="range" aria-label="Replay position" min={0} max={data.duration} value={time} step="any"
        aria-valuetext={clock(time)+' · '+state.status} onChange={e=>{setRunning(false);setTime(e.currentTarget.valueAsNumber);}}/>
      <button aria-label="Playback speed" onClick={()=>setSpeed(speed===2 ? .5 : speed===.5 ? 1 : 2)}>{speed}×</button>
    </footer>
  </>;
}
