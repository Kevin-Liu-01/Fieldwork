'use server';
import {revalidatePath} from 'next/cache';
import {db} from './db';

export async function renameTrail(form:FormData){
  const id=String(form.get('trail'));
  const revision=Number(form.get('version'));
  const title=String(form.get('title'));
  if(!title.trim() || title.length>80 || !Number.isInteger(revision))return;
  const updated=db.prepare('UPDATE trails SET name=?, revision=revision+1 WHERE id=? AND revision=? RETURNING *')
    .get(title,id,revision);
  if(updated)revalidatePath('/');
}
