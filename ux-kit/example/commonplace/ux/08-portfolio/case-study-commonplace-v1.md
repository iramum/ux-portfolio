# A writer's morning now starts on one screen, for the one writer who has used it so far
**Decision this serves:** use this case, in place of or beside the published case page, in hiring conversations; **Decider:** designer; **Needed by:** [GAP]
**Status:** pending permission; draft up to ⛔ [step 5: the designer's mistake; step 9: permission rows unknown; step 14: publishing is the designer's act]
File: ux/08-portfolio/case-study-commonplace-v1.md
Reader: hiring reader for a product or UX design role, slot [set by designer]; Period of the work: own use before 2026-11 [GAP: start date]; the public version built 2026-11-24 to 2026-11-26 (v1 history, commits db50175 to 6897c99); Existing case compared: `case.html` and `pdf/case-pdf.html` at commit 6897c99

Anonymisation: the demo writer is invented and stays unnamed here ("the demo writer"); the outlets in the demo are invented and not named; no person, client or employer appears. Records read: `ux/decisions.md`, `ux/02-research/synthesis-commonplace-v1.md` (0 of 0), `ux/02-research/trace-commonplace-v1.md`, `ux/05-test/usability-test-commonplace-v1.md` (not run), `ux/06-ship/impact-readout-commonplace-v1.md` (built, not live), `ux/06-ship/red-team-commonplace-v1.md`, and the v1 commit history.

## I designed and built it alone, so every call in it was mine
| Decision | Proposed by (role) | Final call (role) | My part |
|---|---|---|---|
| What the morning screen shows and in which order | designer | designer | all of it |
| Where facts come from (outlet versus manual status) | designer | designer | all of it |
| How the case page opens | designer | designer | eight layouts compared, one kept |
| The code | designer, with an AI coding tool (`case.html:102`) | designer | prompts, review, every merge |
| The day illustrations | designer, drawn with an image model (commit 5aba7e6, 2026-11-25) | designer | choice among five series, edits |

## Four choices shaped it, and two of them traded a louder screen for a quieter one
| # | Context | Options | Chosen | What it gave up | Path not pursued, why | Source, date | Proof (screen ref or none) |
|---|---|---|---|---|---|---|---|
| 1 | In the designer's own content calendar, statuses went stale because a person had to update them (`case.html:175`) | statuses set by hand; facts read from where the piece lives | published pieces and posts read from the outlets; only plans are typed | a working demo without a data job: the public demo reads one frozen file, so plans stop turning "missed" (trace C-10) | hand-set statuses, because they went stale | `case.html:175`, `case.html:197`; case page first committed 2026-11-24 (97658d1) | the calendar, `index.html:459` |
| 2 | Today had to answer "what needs me first" | latest note before the calendar; calendar in the middle with the note beside it | calendar in the middle, latest note on the right | the note as the first thing seen | note before the calendar, tried on 2026-11-26 (ce2e26c) and moved back the same day (39ed7e5); reason [GAP: not in the record] | commits ce2e26c, 39ed7e5, 2026-11-26 | Today, `index.html:397-402` |
| 3 | The missed-date count had to stand out without alarming | a red tile; a red number and marker on a plain tile | red number and marker, no red fill | some reach for the eye | the red fill, removed on 2026-11-26 (ce2e26c); reason [GAP] | commit ce2e26c, 2026-11-26 | Today counts, `index.html:388` |
| 4 | The day page needed an opening | eight layouts behind switches (?top=2 to ?top=8) | variant 1 | seven layouts and their styles, removed | variants 2 to 8, removed on 2026-11-26 (aa52b50); one, a revert, on the same day (93735fd); reasons [GAP] | commits 7e44932 to aa52b50, 2026-11-25 to 2026-11-26 | none |

## The mistake is the designer's to name
What happened: [GAP: the designer's mistake]; So what: [GAP]; Now what: [GAP]. Not written for the designer.

## Not tested with users
| Question or task | [n] of [N], real, [SYNTHETIC] or [Invented] | Source, date |
|---|---|---|
| Does a writer other than the author reach a first written line from the morning screen? | not tested with users: 0 of 0 | `ux/05-test/usability-test-commonplace-v1.md`, 2026-12-23 |
| What writers do first on a writing day | 0 of 0 interviews | `ux/02-research/synthesis-commonplace-v1.md`, 2026-12-23 |
| The demo writer, her readers, pieces and numbers | [Invented] | `README.md:5`; `case.html:114` |
| Desk research behind the day page | 34 sources counted by the author, notes not in reach; two outside sources opened | `day.html:331`; `ux/02-research/desk-research-commonplace-v1.md` |

## Nothing has been measured yet beyond the author's own account
| Result | Figure, or fictional / illustrative, or [not measured] | Source | Base | Period | Other changes in that period |
|---|---|---|---|---|---|
| The author's morning starts on one screen | [not measured]; [Said] by the author | `case.html:217-218` | one person, the author | [GAP] | not checked |
| Numbers on the demo screens (reads, views, followers, earnings) | fictional / illustrative | `data/latest.json`, generated 2026-11-25 | invented | invented | not applicable |
| Mornings with a first line, for other writers | [not measured] | `ux/03-define/success-metrics-commonplace-v1.md` M-01 | none | none | none |

## An AI coding tool wrote code and an image model drew the day; the product calls were mine
Model produced: code, through AI-assisted coding (`case.html:102`); the timeline illustrations of the day page, drawn with an image model according to the record (commit 5aba7e6, 2026-11-25; image folders with `gpt` in their names). Designer decided, checked or rewrote: the screens and their order, the flow, every layout comparison and what was kept, the brief rules for Write with AI (`index.html:510`), the choice among five illustration series. The hero illustration is credited to the designer in the record (f8186e8, 2026-11-25). How much of the code the designer rewrote: [GAP].

## May I show this
| Item (label only) | Kind | Owner (role) | Status | Ask whom (role), what | Cleared on |
|---|---|---|---|---|---|
| App screens on invented data | screen | designer | unknown | designer: clear for portfolio use (`self-approved` in solo) | |
| Case page and PDF text | text | designer | unknown | designer, as above | |
| Day timeline illustrations | image, model-made | designer, under the image tool's terms | unknown | designer: do the tool's terms allow portfolio use, and is a disclosure line added? | |
| Hero illustration | image | designer | unknown | designer | |
| Quote from a writer's public post (`day.html:360`) | quote, third party | the post's author | unknown | designer: may a short quote with attribution be shown? check with a qualified adviser | |
| Survey figure "Only 6%" (`day.html:359`) | figure, third party | survey publisher | not shareable as written | the figure is not in the opened release (trace C-06): remove or correct before showing | |
| Fonts Newsreader, Inter, Source Serif 4 (`case.html:223`) | type | font authors | unknown | designer: confirm the licence covers web use | |
| Outbound links to an outlet address for invented pieces (`index.html:541`) | link | the outlet | unknown | designer: does the address belong to a real publication? | |

## Fitted for a hiring reader
| What moved | Why | Facts changed: none |
|---|---|---|
| "Not tested with users" moved from the day page into the main case | the reader's first question (red team, sceptic question 1) | none |
| The role table leads, before the screens | the reader asks which part was the designer's alone | none |
| Screens shrink to one proof per decision | the reader decides on choices, not on polish | none |

## Against the published case (existing-case mode)
| Published claim | Kept / changed / cut | Why |
|---|---|---|
| "Personal tool, demo on invented data" (`case.html:104`) | kept | traced |
| "The morning is one screen now" (`case.html:217`) | changed: "for the author" | base is one person (red team) |
| "A plan that missed its date turns red with one action: move it." (`case.html:175`) | changed: true for plans added in the browser; the demo data is frozen | trace C-10 |
| "Seven screens, one morning" (`case.html:163`) | changed: seven of the twelve screens | trace C-03 |
| "Five of them are hers, one belongs to AI, and two run on their own" (`case.html:137`) | cut from this case | the split is unclear (trace C-04) |
| "Ideas come from five sources: her notes, ..." (`case.html:172`) | cut from this case | notes are not an idea source in the demo (trace C-16) |
| "one of them showed volume for 7 searches out of 931" (`case.html:182`) | cut until sourced | untraced (C-08) |
| The six decision principles (`case.html:195-200`) | changed: four decisions with the option each gave up | no losing option on file for the six |
| "Built with AI-assisted coding (Claude Code)" (`case.html:102`) | changed: adds the image model | commit 5aba7e6 |

## 40-word version (pending permission until every row is cleared)
I designed and built Commonplace alone: one morning screen for a writer who publishes in several outlets. My own mornings start there now. No other writer has tried it yet; the next step is a week with five writers.

## One-page version (pending permission until every row is cleared)
Commonplace began as my own tool. My writing mornings started in several places, analytics, search data, a calendar, research files and notes, and I built one screen to replace them. The public version shows the same product for any writer, on an invented writer and invented numbers.

I made every call, with an AI coding tool for the code and an image model for the day illustrations. Four choices shaped it. Facts come from where a piece lives, because hand-set statuses went stale; the cost is that the frozen demo no longer marks slipped plans. Today keeps the calendar in the middle and the latest note beside it, after I tried the note first. The missed count is a red number, not a red tile. The day page opens with the first of eight layouts I compared.

It has not been tested with users: 0 of 0 interviews and sessions. The only result is my own morning, which I have not measured. What I would test: five writers, one week each, the time from opening the app to the first written line.

[GAP: the designer's mistake and what changed after it.]

## Walkthrough outline (shares of a slot [set by designer], a quarter kept for questions)
| Part | Minutes or share | One idea | Proof shown |
|---|---|---|---|
| Opening | one tenth | one screen for my writing mornings, built alone | Today |
| Stakes | one twentieth | for the author, time before the first line; for anyone else, unknown | none |
| Decisions 1 to 4 | three tenths | each with what it gave up | the calendar; Today |
| The mistake | one tenth | [GAP] | none |
| Outcome | one twentieth | not measured, not tested with users | none |
| Lesson | three twentieths | [GAP: depends on the mistake] | none |
| Questions | one quarter | | |

Likely questions: "Did real people use it?": no, 0 of 0, the test week is planned. "Where do the numbers come from?": invented, generated on 2026-11-25. "What did the AI do?": code and the day illustrations; the product calls and the brief rules are mine. "Why the calendar in the middle?": [GAP: the reason is not in the record]. "What would you do differently?": [GAP: the designer's answer].

Checks run (`references/case-checks.md`): anonymisation, pass (no person, client, employer, contact or handle; the demo writer unnamed); titles-only read, pass (each section title is a claim); generic text, one fix made ("The morning is one screen now" gets its base); do-not-claim, pass, with the hero illustration credited by the record only.
