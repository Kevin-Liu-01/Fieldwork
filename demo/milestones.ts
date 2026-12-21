import type {VersionRecord} from '../src/protocol';
import type {VersionStep} from '../src/overlay/frame/DemoHistory';

// Reviewed Altura requests only. Do not expose the project's chat log or local paths.
export const steps:Record<string,VersionStep[]> = {
  '78816b4':[{
    prompt:'Add a compact search bar above this trail list. Filter live by trail name or place, combine with difficulty, and let me clear it. Handle no matches and keep the current layout working on mobile.',
    drawing:'/history/grid-drawing.webp',
    change:'Added live search, a clear button and an empty state. Combined place and name matches with difficulty filters.',
    files:['guide.js','guide.css'],
    code:'filtered = trails.filter(t => (levelFilter===\'All\'||t.level===levelFilter) && (!query || `\${t.name} \${t.place}`.toLocaleLowerCase().includes(query)));'
  },{
    prompt:'change lavaredo to somethi gelse',
    change:'Changed the third trail’s name from Lavaredo to Tre Cime.',
    files:['guide.js'],
    code:"id: 'lavaredo', name: 'Tre Cime'"
  }],
  '258f260':[{
    prompt:'Redesign only the marked mobile trail list at widths up to 680px into a compact, premium single-column list with a cropped landscape thumbnail on the left, a clear trail name over km and time, and a distinct selected state. Keep the Altura aesthetic. Only edit guide.css inside @media (max-width:680px). Preserve search, filters, hidden items, behavior, and every layout above 680px. Ship complete rules as you go.',
    drawing:'/history/rows-drawing.webp',
    change:'Replaced the two-column grid with thumbnail rows below 681px. Hidden search results stay hidden.',
    files:['guide.css'],
    code:'.trail-picker { grid-template-columns:1fr; gap:8px; }\n.trail-choice img { width:33%; right:auto; opacity:.82; }'
  }],
  e2f6230:[{
    prompt:'Update only the marked mobile trail list in guide.css at max-width:680px. Keep these thumbnails, show the distance and duration side-by-side in one readable 12px line under each trail name, and tint the selected row subtly with the warm existing accent. Preserve enough spacing at 320px, search, hidden items and every layout above 680px. Do not change JS or HTML.',
    drawing:'/history/details-drawing.webp',
    change:'Aligned the distance and duration on one line and added a warm tint to the selected trail.',
    files:['guide.css'],commit:'f53baa9',
    code:'.trail-choice span { font:12px/1.3 system-ui,sans-serif; letter-spacing:0; text-transform:none; }\n.trail-choice[aria-current=true] { background-color:#d4784f26; }'
  },{
    prompt:'make this first one not named granis',
    change:'Renamed Granis to Seceda Ridge in the trail data, including the hero, list and search results.',
    files:['guide.js'],
    code:"id: 'seceda', name: 'Seceda Ridge'"
  }]
};

export const milestones:VersionRecord[] = [
  ['78816b4','2026-12-20T18:59:20-08:00','Trail grid','Search and filter a two-column trail grid.'],
  ['258f260','2026-12-20T19:03:25-08:00','Compact rows','A single column with cropped landscape thumbnails.'],
  ['e2f6230','2026-12-21T00:56:37-08:00','Seceda Ridge','Aligned details, a warmer active row and a new name.']
].map(([id,date,name,note])=>({
  id,name,note,timestamp:Date.parse(date),screenshotPath:'/history/'+id+'.jpg',
  url:'https://github.com/Kevin-Liu-01/fieldwork/commit/'+id
}));
