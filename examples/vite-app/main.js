import { mountGuide } from './guide.js';

let root = document.getElementById('guide');
let controller = new AbortController();
let template = root.cloneNode(true);
let mount = mountGuide;
mount(root,controller.signal);

if (import.meta.hot) {
  let waiting = false;
  // Measure a candidate without disturbing the visible page, focus or IDE.
  // Newly added photos can be thousands of pixels wide before their CSS arrives.
  const fits = next => {
    const stage = document.createElement('div');
    stage.style.cssText = 'position:fixed;inset:0;visibility:hidden;overflow:hidden;pointer-events:none';
    stage.inert = true;
    stage.append(next);
    document.body.append(stage);
    try {
      return next.scrollWidth <= Math.max(root.scrollWidth,root.clientWidth)+2 &&
        next.scrollHeight <= Math.max(innerHeight*2,root.scrollHeight*1.6);
    } finally {
      stage.remove();
    }
  };
  const apply = () => {
    const next = template.cloneNode(true);
    const nextController = new AbortController();
    const active = document.activeElement;
    const focus = root.contains(active) && active.id;
    const key = el => el.id || el.name || el.getAttribute('aria-label');
    const fields = el => [...el.querySelectorAll('input[type=search],input[type=text],textarea')];
    const inputs = fields(root);
    let restore;
    const position = root.querySelector('#progress')?.value;
    try {
      mount(next,nextController.signal,true);
      for (const el of fields(next)) {
        const prior = key(el) && inputs.find(input => key(input) === key(el) && el.type === input.type);
        if (!prior) continue;
        if (prior.value !== el.value) {
          el.value = prior.value;
          el.dispatchEvent(new Event('input',{bubbles:true}));
        }
        if (prior === active) restore = () => {
          el.focus({preventScroll:true});
          el.setSelectionRange(prior.selectionStart,prior.selectionEnd);
        };
      }
      const range = next.querySelector('#progress');
      if (range && position) {
        range.value = position;
        range.dispatchEvent(new Event('input'));
      }
      if (!fits(next)) throw new Error('Waiting for matching layout styles');
    } catch (error) {
      nextController.abort();
      waiting = true;
      window.dispatchEvent(new Event('design-ide:waiting'));
      console.warn('Keeping the last working guide until the next update.',error);
      return;
    }
    waiting = false;
    const old = new Set([...root.querySelectorAll('[id],[class]')].map(el=>el.id || el.className));
    const target = [...next.querySelectorAll('[id],[class]')].find(el=>!old.has(el.id || el.className) && (el.children.length || el.matches('input,textarea,button,select')));
    controller.abort();
    controller = nextController;
    root.replaceWith(next);
    root = next;
    if (restore) restore();
    else if (focus) document.getElementById(focus)?.focus({preventScroll:true});
    window.dispatchEvent(new CustomEvent('design-ide:render',{detail:target}));
  };
  const retry = event => {
    if (waiting && event.target instanceof HTMLLinkElement && event.target.rel==='stylesheet') {
      requestAnimationFrame(apply);
    }
  };
  document.addEventListener('load',retry,true);
  import.meta.hot.dispose(()=>document.removeEventListener('load',retry,true));
  import.meta.hot.accept('./guide.js',module=>{
    if (!module?.mountGuide) return;
    mount = module.mountGuide;
    apply();
  });
  import.meta.hot.accept('./index.html?raw',module=>{
    if (!module?.default) return;
    const doc = new DOMParser().parseFromString(module.default,'text/html');
    const content = doc.getElementById('guide');
    if (!content) return;
    template = content;
    document.title = doc.title;
    apply();
  });
  // Register the document as a JS dependency so Vite can update it in place.
  import('./index.html?raw');
}
