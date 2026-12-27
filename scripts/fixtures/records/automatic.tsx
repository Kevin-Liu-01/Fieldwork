'use client';
import {useEffect,useState} from 'react';
import Trail from './Trail';

type TrailData={id:string;name:string;miles:number;revision:number};
export default function Page(){
  const [rows,setRows]=useState<TrailData[]>([]);
  useEffect(()=>{
    const controller=new AbortController();
    fetch('/api/trails',{signal:controller.signal}).then(r=>r.json()).then(setRows)
      .catch(e=>{if(!controller.signal.aborted)throw e;});
    return ()=>controller.abort();
  },[]);
  return <main style={{padding:120}}>
    <section>
      {rows.filter(t=>t.miles<10).slice().reverse().map(t=>
        <Trail key={t.id} title={t.name} track={t}/>)}
    </section>
  </main>;
}
