import type {VersionRecord} from '../src/protocol';
import history from './history.json';
declare const ALTURA_DURATIONS:Record<string,number>;

// Keep the original milestone IDs so shared replay links still work.
const labels = [
  ['78816b4','Trail grid','Search and filter a two-column trail grid.'],
  ['258f260','Compact rows','A single column with cropped landscape thumbnails.'],
  ['e2f6230','Seceda Ridge','Aligned details, a warmer active row and a new name.']
] as const;
export const steps=Object.fromEntries(labels.map(([id])=>[id,history[id].steps]));
export const milestones:VersionRecord[]=labels.map(([id,name,note])=>{
  const {screenshotPath,timestamp,recording}=history[id];
  return {id,name,note,timestamp,screenshotPath,recording:{...recording,duration:ALTURA_DURATIONS[id]},
    url:'https://github.com/Kevin-Liu-01/fieldwork/tree/main/demo/revisions/'+id};
});
