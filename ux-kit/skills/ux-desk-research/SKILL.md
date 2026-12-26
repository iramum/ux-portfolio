---
name: ux-desk-research
description: Gathers and grades what existing sources already say (an approved brief, an evidence table sorted established or suggestive with reasons, stale flags, contradictions, confidence by how independent the sources are, an open-the-source check, a do-not-research-again list). Use when the user says "what do we already know", "desk research", "secondary research", "summarise past research", "research this and cite everything", "run ux-desk-research", or fieldwork is close and the team has not looked at what it already holds. Not for planning new sessions (use ux-research-plan), ranking the team's beliefs (use ux-assumption-map) or auditing claims already published in a deck or page (use ux-synthesis in trace mode).
---

# Desk research

Finds and sorts what existing sources say about a decision, so new research spends people's time only on what is still open.
**Rule above all:** a finding the decision rests on is confirmed only after someone opens the original and reads the line; a snippet that names a document is not the document.

## When to use
- Fieldwork is close and the old reports, the support export and the public data are still unopened.
- A decision needs outside evidence and every claim must survive being traced.
- It answers: what is known, how sure are we, what has gone out of date, and which questions are left for sessions with people?

## When not to use
- The team holds beliefs, not sources: ux-assumption-map.
- Desk work is done and open questions need sessions: ux-research-plan.
- You are filing findings from a study that just ended: ux-synthesis.
- Claims are already written in a page, a deck or a case study and need checking line by line: ux-synthesis in trace mode. Desk research builds knowledge before fieldwork; trace mode audits what has gone out.

## Before you start
Open in full, to the last line: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`), the highest versions of `ux/01-frame/problem-frame-*.md` and `ux/01-frame/assumption-map-*.md` if they exist, the highest version of `ux/02-research/desk-research-*.md` and its do-not-research-again list, and every file in `ux/evidence/` the user names.

## Inputs
- The decision and the question, in one line each.
- Sources the user holds, each dated: earlier study reports, the research repository, analytics files, themes from support and from sales. Anonymised first.
- Allowed and banned source types, and the date window. These come from the user; the skill proposes, the user approves.
- No sources and no web access: the skill writes the brief, lists what the user remembers exists, marks every row "source not seen", and sets Status to `draft`.
- The user asks for reading before the brief is approved: the skill reads, marks the brief "not approved", and the status stays `draft up to ⛔ step 1: brief approval`.
- **Solo:** the owner approves the brief and the sources, and signs `self-approved on [date]`.

**Stop rule:** stops only when no question is given; then it writes `ux/02-research/desk-research-[slug]-v1.md` with the decision block, an empty brief and the one question "What do you need to know, and for which decision?".

## Method
Checking existing knowledge first, a step the UK government's service guidance asks for (Government Digital Service, from 2016). Confidence from the independence of sources, after the idea of triangulation (Norman Denzin, 1970). Source checks after the currency, relevance, authority, accuracy and purpose test (Sarah Blakeslee, 2004). Prevents: a polished summary whose key claim, once someone opens the original, the original does not make.

## Workflow
1. ⛔ Stop rule check: a question exists. If not, write the stub and ask. Then write the brief: question, decision, sub-questions, allowed source types, banned source types, date window, the event or date after which a finding counts as stale (for example the last redesign), and the row format below. The user approves the brief before reading; if they ask to read first, the brief is marked "not approved" (see Inputs).
2. Read the user's own sources first, then outside sources of the allowed types only. Each relevant claim gets one row: the claim, its tag, where it came from and when, how it was gathered and from whom in the source's own words, and its origin (who first produced the data).
3. Sort each row: established (clear method, fits the people and situation, current) or suggestive (thin or unstated base, dated, passed on by someone else, unclear how it was gathered). Write the reason in every row; a label with no reason is not a sort.
4. Apply the staleness rule. Stale rows stay, marked stale: they show what to re-check.
5. Confidence. Trace each claim to its origin first; two articles quoting one survey have one origin. High: two or more sources with separate origins say the same. Medium: they agree, but share one origin; or a single vendor survey that publishes its method, base and period. Low: one source without a published method, or only sources that sell the thing. Label vendor claims either way.
6. Contradictions go side by side with what would settle them. Never average them.
7. Open-the-source check. List the findings the decision rests on (how many: `[set by decider]`). Open each original document, not a search result, abstract, summary or an article that cites it. Quote the passage and give the page or section. Mark confirmed, not confirmed, or `untraced: source not in reach`. Blocked by the site: try another public access route. A registration or download form counts as not in reach: the skill never fills in a form; the user may open it themselves and paste the passage. Not in reach: the row drops to low.
8. Where the record is silent, write "nothing found". It is a result and goes to the open questions.
9. Write the do-not-research-again list: each question this decision no longer needs asked, the source that settled it, and that source's date.
10. ⛔ Hand open questions to ux-research-plan with IDs Q-01, Q-02, each saying why it is open (nothing found, only suggestive, contradicted, stale, not in reach). Save as the next version, `ux/02-research/desk-research-[slug]-v[n].md`, Status `for review`.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/02-research/desk-research-[slug]-v[n].md; written [date]

# Desk research: [question]
## Brief (approved by [role] on [date] / not approved)
Allowed: [types]; Banned: [types]; Window: [dates]; Stale before: [event or date]

## Evidence
| ID | Claim | Tag | Source, date | How gathered, from whom (source's words) | Origin | Established / suggestive and reason | Stale? | Confidence | Flags |
|---|---|---|---|---|---|---|---|---|---|
| E-01 | [claim] | [Observed] / [Said] / [Estimate] | [doc, date] | [as stated] | [first producer] | [label: reason] | [yes / no] | [high / medium / low] | [vendor / single source / none] |

## Contradictions
| Claim A (source) | Claim B (source) | What would settle it |
|---|---|---|

## Open-the-source check
| E-ID | Original opened | Passage, page or section | Result |
|---|---|---|---|
| E-01 | [link or file] | "[quote]", p. [n] | confirmed / not confirmed / untraced: source not in reach |

## Do not research again
| Settled question | Settled by (source) | Source date |
|---|---|---|

## Open questions for ux-research-plan
| ID | Question | Why open |
|---|---|---|
| Q-01 | [question] | [nothing found / suggestive only / contradicted / stale / not in reach] |
```

## Evidence
- Every row carries a tag, a source and a date. Rows from analytics or data files are `[Observed]`; from reports of what people said, `[Said]`; worked-out figures, `[Estimate]` with inputs.
- Bases copied in the source's own wording: "[n] respondents, [panel type], [year]", never "users".
- A figure goes into the table only after its source was opened and the number, base, period and date match. Otherwise `[GAP]` with the reason.

## Done when
- The brief was approved before reading started, or is visibly marked "not approved".
- Every row has a tag, a source, a date, a sort with a reason and a confidence.
- Contradictions and stale rows are visible, not dropped.
- Every finding the decision rests on was opened and marked, or marked not in reach.
- Open questions went to ux-research-plan, each with why it is open.

## Never
- Never present general knowledge as a finding. Silence is "nothing found" 🔴.
- Never cite a document you have not opened as if you had.
- Never fill in a registration or download form, or research private individuals.
- Never quote a support ticket or sales note with a customer's name; themes only.
- Never let desk research stand in for talking to people about their own behaviour.
- Never invent a source, date, page or quote.

## Next
**Next on the route:** ux-research-plan, with the open questions as input. Optional, forward: ux-synthesis in trace mode, when the claims being checked are already published. Beliefs this research settled move on the assumption map's next version, through the router.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Learning what is already known | Government Digital Service, from 2016 | GOV.UK Service Manual, "Learning about users and their needs" | cited; not re-read for this kit (23.12.2026) |
| Triangulation of sources | Norman K. Denzin, 1970 | *The Research Act* | cited; not re-read for this kit (23.12.2026) |
| Source evaluation | Sarah Blakeslee, 2004 | "The CRAAP Test", *LOEX Quarterly* | cited; not re-read for this kit (23.12.2026) |
| Desk research in design practice | Erika Hall, 2013 | *Just Enough Research* | cited; not re-read for this kit (23.12.2026) |
