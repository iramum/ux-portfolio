**Decision this serves:** which change goes into the next version of Commonplace (DEC-02); **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 8: the owner confirms the order; step 11: the owner draws the cut line]
File: ux/01-frame/assumption-map-commonplace-v1.md; written 2026-12-23

# Assumption map: Commonplace, the next version
Voices: one voice only: owner (solo)
Inputs read: `ux/01-frame/problem-frame-commonplace-v1.md` (AS-01 to AS-04), `ux/01-frame/jobs-to-be-done-commonplace-v1.md` (forces to confirm), `ux/00-engagement/brief-and-call-commonplace-v1.md` (B-05, claims to check). `ux/02-research/desk-research-*.md` does not exist yet (first pass).

## Claims
| ID | Claim (can be proved false) | Type | Origin | Evidence level | Evidence and where | Tag | Importance and reason |
|---|---|---|---|---|---|---|---|
| A-01 | Writers who publish in several outlets open more than one source before they write a line | D | team belief: owner (AS-02) | 1 | P0 account, `case.html:112` | [Assumption] | high: the morning screen rests on it |
| A-02 | Those writers would make one screen their first stop instead of the tabs they open now | D | team belief: owner (AS-01) | 1 | none | [Assumption] | high: if false, the core of v1 is a personal tool only |
| A-03 | Writers lose notes they take away from the desk | D | team belief: owner (J-02) | 1 | P0 only | [Assumption] | high: Notes is the first screen of the loop (`pdf/case-pdf.html:162`) |
| A-04 | Writers want the three next items (social posts, pitch tracker, weekly review) more than they want the built screens fixed | D | team belief: owner (AS-03) | 1 | none | [Assumption] | high: it decides DEC-02 |
| A-05 | Few independent writers live on their writing ("Only 6%") | D | data: `day.html:359` | 1 | the figure has no source file in v1; level 3 only once its report is opened | [GAP] | low: context, not the decision |
| A-06 | Each outlet's terms let a personal tool read the stats the scheduled job uses | V | team belief: owner | 1 | none; terms not read | [Assumption] | high: the job is the product's base (`pdf/case-pdf.html:171`) |
| A-07 | The built calendar marks every slipped plan | F | team belief: owner (`case.html:175`) | n/a | contradicted in code: `index.html:361-365` | [Observed] | high: a promise on the public page |
| A-08 | A hiring reader can tell the demo's invented data from real data | D | team belief: owner (AS-04) | 1 | none | [Assumption] | low for DEC-02; high for the case study |
| A-09 | Writers will paste a Commonplace brief into their own AI model rather than write from scratch | D | team belief: owner (`day.html:278`) | 1 | none | [Assumption] | low: a side path of the loop |

Types: 7 desirability, 1 feasibility, 1 viability. A-07 is settled by code and leaves the research list: it goes to ux-heuristic-review.

## Map
| | Strong (levels 4, 5) | Market data (level 3) | Weak (levels 1, 2) |
|---|---|---|---|
| **Important** | none: watch | none: check fit | A-01, A-02, A-03, A-04: research first |
| **Less important** | none: leave | none: leave | A-05, A-08, A-09: park |

## Research first (order proposed; waits for the owner)
| Rank | ID | Wasted if false | Rival explanation | Observation that separates them | Kill result, written 2026-12-23 |
|---|---|---|---|---|---|
| 1 | A-04 | the next version's whole build | writers' biggest loss is trust in what the built screens show, not missing features | asked to pick one change, writers name a fix to what exists, not a new item | [set by decider] of [set by decider] writers name a new item over a fix; below that, A-04 is false |
| 2 | A-02 | the morning screen as the product's front door | writers already have a first stop (an outlet's stats page, email) and keep it | in sessions, writers describe the same first stop on two different days | [set by decider] |
| 3 | A-01 | the case for one place | the owner's morning is shaped by a job with several sites, not by writing | writers without such a job also open several sources first | [set by decider] |
| 4 | A-03 | Notes as the first screen | writers lose ideas, not notes: they have notes they never reread | writers show notes they took and never used | [set by decider] |

**Cut line:** waits for the owner. Risk accepted below the line: waits for the owner, in their words.

## Not telling
- The owner uses the product on their own work (`case.html:218`): it fits A-02 and its rival alike, since the owner built it for their own morning.

## Handed to owners (research cannot answer)
| ID | Claim | Owner (role) | Question | Answer by |
|---|---|---|---|---|
| A-06 | Outlet terms allow the data pull | owner (solo) | Which of Medium's and each magazine's terms cover a personal tool reading stats? | [GAP] |
| A-07 | The calendar marks every slipped plan | owner (solo), through ux-heuristic-review | Does the built code do what `case.html:175` says? | stage 5 |
