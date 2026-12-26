---
name: ux-opportunity-and-scope
description: Makes one file that goes from one outcome to a first release. The tree part draws opportunities from interviews, split until each fits a cycle, a target a named person picks on evidence, three or more ideas including a deliberately plain one, and per idea its riskiest belief, a test and a kill result. The scope part cuts the chosen direction to a fixed appetite with MoSCoW, a cancel test per Must, a walking-skeleton check, Won't items with a revisit date, a drop order, rabbit holes and no-gos. Use when the user says "opportunity solution tree", "which problem do we go after", "map the riskiest assumption", "MVP scope", "MoSCoW this", "what goes in the first release", "everything is a must", "cut scope to the date", "run ux-opportunity-and-scope", or the team jumps from a pain point to one solution with no timebox. Not for writing requirements (use ux-spec) or the test card with a pass line (use ux-prototype).
---

# Opportunity and scope

Takes one outcome down to cheap tests, then cuts what survives to the smallest release that still gets the main user to their goal.
**Rule above all:** an opportunity with no session behind it goes to "needs an interview", and an item is a Must only if the release would be cancelled without it; any workaround makes it a Should.

## When to use
- Interviews are synthesised and the team must choose which opportunity moves the outcome and which ideas to test.
- A list of candidate items meets a limit of time and people, and nobody agreed the cuts or the drop order.
- The product is already built and its features need placing: each built feature enters as a parked idea and an inventory item, never as settled.

## When not to use
- No outcome and no frame exist yet: ux-problem-frame first.
- Scope is agreed and engineers need behaviour and checks: ux-spec.
- The riskiest belief is known and needs a test card with a pass line: ux-prototype.
- An open backlog with no fixed date: score it with the team's own method; this skill needs a timebox for the scope part.

## Before you start
Open in full: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`), the highest `v[n]` of `ux/01-frame/problem-frame-*.md`, `ux/01-frame/jobs-to-be-done-*.md` and `ux/01-frame/assumption-map-*.md`, every `ux/02-research/synthesis-*.md` (never a `ux/02-research/trace-*.md` file: a trace audit checks a deliverable and is not research), `ux/03-define/personas-*.md`, `ux/03-define/journey-map-*.md` (its pains and gaps), the brief and call file `ux/00-engagement/brief-and-call-*.md` if one exists, and the last `ux/03-define/opportunity-and-scope-*.md`. Built product: the code or screens, to list what exists.

## Inputs
- One outcome: a change in what users do, owned by one team (from the problem frame).
- Needs or jobs with P-codes and `n of N`. Missing: the tree runs as a stub, every slot reads "needs an interview".
- Ideas already promised to someone, with who promised them; for a built product, every shipped feature with `file:function`.
- For the scope part only: appetite (timebox and capacity) `[set by owner]`, effort per item `[set by team]`, any Must budget `[set by owner]`, and the Won't signer. Missing: the scope part waits at ⛔ step 11; the tree part and the inventory still run.
- **If inputs are missing:** no frame, jobs map, assumption map, synthesis or personas: the outcome comes from `ux/decisions.md` or the user's words, tagged `[Assumption]` with its holder; the tree runs as a stub and the inventory still runs from the built product and the pages.
- **Solo:** the owner picks the target, sets the appetite and signs the Won't list as `self-approved`. Effort figures are the owner's own `[Estimate]`.
**Stop rule:** stops only when no outcome can be named; then it writes `ux/03-define/opportunity-and-scope-[slug]-v[n].md` with the root as `[GAP]`, the candidate outcomes found in the frame, the inventory of items with sources, the parked ideas, and one line routing to ux-problem-frame.

## Method
Opportunity solution tree (Teresa Torres, 2016; *Continuous Discovery Habits*, 2021) with beliefs typed desirability, feasibility, viability (Bland and Osterwalder, 2019; IDEO, Brown, 2009). MoSCoW (Clegg, 1994), appetite, rabbit holes and no-gos from Shape Up (Singer, 2019), and a walking skeleton through a story map (Cockburn, 2004; Patton, 2014). Prevents one failure: the first idea anyone liked becomes the plan, every item becomes a Must, and the first slip removes what the main user needed while a "competitors have it" feature survives.

## Workflow
**Tree part**
1. ⛔ Stop rule check: the outcome and its owning team at the root. Two outcomes: ask which; one file serves one outcome. None: write the stub and stop.
2. Inventory first, it needs no limits: number every candidate item S-01, S-02 with its source (synthesis theme, call line, role, or built feature as `[Observed: file:function]`) and a tag. Write the count. Nothing leaves this list silently.
3. Place opportunities from the synthesis, each a need in the user's words with P-codes and `n of N`. An item naming a solution: ask what it lets the user do, place that, park the solution with its origin. Built features and promised ideas go to "Parked ideas" under their branch.
4. No session behind it: "Needs an interview" with the question and whom. `[SYNTHETIC]` and `[Invented]` input is excluded and listed.
5. Split each large opportunity until one team could address a child within one cycle (`[set by team]`). Scale for size: a leaf one person could test in a week; a branch that needs another team is still too large. If one observed story fits two siblings, re-split them.
6. Propose two or three candidate targets. Per candidate: sources (`n of N`); link to outcome on one scale (direct: the behaviour in the outcome itself; one step: a behaviour that leads to it; indirect: a feeling or belief); frequency or stakes seen. No effort, cost or seniority column.
7. ⛔ A named role picks the target; record date and reason in their words. Claude proposes, never picks.
8. Under the target only: three ideas or more, one deliberately plain (by hand, a copy change, concierge, a change to an existing screen).
9. Open `references/assumption-tests.md` in full. Per idea: beliefs as "We believe that ...", typed D, F or V, placed on importance against evidence; the riskiest belief, the test type and the kill result, written now. The pass line is set later in ux-prototype.

**Scope part**
10. Name the primary user and goal from personas and jobs. A proto-persona marked untested makes every item that rests on it `[Assumption]`. Lay the backbone: activities left to right, tasks under each; place every S-id; items that fit no task go to Parking.
11. ⛔ Appetite, capacity, Must budget and signer, all from the owner. Missing: Status `draft up to ⛔ step 11`; stop here, never propose numbers.
12. Open `references/scope-checks.md` in full. Cancel test per candidate Must; a workaround makes it a Should and is written down. Could: first to drop. Won't this time: a reason from the list and a revisit date or trigger.
13. Add the team's effort; Must share = Must effort divided by capacity. Over the owner's budget: 🔴, and the Musts go back through step 12.
14. Walking skeleton: walk the primary user from start to goal on Musts and workarounds only. A stub (a button that only shows a message, faked data) counts as a break, not as covered. A gap: ⛔ the owner promotes an item or accepts the gap in writing.
15. Drop order (Coulds, then Shoulds, each with what the user loses), rabbit holes with a patch or question, no-gos as specific as the Musts. Reconcile: items in equal items placed, or list the S-ids.
16. ⛔ The signer approves the target's first test, the Won't list, the Must share and the drop order. A new version never overwrites the last one.

## Output
```markdown
# Opportunity and scope: [outcome], version [n]
**Decision this serves:** which opportunity to pursue, which test runs first, and what ships in [timebox]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/03-define/opportunity-and-scope-[slug]-v[n].md
Outcome: [change in user behaviour]; Owner: [team]; Sessions: [P-codes, N or 0 of 0]; Cycle: [set by team]
## Inventory ([count] items)
| S-id | Item | Source | Tag | Category (after step 12) | Effort | Cancel test or workaround |
|---|---|---|---|---|---|---|
## Tree
- Outcome: [outcome]
  - O-01 [need in user words] ([n of N]; [P-codes])
    - O-02 [smaller need] ([n of N]; [P-codes])
## Needs an interview
| Believed opportunity | Held by | Question to ask | Whom |
|---|---|---|---|
## Target
| Candidate | Sources | Link to outcome (direct / one step / indirect) | Frequency or stakes seen |
|---|---|---|---|
Chosen: [O-id] by [role] on [date]; Reason: "[their words]"
## Candidate ideas
| Idea | Riskiest belief ("We believe that ...") | D/F/V | Evidence now | Test type | Result that kills it |
|---|---|---|---|---|---|
## Parked ideas and excluded inputs
| Item | Branch or reason | Origin (who asked, promised or built: file:function) |
|---|---|---|
## Scope: appetite [set by owner]; Must budget [set by owner]; Primary user [persona]; Goal [goal]
| Category | Effort | Share of capacity | Budget | Flag |
|---|---|---|---|---|
### Walking skeleton
| Activity | Task | Covered by (S-id or workaround) |
|---|---|---|
Result: [complete / breaks at task]
### Won't this time
| S-id | Reason | Revisit at (date or trigger) |
|---|---|---|
### Drop order
| Order | S-id | What the user loses |
|---|---|---|
### Rabbit holes and no-gos
| Kind | Item | Patch or question first |
|---|---|---|
### Reconciliation
Items in: [n]; Placed: [n]; Unplaced: [S-ids]
```

## Evidence
Tags: `[Observed]` and `[Said]` with P-codes on every opportunity and user-backed item; `[Observed: file:function]` for built features; `[Assumption]` with its holder on every belief and stakeholder ask; `[Hypothesis]` on each kill result; `[Estimate]` on each effort figure with who gave it; `[GAP]` where evidence is missing; `[SYNTHETIC]` and `[Invented]` only in the excluded list, never a Must. Counts read `n of N participants`. A usage figure is opened at its source and checked for value, base, period and date.

## Done when
- One outcome with one owning team at the root, or the stub routes to ux-problem-frame.
- Every opportunity cites a session; the rest are in "Needs an interview"; every built or promised idea is parked under a branch.
- The target names who chose it and why; the target holds three ideas, one plain, each with a belief, a test and a kill result.
- Inventory count equals placed count; every Must passed the cancel test; every Won't has a reason and a revisit point; the drop order exists.
- The walking skeleton is complete, or the gap is accepted in writing.

## Never
- Never invent an opportunity, quote, count, effort figure, appetite or budget. Missing goes in as 🔴 `[to confirm: ...]` or `[GAP]`.
- Never pick the target, and never rank candidates by effort or by who asked.
- Never write a feature as an opportunity, or keep a Must because competitors have it.
- Never date a Should, or drop an item without its S-id appearing somewhere.
- Never score the people who raised an idea.

## Next
**Next on the route:** ux-spec, for the Musts once the scope is signed, or for built behaviour when the product exists. Optional, forward: ux-success-metrics to agree what "worked" means before launch; ux-prototype to turn the first riskiest belief into a test card with a pass line.

## Sources
- Opportunity solution tree: Teresa Torres, "Why This Opportunity Solution Tree Is Changing the Way Product Teams Work", Product Talk, 2016, and *Continuous Discovery Habits: Discover Products that Create Customer Value and Business Value*, 2021. Status: cited; not re-read for this kit (23.12.2026).
- Assumption mapping, desirability, feasibility and viability: David Bland and Alexander Osterwalder, *Testing Business Ideas: A Field Guide for Rapid Experimentation*, 2019. Status: cited; not re-read for this kit (23.12.2026).
- Desirability, feasibility, viability as three lenses: IDEO design practice, described in Tim Brown, *Change by Design: How Design Thinking Transforms Organizations and Inspires Innovation*, 2009. Status: cited; not re-read for this kit (23.12.2026).
- MoSCoW: Dai Clegg, Oracle, 1994; maintained in the DSDM Agile Project Framework by the Agile Business Consortium. Status: cited; not re-read for this kit (23.12.2026).
- Appetite, rabbit holes, no-gos: Ryan Singer, *Shape Up: Stop Running in Circles and Ship Work that Matters*, Basecamp, 2019. Status: cited; not re-read for this kit (23.12.2026).
- Story map and release slices: Jeff Patton, *User Story Mapping: Discover the Whole Story, Build the Right Product*, 2014. Status: cited; not re-read for this kit (23.12.2026).
- Walking skeleton: Alistair Cockburn, *Crystal Clear: A Human-Powered Methodology for Small Teams*, 2004. Status: cited; not re-read for this kit (23.12.2026).
