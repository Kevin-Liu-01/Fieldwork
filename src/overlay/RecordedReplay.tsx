import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import type {Recording,VersionRecord} from '../protocol.js';
import {compactRecording} from '../replayClock.js';
import {renderPage,visualUpdate} from './replayPage.js';
import {replayBase,runnable,sandboxDocument,scriptUpdate} from './replaySandbox.js';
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
      if(!controller.signal.aborted)setRecording(edit?data:compactRecording(data));
    }).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>{controller.abort();element.close();};
  },[version.id,base,!!edit]);
  return <dialog className="rp-player rp-recorded" aria-label="Version replay" ref={dialog} data-design-ide="replay"
    onKeyDown={e=>e.stopPropagation()} onWheel={e=>e.stopPropagation()} onCancel={close}>
    <header><div><strong>{version.name}</strong><small>{recording?.incomplete?'Partial recording':'Recorded'} · {edit?'Altura with Codex':
      !recording?'Local session':!recording.duration?'Still':runnable(recording.program??'')?
        (recording.runtime?'React replay · Idle time skipped':'Live code · Idle time skipped'):
        recording.events.some(e=>e.type==='page')?'HTML & CSS · Idle time skipped':'Snapshot replay'}</small></div>
      {edit && <button className="dide-btn" onClick={edit}><Pencil size={14}/>Edit on canvas</button>}
      <button aria-label="Close replay" onClick={close}><X size={16}/></button></header>
    {recording && !error?<Playback data={recording} base={base} live={edit?version.id:undefined} onError={setError}/>:<p role="status">{error?'Recording unavailable.':'Opening recording…'}</p>}
  </dialog>;
}
type SurfaceProps={state:ReplayState & {index:number};runtime?:string;base:string;live?:string;running:boolean;ready:(value:boolean)=>void;fail:(value:boolean)=>void};
type ReplayWindow=Window & {alturaReplay?:(index:number,animate:boolean,reset:boolean)=>void};
function Surface({state,runtime,base,live,running,ready,fail}:SurfaceProps){
  const canvas=useRef<HTMLCanvasElement>(null);
  const frame=useRef<HTMLIFrameElement>(null);
  const [size,setSize]=useState(live?[390,844]:[1,1]);
  const [loaded,setLoaded]=useState(false);
  const local=state.page;
  const [sandbox]=useState(()=>local && runnable(state.program)?sandboxDocument(local):null);
  const port=useRef<MessagePort>();
  useLayoutEffect(()=>()=>port.current?.close(),[]);
  const width=local?.width??390,height=local?.height??844;
  const last=useRef<{page:typeof local;key:string}>();
  const previous=useRef(0);
  useLayoutEffect(()=>{
    const el=frame.current;
    if(!el)return;
    const observer=new ResizeObserver(([{contentRect}])=>{
      el.style.transform='scale('+Math.min(contentRect.width/width,contentRect.height/height)+')';
    });
    observer.observe(el.parentElement!);
    const timer=live?setTimeout(()=>{if(!(el.contentWindow as ReplayWindow)?.alturaReplay)fail(true);},15000):undefined;
    return ()=>{observer.disconnect();clearTimeout(timer);};
  },[fail,live,width,height,!!local]);
  useLayoutEffect(()=>{
    if(!loaded)return;
    frame.current!.inert=running;
    if(local){
      const update=visualUpdate(state,local);
      const key=JSON.stringify([update.markup,update.inline,update.css,state.scriptPreview||state.program]);
      const reset=previous.current>state.index || local!==last.current?.page;
      if(reset || last.current?.key!==key){
        if(port.current)port.current.postMessage(scriptUpdate(state,local,reset));
        else renderPage(frame.current!.contentDocument!,update,reset);
      }
      last.current={page:local,key};
      previous.current=state.index;
      return;
    }
    const win=frame.current!.contentWindow as ReplayWindow;
    if(!win?.alturaReplay)return;
    const reset=state.index<previous.current || !running && state.index!==previous.current;
    if(!running)win.document.getAnimations().forEach(a=>a.cancel());
    win.alturaReplay(state.index,running && !reset,reset);
    previous.current=state.index;
  },[loaded,state.index,running,local]);
  useLayoutEffect(()=>{if(local)setSize([local.width,local.height]);},[local]);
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
    {sandbox?<iframe ref={frame} title="Live website replay" data-design-ide="playback"
      sandbox="allow-scripts" style={{width,height}} referrerPolicy="no-referrer" srcDoc={sandbox}
      onLoad={e=>{
        if(port.current)return;
        const channel=new MessageChannel();
        port.current=channel.port1;
        e.currentTarget.contentWindow!.postMessage('init','*',[channel.port2]);
        if(runtime)channel.port1.postMessage({runtime});
        setLoaded(true);ready(true);
      }}/>:
      local?<iframe ref={frame} title="Live website replay" data-design-ide="playback"
      sandbox="allow-same-origin" style={{width,height}} referrerPolicy="no-referrer"
      srcDoc={`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; form-action 'none'; base-uri 'self'"><base href="${replayBase(local)}"><style>html{scrollbar-width:none;overflow-anchor:none;scroll-behavior:auto!important}</style><body>`}
      onLoad={e=>{
        const doc=e.currentTarget.contentDocument!;
        doc.addEventListener('click',ev=>{if((ev.target as Element)?.closest?.('a'))ev.preventDefault();},true);
        setLoaded(true);ready(true);
      }}/>:
      live?<iframe ref={frame} title="Live Altura replay" width="390" height="844"
      src={'/replay.html?version='+live+'#lavaredo'}
      onLoad={e=>{
        const win=e.currentTarget.contentWindow as ReplayWindow;
        if(!win || win.location.href==='about:blank')return;
        const start=()=>{setLoaded(true);ready(true);};
        if(win.alturaReplay)start();
        else win.document.addEventListener('altura-ready',start,{once:true});
      }}/>:
      state.image && <img alt="Recorded page" src={state.image.startsWith('data:')?state.image:base+state.image}
        onLoad={e=>setSize([e.currentTarget.naturalWidth,e.currentTarget.naturalHeight])}/>}
    <canvas ref={canvas} width={size[0]} height={size[1]} aria-label="Recorded drawing"/>
  </div>;
}

function Playback({data,base,live,onError}:{data:Recording;base:string;live?:string;onError:(error:boolean)=>void}){
  const play=useMemo(()=>playRecording(data),[data]);
  const [ready,setReady]=useState(!live && !data.events.some(e=>e.type==='page'));
  const [time,setTime]=useState(0);
  const [speed,setSpeed]=useState(1);
  const [running,setRunning]=useState(true);
  const [raw,setRaw]=useState(false);
  const chat=useRef<HTMLDivElement>(null);
  const end=time>=data.duration;
  const state=useMemo(()=>play(time),[play,time]);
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
    <div className="rp-workspace" style={ready?undefined:{visibility:'hidden',position:'absolute'}}>
      <Surface base={base} live={live} runtime={data.runtime} state={state} running={running && !end} ready={setReady} fail={onError}/>
      <aside>
        <div className="rp-chat" ref={chat}>
          {!state.chat.length && <p>{end?'No prompts in this version.':live?'Pause to try the live website.':'Recorded canvas'}</p>}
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
      <input type="range" aria-label="Replay position" disabled={!data.duration} min={0} max={data.duration||1} value={time} step="any"
        aria-valuetext={clock(time)+' · '+state.status} onChange={e=>{setRunning(false);setTime(e.currentTarget.valueAsNumber);}}/>
      <button aria-label="Playback speed" onClick={()=>setSpeed(speed===2 ? .5 : speed===.5 ? 1 : 2)}>{speed}×</button>
    </footer>}
  </>;
}

const StreamEditor=React.memo(ReplayEditor);
