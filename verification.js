/* Source locators used by the evidence review. Ages refer to the source year. */
window.FAMILY_VERIFICATION = {
  portraits: {
    arjeet: {ref:'Oracle · Arjeet Anand author bio'},
    shruti: {ref:'XISS · Shruti Harnathka placement profile', image:'assets/portraits/shruti-xiss.png'},
    nipun: {ref:'Nipun Banka · LinkedIn', signIn:true}
  },
  oldRegisters: [
    {
      id:'bihar',
      title:'Alamnagar 72/1 · cadastral khatiyan',
      body:'The Bihar department’s list of unavailable or damaged cadastral khatiyans has Alamnagar at serial 6778 and Gangapur at serial 6773, both on PDF page 183 of a readable reproduction. The department’s original PDF link returned 404. The modern public draft index lists Alamnagar (0287, thana 72/1) and Gangapur (0234, thana 83) separately. The exact correspondence between the old name Shah Alamnagar and mauza 72/1 remains unverified.',
      refs:['Bihar cadastral notice · department announcement','CS 123 · reproduced list, p. 183','Bihar draft khatiyan search']
    },
    {
      id:'search',
      title:'Bihar · names checked and surviving leads',
      body:'The public draft name search in Alamnagar 72/1 returned no holders for गोकुल, गोखूल, गणपत or भजन. A search for प्रेम reproduced khatas 999 and 1000, which name Gokul as Prem’s father. The Gangapur 83 search also yielded no linked holder. Its गनपत results name Ganpat Sah and Ganpati Mochi with different fathers. The draft gives no father for Gokul. The digitized archive requires mobile sign-in. A revisional khatiyan, succession entry or earlier copy could still carry the name.',
      people:['gokul','ganpat','prem'],
      refs:['Bhu Abhilekh · Public Login','Bihar draft khatiyan search','5/7457','5/7458','4/5941']
    },
    {
      id:'map',
      title:'Original survey map · Aalam Nagar 72/1',
      body:'Cadastral sheet 1 (CS1112040507201) lists Aalam Nagar, Kishunganj, Saharsa and pargana Chhāl. The catalogue lists 11 cadastral and seven revisional sheets. The map identifies land parcels. It gives no holder or family names.',
      refs:['DLRS · Aalam Nagar cadastral map, sheet 1','DLRS · survey map catalogue','Bhagalpur gazetteer · Alamnagar, printed p. 157']
    },
    {
      id:'rs-custody',
      title:'Alamnagar 72/1 · revisional register',
      body:'The signed-in Bhu Abhilekh search for Revisional Survey Khatiyan returned seven file entries for Madhepura → Alamnagar → आलमनगर (72/1). The handwritten Continuous Khatian is viewable. The 1965–1966 dates come from RS map sheet 1 (RS1112040507201). Separate searches for Cadastral Survey Khatiyan and Revisional Survey Panji returned “not yet scanned.” The khatiyan’s party-name filter returned a portal error, so a separate entry for Gokul has not been located.',
      people:['gokul','ganpat'],
      refs:['Bhu Abhilekh · Revisional khatiyan search (sign-in)','DLRS · Alamnagar RS sheet 1, 1965–66','BiharBhumi booklet · RS khatiyan, p. 19','Alamnagar Circle Office · district directory']
    },
    {
      id:'rs-family',
      title:'Original RS pages · Prem and Tara’s father',
      body:'In 620_CRCD000726300350.pdf, PDF page 214 (khata 999) records Prem Chand and Tara Chand with father गोखुल अग्रवाल. PDF page 216 (khata 1000) records the father’s name across two lines as गोखुल चन्द अग्रवाल. These are entries about Gokul’s sons. No page naming Gokul’s own father has been established.',
      people:['gokul','prem','tara'],
      refs:['Bhu Abhilekh · Revisional khatiyan search (sign-in)','5/7457','5/7458']
    },
    {
      id:'rs-inventory',
      title:'Revisional scans · inventory and search coverage',
      body:'The seven viewer entries show 2,881 PDF pages in total. File endings and PDF page counts are 348 (432), 349 (419), 350 (336), 351 (491), 352 (447), 353 (365) and the separately named RS file with 349 in its filename (391). The two 349 entries have different page counts. The catalogue returned no item indexed under Gokul, Gokhul Agarwal or Ganpat Ram. A Hindi query returned a portal error. The catalogue searches file metadata and the viewer’s OCR garbles handwriting. Spot checks, including PDF pages 13–16 of file 353, found no entry naming Gokul’s father. The visual review is partial. The official copy form accepts exact page numbers.',
      refs:['Bhu Abhilekh · Revisional khatiyan search (sign-in)','Bhu Abhilekh manual · copy application, PDF p. 16']
    },
    {
      id:'chapoli-candidate',
      title:'Chapoli namesake · Gokul Chand, son of Datt Ram',
      body:'The 2002 roll, part 138 page 6, lists Gokul Chand with father Datt Ram (entry 241), and Surendra Kumar with father Gokul Chand (entry 243, age 52) in the same household. The 2026 roll, part 225 page 4, names a Surendra Kumar with father Gokul Chand (entry 55, age 78). The rolls support a Chapoli namesake lead. Neither links him to Prem Chand, Tara Chand or Alamnagar.',
      refs:['2002 Chapoli roll · Part 138, PDF p. 6','Chapoli 2026 · Part 225, PDF p. 4']
    },
    {
      id:'rajasthan',
      title:'Chapoli · Shajra Nasab genealogy',
      body:'The filled-in Chapoli inventory and genealogy did not surface in the public search. The 2021 notification (PDF page 36) locates Chapoli patwar mandal in the Udaipurwati revenue inspector circle. Form O‑22 (rules PDF page 136) records the year and disposition of each item in the village file. The Udaipurwati Office Qanungo can locate that inventory for village code 071735. Rule 211 directs the genealogical tree and four-year jamabandi to the Sadar Qanungo. If the inventory identifies an original settlement record held in Jaipur, Rule 28(bbb) identifies the Settlement Commissioner’s copy route.',
      people:['ganpat','gokul'],
      refs:['Udaipurwati · Chapoli patwar mandal, PDF p. 36','Rajasthan land records · Form O-22, p. 136','Rajasthan land records · Rule 232, p. 116','Rajasthan land records · p. 111','Rajasthan land records · original settlement copies, p. 9','Jhunjhunu Collectorate · Udaipurwati Tehsil desk, p. 1']
    }
  ],
  // A comparison household only. No link to the Bihar family has been proved.
  khatu: {
    father:['Shyo Pratap','श्यो प्रताप'],
    ganpat:['Ganpat Lal','गणपत लाल',611,79,'Gyarasi','ग्यारसी',612],
    sons:[
      ['Kedar Mal','केदार मल',613,50,'Kamla','कमला',614],
      ['Puran Mal','पूरण मल',615,45,'Savitri','सावित्री',616],
      ['Sita Ram','सीता राम',617,42,'Kiran','किरण',618],
      ['Suresh Kumar','सुरेश कुमार',619,37,'Surgyan','सुरग्यान',620],
      ['Mukesh Kumar','मुकेश कुमार',621,32,'Usha Devi','उषा देवी',622],
      ['Gordhan','गोरधन',624,30]
    ],
    refs:['Khatu · Part 99, p. 15','Khatu · Part 99, p. 16','Court transcript · 14297 & 14303/2025'],
    press:['Rashtradoot · 4 Jan 2023, printed p. 5, PDF p. 8','Hamara Samachar · 9 Apr 2024']
  },
  sharedEvents: {
    showroom: {en:'Sakchi showroom opening · August 2024', hi:'साकची शोरूम का उद्घाटन · अगस्त 2024', people:['balchand','sandeep','neetu'], refs:['The Avenue Mail, 7 August 2024, p. 7']},
    festival: {en:'Shakambhari festival · Jamshedpur', hi:'शाकंभरी उत्सव · जमशेदपुर', people:['sandeep','neetu'], refs:['Shakambhari event']}
  },
  nameMatches: [
    {name:'Manoj Harnathka',hi:'मनोज हरनाथका',clue:'JSERC · page 95, row 42. Parentage unknown.',hindi:'पृष्ठ 95, क्रमांक 42। पिता का नाम नहीं दिया गया।',refs:['JSERC · 2018, p. 95']},

    {name:'Rajesh · possible son of “Sureshn”',hi:'राजेश · “सुरेशन” के संभावित पुत्र',clue:'Jharkhand 2003 search index · part 49, PDF p. 9, serial 392, age 26. The relative is transcribed as “सूर्शन”; no Harnathka surname or link to Sita Ram is shown.',hindi:'झारखंड 2003 खोज-सूची · भाग 49, PDF पृ. 9, क्रमांक 392, उम्र 26। पिता का नाम “सूर्शन” पढ़ा गया है। हरनाथका उपनाम या सीताराम जी से रिश्ता नहीं दिया है।',refs:['Jharkhand 2003 roll search index','Jharkhand index · AC 49, Part 150, p. 9']},
    {name:'Prem Chand · possible son of “Sureshn”',hi:'प्रेम चंद · “सुरेशन” के संभावित पुत्र',clue:'Jharkhand 2003 search index · part 49, PDF p. 9, serial 391, age 28. The relative is transcribed as “सूर्शन”; no Harnathka surname or family link is shown.',hindi:'झारखंड 2003 खोज-सूची · भाग 49, PDF पृ. 9, क्रमांक 391, उम्र 28। पिता का नाम “सूर्शन” पढ़ा गया है। हरनाथका उपनाम या परिवार से रिश्ता नहीं दिया है।',refs:['Jharkhand 2003 roll search index','Jharkhand index · AC 49, Part 150, p. 9']},
    {name:'Amit Agarwal · son of an Anand Kumar Agarwal',hi:'अमित अग्रवाल · आनंद कुमार अग्रवाल के पुत्र',clue:'Jharkhand 2003 search index · part 49, PDF p. 14, serial 636. No record links this household to the family’s Anand, son of Ram Niranjan.',hindi:'झारखंड 2003 खोज-सूची · भाग 99, PDF पृ. 14, क्रमांक 636। इस घर का परिवार के राम निरंजन जी के पुत्र आनंद जी से कोई दर्ज रिश्ता नहीं मिला।',refs:['Jharkhand 2003 roll search index','Jharkhand index · AC 49, Part 99, p. 14']},
    {name:'Naresh Harnathka',hi:'नरेश हरनाथका',clue:'Tatanagar · treasurer of the dharamshala committee in 2015. No family link established.',hindi:'टाटानगर · 2015 में धर्मशाला समिति के कोषाध्यक्ष। रिश्ता अज्ञात है।',refs:['Tatanagar committee · 2015']},
    {name:'Suresh Harnathka',hi:'सुरेश हरनाथका',clue:'Tatanagar · named with Sitaram and Naresh in 2015. No link to Khatu proved.',hindi:'टाटानगर · 2015 में सीताराम और नरेश के साथ नाम है। खाटू से संबंध अज्ञात है।',refs:['Tatanagar committee · 2015']},
    {name:'Sitaram Harnathka',hi:'सीताराम हरनाथका',clue:'Tatanagar · trustee in the 2015 report.',hindi:'टाटानगर · 2015 की खबर में ट्रस्टी।',refs:['Tatanagar committee · 2015']},
    {name:'Abhishek Kumar Harnathka',hi:'अभिषेक कुमार हरनाथका',clue:'Jamshedpur · CA, Harnathka & Associates. Possible match for Abhishek.',hindi:'जमशेदपुर · सीए, हरनाथका एंड एसोसिएट्स। अभिषेक से मिलान बाकी है।',refs:['ASL Industries · 2022, p. 10']},
    {name:'Anubhav Harnathka',hi:'अनुभव हरनाथका',event:'showroom',clue:'Listed among the guests.',hindi:'अतिथियों की सूची में नाम है।'},
    {name:'Tanvi Harnathka',hi:'तन्वी हरनाथका',event:'festival',clue:'Honoured at the festival.',hindi:'उत्सव में सम्मानित हुईं।'},
    {name:'Anand Harnathka',hi:'आनंद हरनाथका',event:'festival',clue:'The report lists Pooja and Anand together.',hindi:'खबर में पूजा और आनंद का नाम साथ लिखा है।'},
    {name:'Pooja Harnathka',hi:'पूजा हरनाथका',event:'festival',clue:'The report lists Pooja and Anand together.',hindi:'खबर में पूजा और आनंद का नाम साथ लिखा है।'},
    {name:'Nivedan Harnathka', hi:'निवेदन हरनाथका', clue:'LinkedIn · Eli Lilly, Bengaluru', hindi:'LinkedIn · एली लिली, बेंगलुरु', refs:['Nivedan · LinkedIn']},
    {name:'Harsh Harnathka', hi:'हर्ष हरनाथका', clue:'ARKA Jain University · MBA project at Tata Steel, Jamshedpur, 2021', hindi:'अर्का जैन विश्वविद्यालय · 2021 में टाटा स्टील, जमशेदपुर में एमबीए प्रोजेक्ट', refs:['ARKA Jain · p. 5']}
  ],
  daughters: [
    {
      "id": "uma",
      "title": "Late Uma · Supaul",
      "people": [
        "uma",
        "anil",
        "sunil"
      ],
      "refs": [
        "Supaul 2003 · Part 64, PDF p. 11",
        "Supaul Times · Sunil, March 2025",
        "Supaul Times · Anil, March 2026"
      ],
      "body": "A possible match appears in the 2003 roll. Uma Devi (46, entry 541) names Gopal Prasad Santhalia as husband. Anil Kumar Santhalia (30, entry 542) and Sunil Kumar Santhalia (27, entry 545) name Gopal as father. Neetu Kumari and Ritu Kumari (543–544) also name him as father. Rinki Santhalia (546) names Anil as husband. These rows give no maternal relationship. Uma’s link to Prem Chand and the reported accounting work remain unverified. The search covered Supaul AC 112 parts 60–86."
    },
    {
      "id": "neelam",
      "title": "Neelam Bohra · Patna",
      "people": [
        "neelam",
        "krishna",
        "nidhi",
        "surbhi"
      ],
      "refs": [
        "BIT Mesra · 2022 list, PDF p. 10",
        "CEO Bihar · old Patna constituencies"
      ],
      "body": "BIT Mesra’s 2022 list names a Krishna Bohra from Patna and gives no parent name. No shared record linked Neelam, Krishna, Nidhi Saraf or Surbhi Bohra. Patna Central part 95 showed unrelated Neelam entries. Other Patna roll downloads returned HTTP 406, leaving citywide coverage incomplete."
    },
    {
      "id": "usha",
      "title": "Usha Agarwal · Surat",
      "people": [
        "usha",
        "vaibhav",
        "shubham"
      ],
      "refs": [
        "Gujarat CEO · 2002 name search"
      ],
      "body": "Gujarat’s 2002 search covered ACs 169–172 (Surat North, East, West and Chorasi). અગ્રવાલ ઉષા returned 17 entries. All 10 entries for ઉષા with relative પ્રેમ recorded Prem as husband. No result named Prem Chand as Usha’s father. The voter searches did not independently verify the children reported by the family."
    },
    {
      "id": "meera",
      "title": "Meera · Naugachia",
      "people": [
        "meera",
        "priyum",
        "happy",
        "meera-third"
      ],
      "refs": [
        "Naugachia 2003 · Part 104 sample",
        "Naugachia · Municipal roll index 2022"
      ],
      "body": "The searchable text of 21 Gopalpur AC 151 parts from 2003 (104–122, 181 and 184) and 63 municipal PDFs from 2022 yielded no household linked to Meera, Priyum and Happy. Some names were hard to read. Meera’s married surname and third child’s name remain unknown."
    },
    {
      "id": "madhuri",
      "title": "Madhuri Agarwal · Raxaul",
      "people": [
        "madhuri",
        "tara"
      ],
      "refs": [
        "Raxaul 2003 · Part 109 sample"
      ],
      "body": "The searchable text of Raxaul AC 10 parts 109–131 from 2003 gave 12 recognizable Madhuri entries. No entry named Tara Chand as her father. Madhuri’s spouse and children remain unidentified."
    },
    {
      "id": "gokul",
      "title": "Prem Chand and Tara Chand’s sisters",
      "people": [
        "gokul",
        "prem",
        "tara"
      ],
      "refs": [
        "2002 Chapoli roll · Part 138, PDF p. 4",
        "2002 Chapoli roll · Part 138, PDF p. 6",
        "2002 Chapoli roll · Part 138, PDF p. 7",
        "2003 Alamnagar roll · Part 52, PDF p. 11",
        "Chapoli · 2026 polling part index",
        "Chapoli 2026 · Part 225 sample"
      ],
      "body": "Chapoli 2002 parts 138–141 and Alamnagar 2003 parts 51–52 yielded no readable daughter entry naming Gokul Chand as father. Chapoli part 138 entries 130 and 242 name Gokul Chand as husband. Entry 247 names a Sushil whose father is Gokul. Alamnagar names Tara Chand as our Sushil’s father. The sisters’ names and married villages remain unknown. Hindi OCR of 337 pages in the 2026 Udaipurwati final roll, parts 225–233, found no readable link. Image quality limits that search."
    },
    {
      "id": "binod",
      "title": "Daughters documented · Alamnagar",
      "people": [
        "binod",
        "nimisha",
        "manisha"
      ],
      "refs": [
        "2003 Alamnagar roll · Part 52, PDF p. 18"
      ],
      "body": "Part 52, PDF page 18 names विनोद अग्रवाल as father of नीमीषा कुमारी (21, entry 803) and मनीषा कुमारी (18, entry 804). Their profiles give the sources for married names and children."
    }
  ],
  sources: {
    'https://bhuabhilekh.bihar.gov.in/bhu-lekh/assets/images/User%20Manual%20Bihar_Public%20Login_%20Version_3.2.pdf#page=16':['Bhu Abhilekh manual · copy application, PDF p. 16'],
    'https://bhuabhilekh.bihar.gov.in/bhu-lekh/dashboard':['Bhu Abhilekh · Revisional khatiyan search (sign-in)'],
    'https://dlrs.bihar.gov.in/dms1/Handler.ashx?val=11%20%20&val2=36%20%20%20&val3=208%20%20&val4=1%20+%20&val5=RS':['DLRS · Alamnagar RS sheet 1, 1965–66'],
    'https://voters.eci.gov.in/eroll/2026/s20/sir-finalroll/30/2026-EROLLGEN-S20-30-SIR-FinalRoll-Revision1-HIN-225-WI.pdf#page=4':['Chapoli 2026 · Part 225, PDF p. 4'],
    'https://biharbhumi.bihar.gov.in/BiharBhumi/CitizenInfoDoc/BiharBhumi-Booklet-V1.1.pdf#page=19':['BiharBhumi booklet · RS khatiyan, p. 19'],
    'https://dlrs.bihar.gov.in/attachments/Training/%28Training%20Material%20Special%20Survey%20ASO%20-%201%29.pdf#page=16':['Bihar survey law · revisional period, PDF p. 16'],
    'https://madhepura.nic.in/whoswho/co-alamnagar/':['Alamnagar Circle Office · district directory'],
    'https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/Revenue-New/Notification/Revenue_2023/KT-1%20%E0%A4%95%E0%A5%8D%E0%A4%B0%E0%A4%AE%E0%A5%8B%E0%A4%A8%E0%A5%8D%E0%A4%A8%E0%A4%A4%20%E0%A4%A4%E0%A4%B9%E0%A4%B8%E0%A5%80%E0%A4%B2%20%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B5%E0%A5%80%E0%A4%B0%20%E0%A4%9C%E0%A5%80%20%28%E0%A4%95%E0%A4%B0%E0%A5%8C%E0%A4%B2%E0%A5%80%29-merged002.pdf#page=36':['Udaipurwati · Chapoli patwar mandal, PDF p. 36'],
    'https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/pdf/Rules/land%20records%20rules%2C1957%20updated%202023.pdf#page=9':['Rajasthan land records · original settlement copies, p. 9'],
    'https://jankalyanfile.rajasthan.gov.in/Content/UploadFolder/DepartmentMenu/Collectorate__Jhunjhunu/10851_SubMenu_02764053-3202-45a5-991e-57e5470d4f1e.pdf#page=1':['Jhunjhunu Collectorate · Udaipurwati Tehsil desk, p. 1'],
    'https://dlrs.bihar.gov.in/dms1/Handler.ashx?val=11%20%20&val2=36%20%20%20&val3=208%20%20&val4=1%20+%20&val5=CS':['DLRS · Aalam Nagar cadastral map, sheet 1'],
    'https://dlrs.bihar.gov.in/dms1/Default.aspx':['DLRS · survey map catalogue'],
    'https://www.linkedin.com/posts/revenue-and-land-reforms-department-govt-of-bihar_biharbhumi-revenueandlandreforms-bihargovernment-activity-7496740432916312064-kRwu':['Bihar cadastral notice · department announcement'],
    'https://www.scribd.com/document/1064721261/CS-123':['CS 123 · reproduced list, p. 183'],
    'https://bhuabhilekh.bihar.gov.in/bhu-lekh/':['Bhu Abhilekh · Public Login'],
    'https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/pdf/Rules/land%20records%20rules%2C1957%20updated%202023.pdf#page=136':['Rajasthan land records · Form O-22, p. 136'],
    'https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/pdf/Rules/land%20records%20rules%2C1957%20updated%202023.pdf#page=116':['Rajasthan land records · Rule 232, p. 116'],
    'https://jkk.artandculture.rajasthan.gov.in/content/ArtandCulture/en/rajasthan-state-archives-bikaner/services/inspection-copying-record-sec.html':['Rajasthan State Archives · Inspection and copies'],
    'https://icvtestingold.nvli.in/system/files/nvli_pdfs/SR165.pdf#page=68':['Bhagalpur settlement report · 1912 scan'],
    'https://dspace.gipe.ac.in/xmlui/bitstream/handle/1/38317/GIPE-017797.pdf?isAllowed=y&sequence=3#page=166':['Bhagalpur gazetteer · Alamnagar, printed p. 157'],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/26/S20_26_138.pdf#page=7':['2002 Chapoli roll · Part 138, PDF p. 7'],
    'https://election.rajasthan.gov.in/ListofPS2026/AC30.pdf#page=10':['Chapoli · 2026 polling part index'],
    'https://voters.eci.gov.in/eroll/2026/s20/sir-finalroll/30/2026-EROLLGEN-S20-30-SIR-FinalRoll-Revision1-HIN-225-WI.pdf':['Chapoli 2026 · Part 225 sample'],
    "https://www.eci.gov.in/eci-backend/public/ER/s04/14%20Supaul/14%20Supaul/14%20Supaul_A112_A1120064.pdf#page=11": ["Supaul 2003 · Part 64, PDF p. 11"],
    "https://www.eci.gov.in/eci-backend/public/ER/s04/21%20Bhagalpur/21%20Bhagalpur/21%20Bhagalpur_A151_A1510104.pdf#page=1": ["Naugachia 2003 · Part 104 sample"],
    "https://www.eci.gov.in/eci-backend/public/ER/s04/02%20East%20Champaran/02%20East%20Champaran/02%20East%20Champaran_A010_A0100109.pdf#page=1": ["Raxaul 2003 · Part 109 sample"],
    "https://bhagalpur.nic.in/nagar-palika-final-prakashan-second-phase-2022/": ["Naugachia · Municipal roll index 2022"],
    "https://ceoelection.bihar.gov.in/PDF/Year_2025/SpecialIntensiveRevision2025/AC%20and%20DIstrict%20%20wise%20comperative%20detail%20of%20Pre%20and%20Post%20Delimitation.pdf#page=4": ["CEO Bihar · old Patna constituencies"],
    "https://chunavsetu-search.gujarat.gov.in/SIRSearch.aspx": ["Gujarat CEO · 2002 name search"],
    "https://bitmesra.ac.in/UploadedDocuments/admadmission/files/List%201%20to%20be%20uploaded.pdf#page=10": ["BIT Mesra · 2022 list, PDF p. 10"],
    "https://www.supaultimes.com/2025/03/blog-post_315.html": ["Supaul Times · Sunil, March 2025"],
    "https://www.supaultimes.com/2026/03/blog-post_83.html": ["Supaul Times · Anil, March 2026"],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/26/S20_26_140.pdf#page=24':['Chapoli · Part 140, p. 24'],
    'https://avenuemail.in/cm-to-inaugurate-basuki-vatika-at-basukinath-on-july-21/':['Tatanagar committee · 2015'],
    'https://www.aslindustries.in/pdf/2022/outcome-of-bm-30may22.pdf#page=10':['ASL Industries · 2022, p. 10'],
    'https://epaper.rashtradoot.com/uploads/newspaper/1274526571RDJaipur-4jan23.pdf#page=8':['Rashtradoot · 4 Jan 2023, printed p. 5, PDF p. 8'],
    'https://www.hamarasamachar.in/rajasthan/https-www-hamarasamachar-in-salasar4':['Hamara Samachar · 9 Apr 2024'],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/34/S20_34_99.pdf#page=15':['Khatu · Part 99, p. 15'],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/34/S20_34_99.pdf#page=16':['Khatu · Part 99, p. 16'],
    'https://juris-codex.com/other-high-courts/2026/dinesh-kumar-sharma-son-of-late-shri-radhakrishan-alias-radhakishan-sharma-vs-state-of-rajasthan.html':['Court transcript · 14297 & 14303/2025'],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/26/S20_26_141.pdf#page=5':['Chapoli · Part 141, p. 5'],
    'https://jainqq.org/booktext/Agarwal_Jati_Ka_Prachin_Itihas/020021':['Vidyalankar · 1938, pp. 266–267'],
    'https://dlrs.bihar.gov.in/CscDistrict.aspx':['Bihar survey · genealogy lookup'],
    'https://dlrs.bihar.gov.in/docs/Form/Prapatra_3_1.pdf':['Genealogy form 3(1)'],
    'https://searcharchives.bl.uk/catalog/040-000150480':['Bhagalpur survey · 1902–10'],
    'https://landrevenue.rajasthan.gov.in/content/dam/landrevenue/revenuedepartment/pdf/Rules/land%20records%20rules%2C1957%20updated%202023.pdf#page=111':['Rajasthan land records · p. 111'],
    'https://www.eci.gov.in/sir/f3/S27/data/OLDSIRROLL/S27/48/S27_48_142.pdf#page=1':['Jamshedpur East · 142, p. 1'],
    'https://www.eci.gov.in/sir/f3/S27/data/OLDSIRROLL/S27/48/S27_48_148.pdf#page=1':['Jamshedpur East · 148, p. 1'],
    'https://www.eci.gov.in/sir/f3/S27/data/OLDSIRROLL/S27/48/S27_48_220.pdf#page=2':['Jamshedpur East · 220, p. 2'],
    'https://voter-search.sujaykumar.net/':['Jharkhand 2003 roll search index','Jharkhand index · AC 47, Part 133, p. 6','Jharkhand index · AC 49, Part 150, p. 9','Jharkhand index · AC 49, Part 99, p. 14'],
    'https://www.ludlowjute.com/pdf/unpaid_dividend/2009-2010.pdf#page=81':['Ludlow · 2009–10, p. 81'],
    'https://www.ludlowjute.com/pdf/unpaid_dividend/2012-2013.pdf#page=71':['Ludlow · 2012–13, p. 71'],

    'https://jserc.org/pdf/tariff_order/jusco2018.pdf#page=95':['JSERC · 2018, p. 95'],
    'https://www.iitr.ac.in/convocation2019/Medals.html':['IIT Roorkee · 2019 medals'],
    'https://www.sxccal.edu/wp-content/uploads/2020/12/NAMES-OF-STUDENTS-WHO-GAVE-ALL-CORRECT-ANSWERS-FOR-THE-QUIZ-ON-HUMAN-RIGHT-SEM-I-and-III_MAIN-CAMPUS.pdf#page=10':['St. Xavier’s · p. 10'],
    'https://in.linkedin.com/in/nivedan-harnathka':['Nivedan · LinkedIn'],
    'https://arkajainuniversity.ac.in/naac/Criteria%201/1.3.4/1_3_4_DOCUMENTS/MBA/AJU200061.pdf#page=5':['ARKA Jain · p. 5'],
    'https://avenuemail.in/wp-content/uploads/2025/01/The-Avenue-Mail-Jan-14.pdf#page=5':['The Avenue Mail · 14 Jan 2025, p. 5'],
    'https://myneta.info/party/index.php?action=donation&id=14&page=48&year=2021':['Alamnagar · 2021–22, row 1411'],
    'https://www.madhepuraabtak.com/?p=8776':['Madhepura Abtak · 10 May 2019'],
    'https://www.biharcommercialtax.gov.in/bweb/download/cir_noti/CIR/patna%20west%20Division.pdf#page=66':['Patna West VAT · p. 66, row 246'],
    'https://www.biharcommercialtax.gov.in/bweb/download/cir_noti/CIR/patna%20west%20Division.pdf#page=82':['Patna West VAT · p. 82, row 23'],
    'https://censusindia.gov.in/nada/index.php/catalog/43875/download/47566/DH_08_2001_JHU.pdf#page=25':['2001 census · Chhapoli, p. 25'],
    'https://censusindia.gov.in/nada/index.php/catalog/29388/download/32569/23634_1951_JHU.pdf#page=46':['1951 Chapoli · Households, PDF p. 46'],
    'https://censusindia.gov.in/nada/index.php/catalog/29388/download/32569/23634_1951_JHU.pdf#page=47':['1951 Chapoli · Occupations, PDF p. 47'],
    'https://cdn.s3waas.gov.in/s38eefcfdf5990e441f0fb6f3fad709e21/uploads/2018/05/2018051758.pdf#page=23':['Saharsa · Cloth trade, PDF p. 23'],
    'https://cdn.s3waas.gov.in/s38eefcfdf5990e441f0fb6f3fad709e21/uploads/2018/05/2018051758.pdf#page=41':['Saharsa · Grain depot, PDF p. 41'],
    'https://myneta.info/rajasthan2018/candidate.php?candidate_id=3525': ['Khandela · 2018 candidate affidavit summary'],
    'https://censusindia.gov.in/nada/index.php/catalog/29387/download/32568/21817_1961_JHA.pdf#page=60': ['1961 census · Chhapoli, p. 60, row 106'],
    'https://censusindia.gov.in/nada/index.php/catalog/1036/download/3158/DH_2011_0805_PART_A_DCHB_JHUNJHUNUN.pdf#page=139': ['2011 village directory · p. 139, row 20'],
    'https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2140722&lang=2&reg=48': ['ECI release · Bihar 2003 qualifying date'],
    'https://land.bihar.gov.in/Ror2025/ViewRor.aspx': ['Bihar draft khatiyan search'],
    'https://land.bihar.gov.in/Ror2025/docs/RoRHelp.pdf': ['Bihar khatiyan search guide'],
    'https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/38_1_2026.pdf#page=16': ['Bihar Gazette · issue 38, notice 1025, PDF p. 16'],
    'https://www.eci.gov.in/eci-backend/public/ER/s04/15%20Madhepura/15%20Madhepura/15%20Madhepura_A123_A1230051.pdf#page=1': ['2003 Alamnagar roll · Part 51, PDF p. 1'],
    'https://www.eci.gov.in/eci-backend/public/ER/s04/15%20Madhepura/15%20Madhepura/15%20Madhepura_A123_A1230051.pdf#page=12': ['2003 Alamnagar roll · Part 51, PDF p. 12'],
    'https://www.eci.gov.in/eci-backend/public/ER/s04/15%20Madhepura/15%20Madhepura/15%20Madhepura_A123_A1230051.pdf#page=13': ['2003 Alamnagar roll · Part 51, PDF p. 13'],
    'https://www.eci.gov.in/eci-backend/public/ER/s04/15%20Madhepura/15%20Madhepura/15%20Madhepura_A123_A1230052.pdf#page=11': ['2003 Alamnagar roll · Part 52, PDF p. 11'],
    'https://www.eci.gov.in/eci-backend/public/ER/s04/15%20Madhepura/15%20Madhepura/15%20Madhepura_A123_A1230052.pdf#page=18': ['2003 Alamnagar roll · Part 52, PDF p. 18'],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/26/S20_26_138.pdf#page=4': ['2002 Chapoli roll · Part 138, PDF p. 4'],
    'https://www.eci.gov.in/sir/f3/S20/data/OLDSIRROLL/S20/26/S20_26_138.pdf#page=6': ['2002 Chapoli roll · Part 138, PDF p. 6'],
    'https://censusindia.gov.in/nada/index.php/catalog/31768/download/34949/104660_1951.pdf#page=89': ['1951 Bihar census · Earlier registration system'],
    'https://censusindia.gov.in/nada/index.php/catalog/29615/download/32796/22630_1961_SAH.pdf#page=16': ['1961 Saharsa census handbook · Alamnagar thana'],
    'https://des.bihar.gov.in/old/CRS/Jivnak%20Hastak.pdf#page=102': ['Bihar Police Order 186 of 1962 · Printed p. 104, PDF p. 102'],
    'https://archives.bihar.gov.in/': ['Bihar State Archives · Holdings and regional archives'],
    'https://archives.bihar.gov.in/DMS/': ['Bihar State Archives · Digital records portal'],
    'https://madhepura.nic.in/whoswho/alamnagar/': ['Madhepura directory · Alamnagar police station'],
    'https://saharsa.nic.in/divisions/district-administration/page/2/': ['Saharsa directory · District Record Room'],
    'https://madhepura.nic.in/whoswho/bdo-alamnagar/': ['Madhepura directory · Alamnagar block office'],
    'https://madhepura.nic.in/whoswho/ragini-kumari/': ['Madhepura directory · Alamnagar Nagar Panchayat'],
    'https://madhepura.nic.in/notice/nagar-panchayat-aalamnagar-notification/': ['Madhepura · 2021 Alamnagar Nagar Panchayat notification'],
    'https://des.bihar.gov.in/old/CRS/Form-12/2021/August/MADHEPURA.pdf#page=4': ['Bihar Form 12 · August 2021, PDF p. 4, rows 134–135'],
    'https://des.bihar.gov.in/old/CRS/Annual%20Report%20-2022.pdf#page=7': ['Bihar CRS 2022 · Registrar responsibilities, PDF p. 7'],
    'https://dc.crsorgi.gov.in/crs/ReportEvent/ReportBirth': ['Civil Registration System · Online services'],
    'https://des.bihar.gov.in/old/CRS/CRS_mannual.pdf#page=180': ['Bihar civil registration manual · Register retention'],
    'https://pehchan.rajasthan.gov.in/Download/ACT.pdf#page=14': ['Civil registration notifications · 1970 commencement'],
    'https://www.indiacode.nic.in/bitstream/123456789/1682/3/a1969-18.pdf#page=11': ['Registration of Births and Deaths Act · Section 17'],
    'https://betastate.bihar.gov.in/krishi/dyPageview?PageTitleID=1048': ['Bihar Agriculture · Pesticide licence list'],
    'https://betastate.bihar.gov.in/krishi/DyPageView?PageTitleID=10186': ['Bihar Agriculture · Fertiliser licence list'],
    'https://indiapropertyregister.com/city/bihar/patna/ward-28': ['Secondary extract · Patna municipal holdings, Ward 28'],
    'https://pmcptax.bihar.gov.in/pmc/public/property/search_property.html?fwd_url=demand_details': ['Patna Municipal Corporation · Original holding search'],
    'https://www.madhepuraabtak.com/?p=15444': ['Madhepura Abtak · 43rd district foundation anniversary'],
  },
  // id: [part, PDF page, serial, name as read, age, reference person, relationship field]
  roll: {
    shant:[52,11,799,'शान्त देवी',58,'ताराचन्द अग्रवाल','Husband'],
    sushil:[52,11,800,'सुशील कु. अग्रवाल',40,'ताराचन्द अग्रवाल','Father'],
    binod:[52,11,801,'विनोद अग्रवाल',42,'प्रेम चन्द अग्रवाल','Father'],
    minu:[52,18,802,'मीनु हरनाथ',24,'¶नश्याम हरनाथ','Father (F in roll)'],
    nimisha:[52,18,803,'नीमीषा कुमारी',21,'विनोद अग्रवाल','Father'],
    manisha:[52,18,804,'मनीषा कुमारी',18,'विनोद अग्रवाल','Father'],
    manish:[52,18,805,'मनीष कुमार',23,'विनोद अग्रवाल','Father'],
    indu:[52,11,806,'इंदू देवी',38,'विनोद अग्रवाल','Husband'],
    ghanshyam:[52,11,807,'¶नश्याम हरनाथकी',30,'प्रेम चन्द अग्रवाल','Father'],
    bimal:[52,11,808,'विमल कुमार हरनाथ',27,'प्रेम चन्द अग्रवाल','Father'],
    sochand:[51,1,61, 'शिवचन्द्र अगवाल',60,'Lakhi Ram Agarwal','Father'],
    'shanti-shiv':[51,1,62, 'शांति देवी',60,'Shivchandra Agarwal','Husband'],
    mahesh:[51,1,63, 'महेश हरनादका',40,'Shivchandra Agarwal','Father'],
    om:[51,1,64, '°मप्रकाश हरनाधका',30,'Shivchandra Agarwal','Father'],
    lalit:[51,1,65, 'ललित कुमार हरनाधका',33,'Shivchandra Agarwal','Father'],
    sambhi:[51,1,66, 'शंभू अगवाल',44,'Shivchandra Agarwal','Father'],
    saroj:[51,1,67, 'सरोज देवी',40,'Shambhu Agarwal','Husband'],
    'chanda-mahesh':[51,1,68, 'चंदा देवी',38,'Mahesh Kumar Agarwal','Husband'],
    'manju-om':[51,1,69, 'मंजु देवी',33,'Om Prakash Harnath','Husband'],
    'sanjhaya-lalit':[51,13,70, 'संझया देवी',22,'Lalit Kumar Agarwal','Husband'],
    nikhil:[51,13,71, 'निखिल कु० अगरवाल',21,'Shambhu Agarwal','Father'],
    ravi:[51,13,72, 'रवी कु० अगरवाल',19,'Shambhu Agarwal','Father'],
    ramniwas:[51,1,73,'रामनिवास अगवाल',62,'श्रीराम अगवाल','Father'],
    gayatri:[51,1,74,'गायत्री देवी',58,'रामनिवास अगवाल','Husband'],
    arvind:[51,1,75,'अरविन्द कुमार हरनाथ',44,'रामनिवास अगवाल','Father'],
    sangeeta:[51,1,76,'संगीता देवी',42,'अरविन्द कुमार हरनाथ','Husband'],
    rajesh:[51,1,77,'राजेश हरनाथ',40,'रामनिवास अगवाल','Father'],
    deepak:[51,1,78,'दीपक हरनाथ',38,'रामनिवास अगवाल','Father'],
    subhash:[51,1,79,'सुभाष हरनाथ',26,'रामनिवास अगवाल','Father'],
    murari:[51,12,80,'Murari Kumar',24,'Ramniwas Agarwal','Father'],
    shyam:[51,12,95,'श्याम कु. हरनाथका',21,'रामनिवास अगवाल','Father'],
  },
  claims: {
    ganpat:[['Father of Gokul and brother of Rameshwar','Family account. Draft Alamnagar searches for गणपत and गनपत did not yield a linked Ganpat Ram. The गनपत result was गनपत कोइरी, father लहु कोइरी, khata 106. The 2002 Chapoli name matches also lacked the required relationship.',['Bihar draft khatiyan search','140','141']]],
    gokul:[['Original revisional khatiyan','Alamnagar 72/1, file 620_CRCD000726300350.pdf. Khata 999, PDF page 214, names गोखुल अग्रवाल as father of Prem and Tara. Khata 1000, PDF page 216, gives गोखुल चन्द अग्रवाल.',['Bhu Abhilekh · Revisional khatiyan search (sign-in)']],['Father of Prem and Tara','Draft khata 999 names गौखूल अग्रवाल in the father/husband field for both men. Khata 1000 uses गोखूल अग्रवाल. Khata 699 uses गोकुलचन्द्र अग्रवाल. Register II repeats the pairing.',['Bihar draft khatiyan search','5/7457','5/7458','4/5941']],['Gokul’s father and birth','The family identifies Ganpat Ram as Gokul’s father. No named original was accessible in the public Alamnagar birth and death register search. The register spelling, page, dates and father’s field remain unknown.',['Bihar State Archives · Holdings and regional archives','Bihar Police Order 186 of 1962 · Printed p. 104, PDF p. 102']]],
    prem:[['Father and name','Draft khata 999 has प्रेमचन्दर् अग्रवाल and father गौखूल अग्रवाल. Khata 1000 has प्रेमचन्द्र अग्रवाल and father गोखूल अग्रवाल. Madhepura Abtak calls the same family’s grandfather प्रेमचंद हरनाथका in the article about the early district office.',['Bihar draft khatiyan search','5/7458','Madhepura Abtak · 43rd district foundation anniversary']]],
    patasi:[['Marriage and age','The family names Patasi Devi as Prem’s wife. A matching birth, marriage or death record has yet to be located.',[]]],
    binod:[['Name and parentage','The voter roll uses Vinod and the mutation pages use Binod Kumar Agrawal. Both name Prem Chand as father. The independent business listings also use Binod. Search both spellings.',['53/96','Business index','Shriram Farm Solutions']],['Children in the voter roll','Part 52, PDF p. 18, serials 803–805 name Vinod as father of Nimisha Kumari, Manisha Kumari and Manish Kumar. The mother’s name is unavailable in these entries.',['2003 Alamnagar roll · Part 52, PDF p. 18']]],
    indu:[['Trade connection','The corporate listing names Indu as a director. The voter entry establishes her recorded spouse, and gives age 38 at the time. The roll does not assign maternity.',['Ridhisidhi Agri Power','2003 Alamnagar roll · Part 52, PDF p. 11']]],
    manisha:[['Maiden name and father','The 2003 roll supports Manisha Kumari as Vinod’s daughter. The Tulsyna spelling, marriage to Govind and their daughter Chahat are from the family. Public professional namesakes did not establish the same family.',['2003 Alamnagar roll · Part 52, PDF p. 18']]],
    nimisha:[['Two different reported ages','Alamnagar reports 21 in 2003 and names Vinod as father. Manesar Ward 19, part 89, serial 552, PDF p. 20, reports निमिषा लाठ as Amit Lath’s wife, age 37 as of 5 October 2024. The family confirmed the Manesar couple. The two reported ages disagree, so a birth year cannot be chosen from them.',['2003 Alamnagar roll · Part 52, PDF p. 18','2024 Manesar roll, p. 20']]],
    amit:[['Recorded spouse','Manesar Ward 19, part 89, serial 552 is Nimisha’s row. It names Amit in the husband field. Age 37 applies to Nimisha. The same-name work profile is a separate possible match.',['2024 Manesar roll, p. 20','CA Amit Lath · LinkedIn']]],
    manish:[['Manish Kumar in the 2003 roll','Part 52, PDF p. 18, serial 805 records age 23 and names Vinod Agarwal as father. Family identification under this name remains open.', ['2003 Alamnagar roll · Part 52, PDF p. 18']]],
    ghanshyam:[['Age and birth date','The original roll records age 30. The family’s 16 April 1971 date gives age 31 on 1 January 2003, the qualifying date in ECI’s release. Both are retained as recorded. Register II uses both Harnathka and Agarwal and gives Prem Chand as father.',['2003 Alamnagar roll · Part 52, PDF p. 11','ECI release · Bihar 2003 qualifying date','31/2808','9/4493','54/79']],['Bhagalpur and Ranchi','His public profile gives Tilka Manjhi Bhagalpur University, 1987–1990, and Harnathka Marketing in Ranchi. The family confirms the business connection. The university listing is a profile claim.',['public LinkedIn listing','seed company listing']]],
    minu:[['Spouse supported; electoral entry disputed','Religare row 893 lists Minu as wife of Ghanshyam. The possible 2003 entry is in the same house and section as Ghanshyam’s. It lists F (father) and M (male), so the roll’s age 24 remains an unresolved entry. The 5 October 1978 date comes from the family.', ['Religare row 893','2003 Alamnagar roll · Part 52, PDF p. 18']]],
    arjeet:[['Work and parentage','Oracle author page and public professional profile identify Arjeet. His parentage is from the family account.', ['Oracle · Arjeet Anand author bio','Arjeet Anand · LinkedIn']]],
    shruti:[['Age from a placement brochure','The XISS 2022–24 placement brochure, PDF p. 72, gives Shruti Harnathka as 23. It gives no age reference date or parents. The program and internship match the Shruti Banka profile. The sibling and spouse relationships come from the family.', ['XISS · Shruti Harnathka placement profile','Shruti Banka · LinkedIn']]],
    nipun:[['Professional identity','The university booklet and professional profile support the civil engineering connection. The family supplied his relationship to Shruti. No age is given by these sources.', ['University of Manchester · Nipun Banka graduation listing','Nipun Banka · LinkedIn']]],
    bimal:[['Patna business','Arjeet identifies Bimal as the operator at SP Verma Road. The licence confirms the office address. Legal ownership remains open.',['Bihar Agriculture Department · VNR Seeds licence']],['Father and daughter in the Gazette','Issue 38, notice 1025, PDF p. 16 names BIMAL KUMAR HARNATHKA, identifies Premchand Agrawal as his father and identifies Vedika as his daughter. The voter roll and mutation support Bimal/Vimal spellings for the same person.',['Bihar Gazette · issue 38, notice 1025, PDF p. 16','54/80','2003 Alamnagar roll · Part 52, PDF p. 11']]],
    nitu:[['Shared business and municipal entries','A corporate directory names Nitu as a director. A third-party Ward 28 property-tax extract lists Nitu and Bimal together, consistent with the family account. The official holding lookup did not load. The extract is a holding lead.',['Ridhisidhi Agri Power','Secondary extract · Patna municipal holdings, Ward 28','Patna Municipal Corporation · Original holding search']]],
    vedika:[['Official name-change notice','The original Gazette identifies Vedika as Bimal Kumar Harnathka’s daughter and gives the adopted spelling VEDIKA AGARAWAL. Notice 1025, affidavit 13 August 2026, PDF p. 16. Age and birth date are absent.',['Bihar Gazette · issue 38, notice 1025, PDF p. 16']]],
    tara:[['Older land and father field','Khata 699 records ताराचन्द्र अग्रवाल and गोकुलचन्द्र अग्रवाल in the father/husband field, with plot 3145. Khata 999 lists Tara with Prem. The record names Tara as Sushil’s father while the family supplies the adoption history.',['Bihar draft khatiyan search','4/5941','54/38']],
    ],
    shant:[['Adoption history','The roll documents Tara as Shant’s husband. The family identifies her as Sushil’s adoptive mother. No adoption paper was found.',['2003 Alamnagar roll · Part 52, PDF p. 11']]],
    'suresh-tata':[['2003 electoral search','Searching the full relative name “Suresh Harnathka” and the user-reported “Sureshn” spelling did not establish a Harnathka household. A loose search found a father transcribed as “सूर्शन”; the same part 49, PDF p. 9, lists Kamli Devi as his wife (serial 390), and sons Rajesh (age 26) and Prem Chand (age 28) (serials 392 and 391). No surname or link to Sita Ram Ji is shown, so they remain outside the tree.',['Jharkhand 2003 roll search index','Jharkhand index · AC 49, Part 150, p. 9']]],
    'bajesh-tata':[['2003 electoral search','No exact relative-name match for “Barjesh Harnath” appeared in the East Singhbhum 2003 index. The broader Barjesh search returned unrelated names without a Harnathka link. Vatika Ji remains the only child reported by the family.',['Jharkhand 2003 roll search index']]],
    'rajesh-tata':[['2003 electoral search','No exact relative-name match for “Rajesh Harnath” appeared in the East Singhbhum 2003 index. A separate Rajesh under the index spelling “सूर्शन” is not linked to this Rajesh Ji or to Sita Ram Ji.',['Jharkhand 2003 roll search index','Jharkhand index · AC 49, Part 150, p. 9']]],
    'manoj-tata':[['Likely match in the 2003 electoral index','The index gives “मनोज कु. अग्रवाल”, age 32, as son of “राम निरंजन अग्रवाल”, part 133, PDF p. 6, serial 237. This matches the family-reported Manoj Ji in the Ram Niranjan Ji branch. The scan still needs a visual check.',['Jharkhand 2003 roll search index','Jharkhand index · AC 47, Part 133, p. 6']]],
    'anand-tata':[['Likely match and children search','The same part 133 page gives “आनन्द अग्रवाल”, age 27, as son of “राम निरंजन अग्रवाल”, serial 238. This matches the family-reported Anand Ji. A separate search result names Amit as a son of “श्री आनन्द कुमार अग्रवाल” in another part, but no record connects him to this Anand Ji. No child has been added. The original page still needs a visual check.',['Jharkhand 2003 roll search index','Jharkhand index · AC 47, Part 133, p. 6','Jharkhand index · AC 49, Part 99, p. 14']]],
    sushil:[['Father and businesses','The original roll and Register II both name Tara as father. The business directory lists Jay Ambay Agency and Balaji Distributor under Sushil. His public profile and dealer listings support the Hero affiliation. A role title and dealership ownership are separate questions.', ['54/38','Business index','Sushil Kumar Harnathka · LinkedIn','Autocar India · Jay Ambey Agency listing']]],
    seema:[['Spouse and children','The family identifies Seema as Sushil’s second wife. The first spouse’s name, marriage dates and mothers of the children remain open.',[]]],
    rameshwar:[['Recorded spelling','The draft khata 1857 and Register II 7/7105 both give Rameshwar Ram Marwari as Lakhi’s father. The family confirms he was also called Rameshwar Lal. The separate draft khata 1832 names a Rameshwar Ram whose father was Vinhu Ram. That account remains separate.',['Bihar draft khatiyan search','7/7105','7/6990']]],
    lakhi:[['Parent and son on plot 3002','Khata 1857 identifies लक्खी राम माड़वाड़ी with father रामेश्वर राम माड़वाड़ी. Register II 9/3966 lists Shivchandra as Lakhi’s son on the same khesra. The paths through Ramniwas and Bal Chand still have conflicts.',['Bihar draft khatiyan search','7/7105','9/3966','10/911','11/3964']]],
    sochand:[['Likely alias','The government records call him Shivchandra and consistently give his father as Lakhi Ram. The matching sons support the family’s Sochand identification. The sources still use different given names.',['9/3966','2003 Alamnagar roll · Part 51, PDF p. 1']]],
    sambhi:[['Shambhu candidate','Part 51 serial 66 names Shambhu as Shivchandra’s son. Nearby rows name Saroj as wife of Shambhu and Nikhil and Ravi with father Shambhu. The family nickname Sambhi and the age gap between the recorded father and son still need confirmation.',['2003 Alamnagar roll · Part 51, PDF p. 1','2003 Alamnagar roll · Part 51, PDF p. 13']]],
    balchand:[['Two namesake tests','Family and Jamshedpur sources connect Bal Chand to Sandeep. Alamnagar Register II 11/3964 has Balchand Ram with father Khiri Ram, which does not establish the family connection to Lakhi. Lal Chand and Bal Chand are kept separate pending a matching father, household or property.',['11/3964','Ludlow’s published register p. 75','The Avenue Mail, 7 August 2024, p. 7']]],
    sandeep:[['Repeated entries for Balchand Ram','Ludlow’s 2009–10 and 2012–13 registers repeat the same pairing as 2011–12. The column combines father and husband. These are three editions from one issuer.',['Ludlow · 2009–10, p. 81','Ludlow · 2012–13, p. 71']],['Jamshedpur branch','The Ludlow register lists Sandeep and Balchand in its father/husband column. The dated showroom article names both, and the family confirms the branch. None gives his birth date.',['Ludlow’s published register p. 75','The Avenue Mail, 7 August 2024, p. 7']]],
    neetu:[['Possible Jamshedpur spouse','An indexed newspaper affidavit and event report support the pairing. The original affidavit remains unverified. Distinct from Nitu in Bimal’s branch.',['indexed affidavit notice, p. 2','Shakambhari event']]],
    ramniwas:[['Conflicting father names','Register II 10/911 gives Lakhi Ram; 14/858 gives Lakkhi Prasad; 9/3939 gives Ram Nivesh with Lakvir Ram. Electoral 51/73 gives Shri Ram. Draft khatas 1807 and 1080 name different original holders, so their numbers alone cannot resolve the link.',['10/911','14/858','9/3939','2003 Alamnagar roll · Part 51, PDF p. 1','Bihar draft khatiyan search']]],
    murari:[['Likely adjacent household','Serial 80 names a Ramniwas Agarwal as father. The surname is absent for Murari. The original places him in the same section and house as Ramniwas’s serial 73. That supports the link. His mother remains unnamed.',['2003 Alamnagar roll · Part 51, PDF p. 12']]],
    shyam:[['Two voter candidates and a town lead','The voter index identifies Shyam Kumar Harnayka, part 51 serial 838, reported age 18. The original PDF has a separate Shyam candidate at 51/95 with the same father name, reported age 21. The Naugachia article mentions Shyam Harnathka by name. This does not tie the article to either row or establish a holding there.',['ECI historical roll','2003 Alamnagar roll · Part 51, PDF p. 12','Naugachia report']]],
  },
  conflicts: ['minu','nimisha','ghanshyam','manish','sambhi','balchand','ramniwas','murari','shyam','neetu'],
  confirmed: [
    {id:'office-history', title:'Prem Chand’s house near Jeevan Sadan',body:'Madhepura Abtak reports that the SP office rented the neighbouring house for several years before moving to the collectorate by 1989. Its 2023 account names Prem Chand. Exact rental dates are unknown.',refs:['Madhepura Abtak · 10 May 2019','Madhepura historical article'],people:['prem']},
    {id:'gokul-sons',title:'Gokul is named as father of Prem and Tara',body:'The original Continuous Khatian, file 620_CRCD000726300350.pdf, gives गोखुल अग्रवाल on PDF page 214 for khata 999 and गोखुल चन्द अग्रवाल on PDF page 216 for khata 1000. The later Register II entries support the same relationship.',refs:['Bhu Abhilekh · Revisional khatiyan search (sign-in)','5/7457','5/7458','4/5941'],people:['gokul','prem','tara']},
    {id:'sushil-father',title:'The records name Tara Chand as Sushil’s father',body:'Sushil’s 2003 voter entry and Register II both name Tara Chand. No adoption paper was found.',refs:['2003 Alamnagar roll · Part 52, PDF p. 11','54/38'],people:['sushil','tara']},
    {id:'vedika-father',title:'The Bihar Gazette names Bimal as Vedika’s father',body:'Name-change notice 1025 identifies Vedika as Bimal’s daughter and Prem Chand as Bimal’s father.',refs:['Bihar Gazette · issue 38, notice 1025, PDF p. 16'],people:['vedika','bimal','prem']},
    {id:'chapoli-village',title:'Chapoli is listed in the 1951 census',body:'The census names Chapoli as village 58 and gives 681 households. The family’s home address remains open.',refs:['1951 Chapoli · Households, PDF p. 46'],people:[]},
    {id:'partition-cases',title:'Four Alamnagar cases cite deed 3270',body:'The 2023–24 cases list Binod, Sushil, Ghanshyam and Bimal. The certified deed and the exact boundaries of their shares are still needed.',refs:['53/96','54/38','54/79','54/80','Bihar mutation status'],people:['binod','sushil','ghanshyam','bimal']},
    {id:'patna-office',title:'The seed licence lists the SP Verma Road office',body:'The VNR licence gives the Patna address of Harnathka Corporation. The family confirms Bimal ran the office.',refs:['Bihar Agriculture Department · VNR Seeds licence'],people:['bimal']},
  ],
  earlierLandRefs: {
    '999/3164': ['5/7457'],
    '999/4196': ['5/7457'],
    '999/4201': ['5/7457'],
    '999/4222': ['5/7457'],
    '999/4223': ['5/7457'],
    '999/4230': ['5/7457'],
    '999/4232': ['5/7457'],
    '999/4290': ['5/7457'],
    '999/4291': ['5/7457'],
    '999/4292': ['5/7457','31/2808'],
    '999/4293': ['31/2808'],
    '999/7313': ['5/7457'],
    '699/3145': ['4/5941'],
    '1000/4458/7732': ['5/7458'],
    '1928/6593': ['9/4493','9/2792'],
    '1857/3002': ['7/7105','9/3966','9/3939'],
  },
  draftLand: [
    {account:'999',holders:'प्रेमचन्दर् अग्रवाल and ताराचन्द्र अग्रवाल',father:'गौखूल अग्रवाल for both',plots:'3164, 4196, 4201, 4222, 4223, 4230, 4232, 4290, 4291, 4292, 4293, 7313',area:'6.76 acres across 12 draft lines',note:'The displayed sections do not split individual ownership across the two men. Later cases show named amounts on some of the same plots.'},
    {account:'1000',holders:'प्रेमचन्द्र अग्रवाल',father:'गोखूल अग्रवाल',plots:'4458/7732',area:'0.08 acre shown',note:'Case 415 lists Sushil on the same combined plot. Keep the draft holder and later case applicant separate.'},
    {account:'699',holders:'ताराचन्द्र अग्रवाल',father:'गोकुलचन्द्र अग्रवाल',plots:'3145',area:'0.08 acre shown',note:'Case 415 lists an 8-decimal entry on the same plot for Sushil.'},
    {account:'1857',holders:'लक्खी राम माड़वाड़ी',father:'रामेश्वर राम माड़वाड़ी',plots:'3002 · Revisional Survey sheet 07',area:'0.08 acre shown',note:'Register II also lists Lakkhiram on the older page with zero area and Shivchandra with 4 decimals on this plot. Do not add the entries.'},
    {account:'1928, 1069, 1770, 607',holders:'Draft index has different recorded holders',father:'Mixed records',plots:'6593, 2062 / 2301–2303, 4282, and 4458 respectively',area:'Compare with individual mutation rows',note:'Examples of why the source date and named person matter. Khata 1928 gives Shambhu Mahto in the draft index and plot 6593 in Ghanshyam’s 2023 case. The intervening instruments were not available.'},
  ],
  regions: [
    {title:'Patna · Repeated plot reference',body:'VNR’s 2020 licence, page 1, lists khata 117 and khesra 1592 twice. Sale point row 1 is at Harnathka Corporation, SP Verma Road. Godown row 1 is in Ilahibagh, Bairiya. Both are rented. The matching numbers alone establish neither common boundaries nor family title.',refs:['Bihar Agriculture Department · VNR Seeds licence']},
    {title:'Alamnagar · Madhepura district',body:'Draft khatas and individual mutation or jamabandi entries establish recorded names in mauza 72/1. The 46 partition rows name four male applicants. No daughter or spouse is a named applicant on those rows. That search leaves separate deeds and holdings open.',refs:['Bihar draft khatiyan search','53/96','54/38','54/79','54/80']},
    {title:'Madhepura town',body:'Limited Register II searches in municipal mauzas 65, 66, 68 and 69 did not establish a family holding. The local history places the early SP office in a rented house associated with Prem near Jeevan Sadan. No deed or specific plot was located for that house.',refs:['Bihar Register II','Madhepura Abtak · 43rd district foundation anniversary','SP list']},
    {title:'Naugachia · Bhagalpur district',body:'Earlier Register II searches in municipal mauzas 41–44 did not establish a holding. The plot-43 namesake has a different father name. A local news piece names Shyam Harnathka without tying him to the Ramniwas household, a property or a business.',refs:['Bihar Register II','Naugachia report']},
    {title:'Bhagalpur city and Saharsa',body:'Public company and local news searches did not establish a separate branch of Binod’s or Sushil’s businesses in these cities. Ghanshyam’s public profile names Tilka Manjhi Bhagalpur University. Alamnagar appears in the older Saharsa census handbook because district boundaries changed.',refs:['public LinkedIn listing','1961 Saharsa census handbook · Alamnagar thana','1965 Saharsa Gazetteer trade chapter']},
    {title:'Patna · Bimal and Nitu lead',body:'A secondary Ward 28 holding-tax extract, row 2001450, lists Nitu Harnathka and Bimal Harnathka together. The city’s primary lookup did not load. This is a tax listing lead and a registered deed or certified extract is still needed to establish title.',refs:['Secondary extract · Patna municipal holdings, Ward 28','Patna Municipal Corporation · Original holding search']},
  ],
  chapoli: [
    {title:'Ganpat Ram · father or grandfather?',body:'The earlier family account names Ganpat as Gokul’s father. The grandfather possibility would require an intervening parent whose name is still unknown. The three Alamnagar records identify Gokul’s sons. They give no parent for Gokul.',people:['ganpat','gokul'],refs:['5/7457','5/7458','4/5941']},
    {title:'Where does Harnathka come from?',body:'The family says the surname comes from Harnath Ji. His generation is unknown. In 1938, Satyaketu Vidyalankar described Agarwal family names that came from a forebear or a place. See बंक और अल्ल, scans 268–269. The passage does not trace Harnathka. Garg is the family’s gotra. No record places a Harnath seven generations back.',refs:['Vidyalankar · 1938, pp. 266–267']},
    {title:'Ganpat, Har Nath and Gokul namesakes',body:'Part 141 records Ganpat (84, entry 172), father Mangla, and Har Nath (39, entry 173), father Ganpat. Har Nath was around Binod’s generation. The oldest Gokul Chand in the Chapoli parts was 77 (part 138, entry 241), with father Datt Ram. The two elders’ ages are seven years apart. Those entries give no support to a grandfather–grandson match and no link to our Gokul.',refs:['Chapoli · Part 141, p. 5','2002 Chapoli roll · Part 138, PDF p. 6','2003 Alamnagar roll · Part 52, PDF p. 11']},
    {title:'Where to look in older records',body:'The Bhagalpur gazetteer places Alamnagar in pargana Chhāl. The 1912 settlement report, PDF page 68, says cultivators in Shah Alamnagar and Gangapur received separate khatians. Shah Alamnagar’s relationship to today’s mauza 72/1 is undetermined. In Chapoli, Rule 211 points to the village file index and the शजरा नसब (genealogy) sent to the Sadar Qanungo. These sources locate record series. A family entry still needs to be found. Bihar’s online genealogy lookup requires a filing reference.',refs:['Bhagalpur gazetteer · Alamnagar, printed p. 157','Bhagalpur settlement report · 1912 scan','Rajasthan land records · p. 111','Bihar survey · genealogy lookup','Genealogy form 3(1)']},
    {title:'Mother, wife and age',body:'Gokul’s mother, wife and dates remain unknown. The family remembers Patasi Devi as Prem’s wife.'},
    {title:'Two documented sons',body:'Alamnagar Register II names गोखुल अग्रवाल on the joint page 5/7457 and Prem’s page 5/7458. Tara’s page 4/5941 reads गोकुल चंद्र अग्रवाल. No additional child has been verified.',people:['prem','tara'],refs:['5/7457','5/7458','4/5941']},
    {title:'Where did they live?',body:'Family memory points to Chapoli in Udaipurwati, Jhunjhunu. The census lists Chhapoli in 1961. Village codes are 00750500 (2001) and 071735 (2011). The family’s street, house and migration year remain unknown.',refs:['1961 census · Chhapoli, p. 60, row 106','2011 village directory · p. 139, row 20','Gazette of India, p. 2940']},
    {title:'From cloth to seeds',body:'Relatives remember a cloth shop in Alamnagar. Later listings link Binod to Mahabir Traders, called Mahavir at home. The old shop’s founder and any Chapoli business connection remain unverified.',refs:['Thacker’s directories for 1940–41','Business index','Shriram Farm Solutions']},
  ],
  // Chapoli namesakes only. Part, PDF page, serial, reported age, father.
  chapoliRoll: [
    [138,4,128,42,'Sanwar Mal'], [138,6,241,77,'Datt Ram'],
    [139,4,162,58,'Devi Sahay'], [139,8,294,21,'Mangal Chand'],
    [141,22,875,22,'Kalu Ram'], [141,26,1052,31,'Bheru Ram'],
  ],
  civil: [
    {title:'Gokul Chand Ram and Ganpat Ram',body:'The public Bihar Archives holdings and digitized listings yielded no named Alamnagar volume or page to inspect. The digital records portal leads to a sign-in. FamilySearch’s 1984 Bihar volume is a pilgrimage genealogy with restricted images. Gokul’s exact civil register spelling, volume, page, serial, dates and father’s field are unknown. Ganpat Ram remains the family account.',refs:['Bihar State Archives · Holdings and regional archives','Bihar State Archives · Digital records portal','Pandit Rajendra Sharma, volume 20, labeled 1984']},
    {title:'Exact spellings in the land records',body:'Alamnagar draft khata 999 gives गौखूल अग्रवाल as father of Prem and Tara. Khata 1000 gives गोखूल अग्रवाल for Prem. Khata 699 gives गोकुलचन्द्र अग्रवाल for Tara. These spellings help identify Gokul in older books. Search forms for his reported father include Ganpat Ram, गणपत राम and गनपत राम.',refs:['Bihar draft khatiyan search','5/7457','5/7458','4/5941']},
    {title:'Older police books and district custody',body:'The 1951 census, PDF p. 89, describes rural police reporting from 1892. The 1961 handbook, PDF p. 16, identifies Alamnagar thana and its coverage of Alamnagar and Chausa. Use Bhagalpur for the period before Saharsa district formed in 1954, Saharsa for 1954–1981 and Madhepura from 1981 when tracing custody. The thana, district record rooms and Bhagalpur Regional Archives are leads. No transfer or surviving volume was confirmed.',refs:['1951 Bihar census · Earlier registration system','1961 Saharsa census handbook · Alamnagar thana','District history','Madhepura directory · Alamnagar police station','Saharsa directory · District Record Room','Bihar State Archives · Holdings and regional archives']},
    {title:'Panchayat registers after the change',body:'Bihar Police Order 186 of 1962 cites letter 314 of 22 February 1957 appointing Panchayat Sewaks as birth and death registrars. Its correction limits the change to areas covered by Gram Panchayats. The Alamnagar block office can identify the relevant predecessor office. A 2021 return lists Alamnagar North and South, and the district separately published a Nagar Panchayat notification. Which office inherited the older books remains open.',refs:['Bihar Police Order 186 of 1962 · Printed p. 104, PDF p. 102','Madhepura directory · Alamnagar block office','Bihar Form 12 · August 2021, PDF p. 4, rows 134–135','Madhepura · 2021 Alamnagar Nagar Panchayat notification','Madhepura directory · Alamnagar Nagar Panchayat']},
    {title:'Later civil registration',body:'The national Act commenced in Bihar and Rajasthan on 1 April 1970. The public CRS page offers registration services. An older entry needs a search by the registrar for the place of the event, and the Madhepura district registrar can help identify that office locally. Once a match is found, ask for the exact field wording, year, register, page or folio and entry number, along with any available certified extract.',refs:['Civil registration notifications · 1970 commencement','Civil Registration System · Online services','Registration of Births and Deaths Act · Section 17','Bihar CRS 2022 · Registrar responsibilities, PDF p. 7']},
    {title:'Other elders to check',body:'No original birth or death entry was located for Prem Chand, Tara Chand, Ganpat Ram, Rameshwar Lal, Lakhi Ram, Patasi Devi or Shant Devi. Prem’s Rajasthan birth and death before 1999 come from the family. Tara was deceased by the 2023 land filing. The evidence review gives each elder’s spelling and source where land or electoral records exist.',refs:['5/7458','4/5941','54/38','7/7105','9/3966','2003 Alamnagar roll · Part 52, PDF p. 11']},
  ],
};
