// Run against a static local build or the deployed playground. Uses fresh browser storage.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {home} from './site-meta.mjs';

const base = process.argv[2] || home;
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome'});
try {
  const page = await browser.newPage({baseURL:base});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const paths=svg=>Array.from(svg.matchAll(/<path [^>]*\bd="([^"]+)"/g),m=>m[1]);
  const mark=paths(await readFile('assets/fieldwork-mark.svg','utf8'));
  assert.equal(mark.length,3);
  for(const path of ['/about/','/']){
    const response = await page.goto(path);
    assert.equal(response.status(),200);
    assert.match(await page.title(),/Fieldwork/);
    const canonical = new URL(path,home).href;
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),canonical);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),canonical);
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    const app=graph['@graph'].find(n=>n['@type']==='WebApplication' && n.name==='Fieldwork');
    assert.equal(app.logo,home+'favicon.svg');
    assert.equal(await page.locator('link[rel=icon][type="image/svg+xml"]').getAttribute('href'),'/favicon.svg');
    assert.equal(await page.locator('link[rel=apple-touch-icon]').getAttribute('href'),'/apple-touch-icon.png?v=ide');
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'),home+'open-graph.jpg?v=ide');
    assert.equal(await page.locator('meta[name="twitter:image"]').getAttribute('content'),app.image);
  }
  const assetMap={'mark.svg':'assets/fieldwork-mark.svg','playground.jpg':'docs/playground.jpg'};
  for(const file of ['mark.svg','favicon.svg','favicon.ico','apple-touch-icon.png','open-graph.jpg','github-social-preview.jpg','playground.jpg']){
    const image=await page.request.get('/'+file);
    assert.equal(image.status(),200,file);
    assert.ok((await image.body()).equals(await readFile(assetMap[file]??'assets/'+file)),file+' must match the release');
    if(file.endsWith('.svg'))assert.deepEqual(paths(await image.text()),mark);
  }
  const checkMark=async selector=>{
    const logo=page.locator(selector+' .dide-monogram');
    await logo.waitFor();
    assert.deepEqual(await logo.locator('path').evaluateAll(ps=>ps.map(p=>p.getAttribute('d'))),mark);
  };
  await checkMark('.dide-logo');
  await page.getByRole('button',{name:'Minimize Fieldwork'}).click();
  await checkMark('.dide-handle');
  await page.getByRole('button',{name:'Open Fieldwork'}).click();
  await page.getByRole('button',{name:'Preview website'}).click();
  await checkMark('.dide-preview-strip');
  await page.keyboard.press('Escape');
  const codeTab=page.getByRole('navigation',{name:'Context views'}).getByRole('button',{name:'Code'});
  const markup=page.getByLabel('Rendered HTML',{exact:true});
  const css=page.getByLabel('Edit guide.css',{exact:true});
  const checkSplit=async()=>{
    await page.locator('.dide-code-scope button[aria-pressed=true]').filter({hasText:'Selection'}).waitFor();
    assert.match(await markup.innerText(),/<button id="view">[\s\S]*Explore trail/);
    assert.match(await css.innerText(),/\.trail-actions #view/);
    assert.ok(await page.locator('.dide-body').evaluate(body=>body.clientWidth===body.scrollWidth));
    const [a,b]=await Promise.all([markup.boundingBox(),css.boundingBox()]);
    assert.ok(a.y<b.y && b.y<page.viewportSize().height);
  };
  await codeTab.click();
  await checkSplit();
  await page.locator('#trail-picker .trail-choice').nth(1).click();
  await markup.getByText('Alpine Meadows',{exact:false}).first().waitFor();
  assert.match(await markup.innerText(),/data-trail="meadows"/);
  await page.getByRole('button',{name:'Browse website'}).click();
  await page.locator('#trail-picker .trail-choice').nth(1).click();
  await page.waitForFunction(()=>document.querySelector('.dide-markup .cm-content')?.textContent.includes('aria-current="true"'));
  await page.getByRole('button',{name:'HTML Rendered'}).click();
  await markup.waitFor({state:'detached'});
  await page.getByRole('button',{name:'HTML Rendered'}).click();
  await page.getByRole('button',{name:'Clear element filter'}).click();
  assert.match(await markup.innerText(),/<body/);
  assert.doesNotMatch(await markup.innerText(),/data-design-ide/);
  await page.setViewportSize({width:390,height:740});
  await page.reload();
  await checkMark('.dide-logo');
  await page.locator('#view').click();
  await codeTab.click();
  await checkSplit();
  assert.match(await css.innerText(),/height: 42px/);
  await page.setViewportSize({width:320,height:568});
  await page.waitForFunction(()=>{
    const body=document.querySelector('.dide-body');
    return body && body.scrollHeight===body.clientHeight;
  });
  console.log('Verified IDE monogram, metadata, responsive HTML + CSS and generated markup.');
  for(const path of ['llms.txt','llms-full.txt','robots.txt','sitemap.xml','site.webmanifest','apple-touch-icon.png','open-graph.jpg','github-social-preview.jpg']){
    const r = await page.request.get('/'+path);
    assert.equal(r.status(),200,path);
    if(path.endsWith('.txt') || path.endsWith('.xml'))assert.ok((await r.text()).includes(home),path);
    if(path==='llms-full.txt')assert.match(await r.text(),/npm run example/);
    if(path.endsWith('.jpg')){
      const size = await page.evaluate(async url=>{
        const img = new Image();img.src=url;await img.decode();
        return [img.naturalWidth,img.naturalHeight];
      },'/'+path);
      assert.deepEqual(size,path.startsWith('open')?[1200,630]:[1280,640]);
    }
  }
  for (const width of [320,390,768,980,1440]){
    await page.setViewportSize({width,height:844});
    await page.reload();
    const versions = page.getByRole('button',{name:'Versions',exact:true});
    await versions.waitFor();
    const positions = await page.locator('.dide-header').evaluate(el =>
      [...el.querySelectorAll('.dide-wordmark,.dide-version-trigger,.dide-frame-title,.dide-status-cluster')]
        .map(e=>e.getBoundingClientRect()));
    assert.equal(positions.length,4);
    for(let i=1;i<positions.length;i++)assert.ok(positions[i].left>=positions[i-1].right,'Header overlap at '+width);
    await versions.click();
    const ticks = page.locator('.dide-version-tick');
    assert.equal(await ticks.count(),3);
    await ticks.first().click();
    const canvas=width>680?page.frameLocator('iframe[data-design-ide=responsive]'):page;
    const picker=canvas.locator('#trail-picker');
    // The iframe can render Granis using the default CSS before onLoad
    // mounts the chosen revision. Measure only once the editor reveals it.
    if(width>680)await page.locator('.dide-device-canvas[data-ready=true] iframe').waitFor();
    await canvas.getByRole('heading',{name:'Granis'}).waitFor();
    await picker.waitFor();
    const columns=()=>picker.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
    assert.equal(await columns(),2,'V1 must load the grid at '+width);
    await page.getByRole('button',{name:'Browse website'}).click();
    const query=canvas.locator('#trail-query');
    await query.fill('auronzo');
    assert.equal(await picker.locator(':visible.trail-choice').count(),1);
    await canvas.locator('.trail-filters').getByText('Easy').click();
    assert.equal(await canvas.locator('.trail-empty').isVisible(),true);
    await canvas.locator('.trail-search button').click();
    assert.equal(await query.inputValue(),'');
    await canvas.locator('.trail-filters').getByText('All').click();
    await versions.click();
    await page.getByRole('button',{name:'View process'}).click();
    const process=page.locator('.dide-version[data-current=true] .dide-process');
    assert.match(await process.innerText(),/Add a compact search bar/);
    await process.locator('.dide-drawing-link img').evaluate(img=>img.decode());
    await process.locator('.dide-excerpt summary').first().click();
    assert.match(await process.locator('pre').first().innerText(),/levelFilter/);
    await page.getByRole('button',{name:'Edit Compact rows on canvas'}).click();
    assert.equal(await columns(),1);
    const photo=await picker.locator('img').first().evaluate(img=>img.clientWidth/img.parentElement.clientWidth);
    assert.ok(photo>.31 && photo<.35);
    assert.equal(await canvas.locator('#title').textContent(),'Granis');
    await versions.click();
    await ticks.last().click();
    assert.equal(await canvas.locator('#title').textContent(),'Seceda Ridge');
    const details=await picker.locator('button:first-child span').evaluateAll(els=>els.map(el=>el.getBoundingClientRect()));
    assert.ok(Math.abs(details[0].y-details[1].y)<1 && details[1].x-details[0].right>=9);
    await versions.click();
    await page.getByRole('button',{name:'Compare',exact:true}).click();
    await page.locator('.dide-version').last().getByText('Compare',{exact:true}).click();
    await page.locator('.dide-compare input').waitFor();
    const images = page.locator('.dide-compare img');
    assert.equal(await images.count(),2);
    await images.evaluateAll(els=>Promise.all(els.map(img=>img.decode())));
  }
  await page.getByRole('button',{name:'Close version history'}).click();
  const button=name=>page.getByRole('button',{name,exact:true});
  const load=async number=>{
    await button('Versions').click();
    await page.locator('.dide-version-tick').nth(number-1).click();
  };
  const picker=page.frameLocator('iframe[data-design-ide=responsive]').locator('#trail-picker');
  const gap=async value=>{
    await picker.waitFor();
    await picker.evaluate(async (element,expected)=>{
      for(let i=0;i<100;i++){
        if(getComputedStyle(element).gap===expected)return;
        await new Promise(requestAnimationFrame);
      }
      throw Error('Expected gap '+expected+' but got '+getComputedStyle(element).gap);
    },value);
  };
  await load(1);
  await button('Live CSS').click();
  const field=page.locator('[aria-label="Edit gap"]').first();
  await field.fill('19px');
  await field.press('Enter');
  await gap('19px');
  const player=page.getByRole('dialog',{name:'Version replay'});
  const position=player.getByLabel('Replay position');
  const seek=async ms=>{
    await position.fill(String(ms));
    await page.waitForFunction(t=>Math.abs(Number(document.querySelector('.rp-player input').value)-t)<.01,ms);
  };
  for(const [index,id] of ['78816b4','258f260','e2f6230'].entries()){
    const data=await (await page.request.get('/history/'+id+'/recording.json')).json();
    const events=type=>data.events.filter(e=>e.type===type);
    assert.equal(data.incomplete,false);
    await button('Versions').click();
    if(index===2){
      await button('Version history').click();
      await button('Replay Seceda Ridge').click();
      await page.setViewportSize({width:320,height:640});
    }else await button('Replay').click();
    await button('Pause replay').click();
    assert.equal(events('frame').length,0);
    assert.ok(data.events.every((e,i)=>!i || e.at-data.events[i-1].at<=421));
    const live=player.frameLocator('iframe[title="Live Altura replay"]');
    const list=live.locator('#trail-picker');
    await list.waitFor();
    const name=live.locator('[data-trail="seceda"] strong');
    const title=live.locator('#title');
    const search=live.locator('#trail-query');
    const columns=()=>list.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
    const inline=()=>list.locator('button:first-child span').evaluateAll(([a,b])=>a.offsetTop===b.offsetTop);
    const width=()=>list.locator('img').first().evaluate(el=>el.offsetWidth/el.parentElement.offsetWidth);
    const firstDocument=await list.evaluateHandle(el=>el.ownerDocument);
    const stage=player.locator('.rp-stage');
    assert.equal(await stage.locator('img').count(),0);
    assert.ok(Math.abs(await list.evaluate(el=>el.getBoundingClientRect().top)-330)<2);
    const initialBox=await stage.boundingBox();
    const ink=()=>player.locator('canvas').evaluate(el=>el.getContext('2d').getImageData(0,0,el.width,el.height).data.some(n=>n));
    await seek(events('move')[21].at+.01);
    assert.ok(await ink());
    await seek(events('prompt')[0].at+1);
    assert.equal(await ink(),false);
    assert.ok((await player.locator('.rp-request').innerText()).includes(events('prompt')[0].content));
    const adds=events('agent-append');
    assert.ok(adds.length);
    let stream='';
    const marker=['before(search);','width:33%;','display:inline-block;'][index];
    const append=adds.find(e=>(stream+=e.added).includes(marker));
    const after=data.events.slice(data.events.indexOf(append)+1).find(e=>e.type==='agent-edit');
    assert.ok(append.at+1<after.at);
    await seek(append.at+1);
    if(index===0){
      assert.equal(await search.count(),1);
      assert.equal(await title.textContent(),'Lavaredo');
      await seek(events('agent-edit')[0].at-100);
      await search.fill('auronzo');
      assert.equal(await list.locator('.trail-choice:visible').count(),1);
      await live.getByRole('button',{name:'Clear',exact:true}).click();
      assert.equal(await list.locator('.trail-choice:visible').count(),4);
    }else if(index===1)assert.ok(await width()<.35);
    else assert.equal(await inline(),true);
    await seek(adds[Math.floor(adds.length/2)].at+.01);
    const code=player.locator('.cm-content');
    const before=await code.innerText();
    assert.ok(before);
    await button('Playback speed').click();
    await button('Resume replay').click();
    await page.waitForFunction(t=>Number(document.querySelector('.rp-player input').value)>t,adds.at(-1).at);
    // At 2× a short recording may already have reached the end here.
    await seek(data.duration);
    await button('Play again').waitFor();
    assert.notEqual(await code.innerText(),before);
    assert.equal(await player.locator('.rp-request').count(),events('prompt').length);
    assert.equal(await player.locator('.rp-response p').last().textContent(),events('agent-done').at(-1).content);
    assert.equal(await title.textContent(),'Tre Cime');
    assert.equal(await name.textContent(),index===2?'Seceda Ridge':'Granis');
    assert.equal(await columns(),index===0?2:1);
    if(index===2)assert.equal(await inline(),true);
    assert.equal(await live.locator('style#live').textContent(),events('agent-edit').filter(e=>e.file==='guide.css').at(-1).text);
    await search.fill('alpine');
    assert.equal(await list.locator('.trail-choice:visible strong').textContent(),'Alpine Meadows');
    assert.deepEqual(await stage.boundingBox(),initialBox);
    assert.ok(await player.evaluate(el=>el.scrollWidth<=el.clientWidth && el.scrollHeight<=el.clientHeight));
    await seek(0);
    assert.equal(await player.locator('.rp-request').count(),0);
    assert.equal(await search.count(),index?1:0);
    assert.equal(await columns(),index===2?1:2);
    assert.equal(await name.textContent(),'Granis');
    assert.equal(await title.textContent(),index?'Tre Cime':'Lavaredo');
    if(index===2)assert.equal(await inline(),false);
    assert.ok(await list.evaluate((el,doc)=>el.ownerDocument===doc,firstDocument));
    await firstDocument.dispose();
    console.log(id,Math.round(data.duration),'ms: live DOM, pre-save changes, exact saved CSS, interactive search and rewind');
    if(index===0){
      await page.keyboard.press('Escape');
      await player.waitFor({state:'detached'});
      await gap('19px');
      await load(2);
      await gap('8px');
    }else if(index===1)await button('Close replay').click();
    else{
      await page.setViewportSize({width:1440,height:900});
      await player.getByRole('button',{name:'Edit on canvas'}).click();
      await page.frameLocator('iframe[data-design-ide=responsive]').getByRole('heading',{name:'Seceda Ridge'}).waitFor();
    }
  }
  await load(1);
  await gap('19px');
  await button('Save styles').click();
  await page.waitForFunction(()=>/gap:\s*19px/.test(localStorage.getItem('ide:playground:css:78816b4')??''));
  await page.reload();
  await gap('19px');
  await button('Versions').click();
  await button('Save version').click();
  await page.getByText('Version saved',{exact:true}).waitFor();
  await load(2);
  await gap('8px');
  await load(4);
  await gap('19px');
  await page.goto('/?replay=258f260');
  await player.getByText('Compact rows').waitFor();
  await player.locator('footer button:enabled').first().waitFor();
  await button('Close replay').click();
  assert.equal(new URL(page.url()).searchParams.has('replay'),false);
  assert.deepEqual(errors,[]);
  console.log('Passed: metadata, Altura history at five widths, all replays, isolated drafts, reload and editable captures.');
} finally { await browser.close(); }
