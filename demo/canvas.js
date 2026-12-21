// Runs in the page and the responsive iframe. Each mount uses its own
// document, including for hash navigation, events and media queries.
import {mountGuide as grid} from './guide-78816b4.js';
import {mountGuide as rows} from './guide-258f260.js';
import {mountGuide as current} from './guide.js';

const guides = {'78816b4': grid, '258f260': rows, e2f6230: current};
const template = document.getElementById('guide').cloneNode(true);
let controller;
function mount({revision, hash}) {
  const next = template.cloneNode(true);
  const signal = new AbortController();
  if (hash !== location.hash) history.replaceState(null,'',location.pathname + location.search + hash);
  guides[revision](next,signal.signal,!!controller);
  controller?.abort();
  controller = signal;
  document.getElementById('guide').replaceWith(next);
}

document.addEventListener('fieldwork:mount', event => mount(event.detail));
const revision = new URL(location.href).searchParams.get('version');
mount({revision:Object.hasOwn(guides,revision) ? revision : 'e2f6230', hash:location.hash});
// The parent owns all drafts. A second asynchronous playground bootstrap
// inside an iframe would overwrite the parent's chosen sheet after onLoad.
if(window.frameElement)document.getElementById('intro')?.remove();
else import('./playground.js');
