// Run against a static local build or the deployed playground. Uses fresh browser storage.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {home} from './site-meta.mjs';

const base = process.argv[2] || home;
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome'});
try {
  const page = await browser.newPage({baseURL:base});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for(const path of ['/about/','/']){
    const response = await page.goto(path);
    assert.equal(response.status(),200);
    assert.match(await page.title(),/Fieldwork/);
    const canonical = new URL(path,home).href;
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),canonical);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),canonical);
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.ok(graph['@graph'].some(n=>n['@type']==='WebApplication' && n.name==='Fieldwork'));
  }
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
    await canvas.getByRole('heading',{name:'Granis'}).waitFor();
    await picker.waitFor();
    const columns=()=>picker.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
    assert.equal(await columns(),2,'V1 must load the grid at '+width);
    await versions.click();
    await page.getByRole('button',{name:'View process'}).click();
    const process=page.locator('.dide-version[data-current=true] .dide-process');
    assert.match(await process.innerText(),/Add a compact search bar/);
    await process.locator('.dide-drawing-link img').evaluate(img=>img.decode());
    await process.locator('.dide-excerpt summary').first().click();
    assert.match(await process.locator('pre').first().innerText(),/levelFilter/);
    await page.getByRole('button',{name:'Edit Compact rows on canvas'}).click();
    assert.equal(await columns(),1);
    assert.equal(await canvas.locator('#title').textContent(),'Granis');
    await versions.click();
    await ticks.last().click();
    assert.equal(await canvas.locator('#title').textContent(),'Seceda Ridge');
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
  const replay=player.frameLocator('iframe');
  const position=player.getByLabel('Replay position');
  const seek=async seconds=>{
    await position.fill(String(seconds));
    await page.waitForFunction(t=>Number(document.querySelector('.rp-player input').value)===t,Number(seconds));
  };
  const start=async ()=>{
    await button('Versions').click();
    await button('Replay').click();
    await player.locator('footer button:enabled').first().waitFor();
    await button('Pause replay').click();
    await seek(.8);
    const stroke=Number(await player.locator('.rp-ink path').first().getAttribute('stroke-dashoffset'));
    assert.ok(stroke>0 && stroke<1);
    await seek(4);
    assert.equal(await player.locator('.rp-request[data-draft=false]').count(),1);
  };
  const finish=async()=>{
    await seek(await position.getAttribute('max'));
    await button('Play again').waitFor();
  };
  await start();
  assert.equal(await replay.locator('.trail-search').isVisible(),false);
  await seek(6);
  await player.getByText('Writing guide.js').waitFor();
  await seek(13);
  await player.getByText('Writing guide.css').waitFor();
  await seek(16.5);
  assert.equal(await replay.locator('.trail-choice:visible').count(),1);
  await finish();
  assert.equal(await replay.locator('[data-trail=lavaredo] strong').textContent(),'Tre Cime');
  await seek(0);
  assert.equal(await replay.locator('[data-trail=lavaredo] strong').textContent(),'Lavaredo');
  await page.keyboard.press('Escape');
  await player.waitFor({state:'detached'});
  await gap('19px');
  await load(2);
  await gap('8px');
  await start();
  const cols=()=>replay.locator('#trail-picker').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
  assert.equal(await cols(),2);
  await seek(5);
  const code=player.locator('.cm-content');
  const before=await code.textContent();
  await button('Playback speed').click();
  await button('Resume replay').click();
  await page.waitForFunction(()=>parseFloat(document.querySelector('.rp-player input').value)>6.3);
  await button('Pause replay').click();
  assert.equal(await cols(),1);
  assert.notEqual(await code.textContent(),before);
  await seek(1);
  assert.equal(await cols(),2);
  await button('Close replay').click();
  await button('Versions').click();
  await button('Version history').click();
  await button('Replay Seceda Ridge').click();
  await player.locator('footer button:enabled').first().waitFor();
  await page.setViewportSize({width:320,height:640});
  await seek(15);
  assert.equal(await player.locator('.rp-ink').count(),0);
  await finish();
  assert.equal(await player.locator('.rp-request').count(),2);
  assert.equal(await replay.locator('[data-trail=seceda] strong').textContent(),'Seceda Ridge');
  assert.ok(await player.evaluate(el=>el.scrollWidth<=el.clientWidth && el.scrollHeight<=el.clientHeight));
  await page.setViewportSize({width:1440,height:900});
  await player.getByRole('button',{name:'Edit on canvas'}).click();
  await page.frameLocator('iframe[data-design-ide=responsive]').getByRole('heading',{name:'Seceda Ridge'}).waitFor();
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
