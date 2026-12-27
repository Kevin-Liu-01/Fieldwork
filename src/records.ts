/** Client-side, per-list opt-in. Only the app knows how to authorize and
 * commit a patch. The revision must change on each successful update. */
type Scalar=string|number;
type Keys<Row>={[K in keyof Row]-?:Row[K] extends Scalar?K:never}[keyof Row] & string;
type FieldMap=Record<string,Scalar>;
export type RecordSource<Row,Id extends Keys<Row>,Version extends Keys<Row>,Field extends Exclude<Keys<Row>,Id|Version>>={
  name:string;
  rows:readonly Row[];
  key:Id;
  version:Version;
  fields:readonly Field[];
  update:(patch:{id:Row[Id];version:Row[Version];changes:Partial<Pick<Row,Field>>})=>Promise<Row>;
};

// The app and injected overlay have independent module graphs. Bind the
// capability to the actual list, never to a selector or serialized HTML.
const binding=Symbol.for('fieldwork.records.v1');
type List=Element & {[binding]?: (key:string)=>RecordTarget};
export type RecordTarget={
  name:string;key:string;id:Scalar;version:Scalar;values:FieldMap;
  commit:(changes:FieldMap)=>Promise<void>;
};
const scalar=(v:unknown):v is Scalar=>typeof v==='string' || typeof v==='number' && Number.isFinite(v);
const own=(r:unknown,key:string)=>Object.prototype.hasOwnProperty.call(r,key);

export function recordSource<Row,Id extends Keys<Row>,Version extends Keys<Row>,Field extends Exclude<Keys<Row>,Id|Version>>(
  source:RecordSource<Row,Id,Version,Field>
):(element:Element|null)=>void{
  const {name,rows,key,version,fields,update}=source;
  const lookup=(selected:string):RecordTarget=>{
    const matches=rows.filter(row=>own(row,key) && String(row[key])===selected);
    if(matches.length!==1)throw Error('No unique record for this key. Check the list binding.');
    const row=matches[0];
    const id=row[key],revision=row[version];
    if(!name.trim() || !scalar(id) || !own(row,version) || !scalar(revision) || String(key)===version)
      throw Error('This record needs an ID and a revision.');
    const values:FieldMap=Object.create(null);
    for(const field of fields){
      const value=row[field];
      if(field!==String(key) && field!==String(version) && own(row,field) && scalar(value) &&
         !['__proto__','prototype','constructor'].includes(field))values[field]=value;
    }
    return {name,key,id,version:revision,values,async commit(changes){
      const entries=Object.entries(changes);
      if(!entries.length || entries.some(([k,v])=>!own(values,k) || !scalar(v) || typeof v!==typeof values[k]))
        throw Error('Only editable fields can be saved.');
      const result=await update({id,version:revision,changes:{...changes} as Partial<Pick<Row,Field>>});
      if(!result || result[key]!==id || !scalar(result[version]) || result[version]===revision ||
         entries.some(([k,v])=>result[k as Field]!==v))
        throw Error('Update not confirmed. Reload to check the saved record.');
    }};
  };
  let list:List|null=null;
  return element=>{
    if(list && list[binding]===lookup)delete list[binding];
    list=element;
    if(list)list[binding]=lookup;
  };
}

export function boundList(el:Element){
  for(let list:List|null=el;list;list=list.parentElement){
    const lookup=list[binding];
    if(lookup)return {list,lookup};
  }
}
