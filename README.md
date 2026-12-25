# The Family Archive

A family archive for the Harnathka and Agarwal branches. The [public site](https://arjeetanand.github.io/harnathka-family-tree/) is published from the root of `main` on GitHub Pages. Open `index.html` directly for an offline copy, or start the local server with:

```sh
./run.sh
```

The main address is http://127.0.0.1:4002. Test instances use ./run.sh 5002 or ./run.sh 6002. The script restarts only a listener with this archive’s server command. The server accepts loopback connections and serves the archive’s allowlisted files.

## Reading and listening

Choose English or हिन्दी in the header. The site remembers the choice in this browser. Each of the 11 sections has a short narration and a written transcript. The bundled MP3s use the Briefly Voice project’s local Kokoro af_heart narrator for English and Hindi. Hindi uses Kokoro’s Hindi pronunciation pipeline with the same speaker. Playback uses local files. Source links open the original documents, where the language and spellings are those of the source.

In the [family tree](http://127.0.0.1:4002/#family-tree), select a name for the profile or the child count to follow a branch. Family names display with Ji in English and जी in Hindi. Ganpat Ram and Rameshwar Lal appear together as brothers according to the family. The Dwarka Das and Kunj Bihari Lal branches, including their Tata descendants, are also family-reported. The Chapoli → Khuran → Alamnagar route is family memory; Khuran and its dates are unverified. Partners appear beside the person they married. Possible links are labelled. Use Main tree for the three brothers. Follow Sita Ram → Barjesh → Vatika. Hari and Lalak have a separate view until the intermediate parent and connection are known. The [Khatu chart](http://127.0.0.1:4002/#khatu) stays separate. [Surname research](http://127.0.0.1:4002/#chapoli) includes Gokul Chand’s records and the limits of the Chapoli evidence.

The [Alamnagar roll index](http://127.0.0.1:4002/#roll-coverage) groups 2003 records by part and serial. The [Jamshedpur search](http://127.0.0.1:4002/#jamshedpur) lists the parts searched and links to three examples. Tree search separates public name matches with no established relationship (`#name-matches`). Child profiles link both parents only when identified. Manish Kumar remains listed under his documented 2003 voter entry.

## Land papers

Open [Land](http://127.0.0.1:4002/#land). Search using a plot, khata, or applicant name, then choose a result. Each plot shows its locality, khata, thana and RS sheet. The map pin opens the approximate location. The plot pane links each applicant to the exact Bihar Register II page and shows earlier sheets and papers where available. Use [a plot link](http://127.0.0.1:4002/#plot-999-7313) to return to a specific record. The four cases cite deed 3270, whose certified copy remains pending.

The comparison table retains all 46 rows across 22 scheduled keys. The plot pane flags repeated amounts and survey discrepancies. The combined 4458/7732 entry shows both map images. Historical plot 3002 and its papers are also searchable. Map points and outlines are approximate. Use the government survey and deed to check the actual boundaries. The CSV export gives the recorded rows and approximate single-plot points.

The site displays the numbered PNGs in `assets/survey/`. The 29 files in `assets/survey/originals/` preserve the downloaded PNGs, including five alternate captures. The two bundled census scans are under `assets/`, and the source register links to the other original documents.

## Data and checks

People and aliases live in people.js. History and questions live in history.js. records.js and verification.js hold source references, land rows and transcriptions. places-work.js holds survey metadata, business and work sources. hindi.js holds the Hindi text, and narration.js holds audio transcripts. The archive makes no external requests until a source or map link opens.

Run the checks with:

```sh
node --test tests/archive.test.cjs
```

## Saved records

Open Sources and select **Saved copies only**. Each saved link opens a bundled file at the cited page where supported. Original opens the source website. The public archive includes 39 PDFs in `assets/archives/` and 17 printable Register II reports in `assets/papers/`. Register II copies omit scripts and are uncertified. The 1951–2000 election reports give constituency results. The 2002 and 2003 rolls list voters.

The archive also includes saved copies of the Bhagalpur settlement report, Supaul and Raxaul voter rolls, Naugachia voter sample, Khatu part 99, Jamshedpur East parts 142, 148 and 220, the 4 January 2023 Rashtradoot issue, and Rajasthan land record rules. Their original URLs and local filenames are in `archives.js`. GitHub Pages serves the saved copies alongside the source links.

The earlier family account names Ganpat Ram as Gokul’s father. The exact generation remains open. The tree uses a dashed line for that link, and [the research question](http://127.0.0.1:4002/#question-ganpat-link) links the records for the father and grandfather possibilities. The registers document Gokul’s sons. Tarun’s Hyderabad residence is attributed to the family in both languages. The questions omit the adoption search and the SP office dates, which are only approximate.

Land shows the checked Register II entries first. Use the multiple-row filter for separate entries in one case. Expand area notes for survey differences. Business headings show linked family members. The questions page keeps prompts for relatives separate from title and registration checks.

### Ages and family reports

The tree marks Arjeet as “You”. Ages from family birth dates change on birthdays. Estimates project a 2003 roll age to the current year if living. Conflicting roll ages stay in profiles. The latest family account includes Prem Chand’s four daughters, Madhuri, Prashant and Shalini. Two unnamed children have placeholders. Bhajan Lal is a research question. The 2003 Jharkhand search index gives likely matches for Manoj and Anand as sons of Ram Niranjan; these remain family-reported profiles until the original pages are checked. A “Sureshn” household and an Anand Kumar Agarwal household stay unlinked.

Open [Daughters’ records](http://127.0.0.1:4002/#daughters-research) for the searches in Patna, Surat, Naugachia, Supaul, Raxaul, Chapoli and Alamnagar. The Supaul voter page identifies a possible household for Uma. Its connection to Prem Chand awaits a record. The archive caches that Supaul PDF and one sample each from Naugachia and Raxaul in `assets/archives/`.

Profiles with a named portrait show **Photo available** in the tree. Arjeet’s profile opens the portrait on Oracle’s author page. Shruti’s profile shows the portrait from XISS and links to the original brochure page. “Deceased” is used for known deceased relatives.

The ancestry page links the saved 1912 Bhagalpur settlement report and Rajasthan land-record rules. These PDFs are stored locally under `assets/archives/`.

Open [Old registers](http://127.0.0.1:4002/#old-registers) for the cadastral notice, current survey searches and Chapoli village-file locator. [Family photos](http://127.0.0.1:4002/#photo-sources) links to the named portraits and records the photo search. Nipun’s profile links to LinkedIn and may require sign-in.

The old-register notes record the signed-in Alamnagar 72/1 catalogue results and the original RS scan for khatas 999 and 1000, file `620_CRCD000726300350.pdf`, PDF pp. 214 and 216. The portal provides a viewer and a separate copy request. The filled-in Chapoli inventory and the name of Gokul’s own father remain unverified.

The scan inventory records the seven viewer page counts and the limits of the catalogue name filters. The page counts include overlapping material. The saved Bhu Abhilekh manual explains the official page-range copy request on PDF p. 16.
