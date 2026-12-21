import {createRoot} from 'react-dom/client';
import {DesignIDEPanel} from '../src/overlay/DesignIDEPanel';
import {checkCSS,type ProjectRequest} from '../src/overlay/sourceEditor';
import type {ClientMessage,ServerMessage,VersionRecord} from '../src/protocol';
import config from '../examples/vite-app/design-ide.config.json';
import type {DesignSystemConfig} from '../src/types';

const key='ide:playground:css';
if(window.frameElement)document.getElementById('intro')?.remove();
const stock=await fetch('/guide.css').then(r=>r.text());
const read=()=>localStorage.getItem(key)??stock;
function apply(doc:Document,text:string){
  const link=doc.querySelector('link[href$="guide.css"]');
  const sheet=doc.querySelector<HTMLStyleElement>('style[data-vite-dev-id="/guide.css"]')??doc.createElement('style');
  sheet.dataset.viteDevId='/guide.css';
  sheet.textContent=text;
  if(link)link.replaceWith(sheet);
  else if(!sheet.isConnected)doc.head.appendChild(sheet);
}
apply(document,read());
const files=['guide.css'];
const sandbox:ProjectRequest=async (_,payload)=>{
  if(payload.action==='list')return {files,text:''};
  if(payload.file!==files[0])throw Error('The playground edits guide.css only.');
  let text=read();
  if(payload.action==='format'){
    const [prettier,css]=await Promise.all([import('prettier/standalone'),import('prettier/plugins/postcss')]);
    text=await prettier.format(payload.text??'',{parser:'css',plugins:[css],printWidth:64,singleQuote:true});
  }else if(payload.action==='save'){
    if(text!==payload.before)throw Error('This demo was edited in another tab. Reload to get its changes.');
    text=payload.text??'';
    if(text.length>64000||checkCSS(text))throw Error('Check your CSS. The demo accepts up to 64 KB.');
    localStorage.setItem(key,text);
    apply(document,text);
    const frame=document.querySelector<HTMLIFrameElement>('iframe[data-design-ide="responsive"]')?.contentDocument;
    if(frame)apply(frame,text);
  }
  return {files,text};
};

// No project filesystem, agent credentials or localhost connection in this build.
let emit:(message:ServerMessage)=>void=()=>{};
let connect:()=>void=()=>{};
// Public screenshots only. No developer sessions, prompts or workspace paths.
const milestones = [
  ['78816b4','2026-12-20T18:59:20-08:00','Trail grid','Two columns of photo cards under search and difficulty filters.'],
  ['258f260','2026-12-20T19:03:25-08:00','Compact rows','One trail per row on mobile, with a thumbnail beside the distance and duration.'],
  ['e2f6230','2026-12-21T00:56:37-08:00','Seceda Ridge','Align the trail details, tint the active row and restore the Seceda Ridge name.']
];
let versions:VersionRecord[]=milestones.map(([id,date,name,note])=>({
  id, name, note, timestamp:Date.parse(date), screenshotPath:'/history/'+id+'.jpg',
  url:'https://github.com/Kevin-Liu-01/fieldwork/commit/'+id
}));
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
      versions=[...versions,version];
      emit({type:'version-saved',version});
    }else if(msg.type==='delete-version'){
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
  createRoot(host).render(<DesignIDEPanel client={client} designSystem={config as DesignSystemConfig} port={0} sandbox={sandbox}
    resetDemo={()=>{localStorage.removeItem(key);location.reload();}}/>);
}
