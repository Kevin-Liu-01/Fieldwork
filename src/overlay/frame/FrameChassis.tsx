import React from 'react';
import { clampSize, limits, type Axis, type Dimensions } from './viewport.js';

// The I is the upright of the D. The three arms of the E share its bowl.
export function IdeMark({size = 24}: {size?:number}) {
  return <svg className="dide-monogram" width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true">
    <rect x="2.5" y="2.5" width="27" height="27" rx="8" strokeWidth="1.5"/>
    <path d="M9.5 23.5V10.5A2.5 2.5 0 0 1 12 8h11M9.5 15.5h10" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="23.5" cy="23.5" r="2.5" fill="#ff8464" stroke="none"/>
  </svg>;
}

type RulerProps = Dimensions & {
  page:Document;
  scale:number;
  onResize:(axis:Axis,value:number,event?:React.PointerEvent)=>void;
};

export function CanvasRulers({page,width,height,scale,onResize}:RulerProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(()=>{
    const root = ref.current!;
    const move = (event:PointerEvent) => {
      const bounds = root.getBoundingClientRect();
      root.style.setProperty('--x',event.clientX-bounds.left+'px');
      root.style.setProperty('--y',event.clientY-bounds.top+'px');
    };
    const view=page.defaultView;
    const inside=(event:PointerEvent)=>{
      root.style.setProperty('--x',event.clientX*scale+'px');
      root.style.setProperty('--y',event.clientY*scale+'px');
    };
    window.addEventListener('pointermove',move,{passive:true});
    if(view && view!==window) view.addEventListener('pointermove',inside,{passive:true});
    return ()=>{
      window.removeEventListener('pointermove',move);
      view?.removeEventListener('pointermove',inside);
    };
  },[page,scale]);
  const interval = scale >= .5 ? 100 : scale >= .25 ? 200 : scale >= .1 ? 500 : 1000;
  return <div ref={ref} className="dide-rulers">
    {(['width','height'] as const).map(axis=>{
      const x = axis==='width';
      const value=x?width:height;
      return <div key={axis} className={x?'dide-x':'dide-y'} tabIndex={0} role="slider"
        title={'Drag to resize '+axis+' · Shift + arrows for 10 px'}
        aria-label={'Viewport '+axis} aria-orientation={x?'horizontal':'vertical'}
        aria-valuemin={Math.min(limits.min,value)} aria-valuemax={Math.max(limits.max,value)}
        aria-valuenow={value} aria-valuetext={value+' pixels'}
        style={{width:value*scale,'--interval':interval*scale+'px'} as React.CSSProperties}
        onPointerDown={event=>{
          if (!event.isPrimary || event.button!==0) return;
          event.preventDefault();
          event.currentTarget.focus({preventScroll:true});
          const rect=event.currentTarget.getBoundingClientRect();
          const offset=x ? event.clientX-rect.left : event.clientY-rect.top;
          const start=value*scale-offset<22 ? value : clampSize(offset/scale);
          onResize(axis,start,event);
        }}
        onKeyDown={event=>{
          const step=event.shiftKey ? 10 : 1;
          const keys:Record<string,number>={ArrowRight:step,ArrowDown:step,ArrowLeft:-step,ArrowUp:-step,
            Home:limits.min-value,End:limits.max-value};
          if (typeof keys[event.key]!=='number') return;
          event.preventDefault();
          event.stopPropagation();
          onResize(axis,clampSize(value+keys[event.key]));
        }}>
        {Array.from({length:Math.ceil(value/interval)},(_,i)=><span aria-hidden key={interval*scale+':'+i}>{i ? i*interval : ''}</span>)}
        <i aria-hidden/><b aria-hidden/>
      </div>;
    })}
  </div>;
}
