# Impact readout: Commonplace v1 public demo, built, not live
**Decision this serves:** which list goes first into the next version, the fixes to what v1 already claims or the items listed as next (DEC-02); **Decider:** author (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 14: no slide budget; step 15: figures not checked, ghost deck not approved]
File: ux/06-ship/impact-readout-commonplace-v1.md; Shipped: built, not live
Figures checked by: not yet; Ghost deck approved by: not yet; Slide budget: [set by presenter]

## What was intended
"What I would test: Five writers, one week each, the morning only. Time from opening the app to the first written line. How many notes become pieces in a month. Which bio lengths get copied most." (`pdf/case-pdf.html:331`, list items joined with full stops), with the measures copied into `ux/03-define/success-metrics-commonplace-v1.md` (M-01 to M-03). Source dated: the PDF at commit 6897c99 (2026-11-26). This is a plan for a test that has not run, not a goal for a launch: nothing was set to measure the public demo.

## What changed and what happened
Built, not live: nothing shipped to measure. The demo is public, but nobody uses it for real: every writer, piece and number in it is invented (`README.md:5`).

| Change | Ship date | Audience |
|---|---|---|
| v1 demo: Today, Notes, Ideas, Calendar, Darlings, Readers, About me and the other menu screens | served from `main`, commit 6897c99 (2026-11-26); the tag `v1-portfolio` points three commits earlier | public visitors of a portfolio; no writer uses it |

| Metric | Before (value, base, period) | After (value, base, period) | Source | Confidence and reason | Chosen before / afterwards |
|---|---|---|---|---|---|
| M-01 mornings with a first written line, per writer | [not measured] | [not measured] | none: no test week | none: nothing measured | chosen before (`pdf/case-pdf.html:331`) |
| M-02 and M-03 (see the metrics plan) | [not measured] | [not measured] | none | none | chosen before |
| Visits to the demo | [not measured] | [not measured] | no analytics script on the pages (`ux/04-design/prototype-commonplace-v1.md`, share check) | none | not chosen |

## What else moved in the window
Window: 2026-11-26 (commit 6897c99) to 2026-12-23.

| Event | Date | Could affect which metric | Checked how |
|---|---|---|---|
| Other releases | none after 6897c99 | none | `git log` of v1: no later commit on `main` |
| Data file frozen | 2026-11-25 | every screen that reads dates: plans stop turning "missed" (trace C-10, C-11) | `data/latest.json` field `generated_at` (2026-11-25); `index.html:361-365` |
| Pricing, campaigns, outages, consent banner | not applicable: free demo, no campaign, no banner | none | read every page for scripts and banners |
| Tracking changes | none: no tracking | none | grep for analytics scripts |
| Season | December holidays inside the window | any future visit count | calendar only |

## Why the difference, and the call
| Gap | Possible reason [Hypothesis] | Data that would test it |
|---|---|---|
| The test week planned in the PDF did not run | recruitment and consent were not set up (`ux/02-research/research-plan-commonplace-v1.md`: consent kit not approved, 0 booked) | the research plan's booking log |
| The public pages promise behaviour the demo does not show | the data file is frozen and "missed" is read from the file, not from today's date | open the demo on any date after 2026-11-28 and count past plans shown as Planned |

| Change | Keep / fix / remove / no call, set metrics first | Because (row) |
|---|---|---|
| v1 demo | no call; set metrics first | every metric row reads [not measured] |
| The "missed" rule | fix (a real effect found in what else moved) | the data file frozen on 2026-11-25; trace C-10 |

Back to discovery: what do writers who publish in several outlets do first on a writing day (RQ-01) for the owner; which records of their own work turned out wrong (RQ-03) for the owner.

## Slide 1
Decision asked: which list goes first into the next version. Recommendation (author's): fixes to what v1 already claims, before the three next items.
Situation: Commonplace v1 is a public demo on invented data, built for one writer's own morning. Complication: no other writer has used or tested it, and three claims on its public pages fail on the demo itself. Answer: fix the claims that fail, then run the planned test week before building more.

## Ghost deck
| # | Title (full sentence) | Evidence (file, line, tag, n of N) or [evidence missing] | Main flow / appendix, and why |
|---|---|---|---|
| 1 | Commonplace has not been used or tested by any writer other than its author. | `day.html:331` "No interviews and no user tests yet"; `ux/02-research/synthesis-commonplace-v1.md`, 0 of 0 [Observed] | main: it bounds every later title |
| 2 | The calendar shows slipped plans as still planned, against what the case promises. | trace C-10: `case.html:175` against `index.html:361-365`; three past plans shown as Planned on 2026-12-23 [Observed] | main: a promise on the public page |
| 3 | Three of the four numbers on Today count something other than their label. | trace C-12; `index.html:379-381`; `ux/03-define/success-metrics-commonplace-v1.md` check 1 [Observed] | main: it decides what the next version measures |
| 4 | A note can be lost while the screen says it was saved. | heuristic H-02, `index.html:331`, `index.html:657` [Observed]; one evaluator, a model; no human pass | main: it touches the first step of the loop |
| 5 | Ten WCAG 2.2 criteria fail at AA on the reviewed screens, the level not yet committed. | `ux/05-test/accessibility-review-commonplace-v1.md` [Observed, Estimate for ratios] | main: fixes are cheap and the page is public |
| 6 | The three next items rest on the author's belief only. | A-04 in `ux/01-frame/assumption-map-commonplace-v1.md`, [Assumption], one voice | main: the reason for the recommendation |
| 7 | The test week of five writers is the cheapest way to learn whether the morning loop works for anyone else. | `pdf/case-pdf.html:331`; [evidence missing] for "cheapest": no cost estimate on file | main, once the claim is sourced; else appendix |

Pyramid check: titles 2 to 5 support "fix the claims first"; title 6 supports "before the next items"; title 7 supports "then test". Read alone, in order, the titles carry the argument. Count: 7 titles against a budget of [set by presenter]; cut stopped here.

## Sample
Sources, not participants: the v1 code and pages at commit 6897c99 and two outside sources opened on 2026-12-23 (`ux/02-research/desk-research-commonplace-v1.md`); not covered: every user. The author's own use is P0 (designer) and is not a sample.

## Slide checks and cover note
Slide checks: not run; no slides are built before step 15.
Cover note (draft): "Decision: which list goes first in the next version of Commonplace. Recommendation: fix the three claims that fail on the public demo, then run the planned test week. Needed from me: the slide budget and a check of the figures. Decided by the author; no second reader yet."

## Source appendix
| Slide | Source file and line |
|---|---|
| 1 | `day.html:331`; `ux/02-research/synthesis-commonplace-v1.md` |
| 2 | `case.html:175`; `index.html:361-365`; `ux/02-research/trace-commonplace-v1.md` C-10 |
| 3 | `index.html:379-381`; `ux/03-define/success-metrics-commonplace-v1.md` |
| 4 | `index.html:331`, `index.html:657`; `ux/05-test/heuristic-review-commonplace-v1.md` H-02 |
| 5 | `ux/05-test/accessibility-review-commonplace-v1.md` |
| 6 | `ux/01-frame/assumption-map-commonplace-v1.md` A-04 |
| 7 | `pdf/case-pdf.html:331` |
