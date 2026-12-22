import {describe,expect,it} from 'vitest';
import {jsxLocations,jsxPreview} from './jsxMarkup.js';

const source=`export function Controls(){
  return <div>
    <button>Next</button>
    <button>Next</button>
    <button id="third" className="cta" onClick={next}>Next</button>
  </div>
}`;
const target=(fiber:object={})=>({
  localName:'button',className:'',id:'',textContent:'Next',__reactFiber$test:fiber
} as unknown as HTMLElement);

describe('JSX source mapping',()=>{
  it('resolves a repeated label with React source coordinates in an enabled file',()=>{
    const el=target({_debugSource:{fileName:'/project/Controls.tsx',lineNumber:4}});
    const hits=jsxLocations(el,'Controls.tsx',source);
    expect(hits[0].pos).toBe(source.lastIndexOf('<button>Next'));
    expect(hits[0].rank).toBeGreaterThan(hits[1].rank);
    expect(jsxLocations(el,'Other.tsx',source)).toEqual([]);
  });
  it('leaves repeated host tags tied without source information',()=>{
    const hits=jsxLocations(target(),'Controls.jsx',source);
    expect(hits).toHaveLength(2);
    expect(hits[0].rank).toBe(hits[1].rank);
  });
  it('does not match unrelated strings, tags or non-React DOM',()=>{
    expect(jsxLocations(target(),'file.jsx',`const sample='<button>Next</button>'; const a=<Button>Next</Button>`)).toEqual([]);
    expect(jsxLocations({localName:'button'} as HTMLElement,'Controls.jsx',source)).toEqual([]);
  });
  it('projects literals without event handlers or executing expressions',()=>{
    const before='<button>Next</button>';
    const after='<button className="cta" onClick={()=>submit()}><b>Go</b></button>';
    const el={children:[]} as unknown as Element;
    expect(jsxPreview('Card.tsx',before,after,el)).toBe('<button class="cta"><b>Go</b></button>');
    expect(jsxPreview('Card.tsx',before,'<button>{submit()}</button>',el)).toBeUndefined();
    expect(jsxPreview('Card.tsx',before,'<button>Broken',el)).toBeUndefined();
  });
});
