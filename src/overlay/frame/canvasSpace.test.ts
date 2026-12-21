import {describe,expect,it} from 'vitest';
import {canvasSpace,inkPoint,pageViewport} from './canvasSpace.js';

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
});
