import { describe, expect, it } from 'vitest';
import { DESIGN_FIXTURES, ideasFor } from './designFixtures.js';

describe('design fixtures', () => {
  it('uses stable unique IDs and states why every source matters', () => {
    expect(new Set(DESIGN_FIXTURES.map((fixture) => fixture.id)).size).toBe(DESIGN_FIXTURES.length);
    for (const fixture of DESIGN_FIXTURES) {
      expect(fixture.url).toMatch(/^https:\/\//);
      expect(fixture.tags.length).toBeGreaterThan(1);
      expect(fixture.use.length).toBeGreaterThan(30);
    }
  });
});

describe('element-specific Ideas',()=>{
  const element=(tag:string)=>({
    matches:(selector:string)=>selector.split(',').includes(tag)
  } as HTMLElement);

  it('keeps the whole library and its original order when the selection clears',()=>{
    const original=DESIGN_FIXTURES.map(f=>f.id);
    for(const [tag,topic] of [['button','interaction'],['h1','type'],['img','brand'],['section','layout']]){
      const ideas=ideasFor(DESIGN_FIXTURES,element(tag));
      expect(ideas[0].tags).toContain(topic);
      expect(ideas.map(f=>f.id).sort()).toEqual([...original].sort());
    }
    expect(ideasFor(DESIGN_FIXTURES,null).map(f=>f.id)).toEqual(original);
  });

  it('does not reintroduce excluded references or shuffle equivalent matches',()=>{
    const filtered=DESIGN_FIXTURES.filter(f=>f.kind==='workflow');
    expect(ideasFor(filtered,element('button'))).toEqual(filtered);
    expect(ideasFor([],element('h1'))).toEqual([]);
  });
});
