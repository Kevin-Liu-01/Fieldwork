import type {ClientComponent,ClientMessage,InkEvent} from '../protocol.js';
import {capturePage} from './screenshot.js';
import {captureReplayPage} from './replayPage.js';
import {projectStroke,type Stroke} from './marks.js';

// Shared wall-clock origin with the local daemon, including across HMR.
const now=()=>performance.timeOrigin+performance.now();
type Frame={at:number;image:Promise<string|null>;page?:ReturnType<typeof captureReplayPage>};
type Untimed<T>=T extends InkEvent?Omit<T,'at'>:never;
export class CanvasRecorder {
  components:ClientComponent[]=[];
  private ink:InkEvent[]=[];
  private frames:Frame[]=[];
  private pending=new Set<Promise<void>>();
  private active=false;
  private generation=0;
  constructor(private send:(event:ClientMessage)=>void,private key:string){}
  private track(active:boolean){
    this.active=active;
    try{
      if(active)sessionStorage.setItem(this.key,String(Date.now()));
      else sessionStorage.removeItem(this.key);
    }catch{/* Storage is optional. */}
  }
  reconnect(busy:boolean){
    // Only the initiating tab resumes observation after a Vite reload.
    try{this.track(busy && Date.now()-Number(sessionStorage.getItem(this.key))<3600000);}
    catch{/* Reconnect without recording a different tab. */}
  }
  reset(){
    this.beginDrawing();
    this.track(false);
    this.generation++;
  }
  beginDrawing(){
    this.ink=[];
    this.frames=[];
  }
  mark(event:Untimed<InkEvent>){
    this.ink.push({...event,at:now()});
  }
  project(strokes:Stroke[],page:Document){
    if(!strokes.length)return;
    const offsets=strokes.map(s=>{
      const point=projectStroke(s,page).points[0];
      return [point.x-s.points[0].x,point.y-s.points[0].y] as [number,number];
    });
    this.mark({type:'project',offsets});
  }
  prepare(image:Promise<string|null>,strokes:Stroke[],page:Document){
    this.project(strokes,page);
    if(!strokes.length && !this.ink.length)this.frames=[];
    if(this.frames.length<16)this.frames.push({at:now(),image,page:captureReplayPage(page,this.components)});
  }
  submit(sendToAgent:boolean){
    if(!this.ink.length)return;
    const ink=this.ink;
    const start=ink[0].at;
    this.frames.forEach((frame,i)=>this.enqueue(i?frame:{...frame,at:start}));
    this.ink=[];
    this.frames=[];
    this.track(sendToAgent);
    return ink;
  }
  chat(page:Document){
    this.track(true);
    this.capture(page);
  }
  private enqueue({at,image,page}:Frame){
    if(page){this.send({type:'record-page',at,page});return;}
    const generation=this.generation;
    const task=image.then(screenshot=>{
      if(generation===this.generation && screenshot)this.send({type:'record-frame',at,screenshot});
    }).finally(()=>this.pending.delete(task));
    this.pending.add(task);
  }
  capture(page:Document,force=false){
    if((!force && !this.active) || this.pending.size>=2)return;
    const at=now(),snapshot=captureReplayPage(page,this.components);
    if(snapshot)this.send({type:'record-page',at,page:snapshot});
    else this.enqueue({at,image:capturePage(page).catch(()=>null)});
  }
  async flush(){await Promise.all(this.pending);}
  // Capture actual renders, not arbitrary code from an old revision. Exclude
  // overlay mutations and coalesce bursts of changes into a single frame.
  watch(page:Document){
    if(!this.active)return;
    let timer=0;
    const queue=()=>{
      if(!timer)timer=window.setTimeout(()=>{timer=0;this.capture(page);},80);
    };
    const observer=new MutationObserver(records=>{
      if(records.some(r=>{
        const node=r.target.nodeType===1?r.target as Element:r.target.parentElement;
        return node && (!node.closest('[data-design-ide]') || node.tagName==='STYLE');
      }))queue();
    });
    observer.observe(page.documentElement,{childList:true,subtree:true,characterData:true,attributes:true});
    page.defaultView?.addEventListener('scroll',queue);
    page.defaultView?.addEventListener('resize',queue);
    window.addEventListener('design-ide:render',queue);
    queue();
    return ()=>{
      clearTimeout(timer);
      observer.disconnect();
      page.defaultView?.removeEventListener('scroll',queue);
      page.defaultView?.removeEventListener('resize',queue);
      window.removeEventListener('design-ide:render',queue);
      this.capture(page);
    };
  }
}
