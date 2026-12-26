# Synthesis: trace audit of the Commonplace case pages, version 1
**Decision this serves:** whether the public case pages can stay as they are while v1 is frozen (DEC-03), and what the next case must not repeat; **Decider:** owner (solo); **Needed by:** before the next case page is published
**Status:** draft up to ⛔ [step 16: the owner decides each fix]
File: ux/02-research/trace-commonplace-v1.md
Mode: trace; Sessions: N = 0 (none); P0 (designer): the owner's own account is the source of most claims, listed as such; Threshold: rule not set

This is an audit, not research. It counts toward no stage 2 exit, and no later skill reads it as evidence about users.

## Excluded (never counted)
| Item | Where | Tag ([SYNTHETIC] / [Invented]) | Why |
|---|---|---|---|
| The demo writer, her pieces, notes, numbers and quotes | `case.html:114`, `day.html:195`, `data/latest.json` | [Invented] | disclosed as invented on every page |
| Day illustrations from image folders with `gpt` in their names | `day.html:234` onward | [SYNTHETIC], if a model made them | not disclosed; see T-04 in `ux/00-engagement/ai-with-clients-commonplace-v1.md` |

## Trace mode
Formats traced: `case.html`, `day.html`, `pdf/case-pdf.html` (the source of `pdf/Commonplace-case.pdf`), all at commit 6897c99. Claims traced: every figure, every quote, every research claim and every claim about built behaviour. Plain description of screens and design rationale was not split into claims in this version 🔴.
Sources allowed: assumed, 🔴 not confirmed by owner: the v1 code and data (`index.html`, `data/latest.json`, `README.md`), the files in `ux/02-research/`, and the two outside sources opened in `ux/02-research/desk-research-commonplace-v1.md`.

### Summary
| Status | Count |
|---|---|
| traced | 7 |
| illustrative (disclosed) | 1 |
| thin | 2 |
| mismatch | 7 |
| untraced | 2 |
| untraced: source not in reach | 3 |
| synthetic | 0 |

Blocking: 1. C-10 (the calendar promise fails on the public demo) 2. C-12 (metric labels name other metrics) 3. C-06 (a research figure with the wrong group and no source in reach); Ready: no

### Claims
| C | Format and page | Where (title, body, caption, chart, note) | Claim as written | Source (file:line) | Status | Note |
|---|---|---|---|---|---|---|
| C-01 | `case.html:102` | facts row | "Built with AI-assisted coding (Claude Code)" | owner's account only | thin | P0; and see C-02 |
| C-02 | `day.html:191` | facts row | "Built with Figma, AI-assisted coding (Claude Code)" | owner's account only | mismatch | two formats name different tools; neither names image generation |
| C-03 | `case.html:163` | section title | "Seven screens, one morning" | `index.html:315` lists 13 menu entries; `day.html:377` "Twelve screens, one loop" | mismatch | seven is the case's scope (`pdf/case-pdf.html:123`), twelve is the menu without Social; the title reads as the product's size |
| C-04 | `case.html:137`, `pdf/case-pdf.html:149` | body | "eight steps. Five of them are hers, one belongs to AI, and two run on their own" | `case.html:143-150` lists eight steps | thin | "Index: one tap to Search Console" is a tap, and the app's own How it works marks "Ask Google to index" as the writer's step (`index.html:580`); then the split is six, one, one |
| C-05 | `day.html:331` | body | "Desk research in November 2026: 34 sources and a Google Trends check" | `day.html:358`: 5 + 5 + 19 + 5 = 34; the notes themselves are not in v1 | untraced: source not in reach | the page's own count adds up; the sources behind it cannot be opened |
| C-06 | `day.html:359` | diagram card | "Only 6% of independent writers live on it." | desk research E-01 | mismatch | the survey's base is 522 self-identified creator journalists; the figure was not found in the release; full report not in reach |
| C-07 | `day.html:360` | diagram card | "Substack says 15 people clicked… Medium says 2." | desk research E-02 | traced | word for word, a writer's post of 2023-02-10; one writer, one pair of links |
| C-08 | `case.html:182` | body | "one of them showed volume for 7 searches out of 931" | none in v1 | untraced: source not in reach | the owner's keyword export |
| C-09 | `day.html:372` | source line | "Write Up, 2024" | none | untraced | names no title, author or link |
| C-10 | `case.html:175`, `day.html:307`, `pdf/case-pdf.html:248` | body | "A plan that missed its date turns red with one action: move it." | `index.html:361-365`, `data/latest.json` (calendar) | mismatch | on the public demo, plans from the data file keep the flag written on 2026-11-25; on 2026-12-23 three past plans (2026-11-28, 2026-12-03, 2026-12-10) show as Planned. Only plans added in the browser turn red |
| C-11 | `pdf/case-pdf.html:214` | numbered caption | "Four counters: needs you now, due this week, seeds to grow, missed the date." | `index.html:374` | mismatch | "due this week" counts only future data plans, so it reads 0 on the demo from 2026-12-11 on; same cause as C-10 |
| C-12 | `pdf/case-pdf.html:213` | numbered caption | "Reads, views, new followers, pieces live" | `index.html:379-381` show the fields `clicks`, `impr`, `apply_clicks` | mismatch | the labels name other metrics than the fields they show (search clicks as Reads, an apply-click field as New followers); the definition goes to ux-success-metrics |
| C-13 | `case.html:178` | body | "with twelve weeks of views" | `data/latest.json` articles, `weekly` holds 12 points | traced | |
| C-14 | `case.html:182`, `pdf/case-pdf.html:279` | body | "Five reader types" | `data/latest.json` audiences, 5 personas | traced | demo content |
| C-15 | `case.html:184` | body | "One line, short third person, short first person, CV line, speaker intro." | `data/latest.json` profile, 5 bios | traced | demo content |
| C-16 | `case.html:172` | body | "Ideas come from five sources: her notes, readers' questions, search demand, keywords with no piece yet and the digests she follows." | `data/latest.json` ideas: sources `gsc`, `keys`, `pain`, `painmap`, `telegram` | mismatch | notes are not a source of the idea list; they feed Empty head (`data/latest.json` empty_head) |
| C-17 | `pdf/case-pdf.html:315` | card | "No horizontal scroll at 390 pixels, checked on every screen" | none | untraced | no record of the check; ux-accessibility-review checks reflow |
| C-18 | `case.html:114`, `day.html:195` | body | "every number, note and quote in the demo are invented" | `README.md:5` | illustrative (disclosed) | |
| C-19 | `day.html:331`, `pdf/case-pdf.html:124` | body | "No interviews and no user tests yet"; "user testing with other writers is the next step" | `ux/02-research/synthesis-commonplace-v1.md` (0 of 0) | traced | the honest status holds |
| C-20 | `case.html:218` | body | "The real version already collects my data every morning on its own" | the private version, not in v1 | untraced: source not in reach | the demo itself has no scheduled job (`case.html:211`) |
| C-21 | `case.html:112` against `pdf/case-pdf.html:117` | body | "I write long articles for a website every week" / "I planned to write my own pieces … and kept not getting to it" | owner's account | traced | both are P0 statements and both can be true; the two formats tell the origin differently, see the fix list |
| C-22 | `pdf/case-pdf.html:261` | caption | "Five groups: Working, growing, waved and faded, let it go?, new" | `data/latest.json` articles, five group codes | traced | |

### Quotes
| C | As written | In source (code and time, or page and access date) | Match / mismatch |
|---|---|---|---|
| C-07 | "Substack says 15 people clicked… Medium says 2." | lindac.substack.com, "Medium & Substack Stats Don't Match", accessed 2026-12-23: "Substack says 15 people clicked the 'friend' link. Medium says 2." | match: the ellipsis marks the cut |

### Numbers register and hedges
| Figure as written | Claim | Source | Base | Period | Status | Mismatch note |
|---|---|---|---|---|---|---|
| "34 sources" | desk research | `day.html:358` sums to 34 | sources read by the owner | November 2026 | untraced: source not in reach | |
| "6%" | writers who live on it | Muck Rack release | 522 creator journalists | April 2025 | mismatch | base names another group; figure not in the opened release |
| "15", "2" | platform counts | writer's post | one writer's two links | February 2023 | traced | |
| "7 searches out of 931" | keyword tool | none | not stated | not stated | untraced: source not in reach | |
| "Seven screens" | case title | `index.html:315` | menu entries | v1 | mismatch | 7 / 12 / 13 across formats |
| "eight steps", "Five", "one", "two" | the loop | `case.html:143-150` | steps | v1 | thin | Index reads as hers |
| "Four counters" | Today | `index.html:374` | demo plans | from 2026-11-25 | mismatch | due this week reads 0 on the frozen data |
| "twelve weeks" | Darlings | `data/latest.json` | weekly points | demo | traced | |
| "Five reader types", "five versions" (bios), "Five groups" | Readers, About me, Darlings | `data/latest.json` | demo items | demo | traced | |
| "five sources" | Ideas | `data/latest.json` | idea sources | demo | mismatch | notes not among them |
| "390 pixels" | phone | none | screens | v1 | untraced | |

| Source wording (file:line) | Deliverable wording (format, page) | Kept / lost |
|---|---|---|
| "No interviews and no user tests yet" (`day.html:331`) | `case.html` has no research status line | lost on `case.html`: the long case never says that no user research was done |
| "demo on invented data" (`case.html:104`) | kept on all three formats | kept |

### Fix list
| C | Flag | Fix type | Exact change proposed | Decided (owner role, date) |
|---|---|---|---|---|
| C-10, C-11 | built behaviour contradicts the page | fix the product or the claim | next version: compute "missed" from today's date for every plan; for the frozen demo, add one line under the calendar: "Demo data frozen on 25 Nov 2026." | waits for owner |
| C-12 | labels name other metrics | relabel | next version: label the fields by what they count, or map real fields; definitions in `ux/03-define/success-metrics-commonplace-v1.md` | waits for owner |
| C-06 | wrong group, figure not in reach | rewrite or remove | "Only 6% of creator journalists in a 2025 survey earn their full income from self-publishing", once the full report is opened and quoted; until then remove | waits for owner |
| C-03 | three screen counts | align | "Seven of the twelve screens, one morning" | waits for owner |
| C-02 | tools differ by format, image generation not named | align and disclose | one "Built with" line on every format, with the image model if T-04 is confirmed | waits for owner |
| C-16 | notes not an idea source | rewrite | "Ideas come from readers' questions, search demand, keywords with no piece yet and the digests she follows; Empty head adds her own notes." | waits for owner |
| C-04 | split unclear | rewrite | count Index with her steps, or say it runs on its own | waits for owner |
| C-08, C-05, C-09, C-17, C-20 | not in reach or untraced | add a source or a hedge | link the research notes, name "Write Up, 2024" fully, or remove the figures | waits for owner |
| hedge lost | `case.html` lacks the research status | add | the line from `day.html:331` on `case.html` | waits for owner |
| C-21 | two origin stories | choose one | owner picks one origin for all formats | waits for owner |

## Open questions for the next round
- [GAP] Confirm the source list for this audit -> owner
- [GAP] Split the design-rationale prose into claims in version 2 -> owner
