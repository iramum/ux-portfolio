---
name: ux-problem-frame
description: Writes a one-page problem frame (the request word for word, the problem with no solution in it, the decision it feeds, scope, how-might-we options, a not-solving list). Built on decision framing and a two-way width check on the question. Use when the user says "frame the problem", "what problem are we solving", "we were told to build X", "turn this request into a problem", "run ux-problem-frame", or a feature arrives and nobody has said whose problem it is. Not for ranking the beliefs behind a plan (use ux-assumption-map) or planning a study (use ux-research-plan).
---

# Problem frame

Turns a request into a problem a team can agree on, tied to one decision, with the edges of the work drawn.
**Rule above all:** the problem sentence names a person, a situation and what stops them; it never names a feature.

## When to use
- Someone handed over a feature, a screen or a metric ("add reminders", "fix the drop at step 3") and nobody wrote down whose problem it is.
- A project starts and three people describe its goal three ways.
- It answers: what is wrong, for whom, how sure are we, who decides what next, and by when?

## When not to use
- The problem is agreed and you need the beliefs under the plan ranked by risk: ux-assumption-map.
- The problem is agreed and you need to know what people are trying to get done: ux-jobs-to-be-done.
- You already know what to learn and need methods, people and dates: ux-research-plan.

## Before you start
Open in full, to the last line: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`, and do not guess the product); the highest version of `ux/01-frame/problem-frame-*.md`, if one exists (keep its IDs; the new version supersedes it and says so); `ux/decisions.md`, for choices this frame must take as given; every file in `ux/evidence/` the user points to, and any built product material named under "Existing material" in `context.md`.

## Inputs
- The request as it arrived (message, ticket, slide, call note, or the owner's own note).
- Evidence so far: notes, exports, support themes, earlier research, built code or pages, each with a date.
- Who asked, who decides, and any date or constraint already set.
- Missing evidence or decider: the skill runs, marks each affected line `[GAP]` or `[Assumption]`, and sets Status to `draft`.
- **Solo:** the owner is requester and decider. Their request is quoted like any other, their views are `[Assumption]` held by the owner, and their own use of the product is `P0 (designer)`, one voice. The not-solving list then names something the owner, a user or a platform would expect, with its source.

**Stop rule:** stops only when the request itself is missing; then it writes `ux/01-frame/problem-frame-[slug]-v1.md` with the decision block, "The request: [GAP]" and the one question "What exactly was asked, by whom, and where?".

## Method
Decision framing from decision-quality practice (Spetzler, Winter and Meyer, 2016): a choice is never better than the frame around it. The how-might-we question from design practice (Basadur in the 1970s, spread by IDEO), checked for width from both sides. A swap test borrowed from consulting. Prevents: the team ships the feature as asked, on time, and then finds the problem was somewhere else.

## Workflow
1. ⛔ Stop rule check: the request exists. If not, write the stub and ask. Then paste the request word for word, with its source and date. Do not tidy it.
2. Write the trigger on its own line: the event that made someone ask (a number moved, a complaint, a rival launch, a demo). Treat the trigger as something to investigate. It does not show that the request is the cure.
3. ⛔ Ask, in one message, only what the inputs leave open: who decides, by when, what is already fixed, what evidence exists. "Don't know" is accepted and becomes a `[GAP]`.
4. Write the problem in four slots: role, situation, progress wanted, obstacle. Then strip it: every word that names a screen, feature, technology or channel moves to "Parked ideas". If the sentence still stands, it is a problem.
5. Sort every claim from the inputs into three separate lists, each with its own IDs: we know (`K-01`: tag, source, date), we don't know (`U-01`: the question that would close it), we assume (`AS-01`: who believes it). The lists are independent; a line in one needs no partner in another. A user view counts as known only when it comes from sessions with real people. Model-made user answers are `[SYNTHETIC]` and demo content is `[Invented]`; both go under assume.
6. Fill the decision table: what will be decided, one decider by role, the date, what is already fixed and by whom, which later steps can be undone and which cannot.
7. Scope in three lists: in, out, given (settled elsewhere, not reopened here). When the date cannot hold everything listed as in, push the weakest item across to out and name it.
8. Draft three how-might-we lines, wide to narrow. Test each: too narrow if only one answer fits it; too wide if any project could sit under it. Rewrite any line that names a fix. ⛔ The user picks one; keep the other two with the reason they lost.
9. Write the not-solving list. At least one line is something a role asked for or would expect (solo: see Inputs), with where that came from.
10. Swap test: replace the product and user names with those of an unrelated product. If the page still reads true, it is generic. Add the user's own words, figures and limits until the swap fails. Record what changed.
11. ⛔ Save as the next version, `ux/01-frame/problem-frame-[slug]-v[n].md`; never overwrite an earlier version. Status `for review`. The decider agrees or corrects the frame; no later skill starts on a frame nobody agreed. Solo: the owner signs `self-approved on [date]`.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/01-frame/problem-frame-[slug]-v[n].md; replaces: [v(n-1) / none]; written [date]

# Problem frame: [project]

## The request, as it arrived
> "[verbatim]"
Source: [file or message, date]; Asked by: [role]
**Trigger:** [event] [tag] [source, date]

## Problem
[Role] in [situation] wants to [progress] but [obstacle].
Parked ideas (solution words taken out of the problem): [list]

## We know
| ID | Claim | Tag | Source, date |
|---|---|---|---|
| K-01 | [claim] | [Observed] | [file, date] |

## We don't know
| ID | Gap | Question that would close it | Who can answer |
|---|---|---|---|
| U-01 | [gap] | [question] | [role], by [date] |

## We assume
| ID | Belief | Held by (role) |
|---|---|---|
| AS-01 | [belief] | [role] |

## The decision
| Decision | Decider (role) | Needed by | Already fixed (by whom) | Can be undone later | Cannot be undone |
|---|---|---|---|---|---|

## Scope
| In | Out | Given (settled elsewhere) |
|---|---|---|

## How might we
**Chosen:** How might we [line]? Picked by [role] on [date]
| Candidate | Too narrow? | Too wide? | Why not chosen |
|---|---|---|---|

## Not solving
| Item | Asked for or expected by | Reason it is out |
|---|---|---|

## Swap test
Swapped with: [unrelated product]; Read true after swap: [yes, then changed X / no]

```

## Evidence
- Tags: `[Observed]` `[Said]` `[Estimate]` `[Assumption]` `[GAP]` `[SYNTHETIC]` `[Invented]`. Every line in the know list carries one, plus a source and date. Built code counts as `[Observed: file:line]`.
- Counts show their base: "3 of 11 support tickets in March", never "many users".
- Before a number enters the frame, open its source and check the figure, base, period and date. A figure that fails is written `[GAP]` with the reason.

## Done when
- The problem sentence has all four slots and no feature words.
- Every know line has a tag, source and date; every don't-know line has a question.
- One decider by role with a date, or that gap is the first line of "We don't know".
- Three how-might-we lines were tested both ways and the user chose one.
- The not-solving list names its source, the swap test result is written, and the file is a new `v[n]`.

## Never
- Never rephrase the request into something easier to agree with.
- Never invent a quote, a cost of the problem, a date or a decider. Unknown stays 🔴 `[GAP]`.
- Never let a feature, screen or technology into the problem sentence.
- Never count a model playing a user, or demo content, as research.
- Never accept two deciders for one decision: ask which one decides.
- Never overwrite an earlier version of the frame.
- Never describe a person by ability or attitude. Roles only.

## Next
**Next on the route:** ux-jobs-to-be-done, to write what people are trying to get done in this situation; then ux-assumption-map ranks the beliefs this frame rests on. Add the agreed frame as a `proposed` line in `ux/decisions.md`.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Decision framing | Carl Spetzler, Hannah Winter, Jennifer Meyer, 2016 | *Decision Quality: Value Creation from Better Business Decisions* | cited; not re-read for this kit (23.12.2026) |
| How might we | Min Basadur, 1970s; spread by IDEO | IDEO.org, *The Field Guide to Human-Centered Design*, 2015 | cited; not re-read for this kit (23.12.2026) |
| Reframing in the Define phase | Design Council, 2005 | *Eleven Lessons: Managing Design in Eleven Global Brands*, 2007 | cited; not re-read for this kit (23.12.2026) |
| Point-of-view statement | Stanford d.school, 2010 | *Bootcamp Bootleg* | cited; not re-read for this kit (23.12.2026) |
| Swap test | consulting practice, no single originator | none | described generically |
