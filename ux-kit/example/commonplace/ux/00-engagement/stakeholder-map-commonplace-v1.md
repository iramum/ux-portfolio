# Stakeholder map: which change goes into the next version of Commonplace
**Decision this serves:** which change goes into the next version of Commonplace; **Decider:** owner (solo); **Needed by:** [GAP] (no date set, Q3 in the brief)
**Status:** draft up to ⛔ [step 11: the owner confirms the map]
File: ux/00-engagement/stakeholder-map-commonplace-v1.md
Mode: solo; Re-map on: a second person joins (a tester, a co-builder) or the product is offered to anyone

## Roles
| ID | Role | Decision right | Stated where | Goal | Constraint |
|---|---|---|---|---|---|
| SR-01 | Owner (designer, builder, first user) | decides [fact: `case.html:104`, 2026-11-26] | `case.html:104`, `pdf/case-pdf.html:124` | write more of their own pieces [fact: `pdf/case-pdf.html:117`, 2026-11-26] | time: hours per week [GAP] |
| SR-02 | Writers who publish in several digital outlets (the intended users) | informed; no channel exists yet [fact: `day.html:331` "No interviews and no user tests yet", 2026-11-26] | `case.html:99` | one place that says what needs them this morning [guess] | writing after a day job [guess], from desk research the project cannot open yet (`day.html:359`) |
| SR-03 | Outlets whose data the product reads (Medium, magazines, Search Console) | can block: their data and terms decide what the scheduled job may read [guess] | `pdf/case-pdf.html:173` lists the sources | [GAP] | [GAP] their terms were not read for this map |
| SR-04 | Visitors to the public demo (hiring readers, peers) | advises: they judge the work, they do not decide the product [guess] | `case.html` is public; `index.html:6` is noindex | judge the designer's work [guess] | [GAP] |
| SR-05 | The external AI model the brief is pasted into | informed: it receives the brief and decides nothing [fact: `index.html:511-515`, copy only] | `index.html:510` | none | [GAP] whose model, and its data terms |

Counts: 4 of 15 cells in the Decision right, Goal and Constraint columns are facts.

## Power and interest
| Quadrant (power / interest) | Roles | What the designer does |
|---|---|---|
| Low / low: monitor | SR-05 | check its terms when the brief starts to carry the writer's own notes |
| Low / high: keep informed | SR-02, SR-04 | none yet for writers: there is no channel; for visitors, the case pages |
| High / low: keep satisfied | SR-03 [guess] | read each outlet's terms before the job reads more of it |
| High / high: manage closely | SR-01 | weekly: the owner's own use |

## Owns it after handover
| Role | What they need from the work | Tag |
|---|---|---|
| Owner (solo) | a product they keep using, and a case that stays true | [guess] |

## Beliefs to test
| Role | Designer's belief | Question that could prove it wrong | Asked on, answer (source) |
|---|---|---|---|
| SR-02 | Other writers start the morning the way the owner does. | "Walk me through the first hour of your last writing day." (to a writer, in ux-interview-guide) | not asked |
| SR-03 | Medium lets a personal tool read the stats the job uses. | "Which data does this outlet allow a personal tool to read, by its terms?" | not asked [GAP] |
| SR-04 | A hiring reader can tell the demo data from real data. | "What in this demo do you think is real?" (cold read in ux-red-team) | not asked |

## First conversation and order before review
| Order | Role | Why this order | Question |
|---|---|---|---|
| 1 | SR-02 | the only manage-closely role is the owner; solo work starts with a user, not a signer, and the users hold the most guesses | "Walk me through the first hour of your last writing day." |
| 2 | SR-03 | a platform rule can stop the data pull | the terms question above |
| last | SR-01 | sees the version with the others' input | "With what writers said, which change goes first?" |

Finding: nobody else decides. The open questions are about users and platforms, not sign-off.

## Change log
| Date | Cell | Was | Now | Source |
|---|---|---|---|---|
| 2026-12-23 | all | | first version | this map |
