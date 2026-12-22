import {mkdtempSync,mkdirSync,realpathSync,rmSync,symlinkSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {runInNewContext} from 'node:vm';
import {expect,it} from 'vitest';
import {nextProject} from './nextSources.js';
import {publicProps} from './overlay/nextCapture.js';

it.each(['webpack','turbopack'])('discovers only local client entries and safe imports (%s)',bundler=>{
  const root=realpathSync(mkdtempSync(join(tmpdir(),'fieldwork-next-')));
  function write(file:string,text:string){
    mkdirSync(dirname(join(root,file)),{recursive:true});
    writeFileSync(join(root,file),text);
  }
  try{
    const file='app/(shop)/[id]/Picker.tsx';
    const source=`'use client';
      import {label} from './copy';
      import './action';
      import './data';
      export default function Picker(){return <div>{label}</div>}
      export function Tile(){return <span/>}`;
    write(file,source);
    write('app/(shop)/[id]/copy.ts','export const label="Pick"');
    write('app/(shop)/[id]/action.ts',"'use server';export async function save(){}");
    write('app/(shop)/[id]/data.ts',"import 'server-only'; export const db=1");
    write('app/page.tsx','export default function Page(){return <div/>}');
    write('app/Unlisted.tsx',source);
    symlinkSync(join(root,file),join(root,'app/Link.tsx'));
    const prefix=bundler==='webpack'?root:'[project]';
    const ids=[file,'app/page.tsx','app/Link.tsx'].map(path=>prefix+'/'+path);
    write('.next/dev/server/app/page_client-reference-manifest.js',
      'throw Error(); globalThis.manifest='+JSON.stringify(ids));
    expect(nextProject(root)()).toEqual({
      components:expect.arrayContaining([{file,name:'Picker',exportName:'default'},{file,name:'Tile',exportName:'Tile'}]),
      files:[file,'app/(shop)/[id]/copy.ts']
    });
  }finally{rmSync(root,{recursive:true,force:true});}
});

it('copies plain cross-frame props without invoking hooks or saving unsupported data',()=>{
  const props=runInNewContext('({labels:["Pick"],count:1})');
  let accessed=false;
  Object.defineProperty(props,'toJSON',{value:()=>{accessed=true;}});
  expect(publicProps(props)).toBe('{"labels":["Pick"],"count":1}');
  expect(publicProps({get label(){accessed=true;return 'value';}})).toBeUndefined();
  expect(accessed).toBe(false);
  props.self=props;
  for(const value of [props,{session:{accessToken:'hidden'}},{api_key:'hidden'},{fn:()=>0},
    {n:NaN},new Date(),new Array(513),JSON.parse('{"__proto__":1}')]){
    expect(publicProps(value)).toBeUndefined();
  }
});
