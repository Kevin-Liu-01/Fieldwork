// Built separately from the IDE. The runtime lives entirely in the opaque
// replay document; no React roots, callbacks or data cross into the host.
import * as React from 'react';
import * as jsx from 'react/jsx-runtime';
import * as client from 'react-dom/client';
import * as dom from 'react-dom';

const roots=new Set<client.Root>();
function track(root:client.Root){
  roots.add(root);
  return root;
}
function createRoot(...args:Parameters<typeof client.createRoot>){
  return track(client.createRoot(...args));
}
function hydrateRoot(...args:Parameters<typeof client.hydrateRoot>){
  // The archived DOM was sanitized and may differ from the revision.
  const root=createRoot(args[0] as Element,args[2]);
  root.render(args[1]);
  return root;
}
const modules={
  'react':React,'react/jsx-runtime':jsx,'react-dom':dom,
  'react-dom/client':{createRoot,hydrateRoot}
};
Object.assign(window,{__fieldworkReact:{
  modules,
  run(fn:()=>void){dom.flushSync(fn);},
  dispose(){
    for(const root of roots)root.unmount();
    roots.clear();
  },
  mount(file:string,exports:Record<string,React.ComponentType>){
    for(const el of document.querySelectorAll('[data-fieldwork-component]')){
      if(el.getAttribute('data-fieldwork-component')!==file)continue;
      const Component=exports[el.getAttribute('data-fieldwork-export')||'default'];
      if(!Component)continue;
      const props=JSON.parse(el.getAttribute('data-fieldwork-props')||'{}');
      createRoot(el).render(React.createElement(Component,props));
    }
  }
}});
