// Test fixture only: the runner creates a disposable SQLite database.
export const dynamic='force-dynamic';
function query(sql,...args){
  const {DatabaseSync}=process.getBuiltinModule('node:sqlite');
  const db=new DatabaseSync(process.env.TEST_TRAILS_DB);
  try{return db.prepare(sql).all(...args);}
  finally{db.close();}
}

export function GET(){
  return Response.json(query('SELECT * FROM trails ORDER BY id'),{headers:{'Cache-Control':'no-store'}});
}

export async function PATCH(request){
  if(process.env.NODE_ENV!=='development' ||
     request.headers.get('origin')!=='http://127.0.0.1:15904')return new Response(null,{status:403});
  const {id,version,changes}=await request.json();
  if(typeof id!=='string' || !Number.isSafeInteger(version) || typeof changes?.name!=='string' ||
     !changes.name.trim() || changes.name.length>80 || Object.keys(changes).length!==1)
    return new Response(null,{status:400});
  const [row]=query('UPDATE trails SET name=?,revision=revision+1 WHERE id=? AND revision=? RETURNING *',
    changes.name,id,version);
  return row?Response.json(row):new Response(null,{status:409});
}
