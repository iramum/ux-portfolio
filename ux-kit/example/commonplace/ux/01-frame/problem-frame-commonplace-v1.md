**Decision this serves:** which change goes into the next version of Commonplace (DEC-02); **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 8: the owner picks one how-might-we line; step 11: self-approval]
File: ux/01-frame/problem-frame-commonplace-v1.md; replaces: none; written 2026-12-23

# Problem frame: Commonplace, the next version

## The request, as it arrived
> "Next: social posts cut from each piece, a pitch tracker for editors, and a weekly review that suggests one darling to refresh and one to let go."
Source: `case.html:219`, commit of 2026-11-26; Asked by: owner (solo)
**Trigger:** v1 was frozen as a portfolio version and its pages went public with "No interviews and no user tests yet" (`day.html:331`) [Observed] [`case.html`, `day.html`, 2026-11-26]. The trigger is a moment to choose, not proof that the listed items are the cure.

## Problem
A writer who publishes in several digital outlets, at the start of a writing day, wants to get from "what needs me" to the first written line, but their material, their numbers and their plans sit in different places and some of it only in their head.
Parked ideas (solution words taken out of the problem): one morning screen; a scheduled data job; social posts cut from each piece; a pitch tracker; a weekly review; red missed plans.

Source of the problem sentence: the owner's account, `day.html:207` ("Her numbers live in four different places. Her plans live in her head.") and `pdf/case-pdf.html:117`. One voice, `P0 (designer)`, so the sentence itself is `[Assumption]` held by the owner until sessions exist.

## We know
| ID | Claim | Tag | Source, date |
|---|---|---|---|
| K-01 | No interviews and no user tests have been run | [Said] | `day.html:331`, 2026-11-26 |
| K-02 | The owner planned to write their own pieces and kept not getting to it | [Said] P0, one voice | `pdf/case-pdf.html:117`, 2026-11-26 |
| K-03 | Two different "next" lists exist: three items on the case page, four on the PDF | [Observed] | `case.html:219`, `pdf/case-pdf.html:330` |
| K-04 | In the demo, plans that come from the data file keep the overdue flag written when the data was made; only plans added in the browser are compared with today's date | [Observed: `index.html:361-365`] | commit 6897c99 |
| K-05 | The demo data was generated on 2026-11-25 and is marked `demo: true` | [Observed: `data/latest.json`] | 2026-11-25 |
| K-06 | The writer, the publication and every number in the demo are invented | [Invented] | `README.md:5` |

## We don't know
| ID | Gap | Question that would close it | Who can answer |
|---|---|---|---|
| U-01 | When the decision is needed | By when must the next version exist, and why then? | owner (solo), by 2026-12-30 |
| U-02 | Whether other writers start the day the way the owner does | "Walk me through the first hour of your last writing day." | writers, in sessions (ux-research-plan) |
| U-03 | Where the desk research notes are | Where are the notes behind "34 sources" (`day.html:331`)? | owner (solo), by 2026-12-30 |
| U-04 | How much time the owner has | How many hours a week go to this? | owner (solo), by 2026-12-30 |
| U-05 | Whether the owner still uses the private version daily | `case.html:218` says "I keep testing it on my own work"; since when, and what broke? | owner (solo) |

## We assume
| ID | Belief | Held by (role) |
|---|---|---|
| AS-01 | The writer lacks one place that says what the data means this morning (`case.html:115`) | owner |
| AS-02 | Other writers' mornings look like the owner's | owner |
| AS-03 | The three next items are what writers need next | owner |
| AS-04 | A visitor to the public demo can tell the invented data from real data | owner |

## The decision
| Decision | Decider (role) | Needed by | Already fixed (by whom) | Can be undone later | Cannot be undone |
|---|---|---|---|---|---|
| Which change goes into the next version | owner (solo) | [GAP] U-01 | v1 stays frozen (DEC-03, proposed, owner) | the order of features in the next version | what the public pages already told readers |

## Scope
| In | Out | Given (settled elsewhere) |
|---|---|---|
| the writer's day from opening the product to the first written line | social posts (reserved, `pdf/case-pdf.html:123`) | v1 is not edited (DEC-03) |
| whether built screens keep the promises on the case pages | archive and cross-posting (`day.html:370`) | the data comes from the outlets themselves (B-06) |
| | changing the visual language | |

## How might we
**Chosen:** waits for the owner (step 8). Proposed for the owner: the middle line below.
| Candidate | Too narrow? | Too wide? | Why not chosen |
|---|---|---|---|
| How might we help writers write more? | no | yes: any writing tool fits | too wide |
| How might we help a writer who publishes in several outlets get from the start of a writing day to the first written line, without rebuilding the state of their work by hand first? | no: notes, plans and numbers all fit | no: names the situation and the end point | proposed |
| How might we show a writer which plans slipped? | yes: one answer fits, and it names a fix | no | too narrow; kept as a check on the built calendar |

## Not solving
| Item | Asked for or expected by | Reason it is out |
|---|---|---|
| Social posts cut from each piece | owner, `case.html:219` | reserved and not designed (`pdf/case-pdf.html:123`); it adds output, the frame is about getting to the first line |
| A pitch tracker for editors | owner, `case.html:219`; `pdf/case-pdf.html:330` | a second job (selling pieces), not the morning; parked for a later frame |
| Cross-posting and an archive of pieces | a writer comparing tools would expect it (`day.html:370` names tools that do it) | "Commonplace does not compete there" (`day.html:370`) |

## Swap test
Swapped with: a running app for amateur runners. Read true after swap: no. "Several outlets", "first written line", "plans in their head" and the two next lists fail on a running app. Nothing changed.
