import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import type {Recording,VersionRecord} from '../protocol.js';
import {paint} from './marks.js';
import {playRecording,type ReplayState} from './replayState.js';
import {ReplayEditor} from './CodePanel.js';
import {AgentMark,agentName} from './AgentMark.js';
import {Code,Pencil,Play,RotateCcw,User,X} from './StudioIcons.js';

const clock=(ms:number)=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
export function RecordedReplay({version,base,close,edit}:{
  version:VersionRecord;base:string;close:()=>void;edit?:()=>void
}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [recording,setRecording]=useState<Recording>();
  const [error,setError]=useState(false);
  useLayoutEffect(()=>{
    const element=dialog.current!;
    element.showModal();
    const controller=new AbortController();
    const url=edit?'/history/'+version.id+'/recording.json':base+'/api/recordings/'+version.id;
    fetch(url,{signal:controller.signal}).then(r=>r.json()).then((data:Recording)=>{
      if(data.format!==1 || !Array.isArray(data.events))throw Error();
      if(!controller.signal.aborted)setRecording(data);
    }).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>{controller.abort();element.close();};
  },[version.id,base,!!edit]);
  return <dialog className="rp-player rp-recorded" aria-label="Version replay" ref={dialog} data-design-ide="replay"
    onKeyDown={e=>e.stopPropagation()} onWheel={e=>e.stopPropagation()} onCancel={close}>
    <header><div><strong>{version.name}</strong><small>{recording?.incomplete?'Partial recording':'Recorded'} · {edit?'Altura with Codex':'Local session'}</small></div>
      {edit && <button className="dide-btn" onClick={edit}><Pencil size={14}/>Edit on canvas</button>}
      <button aria-label="Close replay" onClick={close}><X size={16}/></button></header>
    {recording && !error?<Playback data={recording} base={base} onError={setError}/>:<p role="status">{error?'Recording unavailable.':'Opening recording…'}</p>}
  </dialog>;
}
function Surface({state,base,blend,frames}:{state:ReplayState & {index:number};base:string;blend:boolean;frames:string[]}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const current=useRef<HTMLImageElement>(null);
  const last=useRef(state.frameAt);
  const [size,setSize]=useState([1,1]);
  useLayoutEffect(()=>{
    const advance=state.frameAt>last.current;
    last.current=state.frameAt;
    // Animate on the compositor, independently of CodeMirror and React.
    // The opaque previous capture stays underneath until the next frame.
    if(!blend || !advance)return;
    const fade=current.current?.animate([{opacity:0},{opacity:1}],{duration:150,easing:'ease-out'});
    return ()=>fade?.cancel();
  },[blend,state.frameAt]);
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
  },[state.index,size]);
  return <div className="rp-stage">
    {frames.map(src=><img key={base?'local':src} alt={src===state.image?'Recorded page':''}
      ref={src===state.image?current:null}
      style={src===state.image?{opacity:1,zIndex:1}:{opacity:blend && src===state.previous?1:0}}
      src={src.startsWith('data:')?src:base+src}
      onLoad={e=>{
        const {naturalWidth:w,naturalHeight:h}=e.currentTarget;
        setSize(prev=>prev[0]===w && prev[1]===h?prev:[w,h]);
      }}/>)}
    <canvas ref={canvas} width={size[0]} height={size[1]} aria-label="Recorded drawing"/>
  </div>;
}

function Playback({data,base,onError}:{data:Recording;base:string;onError:(error:boolean)=>void}){
  const play=useMemo(()=>playRecording(data),[data]);
  const workspace=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(!!base);
  const frames=useMemo(()=>base?[]:[...new Set(data.events.flatMap(e=>e.type==='frame'?[e.image]:[]))],[base,data]);
  // Decode the actual mounted demo images. Replacing an <img> at the
  // timestamp can still cause a blank paint even with a warm HTTP cache.
  useLayoutEffect(()=>{
    if(base)return;
    let cancelled=false;
    const images=workspace.current!.querySelectorAll<HTMLImageElement>('.rp-stage img');
    Promise.all([...images].map(img=>img.decode())).then(()=>{
      if(!cancelled)setReady(true);
    }).catch(()=>{if(!cancelled)onError(true);});
    return ()=>{cancelled=true;};
  },[base,frames,onError]);
  const [time,setTime]=useState(0);
  const [speed,setSpeed]=useState(1);
  const [running,setRunning]=useState(true);
  const [raw,setRaw]=useState(false);
  const chat=useRef<HTMLDivElement>(null);
  const end=time>=data.duration;
  const state=useMemo(()=>play(time),[play,time]);
  const reduced=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  // Only blend predecoded, same-viewport demo captures. Seek and pause are exact.
  const blend=running && !end && !base && !!state.previous && !reduced;
  const pause=React.useCallback(()=>setRunning(false),[]);
  useLayoutEffect(()=>{
    const el=chat.current!;
    el.scrollTop=el.scrollHeight;
  },[state.chat.length,state.chat.at(-1)?.reply]);
  useEffect(()=>{
    if(!ready || !running || end)return;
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
  },[ready,running,speed,end,data]);
  const stream=!!state.raw && (raw || !state.file);
  return <>
    {!ready && <p role="status">Loading canvas…</p>}
    <div className="rp-workspace" ref={workspace} style={ready?undefined:{visibility:'hidden',position:'absolute'}}>
      <Surface base={base} state={state} blend={blend} frames={base?(state.image?[state.image]:[]):frames}/>
      <aside>
        <div className="rp-chat" ref={chat}>
          {!state.chat.length && <p>{end?'No prompts in this version.':'Recorded canvas'}</p>}
          {state.chat.map((turn,i)=><React.Fragment key={i}>
            <div className="rp-request"><strong><User size={14}/>You</strong>{turn.prompt}</div>
            <div className="rp-response"><AgentMark provider={turn.provider} size={17}/>
              <div><strong>{agentName[turn.provider]||'Agent'}</strong>
                <p>{turn.reply || (i===state.chat.length-1 && !end?state.status+'…':'')}</p></div>
            </div>
          </React.Fragment>)}
        </div>
        <div className="rp-file" data-editing={state.status==='Writing'}>
          <Code size={15}/><span>{stream?'Model output':state.file||'Code'}</span>
          {state.raw && state.file && <button onClick={()=>setRaw(!raw)}>{raw?'Editor':'Raw stream'}</button>}
          <small>{state.status}</small>
        </div>
        {stream || state.file ? <StreamEditor file={stream?'stream.txt':state.file} text={stream?state.raw:state.text}
          cursor={stream?state.raw.length:state.cursor} pause={pause}/>:
          <p className="rp-empty">{end?'No streamed code in this version.':'No code changes yet.'}</p>}
      </aside>
    </div>
    {ready && <footer>
      <button className="dide-btn" disabled={!data.duration} aria-label={end?'Play again':running?'Pause replay':'Resume replay'}
        onClick={()=>{if(end)setTime(0);setRunning(!running||end);}}>
        {end?<RotateCcw size={16}/>:running?'Ⅱ':<Play size={16}/>}
      </button>
      <time>{clock(time)} / {clock(data.duration)}</time>
      <input type="range" aria-label="Replay position" min={0} max={data.duration} value={time} step="any"
        aria-valuetext={clock(time)+' · '+state.status} onChange={e=>{setRunning(false);setTime(e.currentTarget.valueAsNumber);}}/>
      <button aria-label="Playback speed" onClick={()=>setSpeed(speed===2 ? .5 : speed===.5 ? 1 : 2)}>{speed}×</button>
    </footer>}
  </>;
}

const StreamEditor=React.memo(ReplayEditor);
