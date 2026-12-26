**Decision this serves:** which demo and model-made material may appear as evidence in the next version and its case (DEC-02, DEC-03); **Decider:** owner (solo); **Needed by:** before the next case page is published
**Status:** draft up to ⛔ [step 9: the owner agrees the tag edits; edits to the published pages are made by a person]
File: ux/02-research/synthetic-check-commonplace-v1.md; written 2026-12-23

# Synthetic check: commonplace
Provenance: `[Invented]`: the demo writer, her pieces, notes, numbers, reader personas, pain map and the designed day, made by the owner for the public demo (`README.md:5`, generator `make_demo_data.py`). `[SYNTHETIC]`, provenance unknown: the day illustrations, from image folders with `gpt` in their names (`day.html:234` onward). No simulated interview or model-played user was found in v1.
Real evidence read: `ux/02-research/synthesis-commonplace-v1.md`: 0 of 0 sessions. The trace audit `ux/02-research/trace-commonplace-v1.md` was used only to find places, never as evidence.
Stamps: already in place in `README.md:5` and in the data file itself (`"demo": true` in `data/latest.json`); v1 is frozen, so new stamps are proposed for the generator of the next version, not written into v1.

## Claims
| ID | Claim | Tag | Place:line | Real evidence: supported / contradicted / none | Real source (code, quote) | Failure modes |
|---|---|---|---|---|---|---|
| S-01 | "a writer does not start the day by reading analytics" | [Invented] | `day.html:238` | none | none | echoes the product (it explains the screen order); speaks for a group |
| S-02 | "How do I price my work?" was "Asked 38 times in comments" | [Invented] | `data/latest.json` ideas; `day.html:277` | none | none | invented detail |
| S-03 | Nine reader pains, each shown with "checked" as its source status | [Invented] | `data/latest.json` pain_map (source "demo source", no link); shown as "checked" by `index.html:557` | none | none | invented detail; the label claims a check that did not happen |
| S-04 | Five reader types with what they want, what hurts and what loses them | [Invented] | `data/latest.json` audiences; `case.html:182` | none | none | averaged voice not tested; echoes the product |
| S-05 | Six "When I..." job lines, voiced by the demo writer | [Invented] voice over P0 content | `case.html:124-129`, `day.html:213-217` | none | none | echoes the product (one line per screen, in screen order) |
| S-06 | Her "numbers live in four different places. Her plans live in her head." | [Invented] | `day.html:207` | none | none | echoes the product |
| S-07 | A day drawn as nine moments, from kitchen to bed | [SYNTHETIC] images, provenance unknown; [Invented] story | `day.html:225` onward | none | none | invented detail |

Summary note: no claim is marked "no surprise" alone, but none contradicts a belief the owner already held either: the designed material adds nothing the owner did not hold.

## Hypotheses to test
| ID | We believe; we will know when | From | Method | Who | n | Rejecting result |
|---|---|---|---|---|---|---|
| H-01 | We believe writers look at their own notes or plans before any numbers; we will know when, walking through their last writing day, writers name a note or a plan as the first thing they looked at | S-01, S-06 | interview, RQ-01 in `ux/02-research/interview-guide-commonplace-v1.md` | writers in group G1 | [set by research lead] | writers name a stats page or email first, on both days asked about |
| H-02 | We believe writers would not change their first stop for one screen; we will know when they describe the same first stop on two writing days and why it stays | S-01, framed the other way | same interview | G1 | [set by research lead] | writers describe changing their first stop more than once |

## Rejected
| ID | Claim | Reason |
|---|---|---|
| S-02 | 38 comments asking about prices | invented detail with no real record; stays as demo texture only, tagged |
| S-03 | pains "checked" | the label claims a check; rejected as evidence until each row has a real source |
| S-04 | five reader types | echoes the product; demo content, never a persona |
| S-05 | the demo writer's job lines as user voice | echoes the product; the lines stay as P0 hypotheses in `ux/01-frame/jobs-to-be-done-commonplace-v1.md` |

## Contamination sweep
| Place | Line or page | Cites | Current tag | Change needed | Applied (date, by role) |
|---|---|---|---|---|---|
| `index.html` Readers | `index.html:557` | S-03 | none; shows "checked" | next version: show "demo" for demo rows, never "checked" without a link | pending, owner |
| `case.html` | `case.html:182` | S-04: "Five reader types... and a pain map with sources" | inside a page that says the demo is invented (`case.html:114`) | add "(demo)" after "a pain map with sources" | pending, a person edits the page |
| `day.html` | `day.html:277` | S-02 "asked 38 times in the comments" | page-level disclosure `day.html:195` | none needed beyond the page disclosure: treated as texture | not needed |
| `day.html` | `day.html:225` onward | S-07 images | no disclosure of a model | the "Built with" line names the image model, if confirmed | pending, owner (T-04) |
| `ux/01-frame/jobs-to-be-done-commonplace-v1.md` | Jobs | S-05 | [Hypothesis], P0 | already tagged | not needed |
| `ux/01-frame/problem-frame-commonplace-v1.md` | K-06 | demo data | [Invented] | already tagged | not needed |
| `ux/03-define/` | | | empty on this first pass | rerun once it fills | |

## Chains
`make_demo_data.py` -> `data/latest.json` (pain_map, S-03) -> Readers screen "checked" (`index.html:557`) -> `case.html:182` "a pain map with sources"; loops: none
`make_demo_data.py` -> audiences (S-04) -> `case.html:182` "Five reader types"; loops: none
