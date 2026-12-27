import {db} from './db';
import {renameTrail} from './actions';

export const dynamic='force-dynamic';
export default async function Page(){
  const rows=db.prepare('SELECT * FROM trails ORDER BY id DESC').all();
  return <main style={{padding:120}}>
    {rows.filter(t=>t.miles<10).map(t=>
      <article key={t.id}>
        <h3>{t.name}</h3>
        <p>{t.miles} miles</p>
        <form action={renameTrail}>
          <input type="hidden" name="trail" value={t.id}/>
          <input type="hidden" name="version" value={t.revision}/>
          <input name="title" defaultValue={t.name} required/>
          <button>Rename</button>
        </form>
      </article>)}
  </main>;
}
