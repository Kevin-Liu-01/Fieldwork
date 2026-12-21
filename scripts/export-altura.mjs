// Explicit opt-in only: never discover recordings in a user's project.
// Review the sessions AND generated sources/frames before publishing them.
import {execFileSync} from 'node:child_process';
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {join,basename} from 'node:path';
import assert from 'node:assert/strict';

const ids=['78816b4','258f260','e2f6230'];
const roots=process.argv.slice(2);
assert.equal(roots.length,ids.length,'Provide three reviewed Altura runs in order');
const files=['guide.js','guide.css'];
const manifest={};
const source={};
const webp=png=>execFileSync('cwebp',['-quiet','-q','93','-metadata','none','-o','-','--','-'],{input:png});

// Codex may link to a source line with an absolute file path split across
// chunks. Redact only the private directory, preserving all event timestamps.
function stripPaths(parts,root){
  const text=parts.map(e=>e.content).join('');
  let offset=0;
  const spans=[];
  for(let p=text.indexOf(root+'/');p!==-1;p=text.indexOf(root+'/',p+1))spans.unshift(p);
  for(const part of parts){
    const start=offset;
    offset+=part.content.length;
    for(const index of spans){
      const left=Math.max(index,start),right=Math.min(index+root.length+1,offset);
      if(right>left)part.content=part.content.slice(0,left-start)+part.content.slice(right-start);
    }
  }
}

for(const [i,id] of ids.entries()){
  const root=roots[i];
  assert.match(basename(root),/^fieldwork-altura-\w{6}$/);
  const dir=join(root,'.design-ide');
  const [recording,...extra]=await readdir(join(dir,'recordings'));
  assert.equal(extra.length,0);
  assert.match(recording,/^v\d+\.json$/);
  const data=JSON.parse(await readFile(join(dir,'recordings',recording),'utf8'));
  // The public build uses reviewed project sources only. Never publish
  // captured local documents, entry scripts or manual editor buffers.
  data.events=data.events.filter(e=>e.type!=='page' && e.type!=='source-save');
  delete data.scripts;
  delete data.playbackDuration;
  const events=type=>data.events.filter(e=>e.type===type);
  assert.equal(data.format,1);
  assert.equal(data.incomplete,false);
  assert.equal(events('agent-error').length,0);
  assert.equal(events('prompt').length,i===1?1:2);
  assert.equal(events('agent-done').length,events('prompt').length);
  assert.ok(events('move').length && events('delta').length && events('agent-append').length);
  for(const type of ['agent-chunk','agent-done'])stripPaths(events(type),root);
  const out='demo/history/'+id;
  await mkdir(out,{recursive:true});
  const frames=[];
  for(const e of events('frame')){
    const url='/files/versions/'+recording.replace('.json','.png');
    assert.ok(e.image===url || e.image.startsWith('data:image/png;base64,'));
    const png=e.image===url?await readFile(join(dir,url.slice(7))):Buffer.from(e.image.split(',')[1],'base64');
    const bytes=webp(png);
    let index=frames.findIndex(other=>other.equals(bytes));
    if(index===-1)index=frames.push(bytes)-1;
    e.image='/history/'+id+'/frame-'+index+'.webp';
  }
  assert.ok(frames.length>=1);
  const [drawing,...others]=await readdir(join(dir,'drawings'));
  assert.equal(others.length,0);
  assert.match(drawing,/^draw-\d+\.png$/);
  const serialized=JSON.stringify(data);
  for(const text of [serialized,...['agent-chunk','delta','agent-append'].map(t=>events(t).map(e=>e.content??e.added).join(''))])
    assert.ok(!/\/Users\/|\/private\/|\/var\/folders|fieldwork-altura-|localhost|127\.0\.0\.1|\.design-ide|sk-[\w-]{16,}|sessionId|threadId/i.test(text),'Private data found in '+id);
  const steps=[];
  const ranges=new Map();
  for(const e of data.events){
    if(e.type==='prompt'){
      assert.equal(e.provider,'codex');
      steps.push({prompt:e.content,files:[],change:'',code:''});
      ranges.clear();
    }
    if(e.type==='agent-edit'){
      assert.ok(files.includes(e.file));
      source[e.file]=e.text;
      const step=steps.at(-1);
      if(!step.files.includes(e.file))step.files.push(e.file);
      const {from,to}=ranges.get(e.file)??{from:e.line,to:e.line};
      ranges.set(e.file,{from:Math.min(from,e.line),to:Math.max(to,e.line,...(e.ranges??[]).map(r=>r.to))});
    }
    if(e.type==='agent-done'){
      const step=steps.at(-1);
      step.change=e.content.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,'');
      step.code=step.files.map(file=>{
        const {from,to}=ranges.get(file);
        return source[file].split('\n').slice(from-1,to).join('\n').trim();
      }).join('\n\n');
    }
  }
  steps[0].drawing='/history/'+id+'/drawing.webp';
  for(const file of files)assert.ok(source[file]===await readFile(join(root,file),'utf8'),file+' differs from the recording');
  await writeFile(out+'/drawing.webp',webp(await readFile(join(dir,'drawings',drawing))));
  for(const [j,bytes] of frames.entries())await writeFile(out+'/frame-'+j+'.webp',bytes);
  await writeFile(out+'/recording.json',serialized+'\n');
  const revision='demo/revisions/'+id;
  await mkdir(revision,{recursive:true});
  for(const file of files)await writeFile(join(revision,file),source[file]);
  manifest[id]={steps,timestamp:Number(recording.slice(1,-5)),screenshotPath:events('frame').at(-1).image,
    recording:{events:data.events.length,duration:data.duration,incomplete:false}};
  console.log(id,data.events.length,'events,',frames.length,'unique frames');
}
await writeFile('demo/history.json',JSON.stringify(manifest,null,2)+'\n');
