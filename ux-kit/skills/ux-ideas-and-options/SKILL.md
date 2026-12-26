---
name: ux-ideas-and-options
description: Widens the ideas for one problem, then turns the ones a person picks into equal concept cards, and lays out one design question as 2 to 4 structurally different options (keep current always included) with must-pass and preference criteria, a consequence in words and a tag in every cell, a pre-mortem and a reopen signal. Model ideas are raw material, never a ranking, and no option gets a score. Use when the user says "give us more ideas", "we only ever get the same three ideas", "write concept cards", "compare these design options", "which layout should we go with", "write up the trade-offs", "run ux-ideas-and-options", or two camps keep arguing about one screen. Not for framing the problem (use ux-problem-frame) or briefing a prototype to test a pick (use ux-prototype).
---

# Ideas and options

Widens what is on the table, then makes one choice visible: what each answer costs, who picked, and when to look again.
**Rule above all:** every option shows what it costs, including the winner and including doing nothing; model-made ideas are never ranked.

## When to use
- **Widen:** the team keeps coming back to the same few solutions, or ideas exist at very different depths and the best-written note keeps winning.
- **Compare:** two to four answers to one design question have backers, and meetings end without a choice; or a choice was made and people will ask why the others lost.
- It answers: which other directions exist, and for this one question, what does each answer cost and what would make us reopen it?

## When not to use
- No problem line and no "who" yet: ux-problem-frame, or ux-opportunity-and-scope for the target opportunity. Ideas with no problem are free association.
- The pick needs evidence before build: ux-prototype.
- Checking one finished design against heuristics: ux-heuristic-review.
- A live ideation workshop: people run it. This skill prepares material before and writes cards after.

## Before you start
Open in full: `ux/context.md` (segment, constraints, who decides what), the highest `ux/01-frame/problem-frame-*.md`, `ux/03-define/opportunity-and-scope-*.md` and `ux/02-research/synthesis-*.md`, `ux/decisions.md` (has this question been decided?), and the highest `ux/04-design/ideas-and-options-*.md` for this problem. Any of these missing: use what the product itself shows (screens, code, published pages) and the user's words, tag each with its source, and list the missing files in the header. Missing `context.md`: offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- One problem line with its segment (widen), or one design question phrased as a choice (compare).
- The team's own ideas or options, in their words. Already built features count as "built" ideas.
- Evidence: research notes, test results, engineering constraints. Missing: cells read `[GAP]` or `[Assumption]`.
- The decider's role and date. Missing: the run goes on, the decider reads `[to confirm]`, and the file stays `draft up to ⛔` at the pick.
- **Solo:** in `Mode: solo`, or when the team works apart, the team list is what the owner wrote before the session plus what is already built. The owner writes their own list first, then sees model directions; the owner picks and signs `self-approved`.
**Stop rule:** stops only when there is neither a problem line nor a design question; then it writes the file with the decision block, "No problem line yet", and the question to the user that would give one.

## Method
SCAMPER (Eberle, 1971, built on Osborn's checklist, 1953), analogy from Synectics (Gordon, 1961), inversion and constraint games to widen; concept cards on one fixed format so ideas compete on equal terms. Design space analysis (MacLean, Young, Bellotti and Moran, 1991) to compare: a question, its options, and the criteria that tell them apart, written down. Pre-mortem (Klein, 2007). Weighted scoring is left out on purpose: a total hides which criterion did the work. Prevents: a keen author's idea, or the loudest camp, beating a stronger answer nobody wrote up.

## Workflow
1. ⛔ Stop rule check: a problem line or a design question. Missing: write the stub and stop. Restate it in one line with its segment; a question holding two questions is split.
2. Ask whether the team will write ideas first. If yes, ⛔ wait for their list before showing any model direction. Copy team ideas unchanged, tagged `team`; list built features, tagged `built`.

**Widen**
3. Open `references/lenses.md` in full and run every lens. Each yields at least one direction; keep the odd ones. Add at least one "too simple?" direction (a default changed, a step removed, a person doing it by hand).
4. Write each direction in one to three sentences: the move, how it could help. Tag lens, distance (close-in, adjacent, far), source (`team`, `model`, `built`) and "built already?" (yes: where; no). A model direction that repeats a built feature is merged into the built row, never shown as new.
5. Sort by distance; report empty bands, never pad them.
6. ⛔ A person picks which directions become cards. The skill does not pick, rank or score.
7. One card per pick, same length and depth for every card, the favourite included: problem, who, how it works, what's new, what's hard (never empty; model-proposed risks marked), riskiest assumption as `[Hypothesis]`, evidence.

**Compare (one design question)**
8. Options: the team's first, unchanged, then cards that answer this question, then "keep current" (today's design or today's workaround). Keep 2 to 4 that differ in structure: flow, model, who owns the step, or what is shown first. Look-only variants are merged, and the merge is written down.
9. Criteria from the problem frame, the scope and `ux/context.md`, each `requirement` (needs a source; fail = out) or `preference`. Merge criteria that measure the same thing.
10. Every cell: `+` or `-`, a reason in words, a tag or `[GAP]`. A `[GAP]` on a requirement is filled or the criterion becomes a preference; say which. Strike options that fail a requirement, keep them visible. One "gives up" line per option.
11. Conditional pre-mortem before the pick: for each remaining option, "if chosen, it fails because...", 1 to 2 lines each with an early sign. Asked for scores or a total: decline in one line and name the criterion that would decide.
12. ⛔ The decider picks; record role and date. Then: why each other option lost (deciding criterion; "designer's judgement" where judgement filled a gap, and whose); the winner's pre-mortem with owner roles; a reopen signal that can be observed. Add a `proposed` line to `ux/decisions.md`.
13. Reopen: if the built product now contradicts a recorded rationale, write "build contradicts rationale" with the file and line, and run the compare steps again as a new version.

## Output
```markdown
# Ideas and options: [problem in plain words]
**Decision this serves:** [which concepts move on, and which option answers the question]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/04-design/ideas-and-options-[slug]-v[n].md; For: [segment]; Missing inputs: [files, or none]

## Directions (raw material, not ranked)
| ID | Direction (1 to 3 sentences) | Lens | Distance | Source | Built already? |
|---|---|---|---|---|---|
| I-01 | [direction] | [SCAMPER: eliminate] | close-in | model | no |
Too simple: [IDs]; Empty bands: [none / which]; Merged into built: [IDs]

## Concept cards (picked by [role] on [date])
### Card [n]: [plain name]
- Problem: [line, source]; Who: [segment, never "users"]
- How it works: [five to eight plain sentences]
- What's new: [against today]; What's hard: [risks; model-proposed marked]
- Riskiest assumption: [Hypothesis] [one sentence a test could fail]
- Evidence: [tag and source per claim]

## Question: [one line]
| ID | Option | Structure in one line | Gives up | Merged from |
|---|---|---|---|---|
| O-00 | Keep current | [today / workaround] | [loss] | |

| ID | Criterion | Requirement or preference | Source |
|---|---|---|---|

| Criterion | O-00 | O-01 | O-02 |
|---|---|---|---|
| C-01 | - [reason] [Observed: ref] | + [reason] [GAP] | |
Out on a requirement: [option, criterion, reason]

## Pre-mortem
| Option | If chosen, it fails because | Early sign | Owner (role) |
|---|---|---|---|

## Choice: [option], by [role] on [date] / pending
| Option | Deciding criterion | Why it lost |
|---|---|---|
Reopen if: [observable signal]. Decision line: DEC-[nn] in ux/decisions.md (proposed)
```

## Evidence
- Tags (kit list): `[Observed]` (code as `[Observed: file:line]`), `[Said]`, `[Estimate]`, `[Assumption]`, `[Hypothesis]`, `[GAP]`, `[SYNTHETIC]`, `[Invented]`. Every card claim and every cell carries one.
- Model directions are labelled `model`: ideas, never findings. Simulated reactions are `[SYNTHETIC]` and never decide a cell.
- Counts keep their base ("3 of 8 sessions"); numbers are checked against source, period and date, or become `[GAP]`.

## Done when
- Every lens and band ran, empty bands are reported, built features are marked, and one "too simple?" direction stands.
- Every card has the same format and depth, and no "What's hard" is empty.
- "Keep current" is in the comparison, and every cell has a sign, a reason and a tag or `[GAP]`.
- Each remaining option has a conditional pre-mortem line; after the pick, each losing option has a deciding criterion and the reopen signal can be observed.
- The pick is recorded with role and date, or the status names the waiting step.

## Never
- Never rank, score, weight or total ideas or options, even on request.
- Never show model directions before the team's list when the team said it would go first.
- Never present a built feature as a new idea, or leave "keep current" out.
- Never soften "What's hard" to help a favourite, pick for the decider, or treat silence as a choice.
- Never invent evidence for a card or a cell.

## Next
**Next on the route:** ux-prototype, to brief the picked option, or to test the `[GAP]` or riskiest assumption that decides the choice. An agreed choice reaches the spec's next version through the router.

## Sources
- SCAMPER. Bob Eberle, 1971, "SCAMPER: Games for Imagination Development". Status: cited; not re-read for this kit (23.12.2026).
- Idea checklist behind SCAMPER. Alex Osborn, 1953, "Applied Imagination". Status: cited; not re-read for this kit (23.12.2026).
- Analogy. William J. J. Gordon, 1961, "Synectics: The Development of Creative Capacity". Status: cited; not re-read for this kit (23.12.2026).
- Design space analysis. Allan MacLean, Richard M. Young, Victoria Bellotti, Thomas P. Moran, 1991, "Questions, Options, and Criteria: Elements of Design Space Analysis" (Human-Computer Interaction). Status: cited; not re-read for this kit (23.12.2026).
- Pre-mortem. Gary Klein, 2007, "Performing a Project Premortem" (Harvard Business Review). Status: cited; not re-read for this kit (23.12.2026).
- Inversion, constraint games and concept cards: common design practice with no single originator, described in our own words.
