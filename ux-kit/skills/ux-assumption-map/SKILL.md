---
name: ux-assumption-map
description: Builds an assumption map (the beliefs behind a decision as testable claims, placed by importance against evidence, with a research-first list whose cut line a decider draws). Uses assumptions mapping, with confidence set by the type of evidence and a kill result written before any test. Use when the user says "what are we assuming", "riskiest assumptions", "assumption map", "which bets have no evidence", "run ux-assumption-map", or research time is about to be cut. Not for writing the problem (use ux-problem-frame) or choosing methods and dates (use ux-research-plan).
---

# Assumption map

Lists what the team believes, shows which beliefs carry the decision with nothing under them, and orders them for research.
**Rule above all:** only something a person did or a record shows moves a belief off the risky side; a confident voice does not.

## When to use
- A frame is agreed and the plan rests on beliefs nobody has checked.
- Research is being cut and you must show which bet the team makes blind.
- It answers: which beliefs sink the decision if wrong, which have no evidence, and what to test first?

## When not to use
- Nobody has agreed what problem this is: ux-problem-frame first.
- The order is set and you need methods, people and dates: ux-research-plan.
- The beliefs are about what job people hire a product for: ux-jobs-to-be-done, then map what it leaves open.

## Before you start
Open in full, to the last line: `ux/context.md` (missing: say so and offer to start it from `ux-kit-router/references/context-template.md`), the highest version of `ux/01-frame/problem-frame-*.md` (missing: run as `draft` and say the decision is unconfirmed), the highest version of `ux/01-frame/jobs-to-be-done-*.md` if it exists (its forces "to confirm" are beliefs too), the highest version of `ux/02-research/desk-research-*.md` (later on the route; it exists only on a rerun, when desk research has settled some claims), and the highest version of `ux/01-frame/assumption-map-*.md` (keep its IDs).

## Inputs
- The decision, its decider and date (from the frame).
- Beliefs as people state them: brief, roadmap lines, meeting notes, the frame's "we assume" list.
- Any evidence with a source and date.
- Beliefs from only one person: the skill runs and prints "one voice only" at the top. Missing decision: Status stays `draft`.
- **Solo:** the owner is the only voice and the decider. "One voice only" is printed, the owner draws the cut line and signs `self-approved on [date]`, and the risk below the line is written in their words.

**Stop rule:** stops only when there is nothing to map (no beliefs, no frame, no request); then it writes `ux/01-frame/assumption-map-[slug]-v1.md` with the decision block, an empty claims table and the one question "Which plan or decision should the beliefs come from?".

## Method
Assumptions mapping (David J. Bland, 2019): beliefs typed as desirability, feasibility or viability and placed by importance against evidence. Confidence set by evidence type, after Itamar Gilad's confidence meter (2017). Rival explanations judged by the evidence that tells them apart, after Heuer's competing-hypotheses method (1999). Prevents: forty agreed beliefs, none tested, and a research budget cut because nobody could point at the bet that mattered.

## Workflow
1. ⛔ Stop rule check: there is a belief, a frame or a request to map. If not, write the stub and ask. Then collect beliefs from the inputs and ask who else should add theirs. The run does not wait for them: it continues and prints the voices it has.
2. Rewrite each as one claim a result could prove false: "[group] [does or will do X] when [situation]". Split any line with "and". Number them A-01, A-02.
3. Type each: desirability (people want it and will change what they do), feasibility (we can build and run it), viability (it holds for money, law, partners). If one type is empty, ask for it; teams often list only the first.
4. Mark origin: team belief (held by which role) or data seen (file, date).
5. Open `references/evidence-ladder.md` in full. Rate each claim on its five levels and name the evidence and where it sits. A rival's feature, a senior opinion, a slide, a team vote, every `[SYNTHETIC]` answer and every `[Invented]` demo item rate as opinion.
6. Importance: if this claim is false, does the decision change? High or low, with a one-line reason.
7. Place every claim on the map: strong evidence (levels 4 and 5), market data (level 3), weak evidence (levels 1 and 2). Important with weak evidence = research first. Important with market data = check fit: if the data passed the ladder's "same people" check, watch; if not, research first.
8. Forced order. When most claims land in "research first", rank them by how much planned work is wasted if the claim is false; break ties by which is cheapest to test. ⛔ The decider confirms the order; the skill proposes it.
9. For each top claim (how many: `[set by decider]`): write a competing account that would explain the present evidence just as well; then the observation you would see if the claim holds and would not see if the competitor holds; then the kill result, dated today, before any test. Any threshold in a kill result is `[set by decider]`. Facts that fit both go to "not telling".
10. Route beliefs research cannot answer (build cost, pricing, legal terms, partner rules) to an owner by role, with the question. They leave the research list.
11. ⛔ The decider, by role, draws the cut line and accepts in writing the risk of everything below it. Save as the next version, `ux/01-frame/assumption-map-[slug]-v[n].md`.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/01-frame/assumption-map-[slug]-v[n].md; written [date]

# Assumption map: [project]
Voices: [roles who added beliefs, or "one voice only: role"]

## Claims
| ID | Claim (can be proved false) | Type | Origin | Evidence level | Evidence and where | Tag | Importance and reason |
|---|---|---|---|---|---|---|---|
| A-01 | [claim] | D / F / V | [team belief: role / data: file, date] | [1 to 5] | [what, file, date / none] | [Observed] / [Said] / [Assumption] | [high / low: reason] |

## Map
| | Strong (levels 4, 5) | Market data (level 3) | Weak (levels 1, 2) |
|---|---|---|---|
| **Important** | [IDs]: watch | [IDs]: check fit | [IDs]: research first |
| **Less important** | [IDs]: leave | [IDs]: leave | [IDs]: park |

## Research first (order confirmed by [role] on [date])
| Rank | ID | Wasted if false | Rival explanation | Observation that separates them | Kill result, written [date] |
|---|---|---|---|---|---|
| 1 | A-[nn] | [work] | [rival] | [observation] | [result; threshold set by decider] |

**Cut line:** below rank [n], drawn by [role] on [date]. Risk accepted below the line: [words].

## Not telling
- [fact that fits the claim and its rival equally]

## Handed to owners (research cannot answer)
| ID | Claim | Owner (role) | Question | Answer by |
|---|---|---|---|---|
```

## Evidence
- Each claim carries `[Assumption]` (who holds it) or the tag of its evidence: `[Observed]` `[Said]` `[Estimate]`. A published third-party report or public statistic is `[Observed]` with report, publisher, year and base, and sits at level 3. `[SYNTHETIC]` and `[Invented]` never move a claim up the ladder.
- Counts show their base: "2 of 7 clinic receptionists said". One person repeating a point is one source.
- Open the source of every piece of evidence before rating it; a figure that fails the check becomes `[GAP]`.

## Done when
- Every claim is one sentence a result could prove false, with type and origin.
- Every evidence rating names what the evidence is and where it lives.
- Each top claim has a rival, a separating observation and a dated kill result with any threshold left to the decider.
- The decider, by role, drew the cut line and accepted the risk below it.

## Never
- Never invent evidence, a cost, a rate, a threshold or a date. Missing stays 🔴 `[GAP]` or `[set by decider]`.
- Never move a kill result after a test has started.
- Never let a model answering as a user raise a rating.
- Never rate the person who raised a belief; rate the claim.
- Never put pricing, legal or build-cost questions in a study; route them to an owner.
- Never draw the cut line yourself, and never write a person's name on it.

## Next
**Next on the route:** ux-desk-research, for claims that existing sources might settle; then ux-research-plan takes the rest, with the research-first list as input. Add the cut line as a `proposed` line in `ux/decisions.md`.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Assumptions mapping | David J. Bland and Alexander Osterwalder, 2019 | *Testing Business Ideas* | cited; not re-read for this kit (23.12.2026) |
| Desirability, feasibility, viability | IDEO; Tim Brown, 2009 | *Change by Design* | cited; not re-read for this kit (23.12.2026) |
| Confidence by evidence type (ICE scoring by Sean Ellis) | Itamar Gilad, confidence meter 2017; book 2024 | *Evidence-Guided: Creating High-Impact Products in the Face of Uncertainty* | cited; not re-read for this kit (23.12.2026) |
| Competing hypotheses | Richards J. Heuer Jr., 1999 | *Psychology of Intelligence Analysis* | cited; not re-read for this kit (23.12.2026) |
| Claims that can be proved false | Karl Popper, 1959 | *The Logic of Scientific Discovery* | cited; not re-read for this kit (23.12.2026) |
