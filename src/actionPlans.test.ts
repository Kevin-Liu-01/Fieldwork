import {expect,it} from 'vitest';
import {mkdtempSync,readFileSync,rmSync,mkdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {actionPlans} from './actionPlans.js';

const read=(file:string)=>readFileSync(join('scripts/fixtures/records/server',file),'utf8');
const page=read('page.tsx'),action=read('actions.ts');
function discover(contents:string,writer=action,path='/trails'){
  const root=mkdtempSync(join(tmpdir(),'fieldwork-action-'));
  try{
    const dir=join(root,'src/app/trails');
    mkdirSync(dir,{recursive:true});
    writeFileSync(join(dir,'page.tsx'),contents);
    writeFileSync(join(dir,'actions.ts'),writer);
    return actionPlans(root,path);
  }finally{rmSync(root,{recursive:true,force:true});}
}

it('projects the confirmed Server Action contract without server code or data',()=>{
  expect(discover(page)).toEqual([{name:'renameTrail',list:'rows',card:'article',tag:'h3',field:'name',
    idInput:'trail',editInput:'title',versionInput:'version'}]);
});
it('accepts inline actions with an atomic update and no returned record',()=>{
  const inline=action.slice(action.indexOf('async function')).replace('FormData){',"FormData){'use server';")
    .replace(' RETURNING *','').replace('.get(title','.run(title');
  const example=page.replace("import {renameTrail} from './actions';",'').replace('const rows',inline+'\nconst rows')
    .replace('.map(t=>','.map(t=>(').replace('</article>)}','</article>))}');
  expect(discover(example)).toEqual(discover(page));
});
it('connects direct ORM reads with versioned updates on the same model',()=>{
  const list=page.replace(/db.prepare.*?\.all\(\)/,'await db.trail.findMany()');
  const update=action.replace(/db.prepare[^;]+/,'await db.trail.update({where:{id,revision},data:{name:title,revision:{increment:1}}})');
  expect(discover(list,update)).toEqual(discover(page));
  expect(discover(list,update.replace('db.trail','db.place'))).toEqual([]);
});
it('ignores wrong keys, disconnected fields, unversioned actions and ambiguous forms',()=>{
  for(const edit of [
    page.replace('key={t.id}','key={index}'),
    page.replace('value={t.id}','value={t.name}'),
    page.replace('t.name}</h3>','t.name.toUpperCase()}</h3>'),
    page.replace('defaultValue={t.name}','defaultValue={t.miles}'),
    page.replace('</form>','</form><form action={remove}></form>'),
    page.replace('FROM trails','FROM other'),
    "'use client';"+page
  ])expect(discover(edit)).toEqual([]);
  for(const edit of [action.replace("'use server';",''),action.replace(' AND revision=?',''),
    action.replace("form.get('trail')","form.get('title')"),action.replace('.get(title,id,revision)',".get(title,'other',revision)")])
    expect(discover(page,edit)).toEqual([]);
  expect(discover(page,action,'/x/../trails')).toEqual([]);
});
