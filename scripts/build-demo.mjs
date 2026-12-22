import {home, manifest, metadata} from './site-meta.mjs';
import {buildReplay} from './build-replay.mjs';
import { build } from 'esbuild';
import { readFile, writeFile, cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../',import.meta.url));
process.chdir(root);
const site='examples/vite-app';
const out='demo-dist';
await rm(out,{recursive:true,force:true});
await mkdir(out);
for(const file of ['lavaredo.jpg','ridgeline.jpg','seceda.jpg','meadows.jpg']){
  await cp(site+'/'+file,out+'/'+file);
}
await cp(site+'/public/fonts',out+'/fonts',{recursive:true});
const history=JSON.parse(await readFile('demo/history.json','utf8'));
for(const [id,version] of Object.entries(history)){
  await mkdir(out+'/history/'+id,{recursive:true});
  for(const image of [version.screenshotPath,version.steps[0].drawing])await cp('demo'+image,out+image);
}
await cp('assets/fieldwork-mark.svg',out+'/mark.svg');
for(const file of ['favicon.svg','favicon.ico','apple-touch-icon.png','open-graph.jpg','github-social-preview.jpg']){
  await cp('assets/'+file,out+'/'+file);
}
await cp('docs/playground.jpg',out+'/playground.jpg');
await cp('node_modules/@katagami/fonts/files/KatagamiRound.woff2',out+'/fonts/KatagamiRound.woff2');
await cp('node_modules/@katagami/fonts/LICENSE',out+'/fonts/Katagami-LICENSE.txt');
await mkdir(out+'/about');
await writeFile(out+'/about/index.html',(await readFile('demo/about.html','utf8')).replace('<!-- metadata -->',metadata(true)));
await writeFile(out+'/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${home}sitemap.xml\n`);
await writeFile(out+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${home}</loc></url>
  <url><loc>${home}about/</loc></url>
</urlset>\n`);
await writeFile(out+'/site.webmanifest',JSON.stringify(manifest,null,2));
await cp('demo/llms.txt',out+'/llms.txt');
const readme = await readFile('README.md','utf8');
const start = readme.indexOf('## Run locally');
if (start < 0) throw Error('README is missing the local setup guide');
const guide = readme.slice(start)
  .replace(/\]\((?!https?:|#)/g,'](https://github.com/Kevin-Liu-01/fieldwork/blob/main/');
await writeFile(out+'/llms-full.txt',await readFile('demo/llms.txt','utf8')+'\n'+guide);
const html=(await readFile(site+'/index.html','utf8'))
  .replace(/<title>.*?<\/title>/,metadata())
  .replace('<body>',`<body>
    <div id="intro" data-design-ide="intro" style="position:fixed;z-index:100;inset:0 0 auto;background:#222429;color:white;padding:12px 18px;font:14px/22px system-ui">
      <a href="/about/" style="color:white;font-weight:bold"><img src="/favicon.svg" alt="" width="22" height="22" style="vertical-align:middle"> Fieldwork</a> · Visual editor · Altura playground
      <noscript> — Enable JavaScript to edit this site.</noscript>
    </div>`);
// Only include reviewed code and the two stills used for history and compare.
const {modules,timeline,css,slices,durations}=await buildReplay(out,site);
for(const [i,source] of modules.entries())await writeFile(out+'/step-'+i+'.js',source);
const imports=modules.map((_,i)=>"import {mountGuide as m"+i+"} from './step-"+i+".js';").join('\n');
await writeFile(out+'/replay.js',imports+'\nconst mounts=['+modules.map((_,i)=>'m'+i).join(',')+'];\n'+
  'const {timeline,css,slices}='+JSON.stringify({timeline,css,slices})+';\n'+await readFile('demo/live-replay.js','utf8'));
const hostCSS='\n'+await readFile('demo/playground.css','utf8');
const sheets={};
for(const id of ['78816b4','258f260','e2f6230']){
  for(const file of ['guide.css','guide.js']){
    const text=await readFile('demo/revisions/'+id+'/'+file,'utf8');
    if(file==='guide.css')sheets[id]=text+hostCSS;
    else await writeFile(out+(id==='e2f6230'?'/guide.js':'/guide-'+id+'.js'),text);
  }
}
await writeFile(out+'/guide.css',sheets.e2f6230);
await writeFile(out+'/sheets.json',JSON.stringify(sheets));
await cp('demo/canvas.js',out+'/main.js');
await cp('demo/vercel.json',out+'/vercel.json');
await writeFile(out+'/index.html',html);
await build({
  entryPoints:['demo/playground.tsx'],outdir:out,bundle:true,platform:'browser',target:'es2022',
  minify:true,format:'esm',splitting:true,jsx:'automatic',loader:{'.svg':'dataurl','.woff2':'dataurl'},
  define:{'process.env.NODE_ENV':'"production"',ALTURA_DURATIONS:JSON.stringify(durations)},
  banner:{js:'/*! Agent logos via Lobe Icons\n'+await readFile('scripts/lobe-icons.LICENSE','utf8')+
    '\nKatagami Round\n'+await readFile('node_modules/@katagami/fonts/LICENSE','utf8')+'*/'}
});
