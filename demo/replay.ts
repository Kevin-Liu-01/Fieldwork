import {milestones,steps} from './milestones';

// The history contains checkpoints, not keystrokes. Rebuild each edit from
// its source range. Time is absolute so a seek never needs to undo DOM writes.
type File='guide.css'|'guide.js';
type Edit={file:File; before:string; after:string; from:number; insert:string; start:number; end:number};
type Turn={start:number;send:number;write:number;finish:number;edits:Edit[]};
export type Timeline={id:string;base:string;turns:Turn[];duration:number;css:string};
const grid=milestones[0].id,rows=milestones[1].id;
function find(source:string,key:string,from=0){
  const at=source.indexOf(key,from);
  if(at<0)throw Error('Missing Altura replay range: '+key);
  return at;
}
function block(source:string,start:string,end:string){
  const at=find(source,start);
  return source.slice(at,find(source,end,at));
}
export function timeline(id:string,sheets:Record<string,string>,js:string):Timeline{
  const base=milestones[Math.max(0,milestones.findIndex(m=>m.id===id)-1)].id;
  const target=sheets[id];
  const search=block(js,"  const search = document","  function filterBy");
  const searchCSS=block(target,'.trail-search {','/* Keep the sample');
  // e64a3c3 moved @font-face into the document between V2 and V3.
  const css=id===grid?target.replace(searchCSS,''):id===rows?sheets[base]:sheets[base].slice(find(sheets[base],':root {'));
  const files={'guide.css':css,'guide.js':id===grid?js.replace(search,'').replace("'Tre Cime'","'Lavaredo'"):js.replace("'Seceda Ridge'","'Granis'")};
  const turns:Turn[]=[];
  let time=0;
  function turn(){
    const step=steps[id][turns.length];
    const send=time+(step.drawing?3.8:1.65);
    const write=send+1.1;
    const next:Turn={start:time,send,write,finish:write,edits:[]};
    turns.push(next);
    time=write;
    return next;
  }
  let current=turn();
  function edit(file:File,old:string,insert:string,seconds:number,anchor=old){
    const before=files[file],from=find(before,anchor);
    const after=before.slice(0,from)+insert+before.slice(from+old.length);
    current.edits.push({file,before,after,from,insert,start:time,end:time+seconds});
    files[file]=after;
    current.finish=time+seconds;
    time=current.finish+.35;
  }
  if(id===grid){
    edit('guide.js','',search,5.5,'  function filterBy');
    edit('guide.css','',searchCSS,4.8,'/* Keep the sample');
    time+=2.2;
    current=turn();
    edit('guide.js',"'Lavaredo'","'Tre Cime'",1.1);
  }else{
    const start=id===rows?'  .trail-picker { grid-template-columns:':'  .trail-choice:not([hidden])';
    const end='  .trail-actions #view {';
    edit('guide.css',block(css,start,end),block(target,start,end),id===rows?7:5.6);
    if(id!==rows){
      const extra=block(target,'  .trail-choice strong + span { margin-right:','}\n\n/* Keep the sample');
      edit('guide.css','',extra,.75,'}\n\n/* Keep the sample');
      time+=1.4;
      current=turn();
      edit('guide.js',"'Granis'","'Seceda Ridge'",1.35);
    }
  }
  if(files['guide.css']!==target || files['guide.js']!==js)throw Error('Replay differs from the saved version');
  return {id,base,css,turns,duration:Number((time+1.4).toFixed(2))};
}

export const unit=(n:number)=>Math.min(1,Math.max(0,n));
export function atTime(plan:Timeline,time:number){
  const {id,turns}=plan;
  const turn=turns.reduce((last,t)=>time>=t.start?t:last);
  const index=turns.indexOf(turn);
  const step=steps[id][index];
  const edit=turn.edits.reduce((last,e)=>time>=e.start?e:last);
  const progress=unit((time-edit.start)/(edit.end-edit.start));
  const part=edit.insert.slice(0,Math.floor(progress*edit.insert.length));
  const suffix=edit.after.slice(edit.from+edit.insert.length);
  const text=progress===0?edit.before:edit.before.slice(0,edit.from)+part+
    (progress<1 && !part.endsWith('\n')?'\n':'')+suffix;
  const cursor=edit.from+part.length;
  const drawing=step.drawing?unit((time-turn.start-.25)/1.18):0;
  const typed=unit((time-turn.start-(step.drawing?1.55:.12))/(step.drawing?1.98:1.24));
  const phase=time>=turn.finish?'Done':time>=turn.write?'Editing':time>=turn.send?'Sent':typed>0 || !step.drawing?'Prompt':'Drawing';
  const renamed=turns.length>1 && time>=turns[1].finish;
  const gridEdit=turns[0].edits[0];
  const search=id!==grid || time>=gridEdit.start+(gridEdit.end-gridEdit.start)*
    (gridEdit.insert.indexOf('filters.before(search);')+23)/gridEdit.insert.length;
  const verify=id===grid && time>=turns[0].finish && time<turns[0].finish+1.95;
  const query=verify?'Alpine'.slice(0,Math.ceil((time-turns[0].finish)*8)):'';
  let css=plan.css;
  for(const e of turns[0].edits){
    if(e.file!=='guide.css'||time<=e.start)continue;
    if(time>=e.end)css=e.after;
    else {
      // Wait for a closed rule before updating layout; never parse partial
      // declarations into the live page or evaluate streamed JavaScript.
      const rules=part.slice(0,part.lastIndexOf('}')+1).split('@media')[0];
      if(rules)css=e.before+'\n'+(id===grid?rules:'@media (max-width:680px){'+rules+'}');
    }
  }
  return {text,cursor,file:edit.file,css,phase,turn,index,step,typed,drawing,renamed,search,query};
}
