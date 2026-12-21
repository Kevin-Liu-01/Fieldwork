import React,{useState} from 'react';
import {HexAlphaColorPicker} from 'react-colorful';
import {contrast,solidSurface} from '../elementChecks.js';
import {hexColor,validValue} from './ruleReader.js';
import {X} from './StudioIcons.js';

export function Paint({el,edits,change}:{el:HTMLElement;edits:Record<string,string>;change:(name:string,value?:string)=>void}){
  const [open,setOpen]=useState('');
  const [input,setInput]=useState<string>();
  const styles=el.ownerDocument.defaultView!.getComputedStyle(el);
  const palette=el.matches('img,video,canvas,picture,iframe') ? [['background-color','Fill'],['border-color','Border']] :
    [['color','Text'],['background-color','Fill']];
  const resolved=(key:string)=>hexColor(edits[key]??'') || hexColor(styles.getPropertyValue(key));
  const hex=resolved(open);
  const alpha=hex.length===9 ? Math.round(parseInt(hex.slice(-2),16)*100/255) : 100;
  const ratio=contrast(styles.color,solidSurface(el)??'');
  const set=(value:string)=>{setInput(undefined);change(open,value);};
  return <div>
    <div className="dide-grid-2">{palette.map(([key,label])=>{
      const color=resolved(key);
      return <button className="dide-paint" key={key} aria-label={label+' color'} aria-expanded={open===key}
        onClick={()=>{setInput(undefined);setOpen(key===open?'':key);}}>
        <i><i style={{backgroundColor:color}}/></i>
        <span>{label}<b>{color.endsWith('00') && color.length===9?'None':color.toUpperCase() || 'Custom'}</b></span>
      </button>;
    })}</div>
    {open && <div className="dide-color-edit">
      <HexAlphaColorPicker key={open} color={hex || '#000000ff'} onChange={color=>{
        // Dragging out of transparent black should paint something visible.
        const opaque=alpha===0 && hex.slice(0,7)!==color.slice(0,7);
        set(opaque || color.endsWith('ff') ? color.slice(0,7) : color);
      }}/>
      <div>
        <input aria-label="Choose color" type="color" value={hex.slice(0,7)||'#000000'}
          onChange={e=>set(e.target.value+(alpha===0?'':hex.slice(7)))}/>
        <input className="dide-input" aria-label="Color value" value={input ?? edits[open] ?? hex}
          onFocus={e=>e.target.select()} aria-invalid={input!==undefined && !validValue(open,input)} placeholder="#RRGGBB"
          onChange={e=>{const value=e.target.value;setInput(value);
            if(validValue(open,value))change(open,value);
          }} onBlur={()=>setInput(undefined)} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur();}}/>
        <label><input aria-label="Color opacity" type="number" value={alpha} min="0" max="100"
          onFocus={e=>e.target.select()}
          onChange={e=>{if(e.target.value && e.target.validity.valid)set((hex.slice(0,7)||'#000000')+Math.round(+e.target.value*255/100).toString(16).padStart(2,'0'));}}/>%</label>
        <button aria-label="Close color editor" onClick={()=>setOpen('')}><X size={14}/></button>
      </div>
      {open!=='border-color' && <div className="dide-contrast"><span>Text contrast</span>
        <b>{ratio?ratio.toFixed(2)+':1':'Check visually'}</b></div>}
    </div>}
  </div>;
}
