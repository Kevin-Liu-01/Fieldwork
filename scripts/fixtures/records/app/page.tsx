'use client';
import {useEffect,useState} from 'react';
import {recordSource} from '@kevinliu/fieldwork/records';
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
  const bind=recordSource({
    name:'trails',rows,key:'id',version:'revision',fields:['name'],
    async update(patch){
      const response=await fetch('/api/trails',{method:'PATCH',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(patch)});
      if(response.status===409)throw Error('Record changed. Reload to see the latest value.');
      if(!response.ok)throw Error('Could not save this trail.');
      const saved:TrailData=await response.json();
      setRows(list=>list.map(row=>row.id===saved.id?saved:row));
      return saved;
    }
  });
  return <main style={{padding:120}}>
    <section ref={bind}>
      {rows.filter(t=>t.miles<10).slice().reverse().map(t=>
        <Trail key={t.id} title={t.name} track={t}/>)}
    </section>
  </main>;
}
