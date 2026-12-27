import {describe,expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {clientLists,recordPlans,routePlan} from './recordPlans.js';

const root=resolve('scripts/fixtures/records');
const client=readFileSync(root+'/automatic.tsx','utf8');
const sql=readFileSync(root+'/app/api/trails/route.js','utf8');
const orm=`
export async function GET(){return Response.json(await prisma.post.findMany());}
export async function PATCH(req:Request){
  const input=await req.json();
  const post=await prisma.post.update({
    where:{slug:input.slug,version:input.expected},
    data:{title:input.title,version:{increment:1}}
  });
  return Response.json(post);
}`;
const asyncClient=`
function Posts(){
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(()=>{
    async function load(){
      const response=await fetch('/api/posts');
      const data=await response.json();
      setPosts(data);
    }
    load();
  },[]);
  return <ul>{posts.map(p=><li key={p.slug}>{p.title}</li>)}</ul>
}`;

describe('automatic record discovery',()=>{
  it('matches a specific list and returns only a projected request description',()=>{
    const [plan]=recordPlans(root,client);
    expect(plan).toEqual({path:'/api/trails',key:'id',revision:'revision',fields:['name'],
      idParam:'id',versionParam:'version',envelope:'changes',from:expect.any(Number),to:expect.any(Number)});
    expect(client.slice(plan.from,plan.to)).toBe('rows.filter(t=>t.miles<10).slice().reverse().map');
  });
  it('supports await and a direct ORM mutation with differently named request parameters',()=>{
    expect(clientLists(asyncClient).map(p=>p.path)).toEqual(['/api/posts']);
    expect(routePlan('/api/posts',orm)).toEqual({path:'/api/posts',key:'slug',revision:'version',
      fields:['title'],idParam:'slug',versionParam:'expected'});
  });
  it('rejects unsafe or ambiguous reads',()=>{
    for(const data of [
      client.replace('/api/trails','https://other.example/api/trails'),
      client.replace('/api/trails','/api/../trails'),client.replace("'/api/trails'",'url'),
      client.replace('{signal:controller.signal}',"{method:'POST'}"),
      client.replace('then(setRows)','then(rows=>setRows(rows.map(transform)))'),
      client.replace('return <main','setRows(fallback);return <main'),
      asyncClient.replace('await response.json()','transform(await response.json())')
    ])expect(clientLists(data)).toEqual([]);
  });
  it('rejects mismatched data models, read-only routes, missing versions and non-direct values',()=>{
    for(const data of [
      sql.replace('export async function PATCH','async function update'),sql.replace('FROM trails','FROM parks'),
      sql.replace('AND revision=?',''),sql.replace('changes.name,id,version','changes.name,version,version'),
      sql.replace('changes.name,id,version','changes.name.trim(),id,version'),
      orm.replace('post.findMany','tag.findMany'),orm.replace('increment:1','increment:0'),
      orm.replace('slug:input.slug','slug:"hardcoded"'),orm.replace('title:input.title','...input')
    ])expect(routePlan('/api/posts',data)).toBeUndefined();
  });
});
