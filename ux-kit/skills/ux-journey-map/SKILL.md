---
name: ux-journey-map
description: Maps one actor through one scenario as it happens today, from research, with every cell tagged by the sessions behind it or marked "not researched", steps outside the product kept, forks drawn as lanes and each gap given an owner. The current journey is never mixed with the proposed or the designed one. Use when the user says "make a journey map", "map the customer journey", "where does the experience break", "service blueprint", "map the steps end to end", "run ux-journey-map", or synthesis is done and the team needs to see where along a scenario the pains sit. Not for clustering raw interview notes (use ux-synthesis) or for describing who the users are (use ux-personas).
---

# Journey map

Makes one current-state journey for one actor and one scenario, optionally a backstage layer and a separate proposed state, plus a one-page walkthrough.
**Rule above all:** every cell shows the sessions behind it as P-codes and "n of N", or reads "not researched"; nothing is filled in from imagination or from the designed flow.

## When to use
Real sessions have been synthesised, and the team needs to see where along one scenario the pains, workarounds and handoffs sit, including the parts that happen away from the product. With no sessions yet, the skill still gives a useful file: the gaps by stage and the questions to ask (the N = 0 output).

## When not to use
- Notes not yet coded into themes: ux-synthesis first.
- Who the users are and how they differ: ux-personas.
- The material comes from simulations or AI personas: ux-synthetic-check; it is not mapped.

## Before you start
Open in full: `ux/context.md`, the highest version of `ux/02-research/synthesis-*.md` (never a `ux/02-research/trace-*.md` audit), the transcripts or notes it rests on in `ux/evidence/`, the highest version of `ux/03-define/personas-*.md`, and any earlier `ux/03-define/journey-map-*.md` for the same scenario. Context missing: say so and offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- One actor (a persona or a role, from research) and one scenario with a clear start event and end event.
- The sessions and sources to map from. None: the run writes the N = 0 output (step 2).
- Current only, or current plus proposed; whether a backstage layer is wanted (staff, systems, handoffs).
- Two actors or two scenarios asked for: offer two maps, one each.
- **Solo:** the designer's own diary of using the product counts as one thin source, `P0 (designer)`, N = 1, marked thin, and never stands for users. A flow the designer drew, with a made-up persona, is `[Invented]`: it goes to "Excluded: designed flow", and may become a proposed-state file.

**Stop rule:** stops only when no scenario can be named (no start or end event); then it writes `ux/03-define/journey-map-[slug]-v1.md` with the decision block, "Scenario: [GAP]" and the one question "Which journey, from which event to which event, should the map follow?".

## Method
Experience mapping as set out by James Kalbach (*Mapping Experiences*, 2016): a chronological map of one actor's experience aligned with the organisation's touchpoints. The backstage layer uses service blueprinting (G. Lynn Shostack, 1984; extended by Mary Jo Bitner, Amy Ostrom and Felicia Morgan, 2008): a line of visibility separating what the actor sees from what staff and systems do behind it. Prevents one failure: a tidy map of the journey the team designed, presented as the journey users actually live.

## Workflow
1. ⛔ Stop rule check: a scenario with start and end can be named. If not, write the stub and ask. Then confirm actor, sources, current-only or with proposed, and backstage yes or no; open answers become `[GAP]`.
2. Evidence base: list sessions with P-codes, and any designer diary as `P0 (designer)`, thin. Synthetic sources go to "Excluded: synthetic"; designed flows and demo personas go to "Excluded: designed flow" (`[Invented]`). Neither is mapped. N = 0 real sessions: write the N = 0 output: the excluded lists, an empty grid where every cell reads "not researched", the gaps list with research questions by stage, owners, and a walkthrough that says why there is no map yet. Stage names then come from the scenario wording and carry 🔴 until sessions name them. Skip to step 8.
3. Per session, write the events in order as the participant lived them, with note IDs. Steps outside the product (a phone call, a paper note, asking a relative, another app) stay in.
4. Stages: group events into stages named in the actor's terms ("finding a slot", "getting there"), never in product screen names.
5. Rows per stage: doing, saying (exact quotes with code), feeling, touchpoints, pains, workarounds. Each cell carries its P-codes and "n of N", or "not researched". Feeling is filled only from what was said or shown, with the quote or observation; never guessed from the step.
6. Forks: where participants took different paths, draw each path as its own lane with its codes. Do not average two paths into one.
7. Pains as needs: for each pain, add the need behind it in the actor's words ("needs to know the slot is held before leaving work").
8. Gaps: each "not researched" cell or thin stage becomes a research question in a gaps list.
9. Owners: for each pain and gap, name the team or role that owns that moment, or write "no owner". Moments owned by no one are listed together.
10. Backstage (optional): open `references/blueprint-layer.md` in full and add the layer. Every backstage cell carries its source (staff interview, system log, process document, code) or "not researched".
11. Proposed state (optional): a separate file, `ux/03-define/journey-map-[slug]-proposed-v[n].md`. Every proposed change links to the current cell it answers, or reads `[GAP: no current cell]` when no current map exists yet, and is tagged `[Hypothesis]`. A designed flow from step 2 may be filed here, never in the current map.
12. Walkthrough: one page in prose, stage by stage, for someone who will not read the grid. Same counts, same tags.
13. ⛔ Show the map. The decider picks which pain or gap to act on; this skill does not rank them. Save as the next version, `ux/03-define/journey-map-[slug]-v[n].md`.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/03-define/journey-map-[slug]-v[n].md; proposed state (if any): ux/03-define/journey-map-[slug]-proposed-v[n].md

# Journey: [actor], [scenario]
Start: [event]; End: [event]; Sessions: N = [n] ([codes]) / 0 of 0; Thin sources: [P0 (designer) / none]
Excluded: synthetic: [list / none]; Excluded: designed flow [Invented]: [list / none]

| | Stage 1: [actor's words] | Stage 2 | Stage 3 |
|---|---|---|---|
| Doing | [step] (P1, P4; 2 of N) | | not researched |
| Saying | "[exact quote]" (P2, 14:05) | | |
| Feeling | [shown or said] (P3) | | |
| Touchpoints | [incl. outside product] | | |
| Pains and need | [pain]; needs [need] (n of N) | | |
| Workarounds | [what] (codes) | | |
| Owner | [team or role] / no owner | | |

Lanes at forks: [path A (codes)] / [path B (codes)]

## Backstage layer (if run)
[rows from references/blueprint-layer.md]

## Gaps
| Stage | What is not known | Research question | Owner / no owner |
|---|---|---|---|

## Moments with no owner
- [stage: moment]

## Walkthrough
[one page, same counts and tags]
```

## Evidence
Cells carry `[Observed]` or `[Said]` with P-codes and "n of N" real sessions. Empty cells read "not researched" and are `[GAP]`. A designer diary is `[Said]` or `[Observed]` with `P0 (designer)`, thin, outside N. Proposed-state content is `[Hypothesis]`. `[SYNTHETIC]` and `[Invented]` appear only in the excluded lists.

## Done when
- One actor and one scenario, with start and end events written down.
- Every cell has codes and "n of N", or "not researched"; with N = 0 the file still holds the excluded lists, the gaps and the questions.
- Steps outside the product are on the map, and forks are lanes.
- Every pain has a need and an owner or "no owner"; every gap has a research question.
- Current and proposed sit in separate files; the walkthrough fits one page.

## Never
- Never map from imagination, from a simulation or from the designed flow.
- Never put a proposed step into the current-state map.
- Never invent a feeling, a quote or a count for a cell.
- Never count the designer's own diary as a user.
- Never drop a step because it happens outside the product.

## Next
**Next on the route:** ux-opportunity-and-scope, with the chosen pain and the gaps list. Gaps that need sessions, and a pain that needs a new frame, go back through the router.

## Sources
- Experience mapping: James Kalbach, *Mapping Experiences*, 2016. Status: cited; not re-read for this kit (23.12.2026).
- Service blueprint: G. Lynn Shostack, 1984, "Designing Services That Deliver" (in *Harvard Business Review*). Status: cited; not re-read for this kit (23.12.2026).
- Service blueprinting extended: Mary Jo Bitner, Amy L. Ostrom and Felicia N. Morgan, "Service Blueprinting", *California Management Review*, 2008. Status: cited; not re-read for this kit (23.12.2026).
