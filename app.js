'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const people = window.PEOPLE;
const { roots, timeline, businesses, questions } = window.HISTORY;
const plots = window.PLOTS;
const additions = window.ARCHIVE_ADDITIONS;
const verification = window.FAMILY_VERIFICATION;
const workFor = new Map(additions.work.map(item => [item.id, item]));
const personCases = {binod:'395',sushil:'415',ghanshyam:'440',bimal:'455'};
const nakshaSource = 'Bihar BhuNaksha · Official parcel viewer';
const sheetSource = 'Naapi · Alamnagar 72/1 map and RS sheet index';
const mapURL = query => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
const coordinates = point => point.lat+', '+point.lon;
const peopleById = new Map(people.map(person => [person.id, person]));
const statusText = { record: 'Record', supported: 'Supported', family: 'Family account', open: 'Open' };
const icons = {
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.3 4.3"/>',
  arrow: '<path d="M4.5 12h14m-5-5 5 5-5 5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M13 5h6v6m0-6-9 9M9 5H5v14h14v-4"/>',
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const fieldMatch = (query, ...fields) => {
  const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase();
  return normalize(query).trim().split(/\s+/).every(term => normalize(fields.join(' ')).includes(term));
};
const initials = name => name.split(/\s+/).slice(0,2).map(part => part[0]).join('');
const badge = status => '<span class="badge '+status+'">'+statusText[status]+'</span>';
const empty = text => '<p class="empty">'+escape(text)+'</p>';
const ext = (url, label, className = '') => '<a class="'+className+'" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';

function sourceType(url) {
  if (/bhunaksha|naapi|openstreetmap|mapsofindia/.test(url)) return 'Maps and survey sheets';
  if (/linkedin|blogs\.oracle|xiss|manchester/.test(url)) return 'Professional and education';
  if (/\.bihar\.gov\.in|biharbhumi|bihar\.nic\.in|egazette\.gov|devasthan/.test(url) && !/ceo/.test(url)) return 'Government records';
  if (/eci\.gov|ceobihar|ceoelection|ulbharyana|voterslist/.test(url)) return 'Electoral records';
  if (/familysearch|censusindia|archive\.org|tourism|gazetteer|cdlib|pinddaan/.test(url)) return 'History and genealogy';
  if (/madhepuraabtak|livehindustan|avenuemail|rnnews|sharpbharat|biharinfratales/.test(url)) return 'Press and notices';
  return 'Business and other sources';
}
function sourceTitle(url, labels) {
  const label = labels[0];
  if (/^\d+\/\d+$/.test(label)) return 'Bihar Register II · '+label;
  if (/^13[89]$|^14[01]$/.test(label)) return 'Chapoli 2002 electoral roll · Part '+label;
  const titles = {
    'company listing': 'Ridhisidhi Agri Power · Corporate directory',
    'Business index': 'Alamnagar · Trade directory',
    'public LinkedIn listing': 'Ghanshyam Kumar Harnathka · LinkedIn',
    'seed company listing': 'VNR Seeds · Harnathka Marketing listing',
    'a second directory': 'Jay Ambey Agency · Dealer listing',
    'BikeJi': 'Hero dealers in Madhepura · BikeJi',
    'SP list': 'Madhepura district · Superintendent of Police list',
    'District history': 'Madhepura district · Official history',
  };
  return titles[label] || label;
}
const sourceRegistry = new Map();
for (const group of [window.SOURCES, additions.sources, verification.sources]) {
  for (const [url, labels] of Object.entries(group)) {
    sourceRegistry.set(url, [...new Set([...(sourceRegistry.get(url)||[]), ...labels])]);
  }
}
const sourceItems = [...sourceRegistry].map(([url, labels]) => ({
  url, labels, title: sourceTitle(url, labels), type: sourceType(url), host: new URL(url).hostname
}));
const linkByLabel = new Map();
for (const source of sourceItems) {
  for (const label of source.labels) {
    if (!linkByLabel.has(label)) linkByLabel.set(label, source);
  }
}
function refs(labels, collapse = false) {
  const links = [...new Set((labels || []).map(label => linkByLabel.get(label)).filter(Boolean))];
  if (!links.length) return '';
  const markup = '<div class="refs">'+links.map(({url,title}) => ext(url, title+' ↗', 'ref')).join('')+'</div>';
  return collapse && links.length > 3 ? '<details class="legend"><summary>'+links.length+' sources</summary>'+markup+'</details>' : markup;
}
$$('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });

let branch = 'prem';
let selected = peopleById.get('gokul') || people[0];
const personFinder = $('#people-search');
const tree = $('#tree-list');
const profile = $('#profile');
const mobile = matchMedia('(max-width: 660px)');
const profileDialog = $('#profile-dialog');
const partnerOf = person => people.find(entry => entry.id === person.spouse || entry.spouse === person.id);
const childrenOf = person => people.filter(entry => entry.parent === person.id);
const personLink = person => '<button class="person-link" type="button" data-person="'+escape(person.id)+'">'+escape(person.name)+'</button>';
function line(person, nested = '') {
  return '<li><button class="person-button" type="button" data-person="'+escape(person.id)+'" aria-pressed="'+(selected.id === person.id)+'"><span class="seal" aria-hidden="true">'+escape(initials(person.name))+'</span><span><strong>'+escape(person.name)+'</strong><small>'+escape(person.role)+'</small></span>'+badge(person.status)+'</button>'+nested+'</li>';
}
function personMatches(query, person) {
  const job = workFor.get(person.id);
  return fieldMatch(query, person.name, person.aliases, person.role, job?.title, job?.body, ...(verification.roll[person.id] || []));
}
function renderTree() {
  const query = personFinder.value.trim();
  const visible = people.filter(person => query ? personMatches(query, person) : person.branch === branch);
  const ids = new Set(visible.map(person => person.id));
  const rendered = new Set();
  function nest(person) {
    rendered.add(person.id);
    const related = visible.filter(candidate => !rendered.has(candidate.id) &&
      (candidate.parent === person.id || !candidate.parent && candidate.id === partnerOf(person)?.id));
    return line(person, related.length ? '<ul>'+related.map(nest).join('')+'</ul>' : '');
  }
  const roots = visible.filter(person => !ids.has(person.parent) && !(person.spouse && ids.has(person.spouse)));
  tree.innerHTML = visible.length ? '<ul class="lineage">'+(query ? visible.map(person => line(person)).join('') :
    roots.map(person => rendered.has(person.id) ? '' : nest(person)).join('')+
    visible.filter(person => !rendered.has(person.id)).map(person => nest(person)).join(''))+'</ul>' :
    empty('No matching names. Try a shorter spelling or another name.');
  $('#people-count').textContent = (query ? visible.length+' matches' : people.length+' profiles');
  $$('#branches button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.branch === branch && !query)));
}
function renderProfile(person) {
  const parent = peopleById.get(person.parent);
  const partner = partnerOf(person);
  const children = childrenOf(person);
  const rows = [
    ['Dates', escape(person.date || 'Birth date and age unknown')],
    ['Also recorded as', escape(person.aliases)],
    [person.id === 'sushil' ? 'Recorded father' : 'Parent on tree', parent && personLink(parent)],
    ['Spouse', partner && personLink(partner)],
    ['Children', children.length ? 'See names and ages below' : '']
  ].filter(([,value]) => value);
  return '<div class="profile-heading"><span class="seal" aria-hidden="true">'+escape(initials(person.name))+'</span><div><h3>'+escape(person.name)+'</h3><p class="profile-kicker">'+escape(person.role)+'</p></div></div>'+
    badge(person.status)+'<p class="profile-story">'+escape(person.notes)+'</p>'+
    '<dl class="profile-rows">'+rows.map(([title,value]) => '<div><dt>'+title+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>'+
    '<h4>Sources &amp; records</h4>'+(refs(person.refs) || '<p class="small muted">Family account recorded in this archive.</p>')+
    (children.length ? '<h4>Children in this branch</h4><ul class="child-evidence">'+children.map(child => '<li>'+personLink(child)+' <small>'+escape(child.date || 'Age unknown')+'</small></li>').join('')+'</ul><p class="pc-note">Parentage follows the source or the family account on each profile. Maternal links are shown only where specifically supplied.</p>' : '')+
    '<p class="small"><a class="ref" data-review-person="'+escape(person.id)+'" href="#evidence">Read the evidence for this person '+icon('arrow')+'</a></p>'+
    profileAdditions(person);
}
function profileAdditions(person) {
  const work = workFor.get(person.id);
  const entry = additions.historical.find(item => item.ids.includes(person.id));
  const caseNumber = personCases[person.id];
  const places = additions.places.filter(place => place.people.includes(person.id));
  const jobs = work ? '<p><strong>'+escape(work.title)+'</strong> '+badge(work.status)+'</p><p>'+escape(work.body)+'</p>'+refs(work.refs,true) : '<p>No family-linked public work record was established for this profile.</p>';
  const land = caseNumber ? '<p>Partition case '+caseNumber+' · '+plots.filter(plot=>plot.case_number===caseNumber).length+' schedule entries.</p><a class="button button-border" data-open-land="'+caseNumber+'" href="#parcel-map">Show this person’s land</a>' :
    entry ? '<p>'+escape(entry.body)+'</p>'+refs(entry.refs)+'<a class="ref" href="#draft-accounts" data-close-profile>Compare earlier land records</a>' :
    ['bimal','nitu'].includes(person.id) ? '<a class="ref" href="#regional-records" data-close-profile>Patna holding-tax lead</a>' :
    '<p>No land entry in this person’s own name was linked in the records reviewed.</p>';
  const placeLinks = places.map(place => ext(mapURL(place.lat == null ? place.query : coordinates(place)), place.name+' ↗','ref')).join(' ');
  return '<div class="profile-additions"><h4>Work &amp; business</h4>'+jobs+('<h4>Land</h4>'+land)+(person.id==='bimal'?'<p><a class="ref" href="#regional-records" data-close-profile>Patna holding-tax lead</a></p>':'')+
    (placeLinks ? '<h4>Places</h4><div class="refs">'+placeLinks+'</div>' : '')+'</div>';
}
function selectPerson(id, { open = false, resetSearch = false } = {}) {
  const person = peopleById.get(id);
  if (!person) return;
  selected = person;
  branch = person.branch;
  if (resetSearch) personFinder.value = '';
  const previousTop = tree.scrollTop;
  renderTree();
  tree.scrollTop = previousTop;
  const markup = renderProfile(person);
  profile.innerHTML = markup;
  if (resetSearch) {
    const row = $('.person-button[aria-pressed="true"]', tree);
    if (row) {
      const bounds = row.getBoundingClientRect();
      const viewport = tree.getBoundingClientRect();
      if (bounds.bottom > viewport.bottom || bounds.top < viewport.top)
        tree.scrollTop += bounds.top - viewport.top - 12;
    }
  }
  if (open && mobile.matches) {
    $('#mobile-profile').innerHTML = markup;
    if (!profileDialog.open) profileDialog.showModal();
  }
}
$('#branches').addEventListener('click', event => {
  const button = event.target.closest('[data-branch]');
  if (!button) return;
  const first = { prem: 'gokul', tara: 'tara', lakhi: 'lakhi' }[button.dataset.branch];
  selectPerson(first, { resetSearch: true });
  tree.scrollTop = 0;
});
personFinder.addEventListener('input', renderTree);
document.addEventListener('click', event => {
  const button = event.target.closest('[data-person]');
  if (!button) return;
  const keep = button.closest('#tree-list');
  selectPerson(button.dataset.person, { open: true, resetSearch: !keep });
  if (keep && !mobile.matches) {
    $('.person-button[aria-pressed="true"]', tree)?.focus({preventScroll:true});
  }
});
profileDialog.addEventListener('close', () => {
  $('.person-button[aria-pressed="true"]', tree)?.focus({preventScroll:true});
});
mobile.addEventListener('change', () => { if (!mobile.matches && profileDialog.open) profileDialog.close(); });
selectPerson(selected.id);

function articles(list) {
  return list.map(item => '<article><h3>'+escape(item.title)+'</h3><p>'+escape(item.body)+'</p>'+refs(item.refs,true)+'</article>').join('');
}
$('#timeline-list').innerHTML = timeline.map(event => '<li><span class="timestamp">'+escape(event.when)+'</span><h3>'+escape(event.title)+'</h3><p>'+escape(event.body)+'</p>'+refs(event.refs,true)+'</li>').join('');
$('#roots').innerHTML = articles(roots);
$('#question-list').innerHTML = articles([
  ...questions,
  {title:'Was there an ancestor named Harnath?',body:'The family raised Harnath as a possible distant ancestor. The voter index uses हरनाथ as a shortened surname for known Harnathka relatives. A named entry and an unbroken chain of relationships would be needed to determine whether Harnath was a person in this line.',refs:['ECI historical roll','Pandit Rajendra Sharma, volume 20, labeled 1984']}
]);
$('#business-list').innerHTML = businesses.map((business, index) => '<article id="business-'+index+'"><div><span class="timestamp">'+escape(business.place)+'</span><h3>'+escape(business.name)+'</h3></div><div><p>'+escape(business.body)+'</p>'+refs(business.refs,true)+'</div></article>').join('');

const applicants = [
  ['395','Binod Kumar Agrawal','53/96'], ['415','Sushil Kumar Harnathka','54/38'],
  ['440','Ghanshyam Harnathka','54/79'], ['455','Bimal Kumar Harnathka','54/80']
];
const area = plot => Number(plot.acres)*100+Number(plot.decimals);
const applicantOptions = applicants.map(([number,name]) => '<option value="'+number+'">'+escape(name)+'</option>').join('');
const registrarRefs = Object.fromEntries(applicants.map(([number,,ref])=>[number,ref]));
$('#land-summary').innerHTML = applicants.map(([caseNumber, name, ref]) => {
  const data = plots.filter(plot => plot.case_number === caseNumber);
  const acres = Number((data.reduce((total,plot) => total + area(plot), 0)/100).toFixed(5));
  return '<article'+(['395','415'].includes(caseNumber)?' class="highlight-land"':'')+'><h3>'+escape(name)+'</h3><strong>'+acres+' acres</strong><p class="small muted">Case '+caseNumber+' · '+data.length+' schedule entries</p>'+refs([ref])+
    '<a class="ref" href="#parcel-map" data-open-land="'+caseNumber+'">See plots '+icon('arrow')+'</a></article>';
}).join('');
$('#plot-person').insertAdjacentHTML('beforeend', applicantOptions);
function renderPlots() {
  const person = $('#plot-person').value, query = $('#plot-query').value;
  const visible = plots.filter(plot => (!person || person === plot.case_number) && fieldMatch(query,plot.khata,plot.khesra));
  $('#plot-count').textContent = visible.length+' of '+plots.length+' entries';
  const cells = ['applicant','case_number','khata','khesra','acres','decimals'];
  $('#plots').innerHTML = visible.length ? '<table class="plot-table"><caption class="sr-only">2023 Alamnagar partition schedule</caption><thead><tr>'+
    ['Applicant','Case','Khata','Plot','Acres','Decimals','Survey'].map(label => '<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+
    visible.map(plot => '<tr>'+cells.map(cell => '<td>'+escape(plot[cell])+'</td>').join('')+
    '<td><a class="ref" href="#parcel-map" data-open-land="'+plot.case_number+'" data-plot="'+escape(plot.khesra)+'">RS '+escape(additions.sheets[plot.khesra] || '–')+' '+icon('arrow')+'</a></td></tr>').join('')+'</tbody></table>' : empty('No plot entries match these filters.');
}
$('#plot-person').addEventListener('change', renderPlots);
$('#plot-query').addEventListener('input', renderPlots);
renderPlots();
$('#land-notes').innerHTML = articles([
  {title:'Ghanshyam’s overlapping entries',body:'Plot 6593, khata 1928, appears on two earlier pages with areas of 2 acres 12 decimals and zero. The larger amount appears again in case 440 and is included in the 4.8225 acres. Two other earlier plots appear on page 31/2808.',refs:['9/4493','9/2792','31/2808','54/79']},
  {title:'Prem Chand, Tara Chand and Gokul',body:'Prem and Tara have joint and separate historical entries. Their father Gokul is named. No matching holding in Gokul’s own name surfaced in the Alamnagar index search. Limited Madhepura and Naugachia searches yielded no confirmed parcel there.',refs:['5/7457','5/7458','4/5941','Bihar mutation status']}
]);

const sourceTypes = [...new Set(sourceItems.map(source => source.type))].sort();
$('#source-type').insertAdjacentHTML('beforeend', sourceTypes.map(type => '<option>'+escape(type)+'</option>').join(''));
function sourceMatch(query, source) {
  return fieldMatch(query, source.title, source.host, source.type, source.url, ...source.labels);
}
function renderSources() {
  const type = $('#source-type').value, query = $('#source-query').value;
  const visible = sourceItems.filter(source => (!type || source.type === type) && sourceMatch(query, source));
  $('#source-count').textContent = visible.length+' of '+sourceItems.length+' sources';
  $('#source-list').innerHTML = visible.length ? visible.map(source =>
    '<li><a href="'+escape(source.url)+'" target="_blank" rel="noopener noreferrer"><span>'+escape(source.title)+'<small>'+escape(source.type+' · '+source.host)+'</small></span>'+icon('external')+'</a></li>').join('') :
    '<li>'+empty('No matching sources.')+'</li>';
}
$('#source-type').addEventListener('change',renderSources);
$('#source-query').addEventListener('input',renderSources);
renderSources();

const titles = Object.keys(window.NOTES);
const noteFiles = {'Harnathka-family-tree.md':0,'Older-family-records.md':1,'Family-land-records.md':2};
function inline(text) {
  const tokens = /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let result = '', cursor = 0;
  for (const match of text.matchAll(tokens)) {
    result += escape(text.slice(cursor,match.index));
    const [token,label,url,bold,code] = match;
    if (url) {
      if (/^https?:\/\//.test(url)) result += ext(url,label);
      else if (Object.hasOwn(noteFiles,url)) result += '<a href="#note-'+noteFiles[url]+'" data-note="'+noteFiles[url]+'">'+escape(label)+'</a>';
      else if (url === 'Alamnagar-partition-plots.csv') result += '<a href="assets/partition-plots.csv" download>'+escape(label)+'</a>';
      else result += escape(label);
    } else result += bold ? '<strong>'+escape(bold)+'</strong>' : '<code>'+escape(code)+'</code>';
    cursor = match.index + token.length;
  }
  return result+escape(text.slice(cursor));
}
function markdown(text) {
  const lines = text.split('\n');
  let output = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || /^# /.test(line)) continue;
    if (line.startsWith('```')) {
      const code = [];
      while (++i < lines.length && !lines[i].startsWith('```')) code.push(lines[i]);
      output += '<pre>'+escape(code.join('\n'))+'</pre>';
    } else if (line.startsWith('|') && /^\|\s*-/.test(lines[i+1] || '')) {
      const tableRow = (row,tag) => '<tr>'+row.split('|').slice(1,-1).map(cell => '<'+tag+'>'+inline(cell.trim())+'</'+tag+'>').join('')+'</tr>';
      output += '<div class="table-scroll" tabindex="0"><table><thead>'+tableRow(line,'th')+'</thead><tbody>';
      i += 2;
      for (; lines[i]?.startsWith('|'); i++) output += tableRow(lines[i],'td');
      i--;
      output += '</tbody></table></div>';
    } else if (line.startsWith('- ')) {
      output += '<ul>';
      do { output += '<li>'+inline(lines[i].slice(2))+'</li>'; i++; } while (lines[i]?.startsWith('- '));
      output += '</ul>';
      i--;
    } else if (line.startsWith('## ')) {
      output += '<h3>'+inline(line.slice(3))+'</h3>';
    } else if (line.startsWith('### ')) {
      output += '<h4>'+inline(line.slice(4))+'</h4>';
    } else output += '<p>'+inline(line)+'</p>';
  }
  return output;
}
$('#research-notes').innerHTML = titles.map((title,index) => '<details class="disclosure" id="note-'+index+'"><summary>'+escape(title)+icon('chevron')+'</summary><div class="markdown">'+markdown(window.NOTES[title])+'</div></details>').join('');
$('#research-notes').addEventListener('click', event => {
  const link = event.target.closest('[data-note]');
  if (link) $('#note-'+link.dataset.note).open = true;
});

const searchDialog = $('#search-dialog'), archiveQuery = $('#archive-query');
function archiveSearch() {
  const query = archiveQuery.value.trim();
  if (!query) {
    $('#archive-results').innerHTML = empty('Try Gokul, Harnathka Marketing or a register page like 7/7105.');
    return;
  }
  const result = (name,kind,attributes) => '<a class="result" '+attributes+'><span>'+escape(name)+'</span><span>'+kind+'</span></a>';
  const matchedPeople = people.filter(person => personMatches(query,person));
  const matchedBusinesses = businesses.map((business,index) => ({...business,index})).filter(business => fieldMatch(query,business.name,business.place,business.body));
  const matchedSources = sourceItems.filter(source => sourceMatch(query,source));
  const results = [
    ...matchedPeople.map(person => result(person.name,'Family member','href="#family-tree" data-search-person="'+escape(person.id)+'"')),
    ...matchedBusinesses.map(business => result(business.name,'Business','href="#business-'+business.index+'"')),
    ...matchedSources.map(source => result(source.title,'Source ↗','href="'+escape(source.url)+'" target="_blank" rel="noopener noreferrer"'))
  ];
  $('#archive-results').innerHTML = results.join('') || empty('No matching people, businesses or sources.');
}
function openSearch() { archiveSearch(); searchDialog.showModal(); archiveQuery.focus(); }
$('#search-open').addEventListener('click', openSearch);
archiveQuery.addEventListener('input', archiveSearch);
$('#archive-results').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  searchDialog.close();
  if (link.dataset.searchPerson) {
    selectPerson(link.dataset.searchPerson,{open:true,resetSearch:true});
    $('.person-button[aria-pressed="true"]',tree)?.scrollIntoView({block:'nearest'});
  }
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey &&
      !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName) &&
      !searchDialog.open && !profileDialog.open) {
    event.preventDefault();
    openSearch();
  }
});
const nav = $$('nav a');
const sectionPositions = nav.map(link => $(link.getAttribute('href')));
function activeSection() {
  const offset = $('.header').offsetHeight + 35;
  let current = 0;
  sectionPositions.forEach((section,index) => { if (section.getBoundingClientRect().top <= offset) current = index; });
  nav.forEach((link,index) => {
    if (index === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',activeSection,{passive:true});
activeSection();

function renderWork() {
  const query = $('#work-query').value;
  const kind = $('#work-status').value;
  const visible = additions.work.filter(job => {
    const person = peopleById.get(job.id);
    return (kind === '' || (kind === 'open' ? job.status === 'open' : job.status !== 'open')) &&
      fieldMatch(query, person.name, person.aliases, job.title, job.body);
  });
  $('#work-count').textContent = visible.length+' of '+additions.work.length+' findings';
  $('#work-list').innerHTML = visible.length ? visible.map(job => '<article><div><h3><a href="#family-tree" data-profile-link="'+job.id+'">'+escape(peopleById.get(job.id).name)+'</a></h3>'+
    badge(job.status)+'</div><div><p class="work-title">'+escape(job.title)+'</p><p>'+escape(job.body)+'</p>'+refs(job.refs,true)+'</div></article>').join('') :
    empty('No work findings match this search.');
}
$('#work-query').addEventListener('input', renderWork);
$('#work-status').addEventListener('change', renderWork);
renderWork();

$('#place-list').innerHTML = additions.places.map(place => {
  const query = place.lat == null ? place.query : coordinates(place);
  return '<article><div><span class="timestamp">'+escape(place.precision)+'</span><h3>'+escape(place.name)+'</h3><p>'+escape(place.label)+'</p></div><div><p>'+
    escape(place.body)+'</p><div class="refs">'+ext(mapURL(query),'Open map ↗','ref')+'</div>'+refs(place.refs,true)+'</div></article>';
}).join('');

$('#historical-places').innerHTML = additions.historical.map(entry =>
  '<article><h3>'+escape(entry.title)+'</h3><p><strong>'+escape(entry.plots)+'</strong></p><p>'+escape(entry.body)+'</p>'+refs(entry.refs)+'</article>'
).join('');

const mapApplicant = $('#map-applicant'), mapSheet = $('#map-sheet'), mapPlot = $('#map-plot');
mapApplicant.insertAdjacentHTML('beforeend',applicantOptions);
const mapEntries = () => plots.filter(plot => !mapApplicant.value || plot.case_number === mapApplicant.value);
const sortedKhesras = rows => [...new Set(rows.map(row => row.khesra))].sort((a,b) => parseInt(a,10)-parseInt(b,10));

function updateMapChoices(preferred) {
  const entries = mapEntries();
  const sheets = [...new Set(entries.map(entry => additions.sheets[entry.khesra]).filter(Boolean))].sort((a,b)=>a-b);
  const lastSheet = mapSheet.value;
  mapSheet.innerHTML = '<option value="">All matching sheets</option>'+sheets.map(sheet=>'<option value="'+sheet+'">RS '+String(sheet).padStart(2,'0')+'</option>').join('');
  if (sheets.includes(Number(lastSheet))) mapSheet.value = lastSheet;
  const khesras = sortedKhesras(entries.filter(plot=>!mapSheet.value || String(additions.sheets[plot.khesra])===mapSheet.value));
  mapPlot.innerHTML = khesras.map(khesra => '<option value="'+escape(khesra)+'">'+escape(khesra)+'</option>').join('');
  mapPlot.value = khesras.includes(preferred) ? preferred : khesras[0] || '';
  renderParcel();
}

function surveyDiagram(point) {
  const village = additions.village;
  // Approximate local equirectangular projection. East is right, north is up.
  const km = 111.2;
  const east = (point.lon - village.lon)*km*Math.cos(village.lat*Math.PI/180);
  const south = (village.lat - point.lat)*km;
  const x = 145+east*82, y = 43+south*82;
  return '<div class="map-graphic"><svg viewBox="0 0 440 242" role="img" aria-label="Relative position of Alamnagar village centre and plot 6593, approximately 1.7 kilometres south">'+
    '<path d="M145 43 L'+x+' '+y+'" fill="none" stroke="#9a683e" stroke-width="1.4" stroke-dasharray="4 5"/>'+
    '<circle cx="145" cy="43" r="5" fill="#294b36" stroke="#fffaf0" stroke-width="2"/>'+
    '<text x="158" y="42" font-size="13" fill="#294b36" font-family="system-ui">Alamnagar village centre</text>'+
    '<circle cx="'+x+'" cy="'+y+'" r="6.5" fill="#a34423" stroke="#fffaf0" stroke-width="2"/>'+
    '<text x="'+(x+12)+'" y="'+(y-4)+'" font-size="14" font-weight="700" fill="#7f361c" font-family="system-ui">Plot 6593</text>'+
    '<text x="'+(x+12)+'" y="'+(y+15)+'" font-size="11" fill="#596054" font-family="system-ui">Approximate survey point</text>'+
    '<path d="M395 54v-22l-4 8m4-8 4 8M28 218h82m-82-3v6m82-6v6" stroke="#294b36" fill="none" stroke-width="1.4"/>'+
    '<text x="391" y="26" font-size="11" fill="#294b36" font-family="system-ui">N</text><text x="54" y="232" font-size="10" fill="#294b36" font-family="system-ui">1 km</text></svg></div>';
}

function renderParcel() {
  const khesra = mapPlot.value, sheet = additions.sheets[khesra], point = additions.plotPoints[khesra];
  const entries = mapEntries().filter(plot=>plot.khesra === khesra);
  const text = entries.map(plot => '<li><strong>'+escape(plot.applicant)+'</strong><span>'+escape(Number((area(plot)/100).toFixed(6)))+' acres</span><small>Case '+escape(plot.case_number)+' · Khata '+escape(plot.khata)+'</small></li>').join('');
  $('#map-detail').innerHTML = '<p class="parcel-number">Khesra '+escape(khesra)+'</p><p class="small muted">RS sheet '+escape(String(sheet || '–').padStart(2,'0'))+' · '+entries.length+' schedule '+(entries.length===1?'entry':'entries')+'</p>'+
    '<ul class="plot-breakdown">'+text+'</ul>'+refs(entries.map(plot=>registrarRefs[plot.case_number]),true);
  const baseLinks = refs([nakshaSource,sheetSource]);
  $('#plot-map-panel').innerHTML = point ?
    surveyDiagram(point)+'<div class="map-caption"><strong>Approximate point · '+escape(coordinates(point))+'</strong>'+
    ext(mapURL(coordinates(point)), 'Open this plot point in Maps ↗','ref')+
    '<div class="outline-preview"><svg viewBox="0 0 130 65" role="img" aria-label="Simplified outline of the full survey plot 6593"><path d="M9 45 L17 11 L102 23 L100 42 L122 46 L120 59 Z" fill="#e8c8a8" stroke="#a34423" stroke-width="1.6"/><text x="52" y="39" font-family="system-ui" font-size="13" fill="#6c331c">6593</text></svg><span>Simplified whole-plot outline · RS 05</span></div>'+
    '<p>Naapi’s whole-plot estimate is 400.16 decimals. Case 440 lists Ghanshyam’s 212 decimals within the plot. The share’s physical boundary remains unlocated.</p>'+baseLinks+'</div>' :
    '<div class="sheet-empty"><span class="timestamp">Survey sheet identified</span><h4>RS sheet '+escape(String(sheet || '–').padStart(2,'0'))+'</h4>'+
    '<p>The sheet index locates '+(khesra.includes('/')?'both labels 4458 and 7732 on sheet 04. The original parcel schedule could clarify the combined entry.':'khesra '+escape(khesra)+'. A plot-level GPS coordinate remains unavailable for this entry.')+'</p>'+
    baseLinks+'<div class="refs">'+ext(mapURL(coordinates(additions.village)), 'Open Alamnagar village centre ↗','ref')+'</div></div>';
}
mapApplicant.addEventListener('change',()=>updateMapChoices(mapPlot.value));
mapSheet.addEventListener('change',()=>updateMapChoices(mapPlot.value));
mapPlot.addEventListener('change',renderParcel);
updateMapChoices('6593');

document.addEventListener('click',event=>{
  const landLink=event.target.closest('[data-open-land]');
  const profileLink=event.target.closest('[data-profile-link]');
  if (event.target.closest('[data-close-profile]') && profileDialog.open) profileDialog.close();
  if (landLink) {
    if (profileDialog.open) profileDialog.close();
    mapApplicant.value=landLink.dataset.openLand;
    mapSheet.value='';
    updateMapChoices(landLink.dataset.plot || (mapApplicant.value==='440'?'6593':''));
  }
  if (profileLink) selectPerson(profileLink.dataset.profileLink,{open:true,resetSearch:true});
});

const evidenceQuery = $('#evidence-query'), evidenceFilter = $('#evidence-filter');
function rollLocator(row) {
  return '2003 Alamnagar roll · Part '+row[0]+', PDF p. '+row[1];
}
function evidenceLabel(person) {
  if (verification.conflicts.includes(person.id) || person.status === 'open') return badge('open');
  return badge(person.status);
}
function evidenceBody(person) {
  const row = verification.roll[person.id];
  const claims = verification.claims[person.id] || [];
  const parent = peopleById.get(person.parent);
  const partner = partnerOf(person);
  const record = row ? '<div class="record-data"><strong>'+escape(rollLocator(row))+' · serial '+row[2]+'</strong>'+
    '<dl><dt>Name as read</dt><dd lang="hi">'+escape(row[3])+'</dd><dt>Relative on that row</dt><dd>'+escape(row[6])+ ' · <span lang="hi">'+escape(row[5])+'</span></dd>'+
    '<dt>Age in that record</dt><dd>'+row[4]+' in 2003'+(person.id==='minu'?' · disputed entry':'')+'</dd></dl>'+refs([rollLocator(row)])+'</div>' : '';
  return '<div class="evidence-content">'+record+
    '<p><strong>Dates and ages</strong> · '+escape(person.date || 'No reliable age or exact date established.')+'</p>'+
    (parent||partner?'<p class="evidence-meta"><strong>Family tree link</strong> · '+[parent&&('Parent '+parent.name),partner&&('Spouse '+partner.name)].filter(Boolean).map(escape).join(' · ')+'</p>':'')+
    (person.aliases?'<p class="evidence-meta"><strong>Other spellings and names</strong> · '+escape(person.aliases)+'</p>':'')+
    '<p class="profile-story">'+escape(person.notes)+'</p>'+
    claims.map(([heading,body,labels])=>'<div class="evidence-claim"><h4>'+escape(heading)+'</h4><p>'+escape(body)+'</p>'+refs(labels)+'</div>').join('')+
    (person.refs.length?'<div class="evidence-claim"><h4>Other sources on this profile</h4>'+refs(person.refs)+'</div>':'<p class="small muted">Source for this profile is the family account.</p>')+
    '<p class="small"><a href="#family-tree" class="ref" data-profile-link="'+escape(person.id)+'">Open profile and children '+icon('arrow')+'</a></p></div>';
}
function renderEvidence(activeId) {
  const query = evidenceQuery.value, filter = evidenceFilter.value;
  const visible = people.filter(person=>{
    const row = verification.roll[person.id];
    const isConflict = verification.conflicts.includes(person.id) || person.status==='open';
    return (filter==='' || filter==='roll'&&row || filter==='conflict'&&isConflict ||
      filter==='family'&&!row&&person.refs.length===0) &&
      (personMatches(query,person) || row&&fieldMatch(query,row[0]+'/'+row[2],rollLocator(row)));
  });
  $('#evidence-count').textContent = visible.length+' of '+people.length+' relatives';
  $('#evidence-list').innerHTML = visible.length ? visible.map(person=>{
    const row = verification.roll[person.id];
    return '<details id="evidence-'+escape(person.id)+'" class="evidence-entry"'+(activeId===person.id?' open':'')+'>'+
      '<summary><span><strong>'+escape(person.name)+'</strong><small>'+escape(row?'Part '+row[0]+' · serial '+row[2]+' · '+row[4]+' in the 2003 record':person.date||person.role)+'</small></span>'+
      evidenceLabel(person)+icon('chevron')+'</summary>'+evidenceBody(person)+'</details>';
  }).join('') : empty('No relatives match that query and filter.');
}
evidenceQuery.addEventListener('input',()=>renderEvidence());
evidenceFilter.addEventListener('change',()=>renderEvidence());
renderEvidence();
document.addEventListener('click',event=>{
  const link = event.target.closest('[data-review-person]');
  if (!link) return;
  event.preventDefault();
  if (profileDialog.open) profileDialog.close();
  evidenceQuery.value = peopleById.get(link.dataset.reviewPerson).name;
  evidenceFilter.value = '';
  renderEvidence(link.dataset.reviewPerson);
  location.hash = 'evidence';
  $('.evidence-entry[open] summary')?.focus({preventScroll:true});
});
$('#draft-land-list').innerHTML = verification.draftLand.map((account,index)=>
  '<details class="evidence-entry"'+(index===0?' open':'')+'>'+
  '<summary><span><strong>Khata '+escape(account.account)+'</strong><small>'+escape(account.holders)+'</small></span><span class="badge family">Draft</span>'+icon('chevron')+'</summary>'+
  '<div class="evidence-content"><div class="record-data"><strong>'+escape(account.area)+'</strong><p>Father field · '+escape(account.father)+'</p><p>Plots · '+escape(account.plots)+'</p></div><p>'+escape(account.note)+'</p>'+
  refs(['Bihar draft khatiyan search','Bihar khatiyan search guide'])+'</div></details>'
).join('');
$('#regional-land').innerHTML = articles(verification.regions);
$('#civil-records').innerHTML = articles(verification.civil);
$('#featured-businesses').innerHTML = [
  {title:'Binod Kumar Agarwal',body:'Mahabir Traders is listed for agricultural supplies in Alamnagar. The 2017 date is an indexed tax-registration date. His 2013 directorship at Ridhisidhi Agri Power is historical.',refs:['Shriram Farm Solutions','Business index','Ridhisidhi Agri Power · Directory status']},
  {title:'Sushil Kumar Harnathka',body:'Jay Ambay Agency and Balaji Distributor are separate Alamnagar listings. Hero dealer directories name Jay Ambey Agency. The public profile gives a Hero affiliation. No matching outlet for either business was found in the other towns searched.',refs:['Business index','Autocar India · Jay Ambey Agency listing','Sushil Kumar Harnathka · LinkedIn']},
].map(item=>'<article><h3>'+escape(item.title)+'</h3><p>'+escape(item.body)+'</p>'+refs(item.refs)+'</article>').join('');
