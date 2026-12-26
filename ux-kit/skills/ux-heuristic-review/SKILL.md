---
name: ux-heuristic-review
description: Produces a heuristic review of one task flow (problems tied to a screen or a code line and a heuristic, a proposed 0 to 4 severity from frequency, impact and persistence, an over-design check, and fixes ranked by severity and cost). An inspection forecasts problems; it never reports a finding, and a screen it was not shown stays "not seen". Use when the user says "review my screens", "heuristic evaluation", "what is wrong with this flow", "is this too cluttered", "critique my design before testing", "run ux-heuristic-review", or a design is about to reach users or engineers and only its maker has looked at it. Not for WCAG criteria (use ux-accessibility-review) or for what people did in sessions (use ux-usability-test).
---

# Heuristic review

Walks one task through the screens against ten usability heuristics and writes each problem with its screen, its heuristic and a proposed severity.
**Rule above all:** describe only what you were shown; a screen or state you did not receive is written "not seen", never imagined.

## When to use
- Screens, a prototype or a built product exist for a task, and nobody but the maker has inspected them.
- Before a test round, so sessions are spent on what an inspector cannot predict.
- It answers: which problems can a careful reader spot today, how bad might each be, and what is cheapest to fix first?

## When not to use
- Real sessions already happened: ux-usability-test. Watched behaviour outranks a forecast.
- The question is WCAG success criteria: ux-accessibility-review. This review only flags items for it.
- One screen with one obvious issue: a short note from a colleague is enough.

## Before you start
Open in full, to the last line: `ux/context.md` (users, setting, words to use and avoid; missing: say so and offer to start it from the template in ux-kit-router), the highest `v[n]` of `ux/03-define/spec-*.md` if it covers the flow, `ux/01-frame/jobs-to-be-done-*.md` if it exists, the highest `ux/04-design/prototype-*.md` and `ux/04-design/copy-deck-*.md` for the flow if they exist, and the last `ux/05-test/heuristic-review-*.md` for this flow (keep its problem IDs).

## Inputs
- Screens in task order (link, frames or images), with every state that exists: empty, loading, error, success, first use. For a **built prototype**, the code or the running page is the source: cite `[Observed: file:line]` for behaviour no screen shows (silent returns, a success message on failure).
- The one task in scope and the user group it serves. Nobody can name it (agent or solo run): take it from the job statements in the jobs map, or the spec, and mark it 🔴 `[to confirm: task]`.
- The stage: explore, refine or ready to build. Unknown: run at "refine" and say so.
- Who can give an independent human pass, by role. Missing screens or states: listed under "Not seen" as `[GAP]`.
**Solo:** in `Mode: solo` the designer may confirm the task and severities and sign `self-approved`; the header still counts evaluators honestly.
**Stop rule:** stops only when there is no task and no jobs map or spec to take one from; then it writes `ux/05-test/heuristic-review-[slug]-v1.md` with the decision block, the screens received, and the question "which one task should this review walk?".

## Method
Heuristic evaluation, Jakob Nielsen and Rolf Molich (1990), against Nielsen's ten heuristics (1994), with severity built from frequency, impact and persistence (Nielsen, 1994). The method expects several inspectors who work apart and then merge, because each one alone misses many problems (Nielsen and Landauer, 1993). Prevents: one inspector's list, a model's or the designer's, being read as proof that the flow works.

## Workflow
1. ⛔ Stop rule check: the task, from the user or from the jobs map or spec (marked 🔴). Then the stage and who gives the human pass.
2. Number every screen and state received: `S01`, `S02`. For a built prototype, also note the files read. List what the task needs and you did not get under "Not seen".
3. Open `references/heuristic-questions.md` in full. Set depth by stage: explore = section 1 only; refine = section 2, all ten heuristics; ready to build = sections 2 and 4 (states and edge cases).
4. Walk the task once to learn it. Walk it again and log each problem: screen ID, the code line where behaviour comes from (if built), what happens, the heuristic it breaks, why it matters for this user in this setting (one hand, weak signal, first visit, shared device). "Cluttered" alone is not a problem statement: name what it costs the user.
5. Propose severity with the three factors written out, on the scale in section 3 of the reference. Frequency is a guess about users: tag it `[Assumption: reviewer]`. Every rating reads "proposed".
6. Over-design check, per screen, with section 5 of the reference.
7. Record at least one thing that works, with its screen and why it helps the task. If nothing does, say so and why.
8. Accessibility: anything that looks like a contrast, focus, label or target-size issue goes in one line to "Passed to ux-accessibility-review". Do not rate it here.
9. ⛔ Human pass. Ask for the independent pass before showing yours, so it is not anchored on your list. Merge the lists; mark who raised each problem; keep disagreements side by side. No human available: the header says "Evaluators: 1 (model). No human pass; the order rule could not be kept", and the status stays `draft up to ⛔ step 9`.
10. Rank fixes: severity first, then cost as small / medium / large, proposed; the person who builds confirms the cost. Mark which fixes should land before the next test.
11. ⛔ Show the draft. The decider confirms severities and picks the fixes; add a `proposed` line to `ux/decisions.md` for the choice.

## Output
```markdown
# Heuristic review: [flow], [date]
**Decision this serves:** [which fixes land before the next test or build]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/05-test/heuristic-review-[slug]-v[n].md
Task: [task] ([given by role / from jobs map 🔴]); User group: [group]; Stage: [explore / refine / ready to build]
Evaluators: [n], human: [n]; Seen: [S01 to S0n, states, files read]; Not seen: [list or "none"]

## Problems
| ID | Screen | Code (file:line, if built) | What happens | Heuristic | Why it matters for this user | Frequency | Impact | Persistence | Severity | Raised by |
|---|---|---|---|---|---|---|---|---|---|---|
| H-01 | S03 | [file:line / none] | [what is on screen or in the code] | [heuristic] | [user, setting] | [Assumption: reviewer, reason] | [effort to get past it] | [once / every time] | [0 to 4] proposed | [model / role] |

## What works
- S0[x]: [element] helps [task step] because [reason]

## Over-design check
| Screen | Element that could go | What the task loses without it |
|---|---|---|

## Passed to ux-accessibility-review
- S0[x]: [what looked off]

## Fixes, ranked
| Rank | Fix | Problem IDs | Cost (proposed, confirmed by [role]) | Before next test? |
|---|---|---|---|---|

## Limits of this review
[n] evaluator(s); human pass: [yes / none]. An inspection forecasts problems; it cannot show how often users meet them. Questions only users can answer: [list]
```
Saved as `ux/05-test/heuristic-review-[slug]-v[n].md`.

## Evidence
- What is on a screen is `[Observed]`, cited by screen ID; behaviour read in code is `[Observed: file:line]`. Frequency is `[Assumption: reviewer]`. Every "Not seen" item is `[GAP]`.
- No user counts, no `[Said]`: no users took part. A model's pass is one evaluator, never `[SYNTHETIC]` user evidence, and never a test.

## Done when
- One task was walked twice; every problem has a screen ID (and a code line when built), a heuristic and a reason tied to this user.
- Every severity shows its three factors and reads "proposed".
- The header states the evaluator count, the human-pass status and "Not seen".
- At least one thing that works is recorded, and fixes are ranked with a proposed cost and a before-test mark.

## Never
- Never call anything in this review a finding or a test result.
- Never invent a screen, a state, a user count or a fix cost; what you were not given stays "not seen" or 🔴 `[GAP]`.
- Never rate the designer; severity belongs to problems.
- Never show your pass before the human pass is in, unless the user waives it in writing.
- Never fill every heuristic for the sake of it; an unused heuristic is left out.

## Next
**Next on the route:** ux-accessibility-review, for the flagged items. Optional, forward: ux-usability-test for the questions only users can answer.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Heuristic evaluation | Jakob Nielsen and Rolf Molich, 1990 | "Heuristic evaluation of user interfaces", CHI '90 Proceedings | cited; not re-read for this kit (23.12.2026) |
| Ten usability heuristics | Jakob Nielsen, 1994 | "Enhancing the explanatory power of usability heuristics", CHI '94 Proceedings | cited; not re-read for this kit (23.12.2026) |
| Severity from frequency, impact, persistence | Jakob Nielsen, 1994 | *Usability Inspection Methods* (Nielsen and Mack, eds.) | cited; not re-read for this kit (23.12.2026) |
| Problems found per added evaluator | Jakob Nielsen and Thomas K. Landauer, 1993 | "A mathematical model of the finding of usability problems", INTERCHI '93 | cited; not re-read for this kit (23.12.2026) |
