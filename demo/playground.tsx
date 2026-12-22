import {createRoot} from 'react-dom/client';
import {DesignIDEPanel} from '../src/overlay/DesignIDEPanel';
import {checkCSS,type ProjectRequest} from '../src/overlay/sourceEditor';
import type {ClientMessage,ServerMessage,VersionRecord} from '../src/protocol';
import config from '../examples/vite-app/design-ide.config.json';
import type {DesignSystemConfig} from '../src/types';

import {milestones,steps} from './milestones';
import type {DemoHistory} from '../src/overlay/frame/DemoHistory';
import type {EditorBuffer} from '../src/overlay/sourceEditor';
import type {Viewport} from '../src/overlay/frame/viewport';
import {MarkupSession} from '../src/overlay/markup';

type Capture={revision:string; css:string; viewport:Viewport; hash:string;html:Map<string,string>};
const sheets:Record<string,string>=await fetch('/sheets.json').then(r=>r.json());
const latest=milestones[milestones.length-1].id;
const requested=new URL(location.href).searchParams.get('version');
const initial=milestones.find(v=>v.id===requested)?.id??latest;
const drafts=new Map<string,EditorBuffer>();
const captures=new Map<string,Capture>();
const edits=new Map<string,string>();
let pending:Capture|undefined;
const key=(id:string)=>'ide:playground:css'+(id===latest?'':':'+id);
const htmlKey=(id:string)=>'ide:playground:html:'+id;
const sessions=new Map<string,MarkupSession>();
function session(id:string){
  if(!sessions.has(id))sessions.set(id,new MarkupSession(captures.has(id)?undefined:htmlKey(id),captures.get(id)?.html));
  return sessions.get(id)!;
}
const read=(id:string)=>captures.has(id) ? (edits.get(id)??captures.get(id)!.css) :
  (localStorage.getItem(key(id))??sheets[id]);
function apply(doc:Document,text:string){
  const link=doc.querySelector('link[href$="guide.css"]');
  const sheet=doc.querySelector<HTMLStyleElement>('style[data-vite-dev-id="/guide.css"]')??doc.createElement('style');
  sheet.dataset.viteDevId='/guide.css';
  sheet.textContent=text;
  if(link)link.replaceWith(sheet);
  else if(!sheet.isConnected)doc.head.appendChild(sheet);
}
function forCanvases(update:(doc:Document)=>void){
  update(document);
  const frame=document.querySelector<HTMLIFrameElement>('iframe[data-design-ide="responsive"]')?.contentDocument;
  if(frame)update(frame);
}
const demo:DemoHistory={
  active:initial, steps, markup:session(initial),
  initialReplay:milestones.find(v=>v.id===new URL(location.href).searchParams.get('replay')),
  load(id,buffer){
    if(buffer && buffer.before!==buffer.text)drafts.set(this.active,buffer);
    else drafts.delete(this.active);
    const text=read(id);
    this.active=id;
    this.markup=session(id);
    const url=new URL(location.href);
    url.searchParams.delete('replay');
    const revision=captures.get(id)?.revision??id;
    url.searchParams.set('version',revision);
    history.replaceState(history.state,'',url);
    forCanvases(doc=>this.mount(doc));
    return drafts.get(id)??{file:'guide.css',before:text,text,preview:text};
  },
  mount(doc){
    const saved=captures.get(this.active);
    doc.dispatchEvent(new CustomEvent('fieldwork:mount',{detail:{
      revision:saved?.revision??this.active,hash:saved?.hash??'#seceda'
    }}));
    apply(doc,read(this.active));
    this.markup.apply(doc);
  },
  viewport(id){return captures.get(id)?.viewport;},
  capture(buffer,viewport,page){
    pending={revision:captures.get(this.active)?.revision??this.active,
      css:buffer?.preview??read(this.active),html:this.markup.snapshot(),viewport,hash:page.location.hash};
  }
};
apply(document,read(initial));
demo.markup.apply(document);

const files=['guide.css'];
const sandbox:ProjectRequest=async (_,payload)=>{
  if(payload.action==='list')return {files,text:''};
  if(payload.file!==files[0])throw Error('Use the HTML pane for markup. Only guide.css is available as a file.');
  let text=read(demo.active);
  if(payload.action==='format'){
    const [prettier,css]=await Promise.all([import('prettier/standalone'),import('prettier/plugins/postcss')]);
    text=await prettier.format(payload.text??'',{parser:'css',plugins:[css],printWidth:64,singleQuote:true});
  }else if(payload.action==='save'){
    if(text!==payload.before)throw Error('This demo was edited in another tab. Reload to get its changes.');
    text=payload.text??'';
    if(text.length>64000||checkCSS(text))throw Error('Check your CSS. The demo accepts up to 64 KB.');
    if(captures.has(demo.active))edits.set(demo.active,text);
    else localStorage.setItem(key(demo.active),text);
    forCanvases(doc=>apply(doc,text));
  }
  return {files,text};
};

// No project filesystem, agent credentials or localhost connection in this build.
let emit:(message:ServerMessage)=>void=()=>{};
let connect:()=>void=()=>{};
let versions=milestones;
const client={
  state:'open' as const,
  onStateChange(fn:(state:'open')=>void){connect=()=>fn('open');return ()=>{connect=()=>{};};},
  onMessage(fn:typeof emit){emit=fn;return ()=>{emit=()=>{};};},
  connect(){
    connect();
    emit({type:'hello',agentAvailable:false,agentProvider:'none',projectRoot:'',projectName:'Fieldwork'});
    emit({type:'versions',versions});
  },
  send(msg:ClientMessage){
    if(msg.type==='capture-version'){
      const version={id:crypto.randomUUID(),name:msg.name,url:msg.url,timestamp:Date.now(),note:msg.note,
        screenshotPath:msg.screenshot,audit:msg.audit,evidence:{...msg.context,messageCount:0}};
      if(!pending)return;
      captures.set(version.id,pending);
      pending=undefined;
      versions=[...versions,version];
      emit({type:'version-saved',version});
    }else if(msg.type==='delete-version'){
      if(msg.id===demo.active || !captures.delete(msg.id))return;
      drafts.delete(msg.id);
      edits.delete(msg.id);
      sessions.delete(msg.id);
      versions=versions.filter(v=>v.id!==msg.id);
      emit({type:'version-deleted',id:msg.id});
    }else if(msg.type==='update-version'||msg.type==='promote-version'){
      const version=versions.find(v=>v.id===msg.id);
      if(version){
        version.status=msg.type==='promote-version'?'approved':msg.status;
        emit({type:'version-updated',version});
      }
    }else if(msg.type==='drawing-snapshot'){
      const a=document.createElement('a');
      a.download='fieldwork-sketch.png';
      a.href=msg.screenshot;
      a.click();
      emit({type:'drawing-saved',path:''});
    }else if(msg.type==='brief-update')emit({type:'brief',brief:msg.brief});
  }
};
if(!window.frameElement){
  const host=document.getElementById('intro') ?? document.createElement('div');
  host.removeAttribute('id');
  host.removeAttribute('style');
  host.dataset.designIde='container';
  document.body.appendChild(host);
  createRoot(host).render(<DesignIDEPanel client={client} designSystem={config as DesignSystemConfig} port={0} sandbox={sandbox} demo={demo}
    resetDemo={()=>{
      localStorage.removeItem(key(demo.active));
      localStorage.removeItem(htmlKey(demo.active));
      sessions.delete(demo.active);
      drafts.delete(demo.active);
      edits.delete(demo.active);
    }}/>);
}
