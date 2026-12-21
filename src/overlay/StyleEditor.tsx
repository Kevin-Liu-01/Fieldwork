import React, { useEffect, useState } from 'react';
import { ArrowUp, Check, Copy, Eye, MousePointer2, RotateCcw, Scan, X, Palette, Type, Pencil, Code, FontSize, Tracking, Leading, Corner, InsetX, InsetY } from './StudioIcons.js';
import { cssSelectorFor } from './elementPicker.js';
import { previewCSS, rgbHex, type Drafts } from './liveStyles.js';

const controls = [
  ['font-size', 'Size', 1, 180, 1],
  ['letter-spacing', 'Tracking', -12, 24, 0.1],
  ['line-height', 'Line height', 1, 200, 1],
  ['border-radius', 'Radius', 0, 100, 1],
  ['padding-inline', 'Inset X', 0, 120, 1],
  ['padding-block', 'Inset Y', 0, 120, 1],
] as const;

type StyleIndex = { colors: Map<string, HTMLElement[]>; type: Map<string, HTMLElement[]> };
function scanPage(document:Document): StyleIndex {
  const colors = new Map<string, HTMLElement[]>(), type = new Map<string, HTMLElement[]>();
  function add(group: Map<string, HTMLElement[]>, key: string, el: HTMLElement) {
    if (!key) return;
    if (!group.has(key)) group.set(key, []);
    const elements = group.get(key)!;
    if (elements.at(-1) !== el) elements.push(el);
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (!(el instanceof document.defaultView!.HTMLElement) || el.closest('[data-design-ide]') || !el.getClientRects().length) continue;
    const style = getComputedStyle(el);
    if (style.visibility !== 'visible') continue;
    add(colors, rgbHex(style.backgroundColor), el);
    if (!Array.from(el.childNodes).some(child => child.nodeType === Node.TEXT_NODE && child.textContent?.trim())) continue;
    add(colors, rgbHex(style.color), el);
    add(type, [style.fontFamily.split(',')[0].replace(/['"]/g, ''), style.fontSize, style.fontWeight].join(' · '), el);
  }
  return { colors, type };
}

export function PageStyles({ onPick, page }: { page:Document; onPick(el: HTMLElement): void }) {
  const [styles, setStyles] = useState(()=>scanPage(page));
  useEffect(()=>{
    const view=page.defaultView!;
    let timer:number;
    const refresh=()=>{clearTimeout(timer); timer=window.setTimeout(()=>setStyles(scanPage(page)),100);};
    refresh();
    view.addEventListener('resize',refresh);
    return ()=>{ clearTimeout(timer); view.removeEventListener('resize',refresh); };
  },[page]);
  const [key, setKey] = useState('');
  const elements = styles.colors.get(key) ?? styles.type.get(key);
  const colors = [...styles.colors].sort((a,b) => b[1].length - a[1].length);
  const fonts = [...styles.type].sort(([a],[b]) => parseFloat(b.split(' · ')[1]) - parseFloat(a.split(' · ')[1]));
  function choose(next: string) { setKey(next === key ? '' : next); }
  const matches = elements && <div className="dide-matches">
    <div className="dide-section-head"><strong>{elements.length} matching</strong><button onClick={() => setKey('')} aria-label="Close matches"><X size={14}/></button></div>
    {elements.map((el,i) => <button key={i} onClick={() => el.isConnected ? onPick(el) : setStyles(scanPage(page))}>
      <span>{el.tagName.toLowerCase()}</span><b>{el.innerText?.trim() || cssSelectorFor(el)}</b><MousePointer2 size={13}/>
    </button>)}
  </div>;
  return <section className="dide-section">
    <div className="dide-section-head">
      <h3><Palette size={16}/>Page palette</h3>
      <button title="Rescan page styles" aria-label="Rescan page styles" onClick={() => { setStyles(scanPage(page)); setKey(''); }}><Scan size={15}/></button>
    </div>
    <div className="dide-palette">{colors.map(([color, els]) =>
      <button key={color} style={{background:color}} aria-pressed={key===color} title={color + ' · ' + els.length + ' elements'} aria-label={'Find ' + color} onClick={() => choose(color)} />)}
    </div>
    {key.startsWith('#') && matches}
    <div className="dide-section-head"><h3><Type size={16}/>Typography</h3><span className="dide-meta">{fonts.length} styles</span></div>
    {!key.startsWith('#') && matches}
    <div className="dide-fonts">{fonts.map(([name,els]) => {
      const [family, size, weight] = name.split(' · ');
      return <button key={name} aria-pressed={key===name} onClick={() => choose(name)} title={name}>
        <strong style={{fontFamily:family,fontWeight:weight}}>Aa</strong>
        <span>{family}</span><small>{weight}</small><b>{size}</b>
      </button>;
    })}</div>
  </section>;
}

interface EditorProps {
  page:Document;
  selector: string;
  drafts: Drafts;
  original: boolean;
  onCompare(value: boolean): void;
  onChange(key?: string, value?: string): void;
  onHandoff(css: string): void;
  onPick(el: HTMLElement): void;
}

export function StyleEditor({ page:document, selector, drafts, original, onCompare, onChange, onHandoff, onPick }: EditorProps) {
  const [copy, setCopy] = useState('');
  const [, refresh] = useState(0);
  useEffect(() => {
    const resize = () => refresh(r => r + 1);
    const window=document.defaultView!;
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [document]);
  useEffect(() => {
    if (!copy) return;
    const id = setTimeout(() => setCopy(''), 1800);
    return () => clearTimeout(id);
  }, [copy]);

  const el = document.querySelector<HTMLElement>(selector);
  if (!el || el.closest('[data-design-ide]')) return <p>Selection lost. Pick another element.</p>;
  const rect = el.getBoundingClientRect();
  const computed = getComputedStyle(el);
  const edits = drafts[selector] ?? {};
  const css = previewCSS(drafts);
  return <section className="dide-section dide-editor">
    <div className="dide-section-head">
      <h3><Code size={17}/>{el.tagName.toLowerCase()} <small>{Math.round(rect.width)} × {Math.round(rect.height)}</small></h3>
      {el.parentElement && el.parentElement !== document.body && <button onClick={() => onPick(el.parentElement!)}><ArrowUp size={14}/>Parent</button>}
    </div>
    <code className="dide-selector">{selector}</code>
    <div className="dide-grid-2">{['color','background-color'].map((key,i) => {
      const color = edits[key] ?? rgbHex(computed.getPropertyValue(key));
      return <label key={key} className="dide-paint">
        <input type="color" aria-label={i?'Fill color':'Text color'} value={color || '#ffffff'} onChange={e => onChange(key,e.target.value)} />
        <span>{i?'Fill':'Text'}<b>{color || 'None'}</b></span>
      </label>;
    })}</div>
    {controls.map(([key,label,min,max,step]) => {
      const Icon = {'font-size': FontSize, 'letter-spacing': Tracking, 'line-height': Leading, 'border-radius': Corner, 'padding-inline': InsetX, 'padding-block': InsetY}[key];
      const parsed = parseFloat(edits[key] ?? computed.getPropertyValue(key));
      const value = Number.isFinite(parsed) ? +parsed.toFixed(1) : key === 'line-height' ? Math.round(parseFloat(computed.fontSize)*1.2) : 0;
      return <div className="dide-scrub" key={key} data-edited={!!edits[key]}>
        <span><Icon size={15}/>{label}</span>
        <input type="range" aria-label={label} min={min} max={Math.max(max,value)} step={step} value={value}
          style={{'--fill': (value-min)/(Math.max(max,value)-min)*100+'%'} as React.CSSProperties}
          onChange={e => onChange(key,e.target.value+'px')} />
        <button title={'Reset '+label} disabled={!edits[key]} onClick={() => onChange(key)}>{value}</button>
      </div>;
    })}
    <div className="dide-btn-row">
      <button aria-pressed={original} disabled={!css} onClick={() => onCompare(!original)}>{original?<Pencil size={14}/>:<Eye size={14}/>}{original?'Show edits':'Original'}</button>
      <button disabled={!drafts[selector]} onClick={() => onChange()}><RotateCcw size={14}/>Reset</button>
    </div>
    {css && <div className="dide-preview-actions">
      <span className="dide-meta">Preview only · {Object.keys(drafts).length} edited</span>
      <div className="dide-btn-row">
        <button onClick={async () => {
          try { await navigator.clipboard.writeText(css); setCopy('Copied'); } catch { setCopy('Select CSS'); }
        }}>{copy==='Copied'? <Check size={14}/> : <Copy size={14}/>}{copy || 'Copy CSS'}</button>
        <button className="dide-btn" onClick={() => onHandoff(css)}><Pencil size={14}/>Draft prompt</button>
      </div>
      {copy==='Select CSS' && <textarea readOnly value={css} onFocus={e=>e.target.select()}/>}
    </div>}
  </section>;
}
