---
name: ux-personas
description: Writes three or four persona composites for one design decision, each row traced to participant codes and built on jobs, or, when no research exists yet, proto-personas only, kept in their own section and marked untested. A persona summarises behaviour seen in research; a line nobody observed is cut or carries the question that would test it. Use when the user says "build personas", "personas from these interviews", "proto-personas", "who is our user", "run ux-personas", or the team argues about "the user" and each person pictures someone else. Not for the progress a person is trying to make in a circumstance (use ux-jobs-to-be-done) or for raw notes nobody has synthesised yet (use ux-synthesis).
---

# Personas

Makes a short set of personas for one decision, every row traced to the sessions behind it.
**Rule above all:** a row with no participant code is deleted, or moved to the proto-persona section along with one interview question able to check it.

## When to use
Research exists (sessions with P-codes) and the team needs one shared answer to: which few kinds of user did we actually see, which job does each one bring to us, and what in their context changes the design? Without research the skill still runs and gives proto-personas, clearly marked untested.

## When not to use
- You need the circumstance, trigger and forces behind a need: run ux-jobs-to-be-done first. Personas sit on top of its jobs.
- You have transcripts and no synthesis: run ux-synthesis first. Grouping unsorted notes lets the most talkative participant shape every persona.
- You want a model to act as a user: no skill does that here. Simulated answers are `[SYNTHETIC]` and never feed a persona.

## Before you start
Open in full: `ux/context.md`, the highest version of `ux/01-frame/jobs-to-be-done-*.md`, every `ux/02-research/synthesis-*.md` (never a `ux/02-research/trace-*.md` audit: it is not research), the highest `ux/02-research/synthetic-check-*.md` (its claims stay out of every row), and the highest version of `ux/03-define/personas-*.md` if one exists. `context.md` missing: say so and offer to start it from `ux-kit-router/references/context-template.md`. Jobs file missing: say so; the run continues and every job row reads `[GAP]`.

## Inputs
- Synthesised needs or anonymised notes with P-codes, session dates and the base N.
- The decision these personas serve (for example "who the first booking flow is designed for").
- Minimum sources per persona: `[set by researcher]`, asked only when real sessions exist (step 3). Some guides suggest a small floor such as two; the right floor depends on how many sessions you ran and how varied they were, so the researcher picks it.
- Optional secondary data. Desk research and workshop output feed proto-personas only. Usage data with a known base and period may add a context row to a research-based persona; it never counts toward the minimum.
- Missing research: the run continues, writes proto-personas only, and sets the status to `draft: proto-personas, untested`.
- **Solo:** if the designer is the only real user of the product, write that as a finding ("research covered one user: the designer"). The designer's notes are `[Assumption]` held by the designer (`P0 (designer)`), feed proto-personas only, and are never a persona of their own.

**Stop rule:** stops only when no decision is named; then it writes `ux/03-define/personas-[slug]-v1.md` with the decision block, "Decision: [GAP]" and the one question "Which design decision should these personas serve?".

## Method
Goal-directed personas (Alan Cooper, 1999), proto-personas as a labelled starting guess (Jeff Gothelf, Lean UX, 2013), and jobs as the core of each persona (Christensen and colleagues, 2016). Prevents one failure: a proto-persona assembled from desk research and team belief gets quoted later as if users had said it, and its "insights" drive scope and specs.

## Workflow
1. ⛔ Stop rule check: a decision is named. If not, write the stub and ask. Write the decision on one line. Do not build personas "in general".
2. Sort every input into four piles: real sessions (P-codes), secondary data (file and date), synthetic (any model-played user or simulated interview), and content inside the product (demo personas, sample profiles or "reader types" shown on its screens). Synthetic and in-product content go under "Excluded inputs", tagged `[SYNTHETIC]` or `[Invented]`: they describe the product's content, not its users. Nothing from them enters a row.
3. ⛔ Real sessions exist: ask for the minimum sources per persona and wait for a number; never choose one. No real sessions: skip this question, go to step 10 and write proto-personas only.
4. Open `references/persona-checks.md` in full. Pick the variables that change the design for this decision from its list. For each participant, record the value they showed, tagged `[Observed]` or `[Said]` with the P-code.
5. Group participants who share values on those variables. Count each group as `n of N participants`. A group under the minimum merges into the group it shares the most chosen variables with, or goes to "Thin groups"; it never becomes a persona on its own.
6. Stop at four. Five or more groups: merge on the variable that matters least to the decision and write which merge you made. One group only: record "research covered one kind of user" as a finding.
7. Fill one table per persona with the rows in the template. Each row cites P-codes and a tag. Counter-examples stay under the persona they contradict.
8. Name each persona by role and behaviour ("The end-of-day reconciler"). Leave out age, gender, photo, given name, hobbies and backstory, unless a row shows that variable changes the need; then it carries its codes like any row.
9. Write two to four design implications per persona, each as "Because [row, codes], the design must [constraint]". An implication with no row behind it is deleted.
10. Proto-personas go in their own section. Each line is `[Assumption]`, names the role that believes it, and gets one test question about a past event (bank in the reference file). The status stays `untested` until real sessions confirm the line; a confirmed line moves to a research-based persona with its codes. Every later artifact that uses a proto-persona (scope, spec) carries the `untested` mark with it.
11. ⛔ Show the draft to the decider. The status stays `for review` until they confirm which persona the decision designs for. Save as the next version, `ux/03-define/personas-[slug]-v[n].md`; the old version stays.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft: proto-personas, untested | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/03-define/personas-[slug]-v[n].md; written [date]

# Personas: [product] for [decision]
Sessions: [P-codes, dates, N] / 0 of 0; Minimum sources per persona: [n, set by researcher / not asked: no research]
Jobs: [jobs-to-be-done file and version / GAP: no jobs map yet]

## Excluded inputs
| Input | Reason |
|---|---|
| [file] | [SYNTHETIC] / [Invented]: content inside the product / out of scope / unreadable |

## Research-based personas
### [Role and behaviour label]: [n of N] participants ([P-codes])
| Row | What the research shows | Tag | Sources |
|---|---|---|---|
| Job | [J-id: job statement] | | |
| Context of use | [where, when, device, interruptions] | | |
| Current way and workaround | | | |
| Needs | | | |
| Frustrations | | | |
| What changes the design | | | |

Counter-examples: [P-code: what differed]

## Thin groups (under the minimum)
| Group | n of N | Why not a persona |
|---|---|---|

## Proto-personas (untested)
### [Label]: status untested
| Line | Source (file, date) | [Assumption] held by (role) | Question that would test it |
|---|---|---|---|

## Design implications
| Persona | Because [row, codes] | The design must |
|---|---|---|

## Gaps
| Gap | Question that would close it | Who asks |
|---|---|---|
```

## Evidence
Tags: `[Observed]`, `[Said]`, `[Assumption]`, `[GAP]`, `[SYNTHETIC]` and `[Invented]` (excluded inputs only). Counts read `n of N participants`; six notes from one participant count once; no research reads `0 of 0`. Single voices, the designer's included, are listed as single voices. Any number taken from secondary data is opened at its source and checked for value, base, period and date before it is used; a failed check becomes `[GAP]` with the reason.

## Done when
- Every row cites P-codes, or sits in the proto-persona section with a holder and a test question.
- Each research-based persona meets the minimum the researcher set; there are four personas or fewer.
- The excluded-inputs list exists, and no `[SYNTHETIC]` or `[Invented]` item appears in any row.
- No demographic or biographical row lacks codes showing it changes the need.
- The decision block names a decider and a date.

## Never
- Never invent a participant, quote, count or trait. Missing goes in as `🔴 [to confirm: ...]` or `[GAP]`.
- Never promote a proto-persona line to research-based without new session codes.
- Never build a persona from one identifiable person, from named people's data, or from the designer alone.
- Never score, rank or profile participants; personas describe kinds of use.
- Never add a stock photo, a made-up quote or a "day in the life" story.

## Next
**Next on the route:** ux-journey-map, to follow one persona through a scenario. Optional, forward: ux-opportunity-and-scope, to turn their needs into options and a first release.

## Sources
- Goal-directed personas: Alan Cooper, *The Inmates Are Running the Asylum: Why High-Tech Products Drive Us Crazy and How to Restore the Sanity*, 1999. Status: cited; not re-read for this kit (23.12.2026).
- Proto-personas: Jeff Gothelf with Josh Seiden, *Lean UX: Applying Lean Principles to Improve User Experience*, 2013. Status: cited; not re-read for this kit (23.12.2026).
- Persona practice across a product's life: John Pruitt and Tamara Adlin, *The Persona Lifecycle: Keeping People in Mind Throughout Product Design*, 2006. Status: cited; not re-read for this kit (23.12.2026).
- Jobs as the unit of need: Clayton Christensen, Taddy Hall, Karen Dillon, David Duncan, "Know Your Customers' 'Jobs to Be Done'", Harvard Business Review, September 2016. Status: cited; not re-read for this kit (23.12.2026).
