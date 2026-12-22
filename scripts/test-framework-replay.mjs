// Two explicit Codex requests. Both sites and all their recordings are temporary.
import {chromium} from 'playwright';
import {createServer} from 'vite';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';
import {mkdtemp,readFile,realpath,rm,writeFile,mkdir,symlink} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
import {designIDE} from '../dist/vite-plugin.js';
import {compactRecording} from '../dist/replayClock.js';
import {playRecording} from '../dist/overlay/replayState.js';

const model=process.env.DESIGN_IDE_MODEL||'gpt-6-luna';
const markup=process.env.FIELDWORK_MARKUP==='1';
const agent=markup?'none':'codex';
async function check({name,next,file,root,url,daemon,browser,write}){
  const page=await browser.newPage({viewport:{width:1280,height:850}});
  page.setDefaultTimeout(10000);
  const wire=[],errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,250));});
  page.on('websocket',ws=>{
    if(ws.url().endsWith(':'+daemon+'/ws'))ws.on('framereceived',({payload})=>wire.push(JSON.parse(payload)));
  });
  const button=name=>page.getByRole('button',{name,exact:true});
  await page.goto(url);
  await page.locator('#add').waitFor();
  await page.getByRole('textbox',{name:'Quick prompt'}).waitFor();
  if(next){
    assert.equal(await page.locator('[data-fieldwork-component]').count(),0);
    for(let i=0;i<100 && !wire.some(e=>e.type==='hello');i++)await delay(20);
    const hello=wire.find(e=>e.type==='hello');
    assert.deepEqual(hello?.clientComponents,[{file,name:'Picker',exportName:'default'}]);
  }
  await page.getByRole('textbox',{name:'Quick prompt'}).fill(
    'Change the Add one button to say Add three and increase the state by 3 per click instead of 1. Keep all IDs, props and the starting count. Change just that one line.');
  let draftAt,writeAt,doneAt;
  const start=performance.now();
  const elapsed=()=>Math.round(performance.now()-start);
  const timer=setInterval(async()=>{
    if(!draftAt && wire.some(e=>e.type==='agent-writing'&&e.draft))draftAt=elapsed();
    if(!writeAt && (await readFile(join(root,file),'utf8').catch(()=>'' )).includes('Add three'))writeAt=elapsed();
  },10);
  timer.unref();
  const visible=page.waitForFunction(()=>document.querySelector('#add')?.textContent==='Add three',
    undefined,{polling:'raf',timeout:90000}).then(elapsed,()=>null);
  await button('Submit quick prompt').click();
  const complete=()=>wire.find(e=>['agent-error','agent-done'].includes(e.type) ||
    e.type==='session' && !e.agentBusy && e.messages.some(m=>m.role==='assistant' && m.status==='complete'));
  while(!complete() && performance.now()-start<90000)await delay(20);
  doneAt=elapsed();
  if(!writeAt && complete()?.type!=='agent-error')for(let i=0;i<100 && !writeAt;i++)await delay(10);
  clearInterval(timer);
  assert.ok(complete(),'Timed out waiting for Codex');
  if(complete().type==='agent-error')throw Error(complete().message);
  const visibleAt=await visible;
  console.log(name,'Codex ms',{draftAt,writeAt,visibleAt,doneAt});
  assert.ok(writeAt && visibleAt,'Expected both a source write and a live canvas update');
  await page.locator('#add').filter({hasText:'Add three'}).waitFor();
  assert.doesNotMatch(await readFile(join(root,file),'utf8'),/\bDONE\b/);
  await button('Versions').click();
  await button('Save version').click();
  await page.getByText('Version saved',{exact:true}).waitFor();
  const id=wire.find(e=>e.type==='version-saved').version.id;
  const raw=JSON.parse(await readFile(join(root,'.design-ide/recordings',id+'.json'),'utf8'));
  const data=compactRecording(raw);
  console.log(name,'recording',Math.round(raw.duration),'→',Math.round(data.duration),'ms',Object.keys(data.scripts??{}));
  assert.equal(raw.scripts?.[file],next?picker:source);
  assert.ok(data.events.some(e=>e.type==='agent-edit' && e.file===file));
  assert.ok(data.events.some(e=>e.type==='agent-append'));
  if(next)assert.deepEqual(Object.keys(data.scripts),[file,'app/copy.ts']);
  const other=(next?picker:source).replace('+1','+7').replace('Add one','Add seven');
  await write(file,other);
  await page.locator('#add').filter({hasText:'Add seven'}).waitFor();
  await page.goto(url);
  await page.locator('#add').filter({hasText:'Add seven'}).waitFor();
  await button('Versions').click();
  await button('Replay').click();
  const dialog=page.getByRole('dialog',{name:'Version replay'});
  await button('Pause replay').click();
  const frame=dialog.locator('iframe');
  assert.equal(await frame.getAttribute('sandbox'),'allow-scripts');
  const site=dialog.frameLocator('iframe');
  const seek=async ms=>{
    await dialog.getByLabel('Replay position').fill(String(ms));
    await delay(120);
  };
  const click=async expected=>{
    const rect=await frame.boundingBox();
    const [x,y]=await site.locator('#add').evaluate(el=>{
      const b=el.getBoundingClientRect();
      return [(b.x+b.width/2)/innerWidth,(b.y+b.height/2)/innerHeight];
    });
    await page.mouse.click(rect.x+x*rect.width,rect.y+y*rect.height);
    await site.locator('#count').filter({hasText:String(expected)}).waitFor({timeout:2000});
  };
  await seek(0);
  assert.equal(await site.locator('h2').textContent(),next?'Parcels':'Baskets');
  if(next)assert.equal(await site.locator('h1').textContent(),'Dispatch');
  await click(1);
  const save=data.events.find(e=>e.type==='agent-edit' && e.file===file);
  const play=playRecording(data);
  const unindent=text=>text.replace(/^[ \t]+/gm,'').trimEnd();
  const draft=data.events.find(e=>e.at<save.at && ['agent-writing','agent-append'].includes(e.type) &&
    unindent(play(e.at).text)===unindent(save.text));
  if(!draft){
    console.log('Edit journal',data.events.filter(e=>['agent-writing','agent-edit','agent-append'].includes(e.type))
      .map(e=>[e.at,e.type,e.draft?.text?.split('\n')[7]??e.added??e.text?.split('\n')[7]]));
  }
  assert.ok(draft,'no complete pre-save revision in this stream');
  const nextEvent=data.events.find(e=>e.at>draft.at);
  await seek((draft.at+nextEvent.at)/2);
  assert.match(await dialog.locator('.cm-content').innerText(),/Add three/);
  await click(3);
  console.log(name,'new click behavior verified before save,',data.events.filter(e=>e.type==='agent-append').length,'streamed deltas');
  await seek(0);
  await seek(data.duration);
  assert.match(await dialog.locator('.cm-content').innerText(),/Add three/);
  await click(3);
  await click(6);
  await seek(0);
  await click(1);
  assert.equal(await page.locator('#count').textContent(),'0');
  assert.equal(await readFile(join(root,file),'utf8'),other);
  assert.deepEqual(errors,[]);
  console.log(name,'passed: real state updates, archived TSX, isolated rewind and unchanged checkout');
}
const source=`'use client';
import {useState} from 'react';
export default function Picker({label="Baskets"}:{label?:string}) {
  const [n,setN]=useState(0);
  return <section>
    <h2>{label}</h2>
    <output id="count">{n}</output>
    <button id="add" onClick={()=>setN(v=>v+1)}>Add one</button>
  </section>;
}
`;

const picker=source.replace('import {useState}',"import {caption} from './copy';\nimport {useState}").replace('<h2>{label}', '<h2>{caption(label)}');
async function run(next){
  const name=next?'Next.js':'React';
  const turbo=next && process.env.TURBO;
  const temp=await realpath(await mkdtemp(join(turbo?process.cwd():tmpdir(),'fieldwork-ui-')));
  const root=join(temp,'site');
  const write=(file,text)=>writeFile(join(root,file),text);
  const file=next?'app/Picker.tsx':markup?'src/Picker.jsx':'src/Picker.tsx';
  const port=next?15903:15902,daemon=next?19086:19085;
  const url='http://127.0.0.1:'+port;
  const children=[];
  const launch=(script,args)=>{
    const child=spawn(process.execPath,[resolve(script),...args],{cwd:root,stdio:'inherit',
      env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'}});
    children.push(child);
  };
  let vite,browser;
  try{
    if(!turbo)await symlink(resolve('node_modules'),join(temp,'node_modules'),'dir');
    await mkdir(join(root,next?'app':'src'),{recursive:true});
    await write('package.json',JSON.stringify({name:'ui-replay',private:true}));
    await write(file,next?picker:markup?source.replace(':{label?:string}',''):source);
    if(markup){
      const dir=next?'app':'src';
      const component=await readFile(join(root,file),'utf8');
      await write(file,component.replace("import {useState}", "import {Cards} from './Cards';\nimport {useState}").replace('</section>','<Cards/></section>'));
      await write(dir+'/records.ts',"export const tracks=[{id:'first',name:'Same trail',miles:4},{id:'second',name:'Same trail',miles:7},{id:'third',name:'Hidden',miles:12}] as const;\n");
      await write(dir+'/Cards.tsx',`import Trail from './Trail';
import {tracks} from './records';
export function Cards(){return <div>{tracks.filter(t=>t.miles<10).slice().reverse().map(t=>
  <Trail key={t.id} title={t.name} track={t}/>)}</div>}`);
      await write(dir+'/Trail.tsx',`export default function Trail({title,track}:{title:string;track:{id:string;miles:number}}){
  return <article data-id={track.id}><h3>{title}</h3><p>{track.miles} miles</p></article>
}`);
    }
    if(next){
      await write('app/copy.ts','export const caption=(label:string)=>label;\n');
      await write('next.config.mjs','export default '+JSON.stringify({devIndicators:false,...(turbo?{turbopack:{root:process.cwd()}}:{})})+';');
      await write('app/layout.tsx',`import Script from 'next/script';
export default function Layout({children}) {
  return <html lang="en"><body>{children}<Script src="http://127.0.0.1:${daemon}/overlay.js" /></body></html>;
}`);
      await write('app/page.tsx',`import Picker from './Picker';
export default async function Page(){
  const props={label:'Parcels'};
  return <main style={{padding:120}}><h1>Dispatch</h1>
    <Picker {...props}/>
  </main>;
}`);
      launch('dist/cli.js',['--port',String(daemon),'--origin',url,'--agent',agent,'--model',model,'--sources','auto']);
      launch('node_modules/next/dist/bin/next',['dev',...(process.env.TURBO?[]:['--webpack']),'--hostname','127.0.0.1','--port',String(port)]);
      for(let i=0;i<120;i++){
        if(children.some(c=>c.exitCode!==null))throw Error('Test server exited');
        const response=await fetch(url).catch(()=>null);
        if(response){assert.ok(response.ok,'Next startup: '+response.status);break;}
        await delay(250);
      }
    }else{
      await write('index.html','<!doctype html><main style="padding:120px" id="root"></main><script type="module" src="/src/main.tsx"></script>');
      await write('src/main.tsx',`import {createRoot} from "react-dom/client";
import Picker from "./Picker";
createRoot(document.getElementById("root")!).render(<Picker/>);`);
      vite=await createServer({root,configFile:false,esbuild:{jsx:'automatic'},optimizeDeps:{include:['react/jsx-dev-runtime','react-dom/client','react']},plugins:[
        designIDE({port:daemon,agentProvider:agent,liveSources:'auto',codexModel:model})
      ],server:{host:'127.0.0.1',port,strictPort:true}});
      await vite.listen();
    }
    browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
    const test=markup?(await import('./check-jsx.mjs')).checkJSX:check;
    await test({name,next,file,root,url,daemon,browser,write});
  }finally{
    await browser?.close();
    await vite?.close();
    await Promise.all(children.filter(c=>c.exitCode===null).map(child=>{
      const done=once(child,'exit');
      child.kill('SIGTERM');
      return done;
    }));
    await rm(temp,{recursive:true,force:true});
  }
}
if(process.argv[2]!=='next')await run(false);
if(process.argv[2]!=='react')await run(true);
