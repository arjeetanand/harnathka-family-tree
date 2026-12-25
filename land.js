'use strict';

const schedule = groupSchedule(plots);
const landCases = [
  {number:'395', person:'binod', paper:'53/96'},
  {number:'415', person:'sushil', paper:'54/38'},
  {number:'440', person:'ghanshyam', paper:'54/79'},
  {number:'455', person:'bimal', paper:'54/80'},
];
const caseDetails = new Map(landCases.map(entry=>[entry.number,entry]));
const landSearch = $('#plot-query');
const landApplicant = $('#plot-person');
const landFilters = $('#plot-filters');
const plotResults = $('#plot-results');
let landFilter = 'all';
let activePlot = schedule.find(group=>group.khesra==='4196');

const decimals = row => Number(row.acres)*100 + Number(row.decimals);
const areaLabel = value => String(Number(value.toFixed(5)));
const paperLabel = label => t('Register II '+label, 'रजिस्टर II '+label);
const plotLocality = () => t('Alamnagar, Madhepura district, Bihar', 'आलमनगर, ज़िला मधेपुरा, बिहार');

function plotWarning(group) {
  const point = additions.plotPoints[group.khesra];
  const total = [...group.cases.values()].flat().reduce((sum,row)=>sum+decimals(row),0);
  if (group.identicalArea && group.khesra === '2301') return t(
    'Sushil’s case has two entries of 31 decimals and one of 28. The two 31-decimal entries use slightly different boundary wording. Check deed 3270 for the shares.',
    'सुशील के मामले में 31 डिसमिल की दो पंक्तियाँ और 28 डिसमिल की एक पंक्ति है। 31 डिसमिल वाली पंक्तियों में चौहद्दी का विवरण थोड़ा अलग है। हिस्से जानने के लिए दस्तावेज़ 3270 देखें।');
  if (point && total > point.decimals) return t(
    'The register entries add up to '+areaLabel(total)+' decimals. Naapi estimates '+point.decimals+' for the whole plot. Check the surveyed area and deed.',
    'रजिस्टर की पंक्तियाँ जोड़ने पर '+areaLabel(total)+' डिसमिल हैं। नापी में पूरे प्लॉट का अनुमान '+point.decimals+' है। सर्वे का रकबा और दस्तावेज़ जाँचें।');
  if (group.repeated) return t(
    'One case lists this plot on several lines. The deed can clarify which portions each line describes.',
    'एक मामले में इस प्लॉट की कई पंक्तियाँ हैं। हर पंक्ति किस हिस्से की है, यह बँटवारे के दस्तावेज़ से पता चलेगा।');
  if (group.khesra === '6593') return t(
    'The 212-decimal entry in case 440 repeats the area on earlier page 9/4493. Page 9/2792 lists zero. Check the earlier papers below.',
    'मामला 440 में 212 डिसमिल का वही रकबा है जो पुराने पन्ने 9/4493 में है। पन्ना 9/2792 में शून्य दर्ज है। नीचे पुराने कागज़ देखें।');
  if (group.khesra === '4458/7732') return t(
    'The register has one combined entry. Both survey labels are shown below. The deed can clarify the portion.',
    'रजिस्टर में दोनों नंबर एक ही पंक्ति में हैं। नीचे दोनों नक्शे हैं। हिस्सा बँटवारे के दस्तावेज़ से पता चलेगा।');
  if (group.khesra === '4196') return t(
    'Naapi flagged a gap in its traced outline. Check the official survey sheet for the boundary.',
    'नापी से बनी रेखा में एक हिस्सा खुला है। सीमा के लिए सरकारी सर्वे शीट देखें।');
  return '';
}
function visiblePlots() {
  return schedule.filter(group => {
    if (landApplicant.value && !group.cases.has(landApplicant.value)) return false;
    if (landFilter === 'shared' && !group.shared || landFilter === 'repeated' && !group.repeated) return false;
    const persons = [...group.cases.keys()].map(number=>peopleById.get(caseDetails.get(number).person));
    return fieldMatch(landSearch.value,group.khata,group.khesra,...persons.flatMap(person=>[
      person.name,person.aliases,hindi.people?.[person.id]?.name
    ]));
  });
}
function renderPlotList({ keepSelection = false } = {}) {
  const visible = visiblePlots();
  if (!keepSelection && !visible.includes(activePlot)) activePlot = visible[0];
  $('#plot-count').textContent = t(visible.length+' of '+schedule.length+' plots', schedule.length+' में से '+visible.length+' प्लॉट');
  const locality = '<small>'+t('Alamnagar, Madhepura','आलमनगर, मधेपुरा')+'</small>';
  const rows = visible.map(group => {
    const current = group === activePlot ? ' aria-current="true"' : '';
    return '<li><a href="'+plotHash(group)+'"'+current+'><span><strong>'+t('Plot ','प्लॉट ')+escape(group.khesra)+'</strong>'+
      '<small>'+t('Khata ','खाता ')+escape(group.khata)+'</small>'+locality+'</span><span class="plot-flags">'+
      (group.shared ? '<small class="shared-tag">'+group.cases.size+' '+t('applicants','आवेदक')+'</small>' : '')+
      '</span>'+icon('arrow')+'</a></li>';
  }).join('');
  const historicMatch = landSearch.value.trim() && !landApplicant.value && landFilter === 'all' &&
    fieldMatch(landSearch.value,'3002 1857 Lakhi Ram Shivchandra लखी राम शिवचन्द्र');
  const historic = historicMatch ? '<li><a href="#historic-plot"><span><strong>'+t('Plot 3002','प्लॉट 3002')+
    '</strong><small>'+t('Khata 1857','खाता 1857')+'</small>'+locality+'</span><small>'+t('Earlier record','पुराना रिकॉर्ड')+'</small>'+icon('arrow')+'</a></li>' : '';
  if (!visible.length && historicMatch) $('#plot-count').textContent = t('One earlier plot','एक पुराना प्लॉट');
  plotResults.innerHTML = rows || historic ? rows+historic : '<li>'+empty(t('No plots match. Try another number or clear the filters.', 'कोई प्लॉट नहीं मिला। दूसरा नंबर खोजें या सारे विकल्प हटाएँ।'))+
    '<button class="button" type="button" data-clear-plots>'+t('Clear filters','खोज साफ़ करें')+'</button></li>';
  renderParcel(activePlot);
}
function applyPlotFilter(filter) {
  landFilter = filter;
  for (const option of $$('button',landFilters)) option.setAttribute('aria-pressed',String(option.dataset.plotFilter===filter));
}
function clearPlotFilters() {
  landSearch.value = '';
  landApplicant.value = '';
  applyPlotFilter('all');
}
landSearch.addEventListener('input',()=>renderPlotList());
landApplicant.addEventListener('change',()=>renderPlotList());
landFilters.addEventListener('click',event=>{
  const button = event.target.closest('[data-plot-filter]');
  if (!button) return;
  applyPlotFilter(button.dataset.plotFilter);
  renderPlotList();
});
plotResults.addEventListener('click',event=>{
  if (!event.target.closest('[data-clear-plots]')) return;
  clearPlotFilters();
  renderPlotList();
  landSearch.focus();
});

function openPlotFromHash() {
  const group = schedule.find(group=>plotHash(group)===location.hash);
  if (!group) return;
  if (!visiblePlots().includes(group)) clearPlotFilters();
  activePlot = group;
  renderPlotList({keepSelection:true});
}
window.addEventListener('archive-route',openPlotFromHash);
document.addEventListener('click',event=>{
  const link = event.target.closest('[data-open-land]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  clearPlotFilters();
  landApplicant.value = link.dataset.openLand;
  activePlot = visiblePlots()[0];
  renderPlotList();
});

function paperButton(label, title = paperLabel(label)) {
  const source = linkByLabel.get(label);
  return ext(source.url,title,'button paper-button',icon('external'));
}
function plotApplicants(group) {
  return [...group.cases].map(([number,rows])=>{
    const entry = caseDetails.get(number);
    const person = peopleById.get(entry.person);
    const lines = rows.map(row=>areaLabel(decimals(row))).join(' + ');
    return '<li class="paper-row"><div><strong>'+personAnchor(person,'person-link')+'</strong>'+
      '<small>'+t('Case ','मामला ')+number+' <span aria-hidden="true">·</span> '+escape(lines)+' '+t('decimals','डिसमिल')+'</small></div>'+
      paperButton(entry.paper)+'</li>';
  }).join('');
}
function plotMapLinks(labels) {
  return '<div class="plot-map-links">'+labels.map(label =>
    ext(mapURL(coordinates(additions.plotPoints[label])),
      labels.length === 1 ? t('Open approximate map pin','नक्शे पर अनुमानित जगह देखें') :
        t('Approximate pin · Plot ','अनुमानित जगह · प्लॉट ')+label,
      'button',icon('external'))).join('')+'</div>';
}
function renderParcel(group) {
  const mapDetail = $('#map-detail');
  const mapPanel = $('#plot-map-panel');
  if (!group) {
    mapDetail.innerHTML = '<h3 id="plot-heading">'+t('Find a plot','प्लॉट खोजें')+'</h3>'+
      empty(t('Choose a matching plot to see its papers.', 'कागज़ देखने के लिए कोई प्लॉट चुनें।'));
    mapPanel.innerHTML = '';
    return;
  }

  const warning = plotWarning(group);
  const sheet = String(additions.sheets[group.khesra]).padStart(2,'0');
  const images = group.khesra.split('/').filter(label=>additions.plotPoints[label]);
  const earlier = verification.earlierLandRefs[group.khata+'/'+group.khesra] || [];
  const draft = verification.draftLand.find(account=>account.account===group.khata);
  const deedInfo = '<details class="inline-details deed-detail"><summary>'+t('Deed 3270 and case lookup','दस्तावेज़ 3270 और मामले की खोज')+'</summary>'+
    '<p>'+t('The 2023–24 cases cite partition deed 3270 dated 26 April 2023. The certified copy is unavailable. For the case lookup, choose Madhepura and Alamnagar.',
      '2023–24 के मामलों में 26 अप्रैल 2023 का बँटवारा दस्तावेज़ 3270 दर्ज है। प्रमाणित नकल नहीं मिली है। मामला खोजने के लिए मधेपुरा और आलमनगर चुनें।')+'</p>'+
    paperButton('Bihar mutation status',t('Find a mutation case','दाखिल-खारिज मामला खोजें'))+' '+
    paperButton('Certified-copy service',t('Certified copy service','प्रमाणित नकल सेवा'))+'</details>';
  mapDetail.innerHTML = '<div class="plot-title"><div><h3 id="plot-heading">'+t('Plot ','प्लॉट ')+escape(group.khesra)+'</h3>'+
    '<p class="plot-locality">'+plotLocality()+'</p>'+
    '<p>'+t('Khata ','खाता ')+escape(group.khata)+' · '+t('Thana no. 72/1','थाना नंबर 72/1')+
      ' · '+t('RS sheet ','RS शीट ')+sheet+'</p></div>'+
    '<span class="badge record">'+t('Register entry confirmed','रजिस्टर से मिलान हुआ')+'</span></div>'+
    plotMapLinks(images)+
    '<ul class="paper-rows">'+plotApplicants(group)+'</ul>'+
    (earlier.length ? '<div class="earlier-papers"><h4>'+t('Earlier papers for this plot','इस प्लॉट के पुराने कागज़')+'</h4>'+
      '<div class="refs">'+earlier.map(label=>paperButton(label)).join('')+'</div></div>' : '')+
    (draft ? '<p class="reading-note"><a href="#draft-accounts" data-account="'+escape(group.khata)+'">'+
      t('Compare draft khatiyan for khata ','खाते का प्रारूप खतियान देखें ')+escape(group.khata)+'</a></p>' : '')+
    (warning ? '<details class="inline-details"><summary>'+t('Area and boundary notes','रकबे और चौहद्दी की जानकारी')+'</summary><p>'+escape(warning)+'</p></details>' : '')+deedInfo;

  mapPanel.innerHTML = '<div class="plot-map-header"><h4>'+t('Survey map','सर्वे नक्शा')+'</h4>'+
    '<a class="ref" href="#official-survey">'+t('Official sheet','सरकारी शीट')+'</a></div>'+
    images.map(label=>renderSurvey(label, group.khata, sheet)).join('');
}
function renderSurvey(label, khata, sheet) {
  const point = additions.plotPoints[label];
  const alt = t('Naapi survey view of plot '+label,'प्लॉट '+label+' का नापी नक्शा')+' · '+plotLocality();
  const caution = label === '4292' ? t('A previous tracing gave 35.67 decimals. The outlines need checking against the official sheet.',
    'पहले बने नक्शे में 35.67 डिसमिल आए थे। सरकारी शीट से रेखाओं की जाँच बाकी है।') :
    label === '6593' ? t('Two readings put the estimated point about 43 metres apart.',
      'दो अनुमानों में बिंदु लगभग 43 मीटर अलग है।') :
    point.alternate ? t('Alternate RS 03 tracing. Verify against the official sheet.','RS 03 की दूसरी ट्रेसिंग। सरकारी शीट से पुष्टि करें।') : '';
  return '<figure class="survey-figure"><button type="button" class="survey-preview" data-image="'+label+'">'+
    '<img width="2628" height="1917" loading="lazy" src="assets/survey/'+label+'.png" alt="'+escape(alt)+'"><span>'+
    t('Enlarge plot ','प्लॉट बड़ा करके देखें ')+label+'</span></button><figcaption>'+
    '<strong>'+t('Plot ','प्लॉट ')+label+' · '+plotLocality()+'</strong>'+
    '<p>'+t('Khata ','खाता ')+escape(khata)+' · '+t('RS sheet ','RS शीट ')+sheet+' · '+
      t('Naapi estimate for whole plot','नापी में पूरे प्लॉट का अनुमान')+' '+point.decimals+' '+t('decimals','डिसमिल')+'</p>'+
    '<p>'+t('Location and outline are approximate.','जगह और रेखाएँ अनुमानित हैं।')+(caution?' '+caution:'')+'</p></figcaption></figure>';
}
const surveyDialog = $('#survey-dialog');
const fullImage = $('#large-survey');
function setSurveyZoom(zoomed) {
  fullImage.classList.toggle('zoomed',zoomed);
  $('#survey-zoom span').textContent = zoomed ? t('Fit image','पूरा नक्शा देखें') : t('Zoom in','बड़ा करें');
  $('#survey-zoom').setAttribute('aria-pressed',String(zoomed));
}
$('#survey-zoom').addEventListener('click',()=>setSurveyZoom(!fullImage.classList.contains('zoomed')));
$('#land').addEventListener('click',event=>{
  const button = event.target.closest('[data-image]');
  if (!button) return;
  const label = button.dataset.image;
  $('#survey-title').textContent = t('Survey map for plot ','प्लॉट का सर्वे नक्शा ')+label;
  fullImage.alt = t('Survey map for plot ','प्लॉट का सर्वे नक्शा ')+label;
  fullImage.src = 'assets/survey/'+label+'.png';
  setSurveyZoom(false);
  surveyDialog.showModal();
});

function renderLandNotes() {
  $('#historic-survey').innerHTML = '<p class="plot-locality">'+plotLocality()+' · '+t('Thana no. 72/1','थाना नंबर 72/1')+'</p>'+
    plotMapLinks(['3002'])+familyLinks(['lakhi','sochand'])+
    '<div class="refs">'+['7/7105','9/3966'].map(label=>paperButton(label)).join('')+'</div>'+
    renderSurvey('3002', '1857', String(additions.sheets['3002']).padStart(2,'0'))+
    refs(['Naapi · Alamnagar 72/1 map and RS sheet index']);
  const historical = additions.historical.map((entry,index)=>{
    const display = localize(entry,hindi.historical?.[index]);
    return '<article><h3>'+escape(display.title)+'</h3><p>'+escape(display.plots)+'</p><p>'+escape(display.body)+'</p>'+
      familyLinks(entry.ids)+refs(entry.refs)+'</article>';
  }).join('');
  $('#historical-places').innerHTML = historical;
  const expandedRegions = new Set($$('#regional-land details[open]').map(entry=>entry.dataset.region));
  $('#regional-land').innerHTML = verification.regions.map((region,index)=>{
    const display = localize(region,hindi.regions?.[index]);
    return '<details class="disclosure" data-region="'+index+'"'+(expandedRegions.has(String(index))?' open':'')+'><summary><span>'+
      escape(display.title)+'</span>'+icon('chevron')+'</summary><div class="detail-pad"><p>'+escape(display.body)+'</p>'+refs(region.refs)+'</div></details>';
  }).join('');
  const openAccount = $('#draft-land-list details[open]')?.dataset.khata;
  $('#draft-land-list').innerHTML = verification.draftLand.map((item,index)=>{
    const account = localize(item,hindi.draftLand?.[index]);
    return '<details class="evidence-entry" data-khata="'+escape(item.account)+'"'+(openAccount===item.account?' open':'')+'>'+
      '<summary><span><strong>'+t('Khata ','खाता ')+escape(account.account)+'</strong><small>'+escape(account.holders)+'</small></span>'+icon('chevron')+'</summary>'+
      '<div class="evidence-content"><p><strong>'+escape(account.area)+'</strong></p><p>'+t('Father field · ','पिता का नाम · ')+escape(account.father)+'</p>'+
      '<p>'+t('Plots · ','प्लॉट · ')+escape(account.plots)+'</p><p>'+escape(account.note)+'</p>'+refs(['Bihar draft khatiyan search','Bihar khatiyan search guide'])+'</div></details>';
  }).join('');
}
$('#land').addEventListener('click',event=>{
  const account = event.target.closest('[data-account]')?.dataset.account;
  if (!account) return;
  for (const detail of $$('#draft-land-list details')) detail.open = detail.dataset.khata === account;
});
function renderComparison() {
  const headers = landCases.map(({person})=>'<th scope="col">'+escape(named(peopleById.get(person)).split(' ')[0])+'</th>').join('');
  const body = schedule.map(group=>{
    const cell = ({number})=>{
      const rows = group.cases.get(number) || [];
      const values = rows.map(row=>areaLabel(decimals(row)));
      return '<td>'+ (values.length ? values.join(' + ') : '–')+'</td>';
    };
    return '<tr><th scope="row"><a href="'+plotHash(group)+'">'+escape(group.khesra)+'</a><small>'+t('Khata ','खाता ')+escape(group.khata)+'</small></th>'+
      landCases.map(cell).join('')+'<td>'+(group.shared?t('Shared number','साझा नंबर'):'')+
      (group.repeated?' '+t('Multiple rows','कई पंक्तियाँ'):'')+'</td></tr>';
  }).join('');
  $('#comparison-table').innerHTML = '<table><thead><tr><th scope="col">'+t('Plot','प्लॉट')+'</th>'+headers+
    '<th scope="col">'+t('Notes','विवरण')+'</th></tr></thead><tbody>'+body+'</tbody></table>';
  $('#land-summary').innerHTML = landCases.map(entry=>{
    const entries = plots.filter(row=>row.case_number===entry.number);
    const acres = areaLabel(entries.reduce((sum,row)=>sum+decimals(row),0)/100);
    return '<article><h4>'+personAnchor(peopleById.get(entry.person))+'</h4><p>'+acres+' '+t('acres','एकड़')+
      ' · '+t('Case ','मामला ')+entry.number+'</p>'+paperButton(entry.paper)+'</article>';
  }).join('');
}
function renderLand() {
  const applicant = landApplicant.value;
  landApplicant.innerHTML = '<option value="">'+t('All applicants','सभी आवेदक')+'</option>'+landCases.map(entry=>
    '<option value="'+entry.number+'">'+escape(named(peopleById.get(entry.person)))+'</option>').join('');
  landApplicant.value = applicant;
  renderPlotList({keepSelection:true});
  renderComparison();
  renderLandNotes();
}
window.addEventListener('archive-language',renderLand);
renderLand();
openPlotFromHash();
