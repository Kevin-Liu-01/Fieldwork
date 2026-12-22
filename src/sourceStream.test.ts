import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {linkSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {planSource} from './sourceStream.js';

describe('incremental frontend edits',()=>{
  let root:string;
  const page='<!doctype html>\n<html><body>\n<main>\n<h1>Inventory</h1>\n</main>\n</body></html>';
  const read=(name='index.html')=>readFileSync(join(root,name),'utf8');
  const write=(name:string,text:string)=>writeFileSync(join(root,name),text);
  const plan=(...files:string[])=>planSource(root,files,'Build an interactive search')!;
  beforeEach(()=>{
    root=mkdtempSync(join(tmpdir(),'design-source-'));
    write('index.html',page);
  });
  afterEach(()=>rmSync(root,{recursive:true,force:true}));

  it.each(['','\n',' DONE','\nDONE'])('accepts a completed one-line TSX turn with suffix %j exactly once',suffix=>{
    const original='export default function Card(){\n  return <b>One</b>\n}';
    write('Card.tsx',original);
    const editor=plan('Card.tsx'),saved=vi.fn();
    const edit='A2=return <b>Three</b>'+suffix;
    editor.push(edit,saved);
    if(!suffix)expect(read('Card.tsx')).toBe(original);
    expect(editor.finish(edit,saved)).toBe(true);
    expect(read('Card.tsx')).toBe(original.replace('One','Three'));
    expect(saved).toHaveBeenCalledTimes(1);
  });

  it.each(['A1=const n=;', 'BEGIN\nA1=const n=1;', 'MORE','A1=const n=1;\nMORE'])('does not mark incomplete turns done: %s',output=>{
    write('app.ts','const n=0;');
    const editor=plan('app.ts');
    editor.push(output,vi.fn());
    expect(editor.finish(output,vi.fn())).toBe(false);
  });

  it('streams a named client component even when the Vite shell omits body tags',()=>{
    write('index.html','<!doctype html><div id="root"></div>');
    write('Card.tsx','export default () => <button>Save</button>');
    const files=['index.html','Card.tsx'];
    expect(planSource(root,files,'In Card.tsx change the label')?.prompt).toContain('A Card.tsx');
    expect(planSource(root,files,'In Server.tsx change the label')).toBeUndefined();
    expect(planSource(root,files,'In Card.tsx change the label, plan only')).toBeUndefined();
  });

  it('publishes a complete TSX draft before saving a newline-terminated patch',()=>{
    const before='export default () => <button>Save</button>';
    const after=before.replace('Save','Share');
    write('Card.tsx',before);
    const order:string[]=[];
    plan('Card.tsx').push('A1='+after+'\nDONE\n',()=>order.push(read('Card.tsx')),draft=>{
      expect(draft).toMatchObject({file:'Card.tsx',text:after,cursor:after.length});
      order.push(read('Card.tsx'));
    });
    expect(order).toEqual([before,after]);
  });

  it('projects partial code at shifted lines without writing an unfinished draft',()=>{
    write('ui.js','let a;\nrun();');
    const src=plan('index.html','ui.js');
    const output='A4+<button>Go</button>\nBEGIN\nB1+function run(){\nB1+  return tru';
    src.push(output,vi.fn());
    const draft=src.preview(output)!;
    expect(draft.file).toBe('ui.js');
    expect(draft.text.slice(0,draft.cursor)).toBe('let a;\nfunction run(){\n return tru');
    expect(read('ui.js')).toBe('let a;\nrun();');
    expect(read()).toContain('<button>Go</button>');
    src.push(output+'e;\nB1+}\nEND\nDONE',vi.fn());
    expect(read('ui.js')).toContain('return true;');
  });
  it('accepts CSS EOF aliases and consecutive EOF rows but not arbitrary indices',()=>{
    write('ui.css','a{}');
    const src=plan('ui.css');
    const output='A+b{}\nA2+c{}\nA+d{color:';
    src.push(output,vi.fn());
    expect(src.preview(output)?.text).toBe('a{}\nb{}\nc{}\nd{color:');
    expect(read('ui.css')).toBe('a{}\nb{}\nc{}');
    src.push(output+'red}\nA99+e{}\nDONE',vi.fn());
    expect(read('ui.css')).not.toContain('e{}');
  });

  it('streams onto the next line without consuming the final newline',()=>{
    write('ui.css','a{}\n');
    const src=plan('ui.css');
    const output='A+b{}\nA+c{';
    src.push(output,vi.fn());
    expect(src.preview(output)?.text).toBe('a{}\nb{}\nc{\n');
    expect(read('ui.css')).toBe('a{}\nb{}\n');
  });

  it('keeps the entire stylesheet intact when a mobile edit targets shared lines',()=>{
    const css='.row {display:flex}\n.row[aria-current=true]::after {outline:2px solid red}\n';
    write('theme.css',css);
    const source=planSource(root,['index.html','theme.css'],'Update only the mobile layout up to 680px',390)!;
    const saved=vi.fn();
    const first='A2=.row[aria-current=true] { background:coral }\n';
    source.push(first,saved);
    expect(read('theme.css')).toBe(css+'\n@media (max-width:680px) {\n  .row[aria-current=true] { background:coral }\n}\n');
    expect(saved).toHaveBeenCalledWith('theme.css',5,expect.any(String));
    const second=first+'A1+.row { gap:1rem }\nDONE';
    source.push(second,saved);
    expect(source.complete(second)).toBe(true);
    expect(read('theme.css')).toContain('background:coral }\n  .row { gap:1rem }\n}');
    expect(read()).toBe(page);
  });

  it.each(['A1+} .row {display:none}', 'A1+@media (min-width:700px) {body{color:red}}',
    'B1+<p>Other file</p>', 'A1+body {}'])('stops unsafe mobile overrides: %s',patch=>{
    const css='@media (max-width:960px) {}\n@media (max-width:600px) {}\n@media (max-width:360px) {}';
    write('theme.css',css);
    const source=planSource(root,['index.html','theme.css'],'Redesign just the mobile layout',390)!;
    expect(source.maxWidth).toBe(600);
    const output=patch+'\nDONE';
    source.push(output,vi.fn());
    expect(source.complete(output)).toBe(false);
    expect(read('theme.css')).toBe(css);
    expect(read()).toBe(page);
    expect(planSource(root,['theme.css'],'Redesign the layout across mobile and desktop',390)?.maxWidth).toBeUndefined();
  });

  it('saves only complete instructions, in order, before the final message',()=>{
    const source=plan('index.html');
    const saved=vi.fn();
    expect(source.prompt).toContain('AFTER line 4');
    const start='A4+<label>Search';
    source.push(start,saved);
    expect(read()).toBe(page);
    const first=start+'\nA4+<input id="q"></label>\n';
    source.push(start+'\n',saved);
    expect(saved).not.toHaveBeenCalled();
    source.push(first,saved);
    expect(read()).toContain('<label>Search\n<input id="q"></label>');
    expect(source.complete(first)).toBe(false);
    const second=first+'A4+<script>document.querySelector("#q").focus()</script>\nDONE';
    source.push(second,saved);
    expect(saved).toHaveBeenCalledTimes(2);
    expect(source.complete(second)).toBe(true);
    expect(read()).toContain('</label>\n<script>');
  });

  it('persists complete children inside unfinished wrappers without duplicating them',()=>{
    const source=plan('index.html');
    const saved=vi.fn();
    const first='A4+<section>\nA4+<h2>Catalog</h2>\n';
    source.push(first,saved);
    expect(read()).toContain('<section>\n<h2>Catalog</h2>\n</section>');
    expect(source.complete(first+'DONE')).toBe(false);
    const text=first+'A4+<input type="search">\nA4+</section>\nA4+<hr>\nDONE';
    source.push(text,saved);
    expect(source.complete(text)).toBe(true);
    expect(saved).toHaveBeenCalledTimes(3);
    expect(read()).toBe(page.replace('</main>', '<section>\n<h2>Catalog</h2>\n<input type="search">\n</section>\n<hr>\n</main>'));
  });

  it('keeps original coordinates across multiple files and rejects broken replacements',()=>{
    write('Search.tsx','export function Search() {\n  return null;\n}');
    write('page.css','body {margin:0}');
    const source=plan('Search.tsx','page.css');
    const patch='A2=  return <input type="search"/>;\nB1+input { padding:1em }\nA1=export function Search( {\n';
    source.push(patch,vi.fn());
    expect(read('Search.tsx')).toContain('<input type="search"/>');
    expect(read('page.css')).toContain('input { padding:1em }');
    expect(source.complete(patch+'DONE')).toBe(false);
    expect([...source.changes]).toEqual(['Search.tsx','page.css']);
  });

  it.each(['A4+<script>let = ;</script>', 'A4+<div>', 'A4+<style>x{</style>', 'A4+.x{color:red}', 'A45+x','B2=x','MORE'])('withholds %s',instruction=>{
    const source=plan('index.html');
    const text=instruction+'\nDONE';
    source.push(text,vi.fn());
    expect(source.complete(text)).toBe(false);
    expect(read()).toBe(page);
  });

  it('publishes dependent lines in a single file only after a valid group closes',()=>{
    const js='const a=0;\nconsole.log(a);';
    write('app.js',js);
    const saved=vi.fn(),source=plan('app.js');
    const patch='BEGIN\nA2=console.log(b);\nA1=const b=2;\n';
    source.push(patch,saved);
    expect(read('app.js')).toBe(js);
    expect(source.complete(patch)).toBe(false);
    source.push(patch+'END\nA2+run();\nDONE',saved);
    expect(source.complete(patch+'END\nA2+run();\nDONE')).toBe(true);
    expect(saved).toHaveBeenCalledTimes(2);
    expect(read('app.js')).toBe('const b=2;\nconsole.log(b);\nrun();');
  });

  it.each(['A2=const k=;', 'B1=const x=3;', 'DONE'])('withholds a malformed group: %s',tail=>{
    const js='let n=2;\nn++;';
    write('app.js',js);
    const source=plan('app.js','index.html');
    const text='BEGIN\nA1=let n=1;\n'+tail+'\nEND\nDONE';
    source.push(text,vi.fn());
    expect(source.complete(text)).toBe(false);
    expect(read('app.js')).toBe(js);
    expect(read()).toBe(page);
  });

  it('accepts a multiline replacement in a group and skips exact no-ops',()=>{
    write('app.js','const value=1;\nfunction get() { return 0; }');
    const source=plan('app.js'),saved=vi.fn();
    const text='A1=const value=1;\nBEGIN\nA2=function get() {\n  return value;\n}\nEND\nDONE';
    source.push(text,saved);
    expect(source.complete(text)).toBe(true);
    expect(saved).toHaveBeenCalledTimes(1);
    expect(read('app.js')).toBe('const value=1;\nfunction get() {\n  return value;\n}');
  });

  it('will not clobber a concurrent change',()=>{
    const source=plan('index.html');
    write('index.html',page+'<!-- hand-written -->');
    expect(()=>source.push('A4+<hr>\n',vi.fn())).toThrow(/changed/);
    expect(read()).toContain('hand-written');
  });

  it('rejects aliases and escapes, and skips non-edit requests',()=>{
    expect(planSource(root,['index.html'],'Build a plan only')).toBeUndefined();
    expect(planSource(root,['index.html'],'What could be better?')).toBeUndefined();
    symlinkSync('index.html',join(root,'alias.html'));
    expect(()=>plan('alias.html')).toThrow();
    linkSync(join(root,'index.html'),join(root,'copy.html'));
    for (const path of ['copy.html','../index.html','server/secrets.js','.env',join(root,'index.html')])
      expect(()=>plan(path)).toThrow();
  });
})
