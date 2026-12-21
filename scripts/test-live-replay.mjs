// One real Codex request in an isolated, non-Altura project.
import {chromium} from 'playwright';
import {createServer} from 'vite';
import {mkdtemp,readFile,realpath,rm,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
import {designIDE} from '../dist/vite-plugin.js';
import {compactRecording} from '../dist/replayClock.js';

const root=await realpath(await mkdtemp(join(tmpdir(),'fieldwork-tickets-')));
const write=(file,text)=>writeFile(join(root,file),text);
const source="const button=document.querySelector('#plus');\nconst qty=document.querySelector('#quantity');\nbutton.onclick=()=>{qty.textContent=String(Number(qty.textContent)+1)};\n";
let server,browser;
try{
  await write('index.html',`<!doctype html>
<html><head><link rel="stylesheet" href="/theme.css"></head>
<body><main>
<h1>Workshop tickets</h1>
<output id="quantity">1</output>
<button id="plus">Add ticket</button>
</main>
<script type="module" src="/entry.ts"></script>
</body></html>`);
  await write('tickets.js',source);
  await write('entry.ts',"import './tickets.js';\nconst active:boolean=true;\ndocument.body.dataset.enabled=String(active);\ndocument.body.dataset.route=location.hash;\n");
  await write('theme.css','main{padding:120px;font:22px system-ui}\n#plus{background:#eeeeee;padding:12px}\n');
  server=await createServer({root,configFile:false,plugins:[designIDE({
    port:19081,agentProvider:'codex',liveSources:'auto',codexModel:process.env.DESIGN_IDE_MODEL||'gpt-6-luna'
  })],server:{host:'127.0.0.1',port:15897,strictPort:true}});
  await server.listen();
  browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
  const page=await browser.newPage({viewport:{width:1280,height:850}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const button=name=>page.getByRole('button',{name,exact:true});
  const sent=[];
  page.on('websocket',ws=>{
    if(ws.url().endsWith(':19081/ws'))ws.on('framereceived',({payload})=>sent.push(JSON.parse(payload)));
  });
  await page.goto('http://127.0.0.1:15897/#tickets');
  await page.getByRole('textbox',{name:'Quick prompt'}).fill('Update the workshop ticket counter. In tickets.js make #plus add 2 instead of 1 on every click. In theme.css make #plus background #123456 with white text and 16px rounded corners. In index.html change the h1 to Studio passes. Keep the same IDs and initial quantity. No dependencies.');
  await button('Submit quick prompt').click();
  const start=performance.now();
  const complete=()=>sent.some(e=>['agent-error','agent-done'].includes(e.type) ||
    (e.type==='session' && !e.agentBusy && e.messages.some(m=>m.role==='assistant' && m.status==='complete')));
  while(!complete() && performance.now()-start<90000)await page.waitForTimeout(100);
  assert.ok(complete(),'Timed out waiting for Codex');
  if(sent.some(e=>e.type==='agent-error'))throw Error(sent.find(e=>e.type==='agent-error').message.slice(0,240));
  console.log('Codex',Math.round(performance.now()-start),'ms',sent.filter(e=>e.type==='agent-edit').map(e=>e.file));
  const html=await readFile(join(root,'index.html'),'utf8');
  assert.match(html,/<h1>Studio passes<\/h1>/);
  await page.locator('main h1').filter({hasText:'Studio passes'}).waitFor({timeout:7000}).catch(async error=>{
    console.log('Rendered',await page.locator('main').allTextContents(),errors);
    throw error;
  });
  await button('Versions').click();
  await button('Save version').click();
  await page.getByText('Version saved',{exact:true}).waitFor();
  const version=sent.find(e=>e.type==='version-saved').version;
  const raw=JSON.parse(await readFile(join(root,'.design-ide/recordings',version.id+'.json'),'utf8'));
  const data=compactRecording(raw);
  console.log('Playback',Math.round(raw.duration),'→',Math.round(data.duration),'ms',Object.keys(data.scripts??{}));
  assert.equal(data.scripts['tickets.js'],source);
  assert.ok(data.scripts['entry.ts']);
  assert.ok(data.events.some(e=>e.type==='agent-append'));
  await page.goto('about:blank');
  await write('tickets.js',source.replace('+1','+8'));
  await page.goto('http://127.0.0.1:15897');
  await button('Versions').click();
  await button('Replay').click();
  const dialog=page.getByRole('dialog',{name:'Version replay'});
  const site=dialog.frameLocator('iframe[title="Live website replay"]');
  const timeline=dialog.getByLabel('Replay position');
  await button('Pause replay').click();
  // A sandboxed cross-origin frame uses unscaled local coordinates in
  // Chromium. Project the actual button center into the top-level page.
  const clickPlus=async()=>{
    const box=await dialog.locator('iframe').boundingBox();
    const [x,y]=await site.locator('#plus').evaluate(el=>{
      const rect=el.getBoundingClientRect();
      return [(rect.x+rect.width/2)/innerWidth,(rect.y+rect.height/2)/innerHeight];
    });
    await page.mouse.click(box.x+box.width*x,box.y+box.height*y);
  };
  const seek=async ms=>{await timeline.fill(String(ms));await page.waitForTimeout(140);};
  await seek(0);
  assert.equal(await site.locator('body').getAttribute('data-enabled'),'true');
  assert.equal(await site.locator('body').getAttribute('data-route'),'#tickets');
  assert.equal(await site.locator('h1').textContent(),'Workshop tickets');
  await clickPlus();
  assert.equal(await site.locator('#quantity').textContent(),'2');
  await seek(data.duration);
  assert.equal(await site.locator('h1').textContent(),'Studio passes');
  assert.equal(await site.locator('#plus').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(18, 52, 86)');
  await clickPlus();
  assert.equal(await site.locator('#quantity').textContent(),'3');
  await seek(0);
  assert.equal(await site.locator('h1').textContent(),'Workshop tickets');
  assert.equal(await page.locator('#quantity').textContent(),'1');
  assert.equal(await readFile(join(root,'tickets.js'),'utf8'),source.replace('+1','+8'));
  assert.deepEqual(errors,[]);
  console.log('Passed: recorded HTML, CSS and JS, isolated clicks before/after, rewind, unchanged project.');
}finally{
  await browser?.close();
  await server?.close();
  await rm(root,{recursive:true,force:true});
}
