import React, { useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from './StudioIcons.js';
import type { VersionRecord } from '../protocol.js';

export function Compare({ versions, base }: { versions: VersionRecord[]; base: string }) {
  const [position, setPosition] = useState(50);
  const [before, after] = versions;
  const range = useRef<HTMLInputElement>(null);
  useEffect(() => {
    range.current?.focus({preventScroll:true});
    range.current?.scrollIntoView({block:'center'});
  }, [before.id, after.id]);
  return <div>
    <div className="dide-compare" style={{ '--split': position + '%' } as React.CSSProperties}>
      <img src={base + before.screenshotPath} alt={before.name}/>
      <img src={base + after.screenshotPath} alt={after.name}/>
      <i><ChevronsLeftRight size={20}/></i>
      <input ref={range} type="range" min="0" max="100" aria-label="Compare screenshots" value={position} onChange={e => setPosition(+e.target.value)}/>
    </div>
    <div className="dide-section-head"><span>{before.name}</span><span>{after.name}</span></div>
  </div>;
}
