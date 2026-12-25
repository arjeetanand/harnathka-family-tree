'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const people = window.PEOPLE;
const { roots, timeline, businesses, questions } = window.HISTORY;
const plots = window.PLOTS;
const additions = window.ARCHIVE_ADDITIONS;
const verification = window.FAMILY_VERIFICATION;
const hindi = window.ARCHIVE_HINDI || {};
const narration = window.ARCHIVE_NARRATION || {};
const peopleById = new Map(people.map(person => [person.id, person]));
const workFor = new Map(additions.work.map(item => [item.id, item]));
const personCases = { binod: '395', sushil: '415', ghanshyam: '440', bimal: '455' };

let language = 'en';
try { language = localStorage.getItem('archive-language') === 'hi' ? 'hi' : 'en'; } catch {}
const t = (english, translation) => language === 'hi' && translation ? translation : english;
const localize = (original, translation) => language === 'hi' && translation ? {...original, ...translation} : original;
const displayedPerson = person => localize(person, hindi.people?.[person.id]);
const named = person => displayedPerson(person).name;
const mapURL = query => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
const coordinates = point => point.lat+', '+point.lon;
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));
const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase()
  .replace(/[०-९]/g, digit => String(digit.charCodeAt(0) - 0x966))
  .replace(/[़॰]/g, '');
function fieldMatch(query, ...fields) {
  const text = normalize(fields.join(' '));
  return normalize(query).trim().split(/\s+/).every(term => text.includes(term));
}
function savedCopy(url) {
  const [base, page] = url.split('#');
  const path = window.localPapers[base] || window.localArchives[base];
  return path && path + (page ? '#'+page : '');
}
function ext(url, label, className = '', suffix = '') {
  const local = savedCopy(url);
  const copy = local ? '<a class="'+className+'" href="'+escape(local)+'" target="_blank" rel="noopener">'+escape(label)+' · '+t('Saved copy','सहेजी कॉपी')+'</a> ' : '';
  return (local ? '<span class="copy-pair">' : '')+copy+'<a class="'+(local ? 'original' : className)+'" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+escape(local ? t('Original','मूल स्रोत')+' · '+label : label)+'">'+escape(local ? t('Original','मूल स्रोत') : label)+suffix+'</a>'+(local ? '</span>' : '');
}
const empty = text => '<p class="empty">'+escape(text)+'</p>';
const icons = {
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.3 4.3"/>',
  arrow: '<path d="M4.5 12h14m-5-5 5 5-5 5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M13 5h6v6m0-6-9 9M9 5H5v14h14v-4"/>',
  album: '<path d="M5 4h13a1 1 0 0 1 1 1v15H5a2 2 0 0 1 0-4h14M5 4a2 2 0 0 0-2 2v12M8 7h7m-7 4h5"/>',
  tree: '<path d="M12 7v4M5 16v-5h14v5"/><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>',
  map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.6 2.6 0 0 1 5.2 0c0 2.1-2.6 2.1-2.6 4.1M12 17h.01"/>',
  paper: '<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6"/>',
  audio: '<path d="M4 9v6h4l5 4V5L8 9H4Zm12 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
$$('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });

const statusText = {
  record: ['Documented', 'कागज़ में दर्ज'],
  supported: ['Sources agree', 'स्रोतों से मेल'],
  family: ['Family account', 'परिवार से मिली जानकारी'],
  open: ['Needs verification', 'जाँच बाकी'],
};
function badge(status) {
  return '<span class="badge '+status+'">'+t(...statusText[status])+'</span>';
}
const staticText = $$('[data-hi]').map(node => [node, node.textContent, node.dataset.hi, 'textContent']);
for (const [attribute, translation] of [['aria-label','data-hi-label'], ['placeholder','data-hi-placeholder'], ['alt','data-hi-alt']]) {
  for (const node of $$('['+translation+']')) {
    staticText.push([node, node.getAttribute(attribute), node.getAttribute(translation), attribute]);
  }
}
function translateStatic() {
  document.documentElement.lang = language;
  document.title = t('The Harnathka and Agarwal Family Archive', 'हरनाथका और अग्रवाल परिवार के अभिलेख');
  for (const [node, english, translated, attribute] of staticText) {
    if (attribute === 'textContent') node.textContent = t(english, translated);
    else node.setAttribute(attribute, t(english, translated));
  }
  $$('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
}
translateStatic();

const sourceTypeLabels = {
  'Government records':'सरकारी अभिलेख', 'Maps and survey sheets':'नक्शे और सर्वे शीट',
  'Professional and education':'काम और शिक्षा', 'Electoral records':'मतदाता सूचियाँ',
  'History and genealogy':'इतिहास और वंशावली', 'Press and notices':'समाचार और सूचनाएँ',
  'Business and other sources':'कारोबार और अन्य स्रोत'
};
function sourceType(url) {
  if (/bhunaksha|naapi|openstreetmap|mapsofindia/.test(url)) return 'Maps and survey sheets';
  if (/linkedin|blogs\.oracle|xiss|manchester/.test(url)) return 'Professional and education';
  if (/eci\.gov|ceobihar|ceoelection|ulbharyana|voterslist/.test(url)) return 'Electoral records';
  if (/familysearch|censusindia|archive\.org|tourism|gazetteer|cdlib|pinddaan/.test(url)) return 'History and genealogy';
  if (/madhepuraabtak|livehindustan|avenuemail|rnnews|sharpbharat|biharinfratales/.test(url)) return 'Press and notices';
  if (/\.bihar\.gov\.in|biharbhumi|bihar\.nic\.in|madhepura.nic.in|saharsa.nic.in|crsorgi.gov.in|devasthan|indiacode/.test(url)) return 'Government records';
  return 'Business and other sources';
}
function sourceTitle(labels) {
  const label = labels[0];
  if (/^\d+\/\d+$/.test(label)) return 'Bihar Register II · '+label;
  if (/^13[89]$|^14[01]$/.test(label)) return 'Chapoli 2002 electoral roll · Part '+label;
  const titles = {
    'company listing':'Ridhisidhi Agri Power · Corporate directory',
    'Business index':'Alamnagar · Trade directory',
    'public LinkedIn listing':'Ghanshyam Kumar Harnathka · LinkedIn',
    'seed company listing':'VNR Seeds · Harnathka Marketing listing',
    'a second directory':'Jay Ambey Agency · Dealer listing',
    'BikeJi':'Hero dealers in Madhepura · BikeJi',
    'SP list':'Madhepura district · Superintendent of Police list',
    'District history':'Madhepura district · Official history'
  };
  return titles[label] || label;
}
const sourceRegistry = new Map();
for (const group of [window.SOURCES, additions.sources, verification.sources]) {
  for (const [url, labels] of Object.entries(group)) {
    sourceRegistry.set(url, [...new Set([...(sourceRegistry.get(url) || []), ...labels])]);
  }
}
const sourceItems = [...sourceRegistry].map(([url, labels]) => ({
  url, labels, title: sourceTitle(labels), type: sourceType(url), host: new URL(url).hostname
}));
const linkByLabel = new Map();
for (const source of sourceItems) {
  for (const label of source.labels) if (!linkByLabel.has(label)) linkByLabel.set(label, source);
}
function displaySourceTitle(source) {
  const before = 'Bihar Register II · ';
  const chapoli = 'Chapoli 2002 electoral roll · Part ';
  if (source.title.startsWith(before)) return t(before,'बिहार रजिस्टर II · ')+source.title.slice(before.length);
  if (source.title.startsWith(chapoli)) return t(chapoli,'2002 छापोली मतदाता सूची, भाग ')+source.title.slice(chapoli.length);
  return t(source.title,hindi.sourceTitles?.[source.title]);
}
function refs(labels, collapse = false) {
  const sources = [...new Set((labels || []).map(label => linkByLabel.get(label)).filter(Boolean))];
  if (!sources.length) return '';
  const markup = '<div class="refs">'+sources.map(source =>
    ext(source.url, displaySourceTitle(source), 'ref', icon('external'))).join('')+'</div>';
  return collapse && sources.length > 3 ?
    '<details class="inline-details"><summary>'+t('See all '+sources.length+' sources', 'सभी '+sources.length+' स्रोत देखें')+'</summary>'+markup+'</details>' : markup;
}

const pages = $$('.archive-page');
const navLinks = $$('.main-nav a');
const searchDialog = $('#search-dialog');
const profileDialog = $('#profile-dialog');
let currentPage;
function routeArchive({scroll = true, focus = false} = {}) {
  const hash = location.hash.slice(1);
  let target = document.getElementById(hash);
  const person = hash.startsWith('evidence-') && peopleById.get(hash.slice('evidence-'.length));
  if (!target && person) {
    evidenceQuery.value = named(person);
    evidenceFilter.value = '';
    renderEvidence(person.id);
    target = document.getElementById(hash);
  }
  if (!target && /^plot-\d+-[\d-]+$/.test(hash)) target = $('#parcel-map');
  const page = target?.closest('.archive-page') || (hash === 'main' ? currentPage : null) || $('#overview');
  if (page !== currentPage && currentPage) {
    $$('audio', currentPage).forEach(audio => audio.pause());
  }
  for (const section of pages) section.hidden = section !== page;
  currentPage = page;
  for (const link of navLinks) {
    if (link.hash === '#'+(page.dataset.nav || page.id)) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  if (target?.closest('details')) {
    for (let detail = target.closest('details'); detail; detail = detail.parentElement.closest('details')) detail.open = true;
  }
  window.dispatchEvent(new Event('archive-route'));
  if (scroll || focus) requestAnimationFrame(() => {
    if (page !== currentPage) return;
    const destination = target || page;
    if (scroll) destination.scrollIntoView({block:'start'});
    if (focus && !profileDialog.open && !searchDialog.open) {
      const heading = destination.matches('h2, h3, main, [tabindex]') ? destination :
        $('h2, h3, summary', destination) || destination;
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
  });
}
function goTo(hash, focus = true) {
  if (hash !== location.hash) history.pushState(null, '', hash);
  routeArchive({focus});
}
window.addEventListener('hashchange', () => routeArchive());

const mobile = matchMedia('(max-width: 760px)');
const tree = $('#tree-list');
const peopleSearch = $('#people-search');
const profile = $('#profile');
let selected = peopleById.get('gokul') || people[0];
let branch = selected.branch;
const partnerOf = person => people.find(entry => entry.id === person.spouse || entry.spouse === person.id);
const childrenOf = person => people.filter(entry => entry.parent === person.id);
const personAnchor = (person, className = 'ref') =>
  '<a class="'+className+'" href="#family-tree" data-profile-link="'+escape(person.id)+'">'+escape(named(person))+'</a>';
const familyLinks = (ids = []) => ids.length ?
  '<div class="family-links">'+ids.map(id => personAnchor(peopleById.get(id))).join('')+'</div>' : '';
function personMatches(query, person) {
  const job = workFor.get(person.id);
  const translation = hindi.people?.[person.id];
  return fieldMatch(query, person.name, person.role, person.aliases, translation?.name, translation?.role, job?.title, ...(verification.roll[person.id] || []));
}
function treeRow(person, nested = '') {
  const display = displayedPerson(person);
  return '<li><button class="person-button" type="button" data-person="'+escape(person.id)+'" aria-pressed="'+(selected.id === person.id)+'">'+
    '<span><strong>'+escape(display.name)+'</strong><small>'+escape(display.role)+'</small></span>'+
    badge(person.status)+'</button>'+nested+'</li>';
}
function renderTree() {
  const query = peopleSearch.value.trim();
  const visible = people.filter(person => query ? personMatches(query, person) : person.branch === branch);
  const ids = new Set(visible.map(person => person.id));
  const rendered = new Set();
  function nest(person) {
    rendered.add(person.id);
    const partner = partnerOf(person);
    const related = visible.filter(candidate => !rendered.has(candidate.id) &&
      (candidate.parent === person.id || (!candidate.parent && candidate.id === partner?.id)));
    return treeRow(person, related.length ? '<ul>'+related.map(nest).join('')+'</ul>' : '');
  }
  const branchRoots = visible.filter(person => !ids.has(person.parent) && !(person.spouse && ids.has(person.spouse)));
  tree.innerHTML = visible.length ? '<ul class="lineage">'+(query ? visible.map(person => treeRow(person)).join('') :
    branchRoots.map(person => rendered.has(person.id) ? '' : nest(person)).join('')+
    visible.map(person => rendered.has(person.id) ? '' : nest(person)).join(''))+'</ul>' :
    empty(t('No matching name. Try another spelling.', 'यह नाम नहीं मिला। दूसरी वर्तनी आज़माएँ।'));
  $('#people-count').textContent = t(visible.length+' relatives shown', visible.length+' सदस्य दिख रहे हैं');
  $$('#branches button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.branch === branch && !query)));
}
function needsCheck(person) {
  return verification.conflicts.includes(person.id) || person.status === 'open';
}
function evidenceLabel(person) {
  return '<span class="evidence-badges">'+badge(person.status)+
    (needsCheck(person) && person.status !== 'open' ? badge('open') : '')+'</span>';
}
function renderProfile(person) {
  const display = displayedPerson(person);
  const parent = peopleById.get(person.parent);
  const partner = partnerOf(person);
  const children = childrenOf(person);
  const caseNumber = personCases[person.id];
  const earlier = additions.historical.find(item => item.ids.includes(person.id));
  const relatedQuestions = questions.filter(q => q.people?.includes(person.id));
  const relatedWork = workFor.get(person.id);
  const picture = '<div class="profile-heading"><h3>'+escape(display.name)+'</h3><p>'+escape(display.role)+'</p>'+evidenceLabel(person)+'</div>';
  const info = [
    [t('Dates','उम्र और तारीख़'), escape(display.date)],
    [t('Parent','पिता या माता'), parent && personAnchor(parent)+(person.id==='gokul' ? ' '+badge('family') : '')],
    [t('Spouse','जीवनसाथी'), partner && personAnchor(partner)],
  ].filter(([,value]) => value);
  const rows = '<dl class="profile-rows">'+info.map(([title,value]) => '<div><dt>'+title+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
  const siblings = parent && person.status !== 'open' ? childrenOf(parent).filter(child => child.id !== person.id && child.status !== 'open') : [];
  const siblingList = siblings.length ? '<h4>'+t('Siblings shown in this branch','इस शाखा के भाई-बहन')+'</h4>'+familyLinks(siblings.map(child=>child.id)) : '';
  const childList = children.length ? '<h4>'+t('Children in this branch','इस शाखा के बच्चे')+'</h4>'+
    '<ul class="child-evidence">'+children.map(child =>
      '<li>'+personAnchor(child)+(displayedPerson(child).date ? '<small>'+escape(displayedPerson(child).date)+'</small>' : '')+'</li>').join('')+'</ul>' : '';
  const paper = '<details class="inline-details"><summary>'+t('Story and source links','जानकारी और मूल स्रोत')+'</summary><p class="profile-story">'+escape(display.notes)+'</p>'+
    (person.aliases ? '<p>'+escape(person.aliases)+'</p>' : '')+refs(person.refs)+'</details>';
  const workLink = relatedWork ? '<a class="button" href="#work" data-work-person="'+escape(person.id)+'">'+t('Work and business','काम और कारोबार')+'</a>' : '';
  const landLink = caseNumber ?
    '<a class="button" href="#land" data-open-land="'+caseNumber+'">'+t('Land and papers','ज़मीन और कागज़')+'</a>' :
    earlier ? '<a class="button" href="#earlier-land">'+t('Earlier land papers','पुराने ज़मीन के कागज़')+'</a>' : '';
  const questionLink = relatedQuestions.map(q=>'<a class="button" href="#question-'+escape(q.id)+'">'+
    escape(localize(q,hindi.history.questions[q.id]).title)+'</a>').join('');
  return picture+rows+siblingList+childList+paper+'<div class="profile-actions">'+
    '<a class="button" href="#evidence" data-review-person="'+escape(person.id)+'">'+t('Family records','रिश्ते के दस्तावेज़')+'</a>'+
    landLink+workLink+questionLink+'</div>';
}
function selectPerson(id, { open = false, resetSearch = false } = {}) {
  const person = peopleById.get(id);
  if (!person) return;
  selected = person;
  branch = person.branch;
  if (resetSearch) peopleSearch.value = '';
  renderTree();
  const markup = renderProfile(person);
  profile.innerHTML = markup;
  if (open && mobile.matches) {
    $('#mobile-profile').innerHTML = markup;
    if (!profileDialog.open) profileDialog.showModal();
    const heading = $('h3', $('#mobile-profile'));
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
}
$('#branches').addEventListener('click', event => {
  const button = event.target.closest('[data-branch]');
  if (!button) return;
  selectPerson({prem:'gokul', tara:'tara', lakhi:'lakhi'}[button.dataset.branch], {resetSearch:true});
  tree.scrollTop = 0;
});
peopleSearch.addEventListener('input', renderTree);
tree.addEventListener('click', event => {
  const button = event.target.closest('[data-person]');
  if (!button) return;
  const top = tree.scrollTop;
  selectPerson(button.dataset.person, {open:true});
  tree.scrollTop = top;
  if (!mobile.matches) $('.person-button[aria-pressed="true"]', tree)?.focus({preventScroll:true});
});
profileDialog.addEventListener('close', () => {
  if (currentPage?.id === 'family-tree') $('.person-button[aria-pressed="true"]', tree)?.focus({preventScroll:true});
});
mobile.addEventListener('change', () => { if (!mobile.matches && profileDialog.open) profileDialog.close(); });

const evidenceQuery = $('#evidence-query');
const evidenceFilter = $('#evidence-filter');
const rollLocator = row => '2003 Alamnagar roll · Part '+row[0]+', PDF p. '+row[1];
function evidenceBody(person) {
  const display = displayedPerson(person);
  const row = verification.roll[person.id];
  const claims = verification.claims[person.id] || [];
  const parent = peopleById.get(person.parent);
  const partner = partnerOf(person);
  const readRelative = row && (row[6] === 'Father' ? t('Father','पिता') :
    row[6] === 'Husband' ? t('Husband','पति') : t('Relation under review','रिश्ते की जाँच बाकी'));
  const original = row ? '<div class="record-data"><strong>'+t('2003 voter roll, part '+row[0]+', PDF page '+row[1]+', entry '+row[2],
    '2003 की मतदाता सूची, भाग '+row[0]+', PDF पृष्ठ '+row[1]+', क्रमांक '+row[2])+'</strong>'+
    '<dl><dt>'+t('Name as read','पढ़ा गया नाम')+'</dt><dd lang="hi">'+escape(row[3])+'</dd>'+
    '<dt>'+readRelative+'</dt><dd>'+escape(row[5])+'</dd><dt>'+t('Age in 2003','2003 में दर्ज उम्र')+'</dt><dd>'+row[4]+'</dd></dl>'+
    refs([rollLocator(row)])+'</div>' : '';
  const about = claims.map(([heading,body,labels], index) => {
    const translation = language==='hi' ? hindi.claims?.[person.id]?.[index] : null;
    return '<div class="evidence-claim"><h4>'+escape(translation?.[0] || heading)+'</h4><p>'+escape(translation?.[1] || body)+'</p>'+refs(labels)+'</div>';
  }).join('');
  return '<div class="evidence-content">'+original+
    (display.date ? '<p><strong>'+t('Dates and ages','उम्र और तारीख़ें')+'</strong> '+escape(display.date)+'</p>' : '')+
    familyLinks([parent,partner].filter(Boolean).map(relative => relative.id))+
    (person.aliases ? '<p class="evidence-meta">'+t('Other spellings','दूसरी वर्तनियाँ')+' · '+escape(person.aliases)+'</p>' : '')+
    '<p class="profile-story">'+escape(display.notes)+'</p>'+about+refs(person.refs)+
    '<p>'+personAnchor(person,'button')+'</p></div>';
}
function renderEvidence(activeId) {
  const filter = evidenceFilter.value;
  const visible = people.filter(person => {
    const row = verification.roll[person.id];
    const matches = personMatches(evidenceQuery.value,person) || row && fieldMatch(evidenceQuery.value,row[0]+'/'+row[2],rollLocator(row));
    return matches && (!filter || filter==='roll' && row || filter==='conflict' && needsCheck(person) || filter==='family' && person.status==='family');
  });
  $('#evidence-count').textContent = t(visible.length+' of '+people.length+' people', people.length+' में से '+visible.length+' सदस्य');
  $('#evidence-list').innerHTML = visible.length ? visible.map(person =>
    '<details id="evidence-'+escape(person.id)+'" class="evidence-entry"'+(activeId===person.id ? ' open' : '')+'>'+
    '<summary><span><strong>'+escape(named(person))+'</strong><small>'+escape(displayedPerson(person).date || displayedPerson(person).role)+'</small></span>'+
    evidenceLabel(person)+icon('chevron')+'</summary>'+evidenceBody(person)+'</details>').join('') :
    empty(t('No matching records. Try another name or filter.', 'मेल नहीं मिला। दूसरा नाम या विकल्प चुनें।'));
}
evidenceQuery.addEventListener('input',() => renderEvidence());
evidenceFilter.addEventListener('change',() => renderEvidence());

function articles(list, translations) {
  return list.map((original,index) => {
    const item = localize(original, translations?.[original.id ?? index]);
    return '<article><h3>'+escape(item.title)+'</h3><p>'+escape(item.body)+'</p>'+familyLinks(item.people)+refs(item.refs,true)+'</article>';
  }).join('');
}
function renderHistory() {
  $('#roots').innerHTML = articles(roots,hindi.history?.roots);
  const expanded = new Set($$('#timeline-list details[open]').map(item => item.dataset.entry));
  $('#timeline-list').innerHTML = timeline.map((item,index) => {
    const display = localize(item,hindi.history?.timeline?.[index]);
    return '<li><details data-entry="'+index+'"'+(expanded.has(String(index))?' open':'')+'><summary><span class="timestamp">'+escape(display.when)+'</span>'+
      '<strong>'+escape(display.title)+'</strong></summary><p>'+escape(display.body)+'</p>'+refs(item.refs,true)+'</details></li>';
  }).join('');
  $('#chapoli-facts').innerHTML = articles(verification.chapoli,hindi.chapoli);
  $('#civil-records').innerHTML = articles(verification.civil,hindi.civil);
  const fatherNames = ['साँवर मल','दत्त राम','देवी सहाय','मंगल चन्द','कालू राम','भेरू राम'];
  $('#chapoli-rows').innerHTML = verification.chapoliRoll.map(([part,page,serial,age,father],index) =>
    '<tr><td>'+ext(linkByLabel.get(String(part)).url+'#page='+page,part+' / '+page,'ref',icon('external'))+'</td>'+
    '<td>'+serial+'</td><td>'+age+'</td><td>'+escape(t(father,fatherNames[index]))+'</td></tr>').join('');
  $('#chapoli-parts').innerHTML = refs(['138','139','140','141','Khandela · 2018 candidate affidavit summary']);
}
function renderQuestions() {
  const expanded = new Set($$('#question-list details[open]').map(item=>item.id));
  $('#question-list').innerHTML = questions.map(question => {
    const display = localize(question,hindi.history?.questions?.[question.id]);
    const id = 'question-'+question.id;
    return '<details class="disclosure" id="'+id+'"'+(expanded.has(id)?' open':'')+'><summary><span>'+escape(display.title)+'</span>'+icon('chevron')+'</summary>'+
      '<div class="detail-pad"><p>'+escape(display.body)+'</p>'+familyLinks(question.people)+refs(question.refs,true)+'</div></details>';
  }).join('');
  $('#documented-list').innerHTML = articles(verification.confirmed,hindi.confirmed);
}
function renderBusinesses() {
  const expanded = new Set($$('#business-list details[open]').map(item => item.id));
  $('#business-list').innerHTML = businesses.map((business,index) => {
    const display = localize(business,hindi.history?.businesses?.[index]);
    const id = 'business-'+index;
    const names = (business.people || []).map(id=>named(peopleById.get(id))).join(', ');
    return '<details class="disclosure" id="'+id+'"'+(expanded.has(id)?' open':'')+'>'+
      '<summary><span><strong>'+escape(display.name)+'</strong><small>'+escape([display.place,names].filter(Boolean).join(' · '))+'</small></span>'+icon('chevron')+'</summary>'+
      '<div class="detail-pad">'+familyLinks(business.people)+'<p>'+escape(display.body)+'</p>'+refs(business.refs,true)+'</div></details>';
  }).join('');
}
function renderWork() {
  const query = $('#work-query').value;
  const kind = $('#work-status').value;
  const entries = additions.work.filter(job => {
    const display = localize(job,hindi.work?.[job.id]);
    return (!kind || (kind === 'open' ? job.status === 'open' : job.status !== 'open')) &&
      (personMatches(query,peopleById.get(job.id)) || fieldMatch(query,job.title,job.body,display.title,display.body));
  });
  $('#work-count').textContent = t(entries.length+' entries', entries.length+' प्रविष्टियाँ');
  $('#work-list').innerHTML = entries.length ? entries.map(job => {
    const display = localize(job,hindi.work?.[job.id]);
    return '<details class="disclosure"><summary><span><strong>'+escape(named(peopleById.get(job.id)))+
      '</strong><small>'+escape(display.title)+'</small></span>'+badge(job.status)+icon('chevron')+'</summary><div class="detail-pad">'+
      '<p>'+escape(display.body)+'</p>'+familyLinks([job.id])+refs(job.refs,true)+'</div></details>';
  }).join('') : empty(t('No matching work entries.', 'काम की कोई मिलती जानकारी नहीं मिली।'));
}
$('#work-query').addEventListener('input',renderWork);
$('#work-status').addEventListener('change',renderWork);
function renderPlaces() {
  $('#place-list').innerHTML = additions.places.map((entry,index) => {
    const place = localize(entry,hindi.places?.[index]);
    const query = place.lat == null ? place.query : coordinates(place);
    return '<article><div><h3>'+escape(place.name)+'</h3><p>'+escape(place.label)+'</p></div><div>'+
      '<p>'+escape(place.body)+'</p>'+familyLinks(place.people)+'<div class="refs">'+
      ext(mapURL(query), t('Open map','नक्शा खोलें'), 'button', icon('external'))+'</div>'+refs(place.refs,true)+'</div></article>';
  }).join('');
}
const sourceTypes = [...new Set(sourceItems.map(source => source.type))].sort();
function sourceMatch(query, source) {
  return fieldMatch(query,source.title,hindi.sourceTitles?.[source.title],source.host,source.type,sourceTypeLabels[source.type],source.url,...source.labels);
}
function renderSources() {
  const selection = $('#source-type');
  const type = selection.value;
  selection.innerHTML = '<option value="">'+t('All source types','सभी स्रोत')+'</option>'+sourceTypes.map(label =>
    '<option value="'+escape(label)+'">'+escape(t(label,sourceTypeLabels[label]))+'</option>').join('');
  selection.value = type;
  const visible = sourceItems.filter(source => (!$('#saved-only').checked || savedCopy(source.url)) && (!type || source.type === type) && sourceMatch($('#source-query').value,source));
  $('#source-count').textContent = t(visible.length+' sources', visible.length+' स्रोत');
  $('#source-list').innerHTML = visible.length ? visible.map(source =>
    '<li>'+ext(source.url,displaySourceTitle(source),'ref',icon('external'))+
    '<small>'+escape(t(source.type,sourceTypeLabels[source.type])+' · '+source.host)+'</small></li>').join('') :
    '<li>'+empty(t('No matching sources.', 'कोई स्रोत नहीं मिला।'))+'</li>';
}
$('#saved-only').addEventListener('change',renderSources);
$('#source-type').addEventListener('change',renderSources);
$('#source-query').addEventListener('input',renderSources);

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

const archiveQuery = $('#archive-query');
function plotHash(group) {
  return '#plot-'+group.khata+'-'+group.khesra.replaceAll('/','-');
}
function archiveSearch() {
  const query = archiveQuery.value.trim();
  if (!query) {
    $('#archive-results').innerHTML = empty(t('Try a family name, 6593, or Chapoli.', 'किसी का नाम, 6593 या छापोली खोजें।'));
    return;
  }
  const result = (name,kind,attributes) =>
    '<a class="result" '+attributes+'><span>'+escape(name)+'</span><small>'+escape(kind)+'</small></a>';
  const matches = people.filter(person => personMatches(query,person));
  const matchedBusinesses = businesses.map((item,index)=>({item,index,display:localize(item,hindi.history?.businesses?.[index])}))
    .filter(({item,display})=>fieldMatch(query,item.name,item.place,item.body,display.name,display.place,display.body));
  const matchingPlots = /^\d+(?:[\/-]\d*)?$/.test(normalize(query)) ?
    groupSchedule(plots).filter(group=>fieldMatch(query,group.khata,group.khesra)) : [];
  const matchedSources = sourceItems.filter(source=>sourceMatch(query,source));
  const results = [
    ...matches.map(person => result(named(person),t('Family','परिवार'),'href="#family-tree" data-profile-link="'+escape(person.id)+'"')),
    ...matchingPlots.map(group => result(t('Plot ','प्लॉट ')+group.khesra+' · '+t('Khata ','खाता ')+group.khata,t('Land','ज़मीन'),'href="'+plotHash(group)+'"')),
    ...(['3002','1857'].includes(normalize(query)) ?
      [result(t('Plot 3002 · Khata 1857','प्लॉट 3002 · खाता 1857'),t('Earlier land paper','पुराना ज़मीन का कागज़'),'href="#historic-plot"')] : []),
    ...matchedBusinesses.map(({index,display})=>result(display.name,t('Business','कारोबार'),'href="#business-'+index+'"')),
    ...(fieldMatch(query,'Chapoli Chhapoli Rajasthan छापोली गोकुल चन्द') ? [result(t('Chapoli and Gokul Chand','छापोली और गोकुल चन्द'),t('History','इतिहास'),'href="#chapoli"')] : []),
    ...matchedSources.map(source=>result(displaySourceTitle(source),t('Paper','दस्तावेज़'),'href="'+escape(savedCopy(source.url) || source.url)+'" target="_blank" rel="noopener noreferrer"'))
  ];
  $('#archive-results').innerHTML = results.join('') || empty(t('No results. Try a shorter name or a plot number.', 'कुछ नहीं मिला। छोटा नाम या प्लॉट नंबर खोजें।'));
}
$('#search-open').addEventListener('click', () => { archiveSearch(); searchDialog.showModal(); archiveQuery.focus(); });
archiveQuery.addEventListener('input',archiveSearch);
document.addEventListener('keydown',event => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !event.target.matches('input, textarea, select, [contenteditable]') && !$('dialog[open]')) {
    event.preventDefault();
    $('#search-open').click();
  }
});
document.addEventListener('click',event => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (searchDialog.open && link.closest('#archive-results')) searchDialog.close();
  const hash = link.getAttribute('href');
  if (!hash.startsWith('#')) return;
  event.preventDefault();

  const personId = link.dataset.profileLink;
  const evidenceId = link.dataset.reviewPerson;
  if (profileDialog.open && !personId) profileDialog.close();
  if (link.dataset.workPerson) {
    $('#work-query').value = named(peopleById.get(link.dataset.workPerson));
    $('#work-status').value = '';
    renderWork();
    $('#work-list details')?.setAttribute('open','');
  }
  if (evidenceId) {
    evidenceQuery.value = named(peopleById.get(evidenceId));
    evidenceFilter.value = '';
    renderEvidence(evidenceId);
    goTo('#evidence-'+evidenceId);
    return;
  }
  if (personId) {
    if (currentPage?.id !== 'family-tree') goTo('#family-tree');
    selectPerson(personId,{open:true,resetSearch:true});
    if (!mobile.matches) {
      const personButton = $('[aria-pressed="true"]',tree);
      if (personButton) {
        tree.scrollTop += personButton.getBoundingClientRect().top-tree.getBoundingClientRect().top-12;
        personButton.focus({preventScroll:true});
      }
    }
    return;
  }
  goTo(hash);
});

function renderGuides() {
  for (const slot of $$('[data-guide]')) {
    const chapter = slot.dataset.guide;
    const transcripts = narration[chapter];
    if (!transcripts) continue;
    let button = $('button',slot);
    if (!button) {
      const id = 'audio-'+chapter;
      slot.innerHTML = '<button class="button listen" type="button" aria-controls="'+id+'" aria-expanded="false">'+icon('audio')+'<span></span></button>'+
        '<div class="audio-panel" id="'+id+'" hidden><audio controls preload="none"></audio><p class="audio-status" role="status"></p>'+
        '<details><summary></summary><p class="transcript"></p></details></div>';
      button = $('button',slot);
      const audio = $('audio',slot);
      const panel = $('.audio-panel',slot);
      function updateButton() {
        $('span',button).textContent = panel.hidden ? t('Listen','सुनें') : t('Close audio','ऑडियो बंद करें');
        button.setAttribute('aria-expanded',String(!panel.hidden));
      }
      button.addEventListener('click',() => {
        panel.hidden = !panel.hidden;
        updateButton();
        if (panel.hidden) { audio.pause(); return; }
        const src = 'assets/audio/'+chapter+'-'+language+'.mp3';
        if (audio.getAttribute('src') !== src) audio.src = src;
        $('.audio-status',panel).textContent = '';
        audio.play().catch(error => {
          if (error.name !== 'AbortError') $('.audio-status',panel).textContent = t('Use the play button or open the transcript.', 'चलाने का बटन दबाएँ या लिखित पाठ पढ़ें।');
        });
      });
      audio.addEventListener('play',() => {
        for (const other of $$('audio')) if (other !== audio) other.pause();
      });
      audio.addEventListener('error',() => {
        if (audio.hasAttribute('src')) $('.audio-status',panel).textContent = t('Audio could not load. The transcript is below.', 'ऑडियो लोड नहीं हुआ। पाठ नीचे है।');
      });
    }
    const panel = $('.audio-panel',slot);
    const audio = $('audio',slot);
    audio.pause();
    if (audio.hasAttribute('src')) {
      audio.removeAttribute('src');
      audio.load();
      panel.hidden = true;
    }
    $('.audio-status',slot).textContent = '';
    $('span',button).textContent = panel.hidden ? t('Listen','सुनें') : t('Close audio','ऑडियो बंद करें');
    button.setAttribute('aria-expanded',String(!panel.hidden));
    audio.setAttribute('aria-label',t('Section narration','इस भाग का ऑडियो'));
    $('summary',slot).textContent = t('Read the transcript','लिखित पाठ पढ़ें');
    $('.transcript',slot).textContent = transcripts[language];
  }
}
function renderArchive() {
  const openEvidence = $('#evidence-list details[open]')?.id.slice('evidence-'.length);
  selectPerson(selected.id,{open:profileDialog.open});
  renderEvidence(openEvidence);
  renderHistory();
  renderQuestions();
  renderBusinesses();
  renderWork();
  renderPlaces();
  renderSources();
  renderGuides();
  if (searchDialog.open) archiveSearch();
}
$$('[data-language]').forEach(button => button.addEventListener('click',() => {
  if (language === button.dataset.language) return;
  language = button.dataset.language;
  try { localStorage.setItem('archive-language',language); } catch {}
  translateStatic();
  renderArchive();
  window.dispatchEvent(new Event('archive-language'));
}));
renderArchive();
routeArchive({scroll:Boolean(location.hash)});
