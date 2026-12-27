import {it,expect} from 'vitest';
import {Recorder,stamp} from './recording.js';
import {playRecording} from './overlay/replayState.js';
import {compactRecording} from './replayClock.js';
import {compileReplay,prepareReplay} from './replayProgram.js';
import {streamingCSS} from './overlay/replayPage.js';
import type {Recording,ReplayPage} from './protocol.js';

const page:ReplayPage={width:390,height:844,x:0,y:200,path:'/project/',html:'<body>Example</body>',sheets:[],scripts:['main.ts']};

it('deduplicates rendered pages, skips idle heartbeats and retains the raw journal',()=>{
  const record=new Recorder(),at=stamp()-11000;
  record.page(at,{...page,width:-1});
  record.page(at,page);
  record.page(at+1,page);
  record.script('main.ts','initial');
  record.script('main.ts','later');
  record.add({type:'agent-activity',phase:'starting',at:at+9000});
  record.page(at+10000,{...page,width:1200});
  record.add({type:'delta',content:'!',at:at+10020});
  const raw=record.snapshot('compare');
  const compact=compactRecording(raw);
  expect(compact.events.map(e=>e.at)).toEqual([0,0,420,440]);
  expect(compact.duration).toBe(760);
  expect(raw.events[2].at).toBe(10000);
  expect(raw.scripts).toEqual({'main.ts':'initial'});
  const play=playRecording(compact);
  expect(play(420).page?.width).toBe(1200);
  expect(play(419).page?.width).toBe(390);
  record.reset();
  expect(record.snapshot('next').scripts).toBeUndefined();
});

it('previews completed declarations and preserves the unchanged suffix',()=>{
  const prefix='@media (width < 500px){button{color:red;background:blu';
  expect(streamingCSS(prefix+'\nfooter{}',prefix.length,'')).toBe('@media (width < 500px){button{color:red;}}\nfooter{}');
  expect(streamingCSS('a{color:bl',10,'a{color:green}')).toBe('a{color:green}');
});

it('uses the archived module graph and only runs complete, saved program revisions',async()=>{
  const file='counter.js',before='export const count=1;',text='export const count=2;';
  const data:Recording={format:1,duration:300,incomplete:false,
    scripts:{'main.ts':"import {count} from './counter'; document.title=String(count)",[file]:before},
    events:[
      {type:'page',page,at:0},
      {type:'agent-writing',at:10,draft:{before,file,text:text.slice(0,-2),cursor:text.length-2,files:[file]}},
      {type:'agent-append',at:20,added:'2;'},
      {type:'agent-edit',at:28,file,text,line:1,files:[file],code:text,ranges:[]}
    ]};
  const play=playRecording(await prepareReplay(data));
  expect(play(10).program).toContain('count = 1');
  expect(play(10).scriptPreview).toBe('');
  expect(play(20).scriptPreview).toContain('count = 2');
  expect(play(28).program).toContain('count = 2');
  expect(play(0).program).toContain('count = 1');
  for(const path of ['react-not-enabled','./missing','node:fs']){
    expect(await compileReplay(['main.ts'],new Map([['main.ts',"import '"+path+"'"]]))).toBe('');
  }
});

it('accepts formatting-only retries but preserves whitespace inside template literals',async()=>{
  const file='main.ts',before='document.title="before";';
  for(const text of ['document.title="next";','document.title=`next\nline`;']){
    const indented=text.split('\n').map(s=>'  '+s).join('\n');
    const data=await prepareReplay({format:1,duration:100,incomplete:false,scripts:{[file]:before},
      events:[
        {type:'page',page,at:0},
        {type:'agent-writing',at:10,draft:{before,file,text,cursor:text.length,files:[file]}},
        {type:'agent-writing',at:30},
        {type:'agent-edit',at:80,file,text:indented,line:1,files:[file],code:indented,ranges:[]}
      ]});
    const play=playRecording(data);
    expect(!!play(10).scriptPreview).toBe(!text.includes('\n'));
    expect(play(30).scriptPreview).toBe('');
  }
});

it('compiles React entries and marked client components without resolving project packages',async()=>{
  const files=new Map([
    ['src/main.tsx',`import { createRoot } from 'react-dom/client';
import Button from './Button';
createRoot(document.getElementById('root')!).render(<Button/>);`],
    ['src/Button/index.tsx',`'use client';
import {useState} from 'react';
export default function Button(){const [n,set]=useState(1);return <button onClick={()=>set(n+1)}>{n}</button>}`]
  ]);
  const app=await compileReplay(['src/main.tsx'],files);
  expect(app).toContain('react/jsx-runtime');
  expect(app).toContain('react-dom/client');
  const client=await compileReplay(['src/Button/index.tsx'],files,true);
  expect(client).toContain('window.__fieldworkReact.mount');
  expect(client).not.toContain('getElementById');
  files.set('src/Button/index.tsx',`import {recordSource} from '@kevinliu/fieldwork/records';
    export default ()=> <div ref={recordSource({update:()=>{throw Error('No writes')}})}/>`);
  const inert=await compileReplay(['src/Button/index.tsx'],files,true);
  expect(inert).toContain('window.__fieldworkReact.mount');
  expect(inert).toContain('recordSource = () => null');
  files.set('src/Button/index.tsx',"import 'server-only'; export default ()=>null");
  expect(await compileReplay(['src/main.tsx'],files)).toBe('');
});

it('restores the correct local frame when seeking across duplicate captures',()=>{
  const play=playRecording({format:1,incomplete:false,duration:600,events:[
    {at:0,type:'frame',image:'initial'},
    {at:200,type:'frame',image:'updated'},
    {at:220,type:'frame',image:'updated'},
    {at:600,type:'frame',image:'final'}
  ]});
  expect(play(240).image).toBe('updated');
  expect(play(600).image).toBe('final');
  expect(play(150).image).toBe('initial');
});

it('replays pointer samples, offsets and undo/redo in clock order, even when the page frame arrives late',()=>{
  const record=new Recorder();
  const at=stamp()-100;
  record.ink([
    {type:'down',at,tool:'box',x:9,y:4,color:'#00f'},
    {type:'move',at:at+5,x:12,y:6},
    {type:'move',at:at+8,x:21,y:9},
    {type:'up',at:at+9},
    {type:'undo',at:at+10},
    {type:'redo',at:at+11},
    {type:'project',at:at+13,offsets:[[2,-20]]}
  ]);
  record.frame(at,'data:image/png;base64,AAAA');
  const data=record.snapshot('/final');
  const play=playRecording(data);
  expect(play(5).active?.points).toEqual([{x:9,y:4},{x:12,y:6}]);
  expect(play(9).strokes[0].points).toEqual([{x:9,y:4},{x:21,y:9}]);
  expect(play(10).strokes).toHaveLength(0);
  expect(play(13).strokes[0].anchor?.y).toBe(-20);
  expect(play(data.duration)).toMatchObject({image:'/final',strokes:[]});
  expect(play(5).active?.points[1].x).toBe(12);
  expect(play(5).image).toContain('AAAA');
});

it('preserves submitted turns, insert cursor and stop events without exposing agent session ids',()=>{
  const record=new Recorder();
  record.add({type:'prompt',at:stamp(),provider:'codex',content:'sample'});
  record.agent({type:'agent-writing',draft:{file:'a.css',text:'a{}',before:'',cursor:2,files:['a.css']}});
  record.agent({type:'agent-append',added:'color:red'});
  record.agent({type:'agent-chunk',content:'hello'});
  record.agent({type:'agent-done',content:'hello!',sessionId:'private-id'});
  record.add({type:'prompt',at:stamp(),provider:'codex',content:'again'});
  record.add({type:'stopped',at:stamp()});
  const data=record.snapshot('/end');
  expect(JSON.stringify(data)).not.toContain('private-id');
  const state=playRecording(data)(data.duration);
  expect(state).toMatchObject({status:'Stopped',text:'a{color:red}',cursor:11});
  expect(state.chat.map(t=>t.reply)).toEqual(['hello!','']);
  record.reset();
  expect(record.snapshot('/next').events).toEqual([{type:'frame',at:0,image:'/next'}]);
});
