export default function Trail({title,track}:{title:string;track:{id:string;miles:number;revision:number}}){
  return <article data-id={track.id} data-version={track.revision}>
    <h3>{title}</h3>
    <p>{track.miles} miles</p>
  </article>;
}
