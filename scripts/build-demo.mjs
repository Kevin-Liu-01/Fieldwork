import { build } from 'esbuild';
import { readFile, writeFile, cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../',import.meta.url));
process.chdir(root);
const site='examples/vite-app';
const out='demo-dist';
await rm(out,{recursive:true,force:true});
await mkdir(out);
for(const file of ['guide.css','main.js','guide.js','lavaredo.jpg','ridgeline.jpg','seceda.jpg','meadows.jpg']){
  await cp(site+'/'+file,out+'/'+file);
}
await cp(site+'/public/fonts',out+'/fonts',{recursive:true});
await cp('demo/history',out+'/history',{recursive:true});
await cp('docs/design-ide.svg',out+'/mark.svg');
const html=(await readFile(site+'/index.html','utf8'))
  .replace(/<title>.*?<\/title>/,'<title>Design IDE · Live playground</title>\n    <meta name="description" content="Select any element, edit CSS visually and see the source update live. Try Design IDE in your browser.">')
  .replace('</head>','<link rel="icon" href="/mark.svg"></head>')
  .replace('</body>','  <script type="module" src="/playground.js"></script>\n  </body>');
await writeFile(out+'/guide.css',await readFile(site+'/guide.css','utf8')+'\n'+await readFile('demo/playground.css','utf8'));
await cp('demo/vercel.json',out+'/vercel.json');
await writeFile(out+'/index.html',html);
await build({
  entryPoints:['demo/playground.tsx'],outdir:out,bundle:true,platform:'browser',target:'es2022',
  minify:true,format:'esm',splitting:true,jsx:'automatic',loader:{'.svg':'dataurl','.woff2':'dataurl'},
  define:{'process.env.NODE_ENV':'"production"'},
  banner:{js:'/*! Agent logos via Lobe Icons\n'+await readFile('scripts/lobe-icons.LICENSE','utf8')+
    '\nKatagami Round\n'+await readFile('node_modules/@katagami/fonts/LICENSE','utf8')+'*/'}
});
