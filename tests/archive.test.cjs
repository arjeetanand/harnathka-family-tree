const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const sandbox = vm.createContext({ window: {} });
const inputs = ['people.js', 'history.js', 'records.js', 'places-work.js', 'verification.js', 'hindi.js', 'narration.js'];
for (const name of inputs) vm.runInContext(readFileSync(join(__dirname, '..', name), 'utf8'), sandbox);
const {PEOPLE, HISTORY, SOURCES, NOTES, PLOTS, ARCHIVE_ADDITIONS, FAMILY_VERIFICATION} = sandbox.window;
const people = new Map(PEOPLE.map(person => [person.id, person]));
const v = FAMILY_VERIFICATION;
const labels = new Set([SOURCES, ARCHIVE_ADDITIONS.sources, v.sources].flatMap(registry => Object.values(registry).flat()));
const checkRefs = refs => refs.forEach(ref => assert(labels.has(ref), 'Missing source label: '+ref));

test('every displayed relationship links to an existing profile and no parent cycle exists', () => {
  assert.equal(people.size, PEOPLE.length);
  for (const person of PEOPLE) {
    if (person.spouse) assert(people.has(person.spouse) && person.spouse !== person.id);
    const visited = new Set([person.id]);
    for (let parent = person.parent; parent; parent = people.get(parent).parent) {
      assert(people.has(parent), parent);
      assert(!visited.has(parent), parent);
      visited.add(parent);
    }
  }
});

test('every displayed reference and original roll locator resolves', () => {
  for (const item of [...PEOPLE, ...Object.values(HISTORY).flat(), ...ARCHIVE_ADDITIONS.work,
    ...ARCHIVE_ADDITIONS.places, ...ARCHIVE_ADDITIONS.historical, ...v.confirmed, ...v.regions, ...v.chapoli, ...v.civil]) checkRefs(item.refs ?? []);
  Object.values(v.earlierLandRefs).forEach(checkRefs);
  for (const [id, claims] of Object.entries(v.claims)) {
    assert(people.has(id), id);
    claims.forEach(([, , refs]) => checkRefs(refs));
  }
  const serials = new Set();
  for (const [id, [part, page, serial, name, age, relative, relation]] of Object.entries(v.roll)) {
    assert(people.has(id) && name && relative && age > 0);
    assert.match(relation, /Father|Husband/);
    checkRefs(['2003 Alamnagar roll · Part '+part+', PDF p. '+page]);
    assert(!serials.has(part+'/'+serial));
    serials.add(part+'/'+serial);
  }
});

test('Usha’s child is Vaibhav in both language records', () => {
  assert.equal(people.get('vaibhav').name,'Vaibhav Agarwal');
  assert.equal(people.get('vaibhav').parent,'usha');
  assert.equal(people.get('vaibhav').status,'family');
  assert.equal(people.has('aibhai'),false);
  assert.equal(sandbox.window.ARCHIVE_HINDI.people.vaibhav.name,'वैभव अग्रवाल');
  const review = v.daughters.find(entry=>entry.id==='usha');
  assert(review.people.includes('vaibhav'));
  assert(!review.people.includes('aibhai'));
});

test('conflicting ages and new names stay visible without assuming aliases or household maternity', () => {
  assert.equal(v.roll.nimisha[4], 21);
  assert.match(people.get('nimisha').date, /37 in Manesar 2024/);
  assert(v.conflicts.includes('nimisha') && v.conflicts.includes('ghanshyam'));
  assert.equal(people.get('manish').parent, 'binod');
  assert.equal(v.roll.manish[2], 805);
  assert.equal(people.get('vedika').parent, 'bimal');
  assert(people.get('vedika').refs.some(ref=>ref.includes('notice 1025')));
});

test('removed entries and references are absent from the displayed archive', () => {
  assert.doesNotMatch(JSON.stringify([PEOPLE, HISTORY, NOTES, v, ARCHIVE_ADDITIONS]), /\b(?:sonu|jonu)\b/i);
});

test('the original schedule still contains 46 entries and the four recorded amounts', () => {
  assert.equal(PLOTS.length,46);
  assert.equal(new Set(PLOTS.map(p=>p.khata+'/'+p.khesra)).size,22);
  for (const p of PLOTS) {
    assert(ARCHIVE_ADDITIONS.sheets[p.khesra],p.khesra);
    assert.deepEqual([p.mauza, p.circle, p.district, p.mauza_thana],
      ['Alamnagar', 'Alamnagar', 'Madhepura', '72/1'], p.khesra);
  }
  for (const [caseId, acres] of [['395',2.95375],['415',2.89125],['440',4.8225],['455',1.065]]) {
    const rows = PLOTS.filter(p => p.case_number === caseId);
    const sum = rows.reduce((total, p) => total+Number(p.acres)+Number(p.decimals)/100,0);
    assert.equal(Number(sum.toFixed(5)), acres);
  }
});

test('Chapoli namesakes have page links and stay separate from Gokul’s family', () => {
  for (const [part,page,serial,age] of v.chapoliRoll) {
    checkRefs([String(part)]);
    assert(page > 0 && serial > 0 && age > 0);
  }
  assert(!v.roll.gokul && !people.get('gokul').date);
  assert.deepEqual([...PEOPLE].filter(person => person.parent === 'gokul').map(person => person.id), ['prem','tara']);
});

test('new sibling branches and the Chapoli–Khuran route stay family-reported', () => {
  const children = id => Array.from(PEOPLE.filter(person => person.parent === id),person => person.id);
  assert.deepEqual(children('dwarka'), ['sitaram-tata']);
  assert.deepEqual(children('sitaram-tata'), ['suresh-tata','bajesh-tata','rajesh-tata']);
  assert.deepEqual(children('kunj'), ['ram-niranjan']);
  assert.deepEqual(children('ram-niranjan'), ['naresh-tata','manoj-tata','anand-tata']);
  for (const id of ['dwarka','sitaram-tata','suresh-tata','bajesh-tata','rajesh-tata','kunj','ram-niranjan','naresh-tata','manoj-tata','anand-tata']) {
    assert.equal(people.get(id).status,'family');
    assert(sandbox.window.ARCHIVE_HINDI.people[id]?.name,id);
  }
  assert.equal(people.get('rajesh-tata').parent,'sitaram-tata');
  assert.equal(people.get('rajesh').parent,'ramniwas');
  assert.equal(people.get('suresh-tata').aliases,'Sureshn (reported spelling)');
  const route = HISTORY.timeline.find(item => item.title === 'Chapoli → Khuran → Alamnagar');
  assert(route && /not been verified/.test(route.body) && /Khuran/.test(route.body));
  assert(sandbox.window.ARCHIVE_HINDI.history.timeline.some(item => item.title === 'छापोली → Khuran → आलमनगर'));
});

test('shared plots, separate lines and repeated amounts are distinct', () => {
  const groups = sandbox.groupSchedule(PLOTS);
  assert.equal(groups.filter(group=>group.shared).length,11);
  assert.equal(groups.filter(group=>group.repeated).length,6);
  assert.equal(groups.filter(group=>group.identicalArea).length,1);
  const plot = groups.find(group=>group.identicalArea);
  assert.equal(plot.khesra,'2301');
  assert.equal(plot.cases.get('415').length,3);
  assert.equal(sandbox.groupSchedule([PLOTS[0],{...PLOTS[0],khata:'other'}]).length,2);
});

test('survey images are local PNGs and business and place links resolve', () => {
  for (const item of [...HISTORY.businesses, ...HISTORY.questions, ...v.confirmed, ...ARCHIVE_ADDITIONS.places]) {
    for (const id of item.people || []) assert(people.has(id),id);
  }
  for (const [plot,point] of Object.entries(ARCHIVE_ADDITIONS.plotPoints)) {
    assert(point.lat > 25 && point.lat < 26 && point.lon > 86 && point.lon < 87);
    const file = readFileSync(join(__dirname,'..','assets','survey',plot+'.png'));
    assert.equal(file.readUInt32BE(0),0x89504e47);
    assert.equal(file.subarray(-8,-4).toString(),'IEND');
  }
  for (const row of PLOTS) {
    for (const label of row.khesra.split('/')) assert(ARCHIVE_ADDITIONS.plotPoints[label],label);
  }
});

test('archive sections have matching Hindi copy and playable files in both languages', () => {
  const {ARCHIVE_HINDI, ARCHIVE_NARRATION} = sandbox.window;
  const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
  const chapters = Array.from(html.matchAll(/data-guide="([\w-]+)"/g), match => match[1]);
  assert.equal(chapters.length, 11);
  for (const chapter of chapters) {
    for (const language of ['en','hi']) {
      assert(ARCHIVE_NARRATION[chapter][language].length > 40);
      const file = readFileSync(join(__dirname,'..','assets','audio',chapter+'-'+language+'.mp3'));
      assert(file.length > 16000, chapter+'-'+language);
      assert(file.subarray(0,3).toString() === 'ID3' || file[0] === 0xff && (file[1] & 0xe0) === 0xe0);
    }
  }
  for (const person of PEOPLE) assert(ARCHIVE_HINDI.people[person.id]?.name,person.id);
  for (const question of HISTORY.questions) assert(ARCHIVE_HINDI.history.questions[question.id]?.title,question.id);
  for (const [id, claims] of Object.entries(v.claims)) assert.equal(ARCHIVE_HINDI.claims[id]?.length,claims.length,id);
});

test('confirmed relationships stay out of unresolved questions', () => {
  for (const id of ['gokul','vedika']) {
    assert.equal(people.get(id).status,'record');
    assert(!v.conflicts.includes(id));
  }
  assert(!HISTORY.questions.some(q=>['gokul-father','sushil-adoption','prem-police-office'].includes(q.id)));
  assert(!HISTORY.questions.some(q=>q.refs.some(label=>label.includes('Rajendra Sharma'))));
  assert.doesNotMatch(JSON.stringify(NOTES),/Original Gazette unverified/);
});

test('each saved paper matches a source and has the right file format', () => {
  for (const file of ['archives.js','papers.js']) vm.runInContext(readFileSync(join(__dirname,'..',file),'utf8'),sandbox);
  const {localArchives,localPapers} = sandbox.window;
  const urls = Object.keys({...SOURCES,...ARCHIVE_ADDITIONS.sources,...v.sources}).map(url=>url.split('#')[0]);
  assert.equal(Object.keys(localPapers).length,17);
  for (const url of urls.filter(url=>url.includes('/Reg2Report?') || url.includes('/OLDSIRROLL/') || url.includes('/ER/s04/'))) assert(localPapers[url] || localArchives[url],url);
  for (const [url,path] of Object.entries({...localArchives,...localPapers})) {
    assert(urls.includes(url),url);
    const bytes = readFileSync(join(__dirname,'..',path));
    if (path.endsWith('.pdf')) assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
    else {
      assert(bytes.includes(new URL(url).searchParams.get('u')));
      assert.doesNotMatch(bytes.toString(),/<script/i);
    }
  }
});

test('filter controls have unique targets', () => {
  const html = readFileSync(join(__dirname,'..','index.html'),'utf8');
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert(html.slice(html.indexOf('id="sources"')).includes('id="saved-only"'));
});

test('family prompts and business sources stay linked in both languages', () => {
  const q = HISTORY.questions.find(q=>q.id==='grandfather-sisters');
  assert(q.people.includes('prem') && q.people.includes('tara') && q.refs.includes('5/7457'));
  assert(q.refs.includes('2003 Alamnagar roll · Part 52, PDF p. 11'));
  assert(q.refs.includes('2002 Chapoli roll · Part 138, PDF p. 4'));
  assert(q.refs.includes('2002 Chapoli roll · Part 138, PDF p. 6'));
  assert(!HISTORY.questions.some(q=>['partition-land','bimal-business'].includes(q.id)));
  assert.equal(HISTORY.businesses.length,sandbox.window.ARCHIVE_HINDI.history.businesses.length);
  assert(HISTORY.businesses.find(b=>b.name==='Mahabir Traders').refs.some(r=>r.includes('1411')));
});

test('unplaced names stay outside the lineage and tentative spouses are separate', () => {
  for (const item of v.nameMatches) {
    assert(item.hi && item.hindi && item.clue);
    const report = item.event && v.sharedEvents[item.event];
    if (item.event) assert(report && report.people.every(id => people.has(id)));
    const refs = report ? report.refs : item.refs;
    assert(refs.length);
    checkRefs(refs);
    const sameName = PEOPLE.filter(person => person.name === item.name);
    if (item.name === 'Suresh Harnathka') {
      assert.deepEqual(Array.from(sameName,person => person.id), ['suresh-tata']);
      assert.equal(sameName[0].status,'family');
      assert(sameName[0].refs.includes('Tatanagar committee · 2015'));
      assert.equal(v.roll[sameName[0].id],undefined);
    } else assert.equal(sameName.length,0);
  }
  for (const person of PEOPLE.filter(p => p.possibleSpouse)) {
    assert(people.has(person.possibleSpouse));
    assert(!person.spouse && people.get(person.possibleSpouse).spouse !== person.id);
  }
});

test('secondary parent links and electoral coverage have traceable sources', () => {
  for (const p of PEOPLE.filter(p => p.otherParent)) {
    assert.equal(people.get(p.otherParent).spouse, p.parent);
    assert(p.otherParent !== p.parent);
  }
  assert.equal(people.get('sushil').adoptiveMother,true);
  const seen = new Set();
  for (const [id,[part,page,serial]] of Object.entries(v.roll)) {
    assert(people.has(id));
    assert(labels.has('2003 Alamnagar roll · Part '+part+', PDF p. '+page));
    assert(!seen.has(part+'/'+serial));
    seen.add(part+'/'+serial);
  }
});

test('each profile has a route through the tree and partners stay in the same generation', () => {
  const rowsFor = id => sandbox.window.familyRows(PEOPLE,id);
  for (const p of PEOPLE) {
    const rows = rowsFor(p.id);
    const shown = rows.flat().flatMap(node => [node.person.id,node.partner?.id]).filter(Boolean);
    assert(shown.includes(p.id), p.id);
    assert.equal(new Set(shown).size,shown.length);
    rows.forEach((row,i) => {
      assert.equal(row.filter(node=>node.expanded).length, i === rows.length-1 ? 0 : 1);
      if (i) assert(row.every(node=>node.person.parent===rows[i-1].find(n=>n.expanded).person.id));
    });
  }
  assert.deepEqual(Array.from(rowsFor('prem')[2], n=>n.person.id),['prem','tara']);
  for (const [id,root] of [['prem','ganpat'],['sandeep','rameshwar']]) {
    const elders = rowsFor(id)[0];
    assert.deepEqual(Array.from(elders, n=>n.person.id),['ganpat','rameshwar']);
    assert.equal(elders.find(n=>n.expanded).person.id, root);
  }
  assert.deepEqual(Array.from(rowsFor('shant').at(-1),n=>n.person.id),['sushil','madhuri']);
  assert.equal(rowsFor('neetu').flat().find(n=>n.partner?.id==='neetu').person.id,'sandeep');
});
test('a named voter is not counted as a confirmed child when the parent link is pending', () => {
  const groups = sandbox.window.familyRows(PEOPLE,'binod').flat();
  const binod = groups.find(n=>n.person.id==='binod');
  assert.equal(binod.count - binod.pending, 2);
  assert.equal(binod.pending, 1);
  assert.equal(sandbox.window.childLinkStatus(people.get('manish')), 'open');
  assert.equal(sandbox.window.childLinkStatus(people.get('gokul')), 'family');
});
test('the Khatu roll is a comparison only, with two source pages and a distinct Suresh entry', () => {
  checkRefs(v.khatu.refs);
  checkRefs(v.khatu.press);
  assert.deepEqual(Array.from(v.khatu.sons,row=>row[2]),[613,615,617,619,621,624]);
  assert(!PEOPLE.some(p=>p.branch==='khatu'));
});

test('extended households preserve parentage and the unverified ancestor stays outside the tree', () => {
  const children = id => PEOPLE.filter(p=>p.parent===id);
  assert.equal(children('prem').length,7);
  assert.equal(children('meera').length,3);
  assert.equal(children('sushil').length,5);
  assert.equal(people.get('prashant').parent,'sushil');
  assert.equal(children('ankit')[0].otherParent,'shalini');
  assert(!people.get('ganpat').parent);
  assert(HISTORY.questions.some(q=>q.id==='bhajan-lal'));
});
test('age respects the birthday, avoids conflicting rolls and projects dated ages', () => {
  const age = (id,d) => sandbox.window.ageAt(people.get(id),v.roll[id],new Date(2026,3,d));
  assert.equal(age('ghanshyam',15),54);
  assert.equal(age('ghanshyam',16),55);
  assert.equal(age('binod',16),65);
  assert.equal(age('nimisha',16),null);
  assert.equal(age('prashant',16),null);
});

test('daughters research links real profiles and sources without adding candidate relatives', () => {
  const reviews = new Map(v.daughters.map(entry => [entry.id, entry]));
  for (const id of ['uma','neelam','usha','meera','madhuri','gokul','binod']) {
    const entry = reviews.get(id);
    assert(entry.people.every(id => people.has(id)));
    assert(sandbox.window.ARCHIVE_HINDI.daughters[id]?.body);
    checkRefs(entry.refs);
  }
  assert(reviews.get('uma').refs.includes('Supaul 2003 · Part 64, PDF p. 11'));
  assert.equal(people.get('uma').status,'family');
  assert(!PEOPLE.some(p => /santhalia/i.test(p.name)));
});

test('portraits are assigned to named profiles with a source and local images exist', () => {
  for (const [id, portrait] of Object.entries(v.portraits)) {
    assert(people.has(id));
    checkRefs([portrait.ref]);
    if (portrait.image) {
      const bytes = readFileSync(join(__dirname, '..', portrait.image));
      assert.equal(bytes.subarray(1,4).toString(), 'PNG');
    }
  }
  assert.equal(people.get('gokul').status, 'record');
  assert.equal(sandbox.window.childLinkStatus(people.get('gokul')), 'family');
  assert(HISTORY.questions.some(q => q.id === 'ganpat-link' && /grandfather/.test(q.title)));
  assert.match(people.get('prem').date, /^Deceased/);
});

test('old register searches have exact source locators and bilingual labels', () => {
  for (const entry of v.oldRegisters) {
    assert(sandbox.window.ARCHIVE_HINDI.oldRegisters[entry.id]?.body);
    checkRefs(entry.refs);
    for (const id of entry.people || []) assert(people.has(id));
  }
  assert(v.oldRegisters.find(entry => entry.id === 'bihar').refs.includes('CS 123 · reproduced list, p. 183'));
  assert(v.oldRegisters.find(entry => entry.id === 'rajasthan').refs.includes('Rajasthan land records · Form O-22, p. 136'));
  const original = v.oldRegisters.find(entry => entry.id === 'rs-family');
  assert.match(original.body, /620_CRCD000726300350\.pdf.*214.*999.*216.*1000/);
  assert(original.people.includes('gokul'));
  assert.equal(v.portraits.nipun.signIn,true);
  assert.equal(v.portraits.nipun.image,undefined);
});

test('Tata descent preserves the missing generation and separate roots', () => {
  assert.equal(people.get('vatika').parent,'bajesh-tata');
  assert.equal(people.get('bajesh-tata').name,'Barjesh Harnathka');
  const rows = sandbox.window.familyRows(PEOPLE,'lalak');
  assert.deepEqual(Array.from(rows,row=>row[0].person.id),['hari','lalak-parent','lalak']);
  assert.equal(people.get('lalak-parent').role,'Name unknown');
  assert.equal(PEOPLE.filter(p=>p.parent==='ganpat').length,3);
});
test('Jharkhand roll leads support the Ram Niranjan branch without adding namesakes', () => {
  const claims = v.claims;
  for (const id of ['manoj-tata','anand-tata','suresh-tata','rajesh-tata','bajesh-tata']) {
    assert(claims[id]?.length, id);
    checkRefs(claims[id].flatMap(([, , refs]) => refs));
    assert(sandbox.window.ARCHIVE_HINDI.claims[id]?.length, id);
  }
  assert.match(claims['manoj-tata'][0][1], /part 133.*serial 237/);
  assert.match(claims['anand-tata'][0][1], /serial 238/);
  assert.match(claims['suresh-tata'][0][1], /सूर्शन/);
  assert.equal(people.get('manoj-tata').parent,'ram-niranjan');
  assert.equal(people.get('anand-tata').parent,'ram-niranjan');
  assert.equal(PEOPLE.filter(person=>person.parent==='suresh-tata').length,0);
  assert.equal(PEOPLE.filter(person=>person.parent==='rajesh-tata').length,0);
  assert.equal(PEOPLE.filter(person=>person.parent==='bajesh-tata').map(person=>person.id).join(','),'vatika');
  assert(v.nameMatches.some(entry=>entry.name.includes('son of “Sureshn”')));
});
