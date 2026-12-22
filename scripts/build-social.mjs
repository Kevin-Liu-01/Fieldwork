// Render the same artwork at each destination's native aspect ratio.
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const data = async (path,type) => 'data:'+type+';base64,'+(await readFile(path)).toString('base64');
const font = await data('node_modules/@katagami/fonts/files/KatagamiRound.woff2','font/woff2');
const mountain = await data('examples/vite-app/seceda.jpg','image/jpeg');
const mark = (await readFile('assets/fieldwork-mark.svg','utf8')).replace('#17212a','#f6f7fb').replace('#2498ff','#7fc5ff');
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome'});
try {
  const page = await browser.newPage();
  for (const [width,height,path] of [[1200,630,'assets/open-graph.jpg'],[1280,640,'assets/github-social-preview.jpg']]) {
    await page.setViewportSize({width,height});
    await page.setContent(`<!doctype html>
      <style>
        @font-face{font-family:Katagami;src:url(${font})}
        body{margin:0;color:#faf8f1;font:500 32px Katagami;background:
          linear-gradient(90deg,#041a18d9,#071d1b87 56%,#142c310d),
          linear-gradient(0deg,#0e231f96,transparent 70%),url(${mountain}) center 47%/cover;height:100vh}
        header{position:absolute;top:12%;left:7%;width:74px}
        main{position:absolute;top:36%;left:7%}
        h1{position:relative;margin:0;font-size:12.1vw;line-height:1.13;font-weight:640;letter-spacing:-.043em;
          box-shadow:0 0 0 3px #69bcff;padding:0 .11em .03em;margin-left:-.06em;width:fit-content}
        p{font-size:3.05vw;margin:42px 0 0;letter-spacing:-.03em}
        i{position:absolute;width:14px;height:14px;background:white;border:3px solid #309def;transform:translate(-50%,-50%)}
        aside{position:absolute;line-height:0;left:100%;top:100%;translate:12px 8px;rotate:-8deg;filter:drop-shadow(0 4px 8px #001e3570)}
        small{font:560 26px Katagami;position:absolute;top:66px;left:43px;padding:9px 20px;border-radius:5px 20px 20px;background:#2189ec;color:white;letter-spacing:-.02em}
        footer{position:absolute;bottom:0;width:100%;height:16px;opacity:.55;
          background:repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 100px),
          repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 10px) bottom/100% 6px no-repeat}
      </style>
      <header>${mark}</header><main><h1>Fieldwork<i style="left:0;top:0"></i><i style="left:100%;top:0"></i><i style="top:100%;left:0"></i><i style="top:100%;left:100%"></i>
      <aside><svg width="64" height="76" viewBox="0 0 64 76"><path d="M5 5 57 53 30 53 14 70Z" fill="#2189ec" stroke="white" stroke-width="5" stroke-linejoin="round"/></svg><small>h1</small></aside></h1>
      <p>A visual editor for running websites.</p></main><footer></footer>`);
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path,quality:94});
  }
  await page.setViewportSize({width:180,height:180});
  await page.setContent('<body style="margin:0;background:#202124;display:grid;place-items:center;height:100vh"><div style="width:136px;line-height:0">'+mark+'</div></body>');
  await page.screenshot({path:'assets/apple-touch-icon.png'});
  // Keep the white upright legible on both light and dark tab bars.
  const icon=mark.replace('viewBox="0 0 32 24"', 'viewBox="-3 -7 38 38"')
    .replace('</title>',' IDE</title>\n  <rect x="-3" y="-7" width="38" height="38" rx="8" fill="#202124"/>');
  await writeFile('assets/favicon.svg',icon);
  // Browsers and link readers that still request /favicon.ico directly.
  const sizes=[16,32,48];
  const directory=Buffer.alloc(6+16*sizes.length);
  directory.writeUInt16LE(1,2);
  directory.writeUInt16LE(sizes.length,4);
  const parts=[directory];
  await page.setContent('<body style="margin:0">'+icon+'</body>');
  for(const [i,size] of sizes.entries()){
    await page.setViewportSize({width:size,height:size});
    const png=await page.screenshot({omitBackground:true});
    const at=6+i*16;
    directory[at]=directory[at+1]=size;
    directory.writeUInt16LE(1,at+4);
    directory.writeUInt16LE(32,at+6);
    directory.writeUInt32LE(png.length,at+8);
    directory.writeUInt32LE(parts.reduce((sum,b)=>sum+b.length,0),at+12);
    parts.push(png);
  }
  await writeFile('assets/favicon.ico',Buffer.concat(parts));
} finally {await browser.close();}
