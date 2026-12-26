# AI with clients: Commonplace (own product)
**Decision this serves:** what the case pages tell a reader about how AI was used to make Commonplace; **Decider:** owner (solo); **Needed by:** before the next case page is published
**Status:** draft up to ⛔ [step 7: the owner approves the statement before any page changes]
File: ux/00-engagement/ai-with-clients-commonplace-v1.md; Mode: solo; Answerable person: owner (solo)

Tasks come from the pages that say how the work was made: `case.html:101-102`, `day.html:190-191`, `pdf/case-pdf.html:122`. The scope-and-fee file stopped (own product, not sold); in solo mode that does not stop this file.

## 1. Tasks
| ID | Task | Mode: none / assists / drafts / [to confirm] | What AI does | Checked by (role) | AI alone? done well / with a person / person only: reason / untested |
|---|---|---|---|---|---|
| T-01 | Code of the app and the scheduled data job | [to confirm] | pages say "AI-assisted coding (Claude Code)" (`case.html:102`); whether the model drafts whole files or helps with parts is not stated | owner | not applicable (solo) |
| T-02 | Flow, architecture, screen decisions | [to confirm] | pages name the owner's role only (`day.html:190`); no AI step is stated | owner | not applicable (solo) |
| T-03 | Visual design, in Figma | [to confirm] | `day.html:191` names Figma; no AI step is stated | owner | not applicable (solo) |
| T-04 | Illustrations of the day on `day.html` | [to confirm] | the image folders in use have `gpt` in their names (`day.html:234`, `day.html:244`), a sign a model made them; no page says so [Assumption] | owner | not applicable (solo) |
| T-05 | Demo data: the writer, pieces, notes, numbers | none, by the pages' account | a script makes it (`make_demo_data.py`; `case.html:211`); who wrote the note and quote texts in the script is not stated | owner | not applicable (solo) |
| T-06 | Case copy on the three case pages | [to confirm] | not stated | owner | not applicable (solo) |

Counts: 0 of 6 tasks have a confirmed mode; 5 of 6 read `[to confirm]`. The statement cannot go on a page until the owner marks them.

## 2. Client data
There is no client. The data that matters here is the owner's own.
| Data category | AI coding tool (T-01) | Image model (T-04) | Retention (as stated, date read) |
|---|---|---|---|
| The owner's real writing data (the private version's stats, notes) | [to confirm] | never | [GAP] tool settings not read for this file |
| Demo data (invented) | allowed | allowed | [GAP] |
| Published material (the public pages) | allowed | allowed | not applicable |
| Never into any tool | access tokens and keys of the outlets the job reads (`pdf/case-pdf.html:173`) | | |

## 3. When you are told
In solo mode the "when told" rows are the pages a reader sees.
| Place | Line |
|---|---|
| Website: `case.html:102` | "Built with AI-assisted coding (Claude Code)" |
| Website: `day.html:191` | "Built with Figma, AI-assisted coding (Claude Code)" |
| PDF: `pdf/case-pdf.html:122` | role line names "the prototype in code"; no AI line [Observed] |
| Deliverables | the day illustrations carry no note that a model made them (T-04), if one did |

Draft line for the owner to approve or rewrite (step 7): "Built in code with an AI coding assistant, which drafted parts of the code that I read, changed and tested. The illustrations on the day page were made with an image model from my prompts." The second sentence holds only if T-04 is confirmed.

## 4. Opt-out
not applicable (solo)

## 5. Lines I will not use, and questions for an adviser (each: check with a qualified adviser)
- "Designed and built by" the owner alone, next to model-made illustrations, without a line that says so.
- Any speed claim ("built in a week with AI"): no time records were given.
- Question: do the case pages, used to apply for work, need to disclose model-made images where the owner applies? Check with a qualified adviser.

## 6. Service blueprint
Columns are a reader's actions on the public pages; the reader is the "client" in solo mode.
| Lane | opens the case | reads how it was made | opens the demo | looks at the day illustrations |
|---|---|---|---|---|
| Frontstage | `case.html` | `case.html:101-104` | `index.html` | `day.html:234` onward |
| Line of visibility | | | | |
| Backstage (AI step, decided by owner) | case copy (T-06, mode to confirm) | none stated | code (T-01), decided by owner | images (T-04), decided by owner |
| Support (tools) | static hosting | | AI coding assistant | image model [Assumption] |
| Failure / waiting (past job) | none recorded | none recorded | none recorded | none recorded |

## 7. Pushback: their words (or "prepared ahead")
not applicable (solo)
## 8. Activity map
not applicable (solo)
## 9. Lost its full-price status, and proof
not applicable (solo)
## 10. Options
not applicable (solo)
## 11. Replies
not applicable (solo)
