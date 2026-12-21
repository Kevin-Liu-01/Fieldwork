import React, { useEffect, useRef, useState } from 'react';
import { GitCompareArrows, MessageSquareText, PanelsTopLeft, Camera, History, ChevronDown, ArrowUpRight, Play } from '../StudioIcons.js';
import type { VersionRecord } from '../../protocol.js';

interface VersionRailProps {
  versions: VersionRecord[];
  selectedId?: string;
  daemonBase: string;
  onCapture:()=>void;
  onHistory:()=>void;
  disabled:boolean;
  demo?:boolean;
  onReplay?:(version:VersionRecord)=>void;
  canReplay?:(version:VersionRecord)=>boolean;
  onSelect: (version: VersionRecord) => void;
  onOpenEvidence: (version: VersionRecord) => void;
  onCompare: (version: VersionRecord) => void;
  onRevise?: (version: VersionRecord) => void;
}

export function VersionRail({
  versions,
  selectedId,
  daemonBase,
  onSelect,onCapture,onHistory,disabled,demo,onReplay,canReplay,
  onOpenEvidence,
  onCompare,
  onRevise
}: VersionRailProps) {
  const [previewId,setPreviewId]=useState<string>();
  const [open,setOpen]=useState(false);
  const rail=useRef<HTMLElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const buttons=useRef<Array<HTMLButtonElement|null>>([]);
  const selected=versions.findIndex(v=>v.id===selectedId);
  const index=selected<0 ? versions.length-1 : selected;
  const preview=versions.find(v=>v.id===previewId) ?? versions[index];
  const close=()=>{setOpen(false);setPreviewId(undefined);};
  const select=(version:VersionRecord)=>{
    if(demo)close();
    else setPreviewId(version.id);
    onSelect(version);
  };
  useEffect(()=>{
    if (!open) return;
    const outside=(e:Event)=>{
      if (!rail.current?.contains(e.target as Node)) close();
    };
    const escape=(e:KeyboardEvent)=>{
      if (e.key!=='Escape') return;
      e.stopImmediatePropagation();
      e.preventDefault();
      close();
      trigger.current?.focus();
    };
    buttons.current[index]?.scrollIntoView({inline:'center',block:'nearest'});
    document.addEventListener('pointerdown',outside,true);
    document.addEventListener('focusin',outside,true);
    window.addEventListener('keydown',escape,true);
    return ()=>{
      document.removeEventListener('pointerdown',outside,true);
      document.removeEventListener('focusin',outside,true);
      window.removeEventListener('keydown',escape,true);
    };
  },[open,index]);

  return <nav className="dide-version-rail" ref={rail} aria-label="Version navigation">
    <button ref={trigger} className="dide-version-trigger" aria-expanded={open} aria-haspopup="dialog"
      title="Versions and snapshots" aria-label="Versions" onClick={()=>open ? close() : setOpen(true)}>
      <History size={16}/><span>{index<0?'Versions':'V'+(index+1)}</span><ChevronDown size={12}/>
    </button>
    {open && <section role="dialog" aria-label="Project versions" className="dide-version-preview">
      <div className="dide-version-heading">
        <strong>Versions</strong>
        <button disabled={disabled} onClick={()=>{close();onCapture();}}><Camera size={15}/>Save version</button>
      </div>
      {!demo && <small>Submitted drawings, prompts, source streams and page snapshots are saved locally with each version.</small>}
      {preview ? <>
        <div className="dide-version-preview-media">
          {demo?<button className="dide-open-snapshot" disabled={disabled} onClick={()=>select(preview)}
            aria-label={'Edit '+preview.name+' on canvas'}>
            <img key={preview.id} src={preview.screenshotPath} alt=""/>
            <span>Edit on canvas <ArrowUpRight size={14}/></span>
          </button>:<>
            <img key={preview.id} src={daemonBase+preview.screenshotPath} alt={'Screenshot of '+preview.name}/>
            <span>{preview.status ?? 'draft'}</span>
          </>}
        </div>
        <div className="dide-version-ticks" role="group" aria-label="Browse snapshots">
          {versions.map((v,i)=><button key={v.id} className="dide-version-tick" ref={el=>{buttons.current[i]=el;}}
            aria-label={'V'+(i+1)+' · '+v.name} title={v.name} aria-current={i===index?'step':undefined}
            data-active={preview===v} onFocus={()=>setPreviewId(v.id)}
            disabled={demo && disabled}
            onPointerEnter={()=>setPreviewId(v.id)} onClick={()=>select(v)}
            onKeyDown={e=>{
              const dest=({ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:versions.length-1} as Record<string,number>)[e.key];
              if (typeof dest!=='number') return;
              e.preventDefault();
              buttons.current[dest]?.focus();
            }}>V{i+1}</button>)}
        </div>
        <div className="dide-version-info">
          <strong>{preview.name}</strong>
          <time>{new Date(preview.timestamp).toLocaleString()} · {demo?'Editable':preview.workspaceCaptured?'Source saved':'Screenshot only'}
            {preview.recording && (preview.recording.incomplete?' · Partial replay':preview.recording.events===1?' · Still':' · '+Math.ceil(preview.recording.duration/1000)+'s')}</time>
          {preview.note && <p>{preview.note}</p>}
        </div>
        <div className="dide-version-preview-actions">
          {onReplay && canReplay?.(preview) && <button className="dide-btn" disabled={disabled}
            onClick={()=>{close();onReplay(preview);}}><Play size={13}/>Replay</button>}
          <button onClick={()=>{close();onOpenEvidence(preview);}}><PanelsTopLeft size={13}/>{demo?(canReplay?.(preview)?'View process':'Details'):'Evidence'}</button>
          <button onClick={()=>{close();onCompare(preview);}}><GitCompareArrows size={13}/>Compare</button>
          {onRevise && <button onClick={()=>{close();onRevise(preview);}}><MessageSquareText size={13}/>Revise</button>}
        </div>
      </> : <p>Save the current page to start your version history.</p>}
      <button className="dide-version-all" onClick={()=>{close();onHistory();}}>Version history<ArrowUpRight size={14}/></button>
    </section>}
  </nav>;
}
