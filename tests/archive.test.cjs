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
