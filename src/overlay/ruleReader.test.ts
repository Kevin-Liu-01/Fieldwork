import {describe,expect,it} from 'vitest';
import {declarations,hexColor} from './ruleReader.js';
import {localSelector,sourceLocation} from './sourceLocation.js';
import {previewCSS,updateDraft} from './liveStyles.js';

describe('selection inspector',()=>{
  it('preserves shorthands, strings and important priorities',()=>{
    expect(declarations('content: "a;b"; padding: 2px 4px !important; color: var(--ink);')).toEqual([
      {name:'content',value:'"a;b"',important:false},
      {name:'padding',value:'2px 4px',important:true},
      {name:'color',value:'var(--ink)',important:false}
    ]);
    expect(declarations('gap: 2px; --ink: red; font-weight: 800; color: red;',true).map(p=>p.name))
      .toEqual(['--ink','font-weight','color']);
  });
  it('preserves alpha and does not turn variables into a black color',()=>{
    expect(hexColor('#f206')).toBe('#ff220066');
    expect(hexColor('rgba(255, 128, 64, 0.5)')).toBe('#ff804080');
    expect(hexColor('transparent')).toBe('#00000000');
    expect(hexColor('var(--accent)')).toBe('');
  });
  it('compares just one selection, and reapplies the last longhand after a shorthand',()=>{
    const base={a:{color:'pink'},b:{'background-color':'red',background:'blue'}};
    const changes=updateDraft(base,'b','background-color','green');
    expect(previewCSS(changes,false,'a')).toBe('b {\n  background: blue;\n  background-color: green;\n}');
    expect(previewCSS(changes,true,'b')).not.toContain('green');
  });
  it('leaves unique rules alone and scopes shared selectors and state lists',()=>{
    const el={ownerDocument:{querySelectorAll:(s:string)=>s==='#cta'?[el]:[el,{}]}} as unknown as HTMLElement;
    expect(localSelector(el,'#cta','#cta')).toBe('#cta');
    expect(localSelector(el,'#cta','button, a')).toBe('#cta:is(button, a)');
    expect(localSelector(el,'#cta','button:hover')).toBe('#cta:is(button:hover)');
  });
  it('selects only the active rule within a media query',()=>{
    const el={classList:[],matches:(s:string)=>s==='a',ownerDocument:{defaultView:{
      matchMedia:(s:string)=>({matches:s.includes('400px')})
    }}} as unknown as HTMLElement;
    const css='b {} @media (max-width:400px) { a {color:red} } @media (min-width:800px) { a {color:blue} }';
    const hits=sourceLocation(el,'site.css',css);
    expect(hits).toHaveLength(1);
    expect(css.slice(hits[0].pos,hits[0].end)).toBe('a {color:red}');
  });
  it('does not jump to an arbitrary HTML sibling, script or URL',()=>{
    const el={localName:'button',textContent:'Two',classList:{contains:(c:string)=>c==='card'},
      ownerDocument:{defaultView:{}}} as unknown as HTMLElement;
    const one='<button class="card">One</button>',two='<button class="card">Two</button>';
    const text='<link href="/card.css"><script>const card="Two"</script>'+one+two;
    const [hit]=sourceLocation(el,'index.html',text);
    expect(text.slice(hit.pos,hit.end)).toBe(two);
    expect(sourceLocation(el,'index.html',text+two)).toEqual([]);
    expect(sourceLocation(el,'index.html','<a class="card">Two</a>')).toEqual([]);
  });
});
