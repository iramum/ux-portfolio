---
name: ux-kit-router
description: Finds where a UX project stands and names the one ux-kit skill to run next, then runs it and stops. Reads the project's ux/ folder, never guesses the stage, and sets up ux/context.md from a fixed template when the folder is new. Use when the user says "what next", "where are we", "which skill should I use", "run ux-kit", "start a UX project", or describes a design task without naming a skill. Use it even for "help me with this project". Not for running a named skill (run that skill directly).
---

# UX kit router

Looks at what already exists in `ux/`, works out the stage, and moves the project one step.
**Rule above all:** one step per run, and every step stops at its own `⛔` gates.

## When to use
- A new project, or a project picked up after a break.
- The user asks what to do next, or asks for "UX help" without naming a method.
- Work already exists outside `ux/` (pages, a built prototype, a slide deck) and nobody knows which stage it covers.

## When not to use
- The user named a skill: run it directly.
- The question is about one artifact's content ("is this persona right?"): run that artifact's skill in review mode.

## Before you start
Open in full: `ux/context.md`, `ux/decisions.md`, and the file list of every `ux/` subfolder with dates and status lines. Then list which kit skills are installed (the skills folder the user's tool reads). A skill that is not installed is named with "not installed" and never run.

## Inputs
- The project folder. Optional: the user's goal for this session, in their words.
- Missing `context.md` fields stay `[GAP]`. The router fills a field only with the user's own words or a file the user pointed to, and names the source.
**Stop rule:** stops only when `ux/context.md` is missing; then it writes nothing, offers to create `ux/context.md` and `ux/decisions.md` from `references/context-template.md`, and waits for a yes.

## Method
Stage-gate reading of the artifact trail (Cooper, 1990) laid over the four phases of the Double Diamond (Design Council, 2004): each stage has an exit artifact, and the earliest stage without one is where the project is. A later artifact may send the project back through an earlier gate. Prevents the common failure of designing screens before anyone agreed what problem they solve, and of quoting research that was never done.

## Workflow
1. ⛔ Stop rule check. No `ux/context.md`: open `references/context-template.md` in full, show what the user has given that would fill it, ask for the mode (`client`, `in-house` or `solo`), and wait. On yes, write both files with every unknown field as `[GAP]`.
2. Material outside `ux/`: list each file the user points to under "Existing material" in `context.md`, with path and date. It counts as a source for the skills, never as an exit artifact.
3. List what exists per stage (table below). Mark each exit artifact `present` (status `agreed` or `self-approved`), `draft` (any draft status) or `missing`. Read the highest `v[n]` only.
4. Check the trail for breaks, in this order, and report the first one found with the skill that takes it:
   - an artifact or a page cites a file, a number or a quote that cannot be found: ux-synthesis in trace mode;
   - a research claim rests on `[SYNTHETIC]` or `[Invented]` material: ux-synthetic-check;
   - a decision in `decisions.md` is still `proposed` after its "needed by" date: ask the decider by role, no skill;
   - a downstream artifact is newer than the upstream one it follows (scope before frame, spec before scope): rerun the upstream skill;
   - a file reads `stopped`, or its gaps can only be closed by an earlier stage (sessions, a frame): that earlier skill;
   - a case study, readout or public page has no `ux/06-ship/red-team-*.md` newer than it: ux-red-team.
   Skills point only forward, in their `## Next`; going back is decided here, never inside a skill.
5. Pick the next skill: the skill that takes the first break, or else the first skill of the first stage whose exit artifact is `missing` or `draft`, in the route order of the table. In `in-house` and `solo` mode stage 0 reads "skipped (mode)", unless the user chooses to run it; that choice is a line in `decisions.md`. Stage 7 applies only when the product has a feature run by a model; otherwise it reads "not applicable".
6. ⛔ Say in three lines: where the project is, what is missing or broken, the skill to run and why. Wait for "go" or another choice. Skipping a stage is the user's choice: name the risk it carries (new problem, regulated field, no research yet) and write the choice in `decisions.md`.
7. Run the chosen skill exactly as written, including its own stops. Then stop. Do not chain a second skill in the same run.

The table is the route: rows in stage order, skills in each row in the order they run. Each skill reads only files written before it on the route, or names its fallback; each skill's `## Next` names the one after it.

| Stage | Exit artifact | Skills, in route order |
|---|---|---|
| 0 Engagement | `ux/00-engagement/scope-and-fee-*.md`, agreed | ux-brief-and-call, ux-stakeholder-map, ux-scope-and-fee, ux-ai-with-clients |
| 1 Frame | `ux/01-frame/problem-frame-*.md`, agreed | ux-problem-frame, ux-jobs-to-be-done, ux-assumption-map |
| 2 Research | `ux/02-research/synthesis-*.md` with 2 or more real sessions (a trace audit, `ux/02-research/trace-*.md`, never counts) | ux-desk-research, ux-research-plan, ux-interview-guide, ux-synthesis, ux-synthetic-check |
| 3 Define | `ux/03-define/spec-*.md` and `ux/03-define/success-metrics-*.md` | ux-personas, ux-journey-map, ux-opportunity-and-scope, ux-spec, ux-success-metrics |
| 4 Design | `ux/04-design/prototype-*.md` with a dated pass line | ux-ideas-and-options, ux-prototype, ux-copy-deck |
| 5 Test | `ux/05-test/usability-test-*.md` with a verdict | ux-heuristic-review, ux-accessibility-review, ux-usability-test |
| 6 Ship and learn | `ux/06-ship/impact-readout-*.md` | ux-impact-readout, ux-red-team |
| 7 AI features (optional: only with a feature run by a model) | `ux/07-ai/ai-contract-and-evals-*.md` | ux-ai-contract-and-evals |
| 8 Portfolio | `ux/08-portfolio/case-study-*.md` | ux-case-study |

## Output
```markdown
# Where the project stands, [date]
**Decision this serves:** which step to take next; **Decider:** [project owner role]; **Needed by:** this session
**Status:** for review
Mode: [client / in-house / solo] (from ux/context.md)

| Stage | Exit artifact | State | Note |
|---|---|---|---|
| [0 to 8] | [path] | present / draft / missing / skipped (mode) / not applicable | [file and status line, or what exists outside the ux folder] |

**First break in the trail:** [what, which file] and the skill that takes it, or "none found"
**Next skill:** [ux-...] because [one line] ([installed / not installed])
**Not now:** [skills that look tempting but would skip a stage, and why]
```
Shown in the reply; saved as `ux/status.md` only if the user asks. On first setup the router also writes `ux/context.md` and `ux/decisions.md` from `references/context-template.md`.

## Evidence
States come from files and their status lines only, tagged `[Observed]` with the path. A stage the user says is done but has no file is `[Said]` and stays `missing` until the file exists. Material outside `ux/` is `[Observed]` with its path and never turns a stage `present`.

## Done when
- Every stage has a state backed by a path, or reads missing, skipped (mode) or not applicable.
- The first break, or "none found", is stated with the skill that takes it.
- One installed skill is named with a reason, and the user said go before it ran.

## Never
- Never skip a stage because the user is in a hurry; name the risk and let them choose.
- Never treat a simulated interview, an AI persona, demo data or a chat with a model as a research stage done.
- Never fill `context.md` from guesses, and never invent a client, a team or a decider for solo work.
- Never run two skills in one pass, or work past another skill's `⛔`.

## Next
The skill named in the output.

## Sources
| Method | Originator, year | Read it in | Status |
|---|---|---|---|
| Stage-gate review | Robert G. Cooper, 1990 | "Stage-Gate Systems: A New Tool for Managing New Products", Business Horizons | cited; not re-read for this kit (23.12.2026) |
| Double Diamond | Design Council, 2004 | "The Double Diamond" and "Framework for Innovation" (designcouncil.org.uk) | re-read 23.12.2026: "Launched in 2004" |
