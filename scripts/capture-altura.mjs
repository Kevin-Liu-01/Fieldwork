// Regenerate the built-in history from a full checkout, never from local IDE state.
import {execFileSync} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';

const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome'});
try {
  await mkdir('demo/history', {recursive:true});
  for (const revision of ['78816b4', '258f260', 'e2f6230']) {
    const page = await browser.newPage({viewport:{width:390, height:844},deviceScaleFactor:2});
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = url.pathname.slice(1) || 'index.html';
      const path = file.startsWith('fonts/') ? 'public/' + file : file;
      const type = {html:'text/html', js:'text/javascript', css:'text/css', jpg:'image/jpeg', woff2:'font/woff2'}[path.split('.').at(-1)];
      if (url.origin !== 'http://localhost' || !type) return route.abort();
      return route.fulfill({contentType:type,body:execFileSync('git',
        ['show',revision+':examples/vite-app/'+path],{maxBuffer:8*1024*1024})});
    });
    await page.goto('http://localhost/');
    const search = page.locator('.trail-search');
    await search.waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img=>img.decode()));
    });
    const y = Math.round((await search.boundingBox()).y) - 16;
    await page.screenshot({path:'demo/history/'+revision+'.jpg',quality:88,
      animations:'disabled',clip:{x:0,y,width:390,height:460},fullPage:true});
    await page.close();
  }
} finally { await browser.close(); }
