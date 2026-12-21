import {describe,expect,it} from 'vitest';
import {glide,workPoint} from './cursorPath.js';

describe('agent pointer',()=>{
  it('takes a curved approach and can redirect without jumping',()=>{
    const origin={x:20,y:80},target={x:500,y:80};
    expect(glide(origin,target,-1)).toEqual(origin);
    const mid=glide(origin,target,.5);
    expect(mid.y).not.toBe(80);
    expect(glide(mid,origin,0)).toEqual(mid);
    expect(glide(mid,origin,2)).toEqual(origin);
  });
  it('keeps moving within small or partly visible targets across cycles',()=>{
    const box={left:-10,top:25,width:40,height:14};
    let prev=workPoint(box,0);
    for(let ms=50;ms<20000;ms+=50){
      const p=workPoint(box,ms);
      expect(p.x).toBeGreaterThan(box.left);
      expect(p.x).toBeLessThan(box.left+box.width);
      expect(p.y).toBeGreaterThan(box.top);
      expect(p.y).toBeLessThan(box.top+box.height);
      expect(p).not.toEqual(prev);
      expect(Math.hypot(p.x-prev.x,p.y-prev.y)).toBeLessThan(3);
      prev=p;
    }
  });
});
