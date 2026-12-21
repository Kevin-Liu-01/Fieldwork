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
    await process.locator('.dide-excerpt summary').click();
    assert.match(await process.locator('pre').innerText(),/levelFilter/);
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
  await load(2);
  await gap('8px');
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
  assert.deepEqual(errors,[]);
  console.log('Passed: metadata, Altura history at five widths, original annotations, isolated drafts, reload and editable captures.');
} finally { await browser.close(); }
