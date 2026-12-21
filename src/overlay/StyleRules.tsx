import React,{useRef,useState} from 'react';
import {matchedRules,validValue,hexColor} from './ruleReader.js';
import {Plus,Search,X,RotateCcw} from './StudioIcons.js';

type Props={el:HTMLElement;edits:Record<string,string>;change:(key:string,value?:string)=>void};
function Value({name,value,override,change}:{name:string;value:string;override?:string;change:Props['change']}){
  const [input,setInput]=useState<string>();
  const before=useRef<string>();
  const update=(next:string)=>{
    setInput(next);
    if(validValue(name,next))change(name,next);
  };
  return <input aria-label={'Edit '+name} value={input??value} spellCheck={false}
    title={input??value} onFocus={e=>{before.current=override;e.target.select();}} onBlur={()=>setInput(undefined)}
    aria-invalid={input!==undefined && !validValue(name,input)}
    onChange={e=>update(e.target.value)} onKeyDown={e=>{
      if(e.key==='Escape' && input!==undefined)change(name,before.current);
      if(e.key==='Enter' || e.key==='Escape'){e.currentTarget.blur();e.stopPropagation();}
      const number=/^(-?[\d.]+)([a-z%]*)$/.exec(input??value);
      if(number && ['ArrowUp','ArrowDown'].includes(e.key)){
        e.preventDefault();
        const step=(e.key==='ArrowUp'?1:-1)*(e.shiftKey?10:e.altKey?.1:1);
        update(+(+number[1]+step).toFixed(3)+number[2]);
      }
    }}/>;
}

export function StyleRules({el,edits,change}:Props){
  const [filter,setFilter]=useState('');
  const [computed,setComputed]=useState(false);
  const [adding,setAdding]=useState(false);
  const [key,setKey]=useState(''),[val,setVal]=useState('');
  const query=filter.toLowerCase().trim();
  const match=(s:string)=>s.toLowerCase().includes(query);
  const styles=el.ownerDocument.defaultView!.getComputedStyle(el);
  const values=computed ? [...styles].filter(k=>match(k+' '+styles.getPropertyValue(k))) : [];
  const rules=computed ? [] : matchedRules(el).map(rule=>({...rule,properties:rule.properties
    .filter(p=>match([p.name,p.value,rule.selector,rule.origin,rule.inherited].join(' ')))})).filter(r=>r.properties.length);
  const first=new Map<string,number>();
  rules.forEach((r,i)=>r.properties.forEach(({name})=>{if(!first.has(name))first.set(name,i);}));
  const dirty=Object.entries(edits).filter(([name,v])=>!first.has(name) && match(name+' '+v));
  return <section className="dide-rules">
    <div className="dide-rule-tools">
      <label><Search size={14}/><input value={filter} type="search" aria-label="Filter CSS" placeholder="Filter CSS"
        onChange={e=>setFilter(e.target.value)}/></label>
      <button aria-pressed={computed} onClick={()=>setComputed(!computed)}>Computed</button>
      <button aria-label="Add property" aria-expanded={adding} onClick={()=>setAdding(!adding)}>{adding?<X size={15}/>:<Plus size={15}/>}</button>
    </div>
    {adding && <form className="dide-new-property" onSubmit={e=>{
      e.preventDefault();if(!validValue(key,val))return;
      change(key,val);setKey('');setVal('');setAdding(false);setFilter('');setComputed(false);
    }}>
      <input className="dide-input" autoFocus placeholder="Property" aria-label="Property" value={key} onChange={e=>setKey(e.target.value)}/>
      <input className="dide-input" placeholder="Value" aria-label="Property value" value={val} onChange={e=>setVal(e.target.value)}/>
      <button disabled={!validValue(key,val)}>Add</button>
    </form>}
    {computed ? <div className="dide-resolved">
      {values.map(k=><div key={k}><code>{k}</code><span>{styles.getPropertyValue(k)}</span></div>)}
      {!values.length && <small>No matching properties</small>}
    </div> : <>
      {dirty.length>0 && <div className="dide-overrides">
        <strong>Local overrides</strong>
        {dirty.map(([name,value])=><div key={name} className="dide-declaration">
          <button aria-label={'Reset '+name} onClick={()=>change(name)}><RotateCcw size={12}/></button>
          <code>{name}:</code><Value name={name} value={value} override={value} change={change}/>
        </div>)}
      </div>}
      {!rules.length && <small>{query?'No matching rules':'No accessible rules. Try Computed.'}</small>}
      {rules.map((rule,i)=><React.Fragment key={rule.origin+rule.selector+i}>
        {rule.inherited && rules[i-1]?.inherited!==rule.inherited && <small className="dide-inherited">Inherited from <code>{rule.inherited}</code></small>}
        <details className="dide-rule" open={!!query || (!rule.inherited && i<3)}>
        <summary><span title={rule.selector}>{rule.selector}</span><small title={rule.origin}>{rule.origin}</small></summary>
        {rule.media && <small>@media {rule.media}</small>}
        {rule.properties.map(({name,value,important})=>{
          const override=edits[name],local=first.get(name)===i && override && override!=='unset';
          const shown=local?override:value;
          const hex=hexColor(shown);
          return <div className="dide-declaration" data-overridden={!!override && !local} data-local={!!local} key={name}>
            <input type="checkbox" checked={edits[name]!=='unset'} aria-label={'Enable '+name} title="Toggle an unset override for this element"
              onChange={e=>change(name,e.target.checked?undefined:'unset')}/>
            <code title={name}>{name}:</code>
            {hex && <input type="color" aria-label={'Choose '+name} value={hex.slice(0,7)} onChange={e=>change(name,e.target.value+hex.slice(7))}/>}
            <Value name={name} value={hex||shown} override={override} change={change}/>{important && <b title="!important">!</b>}
            {local && <button title={'Reset to '+value} aria-label={'Reset '+name} onClick={()=>change(name)}><RotateCcw size={12}/></button>}
          </div>;
        })}
      </details></React.Fragment>)}
    </>}
  </section>;
}
