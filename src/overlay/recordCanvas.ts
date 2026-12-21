import type {ClientMessage,InkEvent} from '../protocol.js';
import {capturePage} from './screenshot.js';
import {projectStroke,type Stroke} from './marks.js';

// Shared wall-clock origin with the local daemon, including across HMR.
const now=()=>performance.timeOrigin+performance.now();
type Frame={at:number;image:Promise<string|null>};
type Untimed<T>=T extends InkEvent?Omit<T,'at'>:never;
export class CanvasRecorder {
  private ink:InkEvent[]=[];
  private frames:Frame[]=[];
  private pending=new Set<Promise<void>>();
  private active=false;
  private generation=0;
  constructor(private send:(event:ClientMessage)=>void){}
  reset(){
    this.beginDrawing();
    this.active=false;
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
    if(this.frames.length<16)this.frames.push({at:now(),image});
  }
  submit(sendToAgent:boolean){
    if(!this.ink.length)return;
    const ink=this.ink;
    const start=ink[0].at;
    this.frames.forEach((frame,i)=>this.enqueue(i?frame:{...frame,at:start}));
    this.ink=[];
    this.frames=[];
    this.active=sendToAgent;
    return ink;
  }
  chat(page:Document){
    this.active=true;
    this.capture(page);
  }
  private enqueue({at,image}:Frame){
    const generation=this.generation;
    const task=image.then(screenshot=>{
      if(generation===this.generation && screenshot)this.send({type:'record-frame',at,screenshot});
    }).finally(()=>this.pending.delete(task));
    this.pending.add(task);
  }
  capture(page:Document){
    if(!this.active || this.pending.size>=2)return;
    this.enqueue({at:now(),image:capturePage(page).catch(()=>null)});
  }
  async flush(){await Promise.all(this.pending);}
  // Capture actual renders, not arbitrary code from an old revision. Exclude
  // overlay mutations and coalesce bursts of changes into a single frame.
  watch(page:Document){
    if(!this.active)return;
    let timer=0;
    const queue=()=>{
      if(!timer)timer=window.setTimeout(()=>{timer=0;this.capture(page);},115);
    };
    const observer=new MutationObserver(records=>{
      if(records.some(r=>{
        const node=r.target.nodeType===1?r.target as Element:r.target.parentElement;
        return node && (!node.closest('[data-design-ide]') || node.tagName==='STYLE');
      }))queue();
    });
    observer.observe(page.documentElement,{childList:true,subtree:true,characterData:true,attributes:true});
    window.addEventListener('design-ide:render',queue);
    queue();
    return ()=>{
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('design-ide:render',queue);
      this.capture(page);
    };
  }
}
