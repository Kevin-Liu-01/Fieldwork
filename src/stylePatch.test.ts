import {mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {planStylePatch} from './stylePatch.js';

const source = '/* untouched */\n.hero #cta { background:#ffffff; border-radius:20px; }\n.hero #cta:hover { background:#eaeaea; }\n';
const hint = '/site.css .hero #cta { background-color:rgb(255, 255, 255); border-radius:20px }';
describe('Codex style patch constraints', () => {
  let root: string;
  let file: string;
  const plan = (note:string, css=hint) => planStylePatch(root,['site.css'],note,'#cta',css);
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(),'ide-style-'));
    file = join(root,'site.css');
    writeFileSync(file,source);
  });
  afterEach(() => rmSync(root,{recursive:true,force:true}));

  it('writes both model values and preserves all unrelated declarations and formatting', () => {
    const patch = plan('Change this button background to #ff9245 and hover to #ffac70. Only edit the two existing colors in site.css.');
    expect(patch?.apply('#ff9245 #ffac70')?.saved).toMatchObject({file:'site.css',property:'background-color',value:'#ff9245',target:'#cta'});
    expect(readFileSync(file,'utf8')).toBe(source.replace('#ffffff','#ff9245').replace('#eaeaea','#ffac70'));
  });

  it('accepts model-selected colors but never executable CSS or partial patches', () => {
    const patch = plan('Make this button soft mint and hover lighter.');
    expect(patch?.writing?.('#af')?.text).toBe(source.replace('#ffffff','#af'));
    expect(readFileSync(file,'utf8')).toBe(source);
    expect(patch?.apply('#ffffff')).toBeUndefined();
    expect(patch?.apply('url(foo) #00ffaa')).toBeUndefined();
    expect(plan('Make this button peach')?.apply('peach')).toBeUndefined();
    expect(plan('Set radius to 12px')?.apply('42px')).toBeUndefined();
    expect(readFileSync(file,'utf8')).toBe(source);
    expect(patch?.apply('#acfdef #dbfdee')?.saved.value).toBe('#acfdef');
  });

  it('rejects a stale patch and keeps an independent edit', () => {
    const patch = plan('Set radius to 12px');
    writeFileSync(file,source + '/* new */');
    expect(() => patch?.apply('12px')).toThrow(/changed during/);
    expect(readFileSync(file,'utf8')).toBe(source+'/* new */');
  });

  it('streams only complete values, then writes a single compound patch', () => {
    const patch = plan('Give this button a subtle 1px inset white outline and change the background to #87eac1. Edit site.css only.');
    expect(patch?.preview?.('#87ea')).toEqual([]);
    expect(patch?.preview?.('#87eac1;#ffff')).toMatchObject([{property:'background-color',value:'#87eac1'}]);
    expect(patch?.apply('#87eac1;')).toBeUndefined();
    expect(patch?.apply('#87eac1;url(https://example.com)')).toBeUndefined();
    expect(patch?.apply('#888888;#ffffff;')).toBeUndefined();
    expect(readFileSync(file,'utf8')).toBe(source);
    expect(patch?.apply('#87eac1;#ffffffaa;')?.saved.changes).toHaveLength(2);
    const updated = readFileSync(file,'utf8');
    expect(updated).toContain('inset 0px 0px 0px 1px #ffffffaa');
    expect(updated).toContain('background:#87eac1');
    expect(updated).toContain('.hero #cta:hover { background:#eaeaea; }');
  });

  it('never commits a partial, conflicting, or out-of-scope compound edit', () => {
    const note = 'Give this button a deep navy background, white text, 14px corners and a soft shadow.';
    expect(plan(note+' Edit other.css only.')).toBeUndefined();
    expect(plan('Give all buttons a navy background and white text')).toBeUndefined();
    const patch = plan(note);
    expect(patch?.apply('#010203;#ffffff;90px;0 0 4 0 #ffffff;')).toBeUndefined();
    expect(patch?.apply('#010203;#ffffff;14px;0 0 4 0 #ffffff;script')).toBeUndefined();
    writeFileSync(file,source+'/* other work */');
    expect(()=>patch?.apply('#010203;#ffffff;14px;0 0 4 0 #ffffff;')).toThrow(/changed during/);
    expect(readFileSync(file,'utf8')).toBe(source+'/* other work */');
  });

  it('skips ambiguous, outside, tokenized, and multi-task changes', () => {
    expect(plan('Make this button blue and remove its border')).toBeUndefined();
    expect(plan('Make this button blue',hint+'\n'+hint)).toBeUndefined();
    expect(planStylePatch(root,[],'Make this button blue','#cta',hint)).toBeUndefined();
    expect(plan('Make this button blue',hint.replace('site.css','../site.css'))).toBeUndefined();
    writeFileSync(file, source.replace('#ffffff','var(--surface)'));
    expect(plan('Make this button blue')).toBeUndefined();
    writeFileSync(file, source + source);
    expect(plan('Make this button blue')).toBeUndefined();
  });

  it('preserves font fallbacks without duplicating the selected family', () => {
    writeFileSync(file, ':root {font-family:"Instrument Serif",Georgia,serif;}');
    const patch = plan('Change the main font to Georgia','/site.css :root { font-family:Georgia }');
    expect(patch?.apply('Georgia')?.saved.target).toBe('html');
    expect(readFileSync(file,'utf8')).toBe(':root {font-family:"Georgia",serif;}');
  });

  it.skipIf(process.platform === 'win32')('does not follow a stylesheet symlink', () => {
    symlinkSync(file,join(root,'link.css'));
    expect(planStylePatch(root,['link.css'],'Make this button red','#cta',hint.replace('site.css','link.css'))).toBeUndefined();
  });
});
