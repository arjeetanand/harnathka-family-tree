# The Family Archive

A family archive for the Harnathka and Agarwal branches. The [public site](https://arjeetanand.github.io/harnathka-family-tree/) is published from the root of `main` on GitHub Pages. Open `index.html` directly for an offline copy, or start the local server with:

```sh
./run.sh
```

The main address is http://127.0.0.1:4002. Test instances use ./run.sh 5002 or ./run.sh 6002. The script restarts only a listener with this archive’s server command. The server accepts loopback connections and serves the archive’s allowlisted files.

## Reading and listening

Choose English or हिन्दी in the header. The site remembers the choice in this browser. Each of the 11 sections has a short narration and a written transcript. The bundled MP3s use the Briefly Voice project’s local Kokoro af_heart narrator for English and Hindi. Hindi uses Kokoro’s Hindi pronunciation pipeline with the same speaker. Playback uses local files. Source links open the original documents, where the language and spellings are those of the source.

Family profiles show which facts come from a document or the family. Questions for the family groups open questions and links to the records already found. Manish Kumar remains listed under his documented 2003 voter entry.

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

The family confirms Ganpat Ram as Gokul’s father. The registers document Gokul’s sons. The questions omit the adoption search and the SP office dates, which are only approximate.

Land shows the checked Register II entries first. Use the multiple-row filter for separate entries in one case. Expand area notes for survey differences. Business headings show linked family members. The questions page keeps prompts for relatives separate from title and registration checks.
