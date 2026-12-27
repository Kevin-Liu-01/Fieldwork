import {boundList,type RecordTarget} from '../records.js';
import {instanceKey} from './valueTrace.js';

export type RecordEdit={error:string}|{
  record:RecordTarget;
  endpoint?:string;
  action?:string;
  field?:string;
  save:(changes:RecordTarget['values'])=>Promise<void>;
};

export function recordEdit(el:HTMLElement):RecordEdit|undefined{
  const binding=boundList(el);
  if(!binding)return;
  const {list,lookup}=binding;
  const key=instanceKey(el,list);
  if(key===undefined)return {error:'Bind the direct parent of the keyed cards to edit records.'};
  try{
    const record=lookup(key);
    return {record,async save(changes){
      const live=boundList(el);
      if(!el.isConnected || live?.list!==list || instanceKey(el,list)!==key)
        throw Error('The selected card changed. Select it again.');
      // Refs and cache callbacks can be replaced between selection and Save.
      const current=live.lookup(key);
      if(current.name!==record.name || current.key!==record.key || current.id!==record.id ||
         current.version!==record.version || Object.keys(changes).some(k=>current.values[k]!==record.values[k]))
        throw Error('This record changed. Reload before saving.');
      await current.commit(changes);
    }};
  }catch(e){return {error:(e as Error).message};}
}
