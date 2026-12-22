import {describe,expect,it} from 'vitest';
import {traceValues,patchValues} from './valueTrace.js';

const data="export const items=[{id:'a',title:'Same',count:7},{id:'b',title:'Same',count:9}] as const;";
const grid=`import {items as rows} from './data';
import Card from './Card';
export function Grid(){return <div>{rows.filter(r=>r.count).map(row=>
  <Card key={row.id} heading={row.title} item={row}/>)}</div>}`;
const card='export default function Card({heading:text,item}:Props){return <h2>{text}</h2>}';
function trace(key?:string,records=data,caller=grid){
  const file='src/Card.tsx';
  return traceValues(new Map([[file,card],['src/data.ts',records],['src/Grid.tsx',caller]]),
    {file,before:card,from:card.indexOf('<h2>'),to:card.indexOf('</h2>')+5},key);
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
