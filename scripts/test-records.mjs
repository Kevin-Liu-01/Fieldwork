// Real Next App Router + SQLite. No writes outside the disposable app.
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mkdtemp,cp,realpath,rm,symlink,readFile,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';
import {chromium} from 'playwright';

const temp=await realpath(await mkdtemp(join(tmpdir(),'fieldwork-records-')));
const root=join(temp,'app-test');
const url='http://127.0.0.1:15904';
const dbPath=join(temp,'trails.sqlite');
const db=new DatabaseSync(dbPath);
const automatic=!process.argv.includes('--manual');
const server=process.argv.includes('--server');
const read=()=>db.prepare('SELECT id,name,revision FROM trails ORDER BY id').all().map(row=>({...row}));
const launch=(file,args)=>spawn(process.execPath,[resolve(file),...args],{cwd:root,stdio:'inherit',
  env:{...process.env,NEXT_TELEMETRY_DISABLED:'1',TEST_TRAILS_DB:dbPath}});
async function stop(child){
  if(!child || child.exitCode!==null || child.signalCode)return;
  const done=once(child,'exit');
  child.kill('SIGTERM');
  await done;
}
let next,daemon,browser;
async function start(){
  next=launch('node_modules/next/dist/bin/next',['dev','--webpack','--hostname','127.0.0.1','--port','15904']);
  for(let n=0;n<120;n++){
    if(next.exitCode!==null || daemon.exitCode!==null)throw Error('Server exited');
    const res=await fetch(url).catch(()=>null);
    if(res){assert.ok(res.ok);return;}
    await delay(250);
  }
  throw Error('Next did not start.');
}
try{
  db.exec(`CREATE TABLE trails(id TEXT PRIMARY KEY,name TEXT NOT NULL,miles INTEGER,revision INTEGER);
    INSERT INTO trails VALUES('first','Same trail',4,1),('second','Same trail',7,1),('third','Hidden',12,1)`);
  const original=read();
  const fixture='scripts/fixtures/records';
  if(server){
    await cp(join(fixture,'server'),join(root,'app'),{recursive:true});
    for(const file of ['package.json','next.config.mjs','app/layout.tsx'])
      await cp(join(fixture,file),join(root,file));
  }else await cp(fixture,root,{recursive:true,filter:path=>!path.endsWith('/server')});
  await symlink(resolve('node_modules'),join(temp,'node_modules'),'dir');
  if(server){
    assert.doesNotMatch(await readFile(join(root,'app/page.tsx'),'utf8'),/fieldwork|use client|fetch\(/i);
  }else if(automatic){
    await cp(join(root,'automatic.tsx'),join(root,'app/page.tsx'));
    assert.doesNotMatch(await readFile(join(root,'app/page.tsx'),'utf8'),/fieldwork|recordSource/i);
  }else{
    const scope=join(root,'node_modules','@kevinliu');
    await mkdir(scope,{recursive:true});
    await symlink(process.cwd(),join(scope,'fieldwork'),'dir');
  }
  const compiler=launch('node_modules/typescript/bin/tsc',['--noEmit','--moduleResolution','bundler',
    '--module','esnext','--target','es2020','--jsx','react-jsx','--skipLibCheck','--strict',
    ...(server?['--types','node,react/canary']:[]),'app/page.tsx']);
  assert.equal((await once(compiler,'exit'))[0],0,'The test app must type-check');
  daemon=launch('dist/cli.js',['--port','19087','--origin',url,'--agent','none','--sources','auto']);
  await start();
  browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
  const errors=[],patches=[];
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  page.setDefaultTimeout(10000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(r.method()==='PATCH')patches.push(r.postDataJSON());});
  const names=page.locator('article h3');
  const panel=page.locator('.dide-markup');
  const button=name=>panel.getByRole('button',{name,exact:true});
  const edit=async html=>{
    await panel.getByLabel('Rendered HTML',{exact:true}).focus();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.insertText(html);
  };
  await page.goto(url);
  await page.getByRole('button',{name:'Show sidebar'}).click();
  await names.first().click();
  await page.locator('.dide-view-switcher').getByRole('button',{name:'Code'}).click();
  if(server){
    const {checkActions}=await import('./check-actions.mjs');
    await checkActions({page,panel,button,edit,names,db,read,original,root,fixture});
  }else await checkApi();
  async function checkApi(){
    await panel.getByText('trails[second]',{exact:true}).waitFor();
    if(automatic)await panel.getByText('PATCH /api/trails',{exact:true}).waitFor();
    assert.deepEqual(await names.allTextContents(),['Same trail','Same trail']);
    await edit('<h3>High pass</h3>');
    assert.deepEqual(await names.allTextContents(),['High pass','Same trail']);
    await panel.getByText('trails[second].name',{exact:true}).waitFor();
    assert.deepEqual(read(),original);
    assert.deepEqual(patches,[]);
    if(automatic){
      // A successful status with an echoed edit is not proof of persistence.
      await page.route('**/api/trails',async route=>{
        if(route.request().method()==='PATCH'){
          await route.fulfill({json:{id:'second',revision:2,name:'High pass'}});
        }else await route.continue();
      });
      await button('Save record').click();
      await panel.getByRole('alert').filter({hasText:'Update not confirmed'}).waitFor();
      assert.deepEqual(read(),original);
      assert.equal(patches.length,1);
      patches.length=0;
      await page.unroute('**/api/trails');
    }
    await button('Save record').click();
    await panel.getByText('Saved',{exact:true}).waitFor();
    await page.locator('article[data-id=second][data-version="2"]').waitFor();
    assert.deepEqual(patches,[{id:'second',version:1,changes:{name:'High pass'}}]);
    assert.deepEqual(read(),[original[0],{id:'second',name:'High pass',revision:2},original[2]]);
    console.log('SQL after Save:',read());
    await panel.getByText('trails[second]',{exact:true}).waitFor();
    await edit('<h3>North pass</h3>');
    await page.keyboard.press('ControlOrMeta+s');
    await page.locator('article[data-id=second][data-version="3"]').waitFor();
    assert.equal(read()[1].name,'North pass');
    await page.locator('article p').first().click();
    await panel.getByText('trails[second]',{exact:true}).waitFor();
    await edit('<p>8 miles</p>');
    await panel.getByRole('alert').filter({hasText:'not editable'}).waitFor();
    assert.ok(await button('Save HTML').isDisabled());
    await button('Discard HTML changes').click();
    await names.first().click();
    await panel.getByText('trails[second]',{exact:true}).waitFor();
    await edit('<h3>Stale draft</h3>');
    const concurrentEdit=()=>db.exec("UPDATE trails SET revision=revision+1,miles=8 WHERE id='second'");
    if(automatic){
      await page.route('**/api/trails',async route=>{
        if(route.request().method()==='PATCH')concurrentEdit();
        await route.continue();
      });
    }else concurrentEdit();
    const conflict=page.waitForResponse(r=>r.request().method()==='PATCH' && r.status()===409);
    await button('Save record').click();
    await conflict;
    await panel.getByRole('alert').filter({hasText:'Record changed'}).waitFor();
    assert.equal(patches.length,3);
    if(automatic){
      await page.unroute('**/api/trails');
      await edit('<h3>Retry after conflict</h3>');
      await button('Save record').click();
      await panel.getByRole('alert').filter({hasText:'Record changed'}).waitFor();
      assert.equal(patches.length,3,'Preflight must block a stale retry before PATCH');
    }
    assert.deepEqual(read(),[original[0],{id:'second',name:'North pass',revision:4},original[2]]);
    assert.equal(await names.first().textContent(),automatic?'Retry after conflict':'Stale draft');
    await button('Discard HTML changes').click();
  }
  await page.reload();
  await names.first().filter({hasText:'North pass'}).waitFor();
  assert.deepEqual(await names.allTextContents(),['North pass','Same trail']);
  await page.close();
  await stop(next);
  await start();
  const fresh=await browser.newPage();
  await fresh.goto(url);
  await fresh.locator('article h3').first().waitFor({timeout:10000});
  assert.deepEqual(await fresh.locator('article h3').allTextContents(),['North pass','Same trail']);
  assert.deepEqual(await fresh.locator('article p').allTextContents(),['8 miles','4 miles']);
  if(!server)for(const file of ['app/Trail.tsx','app/page.tsx','app/api/trails/route.js'])
    assert.deepEqual(await readFile(join(root,file)),await readFile(join('scripts/fixtures/records',automatic && file==='app/page.tsx'?'automatic.tsx':file)));
  assert.deepEqual(errors,[]);
  console.log('Next.js + SQLite: isolated preview, two saves, blocked field, stale edit, reload and restart passed.');
}finally{
  await browser?.close();
  await Promise.all([stop(next),stop(daemon)]);
  db.close();
  await rm(temp,{force:true,recursive:true});
}
