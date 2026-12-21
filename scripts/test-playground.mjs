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
    await page.getByRole('button',{name:'Compare',exact:true}).click();
    await page.locator('.dide-version').first().getByText('Compare',{exact:true}).click();
    await page.locator('.dide-compare input').waitFor();
    const images = page.locator('.dide-compare img');
    assert.equal(await images.count(),2);
    await images.evaluateAll(els=>Promise.all(els.map(img=>img.decode())));
  }
  assert.deepEqual(errors,[]);
  console.log('Passed: metadata, text guides, share images and Altura history on five viewport sizes.');
} finally { await browser.close(); }
