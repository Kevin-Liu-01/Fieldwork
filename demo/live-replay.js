// Loaded only in the replay document. The build prepends static imports,
// reviewed stylesheet fragments and their recorded event indices.
const id=new URL(location.href).searchParams.get('version');
const steps=Object.hasOwn(timeline,id)?timeline[id]:[];
const style=document.getElementById('live');
let guide=document.getElementById('guide');
const template=guide.cloneNode(true);
let controller,script,sheet,origin;
const initialHash=location.hash;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const boxes=()=>new Map([...guide.querySelectorAll('[data-trail]')].map(el=>[el,el.getBoundingClientRect()]));

// Only positions animate. Text and images keep their natural proportions
// as the browser lays out each new CSS declaration.
function reflow(before){
  for(const [el,rect] of before){
    const active=el.getAnimations().find(animation=>animation.id==='row-move');
    active?.cancel();
    const next=el.getBoundingClientRect();
    if(!next.width || !rect.width)continue;
    const x=rect.x-next.x,y=rect.y-next.y;
    if(Math.abs(x)+Math.abs(y)>1)el.animate([
      {transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}
    ],{id:'row-move',duration:190,easing:'cubic-bezier(.2,.7,.25,1)'});
  }
}
function update(index,animate,reset){
  const [,nextJS,nextCSS]=steps.findLast(([at])=>at<=index);
  if(!reset && script===nextJS && sheet===nextCSS)return;
  const before=animate && !reduced.matches && nextJS===script?boxes():null;
  if(nextCSS!==sheet){
    const [length,closing]=slices[nextCSS];
    style.textContent=css.slice(0,length)+closing;
  }
  if(reset && location.hash!==initialHash)history.replaceState(null,'',initialHash);
  if(reset || nextJS!==script){
    const next=template.cloneNode(true);
    const signal=new AbortController();
    mounts[nextJS](next,signal.signal,true);
    const input=guide.querySelector('input[type="search"]');
    const updated=next.querySelector('input[type="search"]');
    if(!reset && input && updated){
      updated.value=input.value;
      updated.dispatchEvent(new Event('input'));
    }
    controller?.abort();
    controller=signal;
    guide.replaceWith(next);
    guide=next;
  }
  script=nextJS;
  sheet=nextCSS;
  if(before)reflow(before);
  if(reset && origin!==undefined)scrollTo(0,origin);
}
if(steps.length){
  update(0,false,true);
  // Match the viewport and pointer origin used by record-altura.mjs.
  await document.fonts.ready;
  await Promise.all([...document.images].map(img=>img.decode()));
  origin=scrollY+document.getElementById('trail-picker').getBoundingClientRect().top-330;
  scrollTo(0,origin);
  window.alturaReplay=update;
  document.dispatchEvent(new Event('altura-ready'));
}
