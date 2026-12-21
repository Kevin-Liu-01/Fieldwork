import {describe,expect,it} from 'vitest';
import {canvasSpace,inkPoint,pageViewport,scrollCanvas} from './canvasSpace.js';
import {projectStroke,type Stroke} from '../marks.js';

describe('responsive canvas coordinates',()=>{
  const rect={left:123,top:90,width:200,height:400};
  const frameElement={getBoundingClientRect:()=>rect};
  const page={defaultView:{innerWidth:400,innerHeight:800,scrollX:0,scrollY:180,frameElement}} as unknown as Document;
  const canvas={width:400,height:800,getBoundingClientRect:()=>rect} as unknown as HTMLCanvasElement;
  it('round trips frame clicks through editor and annotation coordinates',()=>{
    const p=canvasSpace(page).point(297,400);
    expect(p).toEqual({x:271.5,y:290});
    expect(inkPoint(canvas,p.x,p.y)).toEqual({x:297,y:400});
    expect(pageViewport(page)).toEqual({width:400,height:800,scrollX:0,scrollY:180});
  });
  it('keeps captured strokes inside the image after the pointer leaves',()=>{
    expect(inkPoint(canvas,0,900)).toEqual({x:0,y:799});
  });
  it('leaves desktop coordinates unchanged',()=>{
    const desktop={defaultView:{frameElement:null}} as unknown as Document;
    expect(canvasSpace(desktop).point(18,793)).toEqual({x:18,y:793});
  });
  it('projects from the original mark without cumulative drift across scroll and zoom',()=>{
    const stroke:Stroke={tool:'arrow',color:'blue',points:[{x:80,y:92},{x:155,y:130}],
      anchor:{selector:'#target',left:150,top:125,x:0,y:0}};
    const doc={querySelector:()=>({getBoundingClientRect:()=>({left:140,top:75})})} as unknown as Document;
    expect(projectStroke(stroke,doc).points[1]).toEqual({x:145,y:80});
    expect(projectStroke(stroke,doc).points[1]).toEqual({x:145,y:80});
    expect(stroke.points[1]).toEqual({x:155,y:130});
  });
  it('passes only unconsumed list scrolling to the page and respects containment',()=>{
    let scrolled=0,overscrollBehaviorY='auto';
    const list={closest:()=>null,scrollHeight:250,clientHeight:100,scrollTop:130,
      scrollBy({top}:{top:number}){this.scrollTop=Math.min(150,this.scrollTop+top);}};
    const doc={elementsFromPoint:()=>[list],defaultView:{
      getComputedStyle:()=>({overflowY:'auto',overscrollBehaviorY}),
      scrollBy:({top}:{top:number})=>{scrolled+=top;}
    }} as unknown as Document;
    scrollCanvas(doc,12,50,0,45);
    expect(scrolled).toBe(25);
    overscrollBehaviorY='contain';
    scrollCanvas(doc,12,50,0,45);
    expect(scrolled).toBe(25);
  });
});
