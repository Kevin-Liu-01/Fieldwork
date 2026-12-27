import {describe,expect,it} from 'vitest';
import {traceValues,patchValues,patchRecord} from './valueTrace.js';
import type {RecordTarget} from '../records.js';

const data="export const items=[{id:'a',title:'Same',count:7},{id:'b',title:'Same',count:9}] as const;";
const grid=`import {items as rows} from './data';
import Card from './Card';
export function Grid(){return <div>{rows.filter(r=>r.count).map(row=>
  <Card key={row.id} heading={row.title} item={row}/>)}</div>}`;
const card='export default function Card({heading:text,item}:Props){return <h2>{text}</h2>}';
function trace(key?:string,records=data,caller=grid,target?:RecordTarget){
  const file='src/Card.tsx';
  return traceValues(new Map([[file,card],['src/data.ts',records],['src/Grid.tsx',caller]]),
    {file,before:card,from:card.indexOf('<h2>'),to:card.indexOf('</h2>')+5},key,target);
}
describe('per-instance prop tracing',()=>{
  it('uses the key to disambiguate identical values across files and aliases',()=>{
    const result=patchValues(trace('b'),[{expression:'text',before:'Same',after:"Sam's"}]);
    expect(result?.source.file).toBe('src/data.ts');
    expect(result?.code).toBe("{id:'b',title:'Sam\\'s',count:9}");
  });
  it('can change two literal fields in one record and preserve numbers',()=>{
    const result=patchValues(trace('a'),[{expression:'item.count',before:'7',after:'11'},{expression:'text',before:'Same',after:'Hello'}]);
    expect(result?.code).toBe("{id:'a',title:'Hello',count:11}");
  });
  it('rejects absent, ambiguous, computed and edited keys',()=>{
    expect(trace('a',data,grid.replace('heading={row.title}','heading="Same"'))?.('text')).toBeUndefined();
    for(const t of [trace(),trace('x'),trace('b',data.replace("id:'a'","id:'b'")),trace('a',data,grid.replace('row.id','index'))]){
      expect(t?.('text')).toBeUndefined();
    }
    expect(trace('a')?.('item.id')).toBeUndefined();
    expect(trace('a')?.('item.count+1')).toBeUndefined();
    expect(()=>patchValues(trace('a'),[{expression:'item.count',before:'9',after:'11'}])).toThrow();
  });
});

describe('record-backed prop tracing',()=>{
  const row={name:'items',key:'id',version:1,id:'b',values:{title:'Same',count:9},commit:async()=>{}};
  const edit={expression:'text',before:'Same',after:'North'};
  const count={expression:'item.count',before:'9',after:'10'};
  const bound=trace('b','',grid,row);
  it('follows renamed props without turning numbers into text',()=>{
    expect(patchRecord(bound,row,[edit,count])).toEqual({title:'North',count:10});
  });
  it('refuses stale, read-only, ambiguous or transformed values',()=>{
    for(const change of [{...edit,before:'Other'},{...count,after:'10km'},{...edit,expression:'item.secret'},
      {...edit,expression:'item.id'},{...edit,expression:'text.trim()'}]){
      expect(()=>patchRecord(bound,row,[change])).toThrow();
    }
    expect(()=>patchRecord(bound,row,[edit,{...edit,after:'Conflict'}])).toThrow();
    for(const key of ['row.other','index','row.id + 1']){
      expect(()=>patchRecord(trace('b','',grid.replace('row.id',key),row),row,[edit])).toThrow();
    }
    expect(()=>patchRecord(trace('a','',grid,row),row,[edit])).toThrow();
  });
});
