import type {ReplayState} from './replayState.js';
import type {ReplayPage} from '../protocol.js';
import {renderPage,visualUpdate} from './replayPage.js';

// This is a compatibility check, not a security boundary. Security relies
// on the opaque origin, sandbox flags and CSP, not source filtering.
export function runnable(program:string){
  return !!program && !/\b(?:fetch|WebSocket|XMLHttpRequest|indexedDB|opener|import\s*\()\b/.test(program);
}

export function replayBase(page:ReplayPage){
  const url=new URL(location.origin);
  const [path,hash]=page.path.split('#');
  url.pathname=path;
  if(hash && /^[\w-]{1,80}$/.test(hash))url.hash=hash;
  return url.href;
}

export function sandboxDocument(page:ReplayPage){
  const nonce=crypto.getRandomValues(new Uint32Array(4)).join('');
  const origin=location.origin;
  return `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src ${origin} data: blob:; font-src ${origin} data:; script-src 'nonce-${nonce}'; form-action 'none'; base-uri ${origin}">
    <base href="${replayBase(page)}">
    <style>html{overflow-anchor:none;scrollbar-width:none;scroll-behavior:auto!important}</style><body>
    <script nonce="${nonce}">(()=>{
      const nonce=document.currentScript.nonce;
      document.currentScript.remove();
      document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()},true);
      let previous='',source='',styles='',controller;
      const base=document.querySelector('base');
      // Reset global handlers between revisions, including a rewind to
      // the same program. Node-local handlers disappear with the old body.
      for(const target of [window,document]){
        const listen=target.addEventListener.bind(target);
        target.addEventListener=(type,fn,options)=>{
          if(!controller)return listen(type,fn,options);
          const config=typeof options==='boolean'?{capture:options}:{...options};
          config.signal=config.signal?AbortSignal.any([controller.signal,config.signal]):controller.signal;
          listen(type,fn,config);
        };
      }
      window.addEventListener('message',e=>{
        if(e.source!==parent || !e.ports.length)return;
        e.ports[0].onmessage=({data})=>{
          if(data.runtime){
            const script=document.createElement('script');
            script.nonce=nonce;
            script.textContent=data.runtime;
            document.head.append(script);script.remove();
            return;
          }
          if(styles!==data.styles){
            styles=data.styles;
            document.head.querySelectorAll('style[data-sheet]').forEach(el=>el.remove());
            for(const sheet of JSON.parse(styles)){
              const el=document.createElement('style');
              el.dataset.sheet='';el.media=sheet.media;el.textContent=sheet.css;
              document.head.append(el);
            }
          }
          base.href=data.base;
          const next=data.program;
          if(data.reset || previous!==data.html || source!==next){
            const runtime=window.__fieldworkReact;
            runtime?.dispose();
            controller?.abort();
            controller=new AbortController();
            source=next;previous=data.html;
            const doc=new DOMParser().parseFromString(data.html,'text/html');
            for(const [dest,src] of [[document.documentElement,doc.documentElement],[document.body,doc.body]]){
              for(const a of [...dest.attributes])dest.removeAttribute(a.name);
              for(const a of src.attributes)dest.setAttribute(a.name,a.value);
            }
            const restore=()=>document.body.replaceChildren(...[...doc.body.childNodes].map(n=>n.cloneNode(true)));
            restore();
            if(next){
              let failed=false;
              const onError=e=>{failed=true;e.preventDefault();};
              window.addEventListener('error',onError);
              const el=document.createElement('script');
              el.nonce=nonce;
              function store(){
                const data=new Map();
                return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,String(value)),removeItem:key=>data.delete(key),clear:()=>data.clear()};
              }
              class Route extends URL {
                get hash(){return super.hash;}
                set hash(value){
                  const oldURL=this.href;
                  super.hash=value;
                  if(oldURL!==this.href)window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:this.href}));
                }
              }
              el.textContent='(()=>{'+store.toString()+';'+Route.toString()+';const localStorage=store(),sessionStorage=store(),location=new Route(document.baseURI);\\n'+next+'\\n})();';
              if(runtime)runtime.run(()=>document.body.append(el));
              else document.body.append(el);
              el.remove();
              window.removeEventListener('error',onError);
              if(failed){runtime?.dispose();controller.abort();restore();}
            }
            scrollTo(data.x,data.y);
          }
        };
      },{once:true});
    })()</script>`;
}

export function scriptUpdate(state:ReplayState,page:ReplayPage,reset:boolean){
  const doc=document.implementation.createHTMLDocument('');
  renderPage(doc,visualUpdate(state,page),true);
  const program=state.scriptPreview || state.program;
  const styles=JSON.stringify([...doc.head.querySelectorAll('style')].map(el=>({css:el.textContent,media:el.media})));
  doc.head.replaceChildren();
  return {html:doc.documentElement.outerHTML,base:replayBase(page),styles,program:runnable(program)?program:'',x:page.x,y:page.y,reset};
}
