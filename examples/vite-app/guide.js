const trails = [
  {
    id: 'seceda', name: 'Seceda Ridge', place: 'Val Gardena · Ortisei · South Tyrol · Italy', image: new URL('./seceda.jpg',import.meta.url),
    description: 'Follow the knife-edge ridge above Val Gardena, where rolling alpine pastures meet the sheer walls of the Odle.',
    distance: 8.4, duration: '3 h 30 min', ascent: 460, level: 'Moderate',
    path: [2040,2060,2050,2110,2170,2180,2195,2180,2210,2310,2350,2340,2410,2460,2450,2400,2340,2320,2285,2240,2215,2220,2150,2080,2040],
    highlights: ['Odle ridgeline','Panoramic summit','Hillside pastures'],
    credit:'Giuseppe Mondì', photo:'hBqNu0-gMbg'
  },
  {
    id: 'meadows', name: 'Alpine Meadows', place: 'Ortisei', image: new URL('./meadows.jpg',import.meta.url),
    description: 'Wander between wooden huts and summer wildflowers on an open hillside framed by the Dolomites.',
    distance: 5.8, duration: '2 h', ascent: 175, level:'Easy',
    path:[1810,1840,1860,1855,1890,1920,1930,1920,1900,1915,1940,1930,1890,1875,1850,1830,1810],
    highlights:['Summer blooms','Meadow cabins','Valley lookout'],
    credit:'kai muro',photo:'rE0PPBEr1n8'
  },
  {
   id: 'lavaredo', name: 'Tre Cime', place: 'Auronzo di Cadore', image: new URL('./lavaredo.jpg',import.meta.url),
    description: 'Trace pale limestone towers across a high, rocky plateau with a new view around every bend.',
    distance: 10.2, duration: '4 h 15 min', ascent: 520, level:'Moderate',
    path:[2100,2150,2190,2170,2210,2270,2340,2310,2270,2250,2210,2180,2250,2310,2330,2310,2280,2230,2180,2150,2100],
    highlights:['Limestone spires','High plateau','Wide mountain passes'],
    credit:'Massimiliano Morosinotto',photo:'61oIlQD56DU'
  },
  {
    id:'ridgeline', name:'Odle Ridge', place:'South Tyrol', image: new URL('./ridgeline.jpg',import.meta.url),
    description:'Watch the first light catch the peaks on a steep climb through the quiet folds of the mountains.',
    distance:12.6, duration:'6 h', ascent:940, level:'Hard',
    path:[1610,1700,1780,1840,1960,1980,2150,2170,2190,2220,2180,2240,2350,2410,2480,2440,2350,2270,2120,2000,1810,1730,1610],
    highlights:['Dawn light','Rocky ridges','Forest descent'],
    credit:'Guillaume Briard',photo:'Lo98seJM71o'
  }
];

const icons = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  bookmark:'M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4z',
  pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7', arrow:'M3 12h17m-7-7 7 7-7 7',
  close:'M5 5l14 14M19 5 5 19',level:'M4 20v-4m5 4v-8m5 8V8m5 12V4',
  peak:'m2 20 7-14 4 8 3-5 6 11zM7 10l2 2 2-2',
  clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2',
  route:'M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0h10a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h10m6 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
};
export function mountGuide(root, signal, updating = false) {
  const $ = id => root.querySelector('#'+id);
  for (const el of root.querySelectorAll('i[data-icon]')) {
    el.innerHTML = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[el.dataset.icon]}"/></svg>`;
  }
  let current, heights, returnFocus;
  const saved = new Set(JSON.parse(localStorage.getItem('altura:saved') || '[]'));
  function updateSaved() {
    const active = saved.has(current.id);
    $('count').textContent = saved.size;
    $('save').setAttribute('aria-pressed', String(active));
    $('save').setAttribute('aria-label',active?'Remove saved trail':'Save trail');
    $('save').title = $('save').getAttribute('aria-label');
  }
  $('save').onclick = () => {
    if (saved.has(current.id)) saved.delete(current.id);
    else saved.add(current.id);
    localStorage.setItem('altura:saved',JSON.stringify([...saved]));
    updateSaved();
  };
  const choices = trails.map(trail => {
    const button = document.createElement('button');
    button.className = 'trail-choice';
    button.type = 'button';
    button.dataset.trail = trail.id;
    button.innerHTML = '<img alt="">';
    button.querySelector('img').src = trail.image;
    const labels = [trail.name, trail.distance+' km', trail.duration];
    button.setAttribute('aria-label',labels.join(' · '));
    labels.forEach((text,index)=>{
      const el = document.createElement(index===0?'strong':'span');
      el.textContent = text;
      button.append(el);
    });
    button.onclick = () => { location.hash = trail.id; };
    return button;
  });
  $('trail-picker').replaceChildren(...choices);
  const filters = document.createElement('div');
  filters.className = 'trail-filters';
  filters.setAttribute('role','group');
  $('trail-picker').before(filters);
  const search = document.createElement('div');
  search.className = 'trail-search';
  search.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 4.5 4.5" stroke-linecap="round"/>
    </svg>
    <input type="search" id="trail-query" aria-label="Search trails by name or place" placeholder="Search trails or places" aria-controls="trail-picker">
    <button type="button" aria-label="Clear search">Clear</button>`;
  const result = document.createElement('p');
  result.className = 'trail-result';
  result.setAttribute('role','status');
  $('trail-picker').after(result);
  filters.before(search);
  const searchInput = search.querySelector('input');
  const clearSearch = search.querySelector('button');
  let filtered = trails;
  let levelFilter = 'All';
  function applyFilters() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    filtered = trails.filter(t => (levelFilter==='All'||t.level===levelFilter) && (!query || `${t.name} ${t.place}`.toLocaleLowerCase().includes(query)));
    choices.forEach((button,i)=>button.hidden=!filtered.includes(trails[i]));
    result.textContent = filtered.length ? '' : 'No trails match. Try another name, place or difficulty.';
    $('prev').disabled = $('next').disabled = !filtered.length;
    clearSearch.hidden = !searchInput.value;

  }
  searchInput.addEventListener('input', applyFilters);
  clearSearch.onclick = () => { searchInput.value=''; applyFilters(); searchInput.focus(); };
  function filterBy(value) {
    levelFilter = value;
    for (const button of filters.children) button.setAttribute('aria-pressed',String(button.textContent===value));
    applyFilters();
  }
  filters.setAttribute('aria-label','Filter trails by level');
  for (const value of new Set(['All',...trails.map(t=>t.level)])) {
    const button = document.createElement('button');
    button.type='button';
    button.textContent=value;
    button.onclick=()=>filterBy(value);
    filters.append(button);
  }
  filterBy('All');

  function mark() {
    const pct = Number($('progress').value);
    const x = pct/100 * (heights.length-1);
    const i = Math.floor(x), t = x-i;
    const y = heights[i]*(1-t)+heights[Math.ceil(x)]*t;
    const alt = Math.round(current.path[i]*(1-t)+current.path[Math.ceil(x)]*t);
    $('point').textContent = `${(current.distance*pct/100).toFixed(1)} km · ${alt.toLocaleString('en-US')} m`;
    $('marker').style.left = pct+'%';
    $('marker').style.top = y/64*100+'%';
  }
  $('progress').oninput = mark;
  function render() {
    if (current) window.scrollTo(0,0);
    current = trails.find(t=>t.id===location.hash.slice(1)) || trails[0];
    if (!filtered.includes(current)) {
      searchInput.value = '';
      filterBy('All');
    }
    const step = trails.indexOf(current)+1;
    const scenery = root.querySelector('.scenery');
    scenery.src = current.image;
    if (!updating && !matchMedia('(prefers-reduced-motion: reduce)').matches && scenery.animate) {
      scenery.animate([{opacity:.6, scale:'1.018'}, {opacity:1, scale:'1'}],{duration:430,easing:'ease-out'});
      root.querySelector('.trail-info').animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:260,easing:'ease-out'});
    }
    scenery.alt = current.name + ' in the Italian Dolomites';
    $('title').textContent = current.name;
    $('title').classList.toggle('long',current.name.length>9);
    $('description').textContent = current.description;
    $('place').textContent = current.place.replace(/ · Italy$/, '')+'  /  Italy';
    $('step').textContent = '0'+step;
    choices.forEach(button => button.setAttribute('aria-current', String(button.dataset.trail === current.id)));
    root.querySelector('.steps b').style.width = step*25+'%';
    $('distance').textContent = current.distance+' km';
    $('ascent').textContent = current.ascent+' m';
    for (const key of ['duration','difficulty']) $(key).textContent = key==='duration'?current.duration:current.level;
    const low = Math.min(...current.path);
    heights = current.path.map(h=>60-52*(h-low)/(Math.max(...current.path)-low));
    const path = heights.map((y,i)=>(i?'L':'M')+(300*i/(heights.length-1))+' '+y).join(' ');
    $('line').setAttribute('d',path);
    $('area').setAttribute('d',path+' L300 64 H0Z');
    $('progress').value = '50';
    updateSaved();
    mark();
  }

  function closeSheet() {
    $('backdrop').hidden = true;
    root.querySelector('main').inert = false;
    returnFocus?.focus({preventScroll:true});
  }
  function sheet(title,content) {
    returnFocus = document.activeElement;
    $('heading').textContent=title;
    $('contents').innerHTML=content;
    $('backdrop').hidden=false;
    root.querySelector('main').inert = true;
    $('close').focus({preventScroll:true});
  }
  function list(onlySaved) {
    const entries = trails.filter(trail=>!onlySaved || saved.has(trail.id));
    sheet(onlySaved?'Saved trails':'All trails',entries.map(t=>`
      <a class="trail-link" href="#${t.id}">
        <img alt="" src="${t.image}">
        <span><strong>${t.name}</strong><small>${t.distance} km · ${t.duration} · ${t.level}</small></span>
        <span aria-hidden="true">↗</span>
      </a>`).join('') || '<p>Use the bookmark beside a trail to save it here.</p>');
  }
  $('all').onclick=()=>list(false);
  $('saved').onclick=()=>list(true);
  $('view').onclick=()=>sheet(current.name,`
    <img class="cover" src="${current.image}" alt="">
    <p>${current.description}</p>
    <h3>Trail highlights</h3><ol>${current.highlights.map(label=>'<li>'+label+'</li>').join('')}</ol>
    <small>Illustrative trail data for this demo. Not for navigation.</small>
    <small>Photography by <a href="https://unsplash.com/photos/${current.photo}" target="_blank" rel="noopener noreferrer">${current.credit} / Unsplash</a></small>
  `);
  $('close').onclick = closeSheet;
  $('backdrop').onclick = e => { if(e.target===$('backdrop') || e.target.closest('.trail-link')) closeSheet(); };
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && !$('backdrop').hidden) { e.preventDefault();closeSheet(); }
  },{signal});
  function stepTrail(offset) {
    if (!filtered.length) return;
    const index = filtered.indexOf(current);
    const from = index < 0 && offset < 0 ? 0 : index;
    location.hash = filtered[(from + offset + filtered.length) % filtered.length].id;
  }
  $('prev').onclick = () => stepTrail(-1);
  $('next').onclick = () => stepTrail(1);
  window.addEventListener('hashchange', render,{signal});
  render();
  updating = false;
}
