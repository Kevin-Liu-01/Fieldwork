import {describe,expect,it} from 'vitest';
import {fitScale, rulerValue, viewportSize} from './viewport.js';

describe('canvas viewport',()=>{
  it('uses live CSS pixels on desktop and preserves custom dimensions',()=>{
    expect(viewportSize('desktop',[1280,800])).toEqual({width:1280,height:800});
    const custom={width:756,height:411};
    expect(viewportSize(custom,[1440,900])).toEqual(custom);
    expect(viewportSize('mobile',[])).toEqual({width:390,height:844});
    expect(viewportSize('tablet',[])).toEqual({width:820,height:1024});
  });
  it('leaves room for the grips and never upscales the page',()=>{
    const tablet=viewportSize('tablet',[]);
    expect(fitScale(tablet,[2000,1200])).toBe(1);
    expect(fitScale(tablet,[470,845])).toBe(.5);
    expect(fitScale(tablet,[1200,640])).toBe(.5);
  });
  it('maps screen travel to CSS pixels on anchored and centered canvases',()=>{
    expect(rulerValue(1440,-720,1,false)).toBe(720);
    expect(rulerValue(820,30,.5,true)).toBe(940);
    expect(rulerValue(820,-30,.5,true)).toBe(700);
    expect(rulerValue(390,-100,.3,true)).toBe(240);
    expect(rulerValue(1024,980,.25,true)).toBe(3840);
  });
});
