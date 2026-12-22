import {diffLines} from 'diff';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

// The two JS sources between milestones (before the search and before
// the rename) were reviewed separately. A new recording needs review.
const intermediate=new Set([
  '9f204d3aef2bab9e674ea3fac7ac076362596b5f4041118b452835489f76a539',
  'e36e84820c1c23a6f629fb527c4f40ea9a76aba1a462e082c2092daedbdb5f12'
]);
const reviewed=text=>intermediate.has(createHash('sha256').update(text).digest('hex'));

// Preserve the order and timing of active edits. Ignore screenshot and
// heartbeat events when measuring gaps, including the wait for Save version.
export function compact(data){
  const events=[];
  let last=0,elapsed=0;
  for(const event of data.events){
    if(event.type==='frame')continue;
    if(event.type!=='agent-activity' && event.type!=='agent-artifacts'){
      elapsed+=Math.min(420,event.at-last);
      last=event.at;
    }
    events.push({...event,at:elapsed});
  }
  return {...data,events,duration:elapsed+320};
}

// Compile successive, complete JS hunks from the recorded change. Keep the
// old implementation of each hunk until the last line of its replacement
// arrives. No eval or runtime import of code supplied by the timeline.
function jsSteps(before,after,arrivals){
  const hunks=diffLines(before,after,{ignoreWhitespace:true});
  let pos=0;
  for(const h of hunks){
    if(!h.removed)pos+=h.value.length;
    if(h.added)h.ready=arrivals.find(([length])=>length>=pos)?.[1]??Infinity;
  }
  return hunks.filter(h=>h.added && Number.isFinite(h.ready)).map(({ready})=>{
    const text=hunks.map((h,i)=>{
      if(h.removed)return hunks[i+1]?.ready>ready?h.value:'';
      return h.added && h.ready>ready?'':h.value;
    }).join('');
    return [ready,text];
  });
}

export async function buildReplay(out,site){
  const template=(await readFile(site+'/index.html','utf8'))
    .replace('</title>','</title><link rel="icon" href="/favicon.svg" type="image/svg+xml">')
    .replace('<link rel="stylesheet" href="./guide.css" />','<style id="live"></style><style>html{overflow-anchor:none;scrollbar-width:none;scroll-behavior:auto}</style>')
    .replace('./main.js','./replay.js');
  await writeFile(out+'/replay.html',template);
  const timeline={},durations={},modules=new Map(),sheets=new Map();
  const intern=(map,text)=>{
    if(!map.has(text))map.set(text,map.size);
    return map.get(text);
  };
  let js,css;
  for(const id of ['78816b4','258f260','e2f6230']){
    const dir='demo/history/'+id;
    const data=compact(JSON.parse(await readFile(dir+'/recording.json','utf8')));
    const {events}=data;
    durations[id]=data.duration;
    const finalJS=await readFile('demo/revisions/'+id+'/guide.js','utf8');
    const finalCSS=await readFile('demo/revisions/'+id+'/guide.css','utf8');
    if(!js){
      const before=file=>events.find(e=>e.draft?.file===file).draft.before;
      js=before('guide.js');
      css=before('guide.css');
      assert.ok(reviewed(js) && finalCSS.startsWith(css),'Review the Altura baseline');
    }
    const steps=timeline[id]=[];
    const add=(n,script=js,sheet=css)=>steps.push([n,intern(modules,script),intern(sheets,sheet)]);
    add(0);
    let draft,arrivals;
    for(const [index,e] of events.entries()){
      const n=index+1;
      if(e.type==='agent-writing'){
        draft=e.draft && {...e.draft};
        arrivals=[];
      }else if(e.type==='agent-append' && draft){
        const {text,cursor}=draft;
        draft.text=text.slice(0,cursor)+e.added+text.slice(cursor);
        draft.cursor+=e.added.length;
        if(draft.file==='guide.js')arrivals.push([draft.cursor,n]);
        if(draft.file==='guide.css' && e.added.includes(';')){
          const prefix=draft.text.slice(0,draft.cursor);
          const complete=prefix.slice(0,prefix.lastIndexOf(';')+1);
          assert.ok(finalCSS.startsWith(complete));
          add(n,js,complete+'}'+draft.text.slice(draft.cursor));
        }
      }else if(e.type==='agent-edit'){
        if(e.file==='guide.js'){
          assert.ok(e.text===finalJS || reviewed(e.text),'Review the intermediate Altura source');
          if(draft?.file==='guide.js'){
            assert.equal(js,draft.before);
            assert.ok(e.text.startsWith(draft.text.slice(0,draft.cursor)));
            for(const [at,text] of jsSteps(js,e.text,arrivals))add(at,text);
          }
          js=e.text;
        }else{
          assert.equal(e.file,'guide.css');
          css=e.text;
          assert.ok(finalCSS.startsWith(css.trimEnd().replace(/\n}$/,'')));
        }
        draft=undefined;
        add(n);
      }
    }
    assert.equal(js,finalJS);
    assert.equal(css,finalCSS);
    await writeFile(out+'/history/'+id+'/recording.json',JSON.stringify(data));
  }
  // Each sheet is a prefix of the final source plus closing braces. Avoid
  // shipping the same stylesheet dozens of times.
  const slices=[...sheets.keys()].map(text=>{
    let n=0;
    while(n<text.length && css[n]===text[n])n++;
    const suffix=text.slice(n);
    assert.match(suffix,/^[\s}]*$/);
    return [n,suffix];
  });
  return {timeline,durations,modules:[...modules.keys()],css,slices};
}
