import {describe,it,expect,vi} from 'vitest';
import {boundList,recordSource} from '../records.js';
import {recordEdit} from './recordEdit.js';

function fixture(){
  const list={} as Element;
  const el={isConnected:true,parentElement:list,
    __reactFiber$test:{return:{key:'2',return:{stateNode:list}}}} as unknown as HTMLElement;
  const row={id:2,title:'Hill',price:5,revision:1};
  const update=vi.fn(async()=>({...row,title:'New',revision:2}));
  const attach=(rows=[row])=>{
    const ref=recordSource({name:'cards',key:'id',version:'revision',rows,fields:['title'],update});
    ref(list);
    return ref;
  };
  const detach=attach();
  const edit=recordEdit(el);
  if(!edit || 'error' in edit)throw Error('Missing record');
  return {edit,detach,attach,el,row,update};
}

describe('app-owned list binding',()=>{
  it('only hands the approved field to the app, preserving the original numeric identity',async()=>{
    const {edit,update}=fixture();
    expect(edit.record.values).toEqual({title:'Hill'});
    await expect(edit.save({price:10})).rejects.toThrow();
    await expect(edit.save({title:5})).rejects.toThrow();
    await edit.save({title:'New'});
    expect(update).toHaveBeenCalledExactlyOnceWith({id:2,version:1,changes:{title:'New'}});
  });
  it('checks current membership, revision and connectivity before writing',async()=>{
    const {attach,detach,el,edit,row,update}=fixture();
    detach(null);
    expect(boundList(el)).toBeUndefined();
    await expect(edit.save({title:'New'})).rejects.toThrow();
    for(const rows of [[],[row,row],[{...row,revision:2}],[{...row,title:'Other'}]]){
      attach(rows);
      await expect(edit.save({title:'New'})).rejects.toThrow();
    }
    attach();
    Object.assign(el,{isConnected:false});
    await expect(edit.save({title:'New'})).rejects.toThrow();
    expect(update).not.toHaveBeenCalled();
  });
  it('does not accept the wrong updated record, value or revision as success',async()=>{
    const {edit,update,row}=fixture();
    for(const delta of [{id:1},{title:'Other'},{revision:1}]){
      update.mockResolvedValueOnce({...row,title:'New',revision:2,...delta});
      await expect(edit.save({title:'New'})).rejects.toThrow('not confirmed');
    }
  });
});
