// Opt-in: drives the actual IDE and Codex CLI. Output is private until reviewed.
import {chromium} from 'playwright';
import {createServer} from 'vite';
import {mkdtemp,readFile,realpath,cp,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {designIDE} from '../dist/vite-plugin.js';

const sessions=[
  [
    'Add a compact search bar above the trail filters. Use a dark translucent .trail-search with a #trail-query input and a Search trails placeholder. Filter live by name or place alongside difficulty. Include Clear and an empty state. Edit guide.js and guide.css.',
    'Change just the trail name Lavaredo to Tre Cime in guide.js. Keep its ID and photo.'
  ],
  ['Redesign only the mobile trail grid up to 680px in guide.css. Give me one column of compact rows with an 8px gap. Keep photos absolutely positioned but explicitly set their width to 33%, left:0, right:auto, object-fit:cover and opacity:1. Remove the dark gradient over them. Use a solid dark row with 38% left padding for the text, a 19px name, then stacked distance and duration as blocks. Keep the warm selected outline, search, hidden items and desktop intact.'],
  [
    'Update only the mobile trail list in guide.css up to 680px. Put distance and duration side by side under each name. Override .landscape .trail-choice strong+span and .landscape .trail-choice span+span with inline-block, 12px system-ui, no letter spacing, and add 10px left margin to span+span for separation. Tint the selected row with a subtle warm orange. Keep thumbnails, hidden items and desktop intact.',
    'Change the first trail name from Granis to Seceda Ridge in guide.js. Keep its ID, photo and all other data.'
  ]
];
const n=Number(process.argv[2]);
assert.ok([1,2,3].includes(n),'Pass the milestone number 1, 2 or 3');
const root=await realpath(await mkdtemp(join(tmpdir(),'fieldwork-altura-')));
console.log('Private run directory:',root);
const path=name=>join(root,name);
const site='examples/vite-app/';
const original=name=>execFileSync('git',['show','78816b4:'+site+name],{encoding:'utf8'});
for(const name of ['main.js','index.html','public/fonts','seceda.jpg','meadows.jpg','lavaredo.jpg','ridgeline.jpg'])
  await cp(site+name,path(name),{recursive:true});
if(n===1){
  const css=original('guide.css').split('.trail-search {')[0].replace('margin:28px 0 -18px','margin:28px 0 0');
  const js=original('guide.js').replace("'Tre Cime'","'Lavaredo'")
    .replace(/  const search = document[\s\S]*?  function filterBy/, `  let filtered = trails;
  let levelFilter = 'All';
  function applyFilters() {
    filtered = trails.filter(t => levelFilter==='All' || t.level===levelFilter);
    choices.forEach((button,i)=>button.hidden=!filtered.includes(trails[i]));
  }
  function filterBy`).replace("      searchInput.value = '';\n",'');
  await writeFile(path('guide.js'),js);
  await writeFile(path('guide.css'),css);
}else{
  for(const name of ['guide.js','guide.css'])await cp(join(process.argv[3],name),path(name));
}
let server,browser;
try{
  server=await createServer({root,configFile:false,plugins:[designIDE({
    port:19079,agentProvider:'codex',liveSources:['guide.css','guide.js'],liveStylesheets:['guide.css'],
    codexModel:process.env.DESIGN_IDE_MODEL || 'gpt-6-luna'
  })],server:{host:'127.0.0.1',port:15895,strictPort:true}});
  await server.listen();
  browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
  const page=await browser.newPage({viewport:{width:1390,height:1120}});
  page.setDefaultTimeout(9000);
  const button=name=>page.getByRole('button',{name,exact:true});
  const wire=[];
  page.on('websocket',ws=>{
    if(ws.url().endsWith(':19079/ws'))ws.on('framereceived',({payload})=>wire.push(JSON.parse(payload)));
  });
  page.on('pageerror',e=>console.log('Page error:',e.message.slice(0,140)));
  await page.goto('http://127.0.0.1:15895/#lavaredo');
  await button('mobile preview').click();
  const frame=page.frameLocator('iframe[data-design-ide=responsive]');
  const list=frame.locator('#trail-picker');
  await list.waitFor();
  await list.evaluate(async el=>{
    const doc=el.ownerDocument;
    await doc.fonts.ready;
    await Promise.all([...doc.images].map(i=>i.decode()));
    const win=doc.defaultView;
    win.scrollTo(0,win.scrollY+el.getBoundingClientRect().top-330);
  });
  await button('Draw on website').click();
  await button('Draw arrow').click();
  await page.waitForTimeout(700);
  const surface=await page.locator('.dide-ink').boundingBox();
  const box=await list.boundingBox();
  const x=box.x+box.width*.5,y=box.y+box.height*.5;
  assert.ok(y>surface.y && y<surface.y+surface.height);
  await page.mouse.move(x+159,y-184);
  await page.mouse.down();
  for(let i=1;i<=46;i++){
    const t=i/46,e=t*t*(3-2*t);
    await page.mouse.move(x+159*(1-e)+Math.sin(t*Math.PI)*8,y-184*(1-e));
  }
  await page.mouse.up();
  await page.waitForTimeout(450);
  for(const [index,prompt] of sessions[n-1].entries()){
    const field=page.getByRole('textbox',{name:index?'Quick prompt':'Annotation note'});
    await field.fill(prompt);
    await page.waitForTimeout(420);
    const start=performance.now(),offset=wire.length;
    if(index)await button('Submit quick prompt').click();
    else await page.getByRole('button',{name:/^Implement/}).click();
    await page.mouse.move(42,91);
    const done=()=>wire.slice(offset).find(m=>['agent-done','agent-error'].includes(m.type));
    while(!done() && performance.now()-start<100000)await page.waitForTimeout(80);
    assert.ok(done(),'Codex timed out');
    if(done().type==='agent-error')throw Error(done().message.slice(0,280));
    console.log('Codex turn',index+1,Math.round(performance.now()-start),'ms',done().content.slice(0,170));
    await page.waitForTimeout(650);
  }
  await button('Versions').click();
  await button('Save version').click();
  await page.getByText('Version saved',{exact:true}).waitFor();
  const version=wire.find(m=>m.type==='version-saved').version;
  const data=JSON.parse(await readFile(path('.design-ide/recordings/'+version.id+'.json'),'utf8'));
  console.log(version.id,version.recording,Object.fromEntries([...new Set(data.events.map(e=>e.type))].map(t=>[t,data.events.filter(e=>e.type===t).length])));
  assert.equal(data.incomplete,false);
  for(const type of ['agent-append','agent-writing','agent-edit','agent-chunk'])
    assert.deepEqual(data.events.filter(e=>e.type===type).map(({at,...event})=>event),wire.filter(e=>e.type===type));
  assert.equal(data.events.filter(e=>e.type==='prompt').length,sessions[n-1].length);
  assert.ok(data.events.some(e=>e.type==='agent-writing' && e.draft));
  assert.equal(await frame.locator('.trail-search #trail-query').count(),1);
  assert.equal(await list.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),n===1?2:1);
  assert.equal(await frame.locator('[data-trail="lavaredo"] strong').textContent(),'Tre Cime');
  assert.equal(await frame.locator('[data-trail="seceda"] strong').textContent(),n===3?'Seceda Ridge':'Granis');
}finally{
  await browser?.close();
  await server?.close();
}
