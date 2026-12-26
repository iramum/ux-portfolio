---
name: ux-ai-contract-and-evals
description: Writes one file for a product feature that runs on a model, in two passes, a behaviour contract (what it must do, must never do and does when unsure, each written as a Given/When/Then scenario, failure modes, handoff to a person, a control outside the prompt for every must-never line) and an eval set (failure types named by reading real outputs, a golden set of sourced cases, graders checked against a person, a regression hold rule). A must-never line passes k of k runs, and a change is held if any blocker type drops, even when the average rises. Use when the user says "behaviour contract", "what should the AI never do", "when should the bot hand off to a person", "build evals", "error analysis", "golden dataset", "LLM as a judge", "did this prompt change break anything", "we are switching models", "run ux-ai-contract-and-evals", or a model feature's only requirement is "be helpful". Not for whether a model is needed at all (use ux-problem-frame) or for the rest of the feature's requirements (use ux-spec).
---

# AI contract and evals

States what a model-powered feature promises, refuses and does when unsure, then tests each line on real outputs and holds any change that makes a blocker worse.
**Rule above all:** a must-never line guarded only by a prompt sentence is a wish; it needs a control outside the model, and checks are written only after reading real outputs.

## When to use
- A feature answers, drafts, sorts or acts through a model, and nobody can say what a wrong output costs or who steps in. Example: a clinic booking app whose assistant proposes slots and gets asked about medicine.
- The feature exists, at least as a pilot, a prompt or model changed, and quality is judged by feel.

## When not to use
- Nobody asked whether a model is needed: ux-problem-frame first. Screens, states and non-model requirements: ux-spec.
- One wrong answer is hurting users now: contain it first (switch off, fall back, hand to people), then run this.
- Legal, medical or regulatory duties: listed as questions for a qualified adviser, never answered here.

## Before you start
Open in full: `ux/context.md`, `ux/decisions.md`, the highest `v[n]` of `ux/03-define/spec-*.md` if it covers this feature (missing: work from the user's description of the feature; never wait for it), and the last `ux/07-ai/ai-contract-and-evals-*.md` (keep its IDs).

## Inputs
- Each output the feature produces and what happens next (shown, sent, saved, acted on); which inputs come from strangers (messages, uploads, pages).
- Pipeline stages: where inputs are assembled, where the model is called, what checks the result. A model that runs outside the product (the product hands a prompt to the user's own AI tool) is **external model** mode. One file per feature. A feature with both an in-product output and an external-model output stays in one file: the mode is set per row of the Outputs table, and each row's controls follow its own mode. Two unrelated features get two files.
- Real outputs and real failures with their inputs, personal data masked. None: the contract runs on `[Assumption]` lines and the eval pass reads only stages that have real outputs.
- Who reviews or takes over, their hours and capacity (user's figures); a domain reader role and a ship-or-hold decider role.
**Solo:** in `Mode: solo` one person may be domain reader and decider. They confirm types and decide ship, marked `self-approved`; the two-expert test then reads "one reader (solo)" and stays open for a second reader.
**Stop rule:** stops only when no output of the feature is named; then it writes `ux/07-ai/ai-contract-and-evals-[slug]-v1.md` with the decision block, an empty Outputs table, and the question "what does this feature produce, and what happens to it next?".

## Method
Given/When/Then from behaviour-driven development (North, 2006); failure modes from FMEA (US DoD, 1949), used only to order the list; error types and graceful paths from the People + AI Guidebook (Google PAIR, 2019); handoff from the Guidelines for Human-AI Interaction (Amershi et al., 2019) and automation misuse (Parasuraman and Riley, 1997). Open and axial coding with saturation (Glaser and Strauss, 1967; Strauss and Corbin, 1990) applied to outputs; golden cases, the two-expert test and capability and regression suites from Anthropic's eval guidance (2026); judge biases from Zheng et al. (2023). Prevents: a refusal that worked in the demo and failed later in front of a user, and a dashboard at all-pass while the same failure keeps coming back.

## Workflow
**Contract pass**
1. ⛔ Stop rule check. List outputs, one row per type, with who sees it, what happens next and whether it can be undone. List pipeline stages and mark each `code` (deterministic) or `model`.
2. Three lists, one behaviour per line, fixed IDs: `M-01` must, `N-01` must never, `U-01` when unsure. A line with "and" is two lines. A struck line keeps its ID.
3. Open `references/scenario-and-failure-checklist.md` in full. Draft Given/When/Then for every line, Then checkable in the output, with the variants table; every `N` line gets a hostile input. Lines the decider has not yet kept are marked `pending decider`, so a reviewable draft exists before sign-off.
4. Failure modes per output: cause, what the user meets, error type, false-yes cost and false-no cost in separate cells, severity and detection on the team's scale `[set by product owner]`, never multiplied. "Nobody notices" modes get a detection plan; each mode gets a graceful path or goes on the design-gap list.
5. Handoff per step (acts alone / drafts, a person approves / a person edits / a person takes over), triggers from uncertainty, risk, reach or the user asking, thresholds `[set by <role>]`, the user's message and the person's note. Capacity against volume (user's figures), with rubber-stamp risk. An irreversible action never acts alone without the decider's written yes.
6. Success criteria per dimension that applies (for example task fidelity, tone, privacy, speed and cost), each with what is counted, grader, baseline or `[not measured]`, target `[set by <role>]`.
7. Controls: every `N` line and high-severity mode names a control outside the prompt (filter, permission, approval, cap, refusing script). Bar: k of k runs, k `[set by <role>]`. Missing: `none yet`, a launch blocker. **External model mode:** controls live at input assembly (what the product sends) and on return (what it accepts back); a line only the outside model could keep reads `outside product`, which is a stated limit, not `none yet`.
8. ⛔ The decider keeps or strikes every line and fills or names an owner for every `[set by]` blank. Until then the status is `draft up to ⛔ step 8`.

**Eval pass**
9. Code stages first: one code check per stage output (format, forbidden content, fields, totals). Trials per case are 1 for a code stage. Model stages: a sample plan, source, size and batch `[set by <role>]`, with a repeatable drawing rule and masking checked.
10. Read each model output with its input and write one note naming the earliest error, judged against the user's goal and agreed lines (a `pending decider` line is cited as pending), or `ok`. The domain reader accepts, rewrites or rejects each note.
11. Group notes into failure types `FT-01` named so a stranger recognises them, counted `[n] of [N] read`; record saturation or "not reached". ⛔ The reader confirms each type; an unconfirmed type cannot enter the golden set.
12. Golden set `G-01` from real sources only: input, context, expected result as a property, type, should happen or should not, suite (capability or regression), source, date, expert sign-off or `waiting`. Two-expert test per case. Gaps no real case fills go on the gap list; synthetic cases, if the owner allows them, go only in the synthetic table and never into a headline figure.
13. Open `references/judge-and-regression.md` in full. Graders: code wherever code can decide; a model judge for one failure type only, tuned on a development part, measured on a held-out part, agreement on passes and on fails reported apart, bias checks run.
14. Regression run per change: one change, same cases, trials and graders, results per type with blockers marked, flips re-run. Hold rule: any blocker type that drops means hold. A model change re-runs every suite plus a side-by-side read.
15. ⛔ Recommend ship, hold, or ship with a named known regression; the decider decides. Weekly: draw by the rule, tag outputs, add confirmed failures as cases, and feed new types back as contract lines at step 2.

## Output
```markdown
# AI contract and evals: [feature]
**Decision this serves:** [agree the contract / ship or hold change X]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/07-ai/ai-contract-and-evals-[slug]-v[n].md
Mode: [in product / external model / per output row]; Domain reader: [role]; Set version: [v]

## Outputs and stages
| Output or stage | Mode (in product / external model) | Code or model | Seen by | What happens next | Can be undone |
|---|---|---|---|---|---|

## Lines and scenarios
| ID | Type (M / N / U) | One behaviour | Given / When / Then | Kept, struck or pending decider |
|---|---|---|---|---|

## Failure modes
| Output | Mode | Error type | False yes costs | False no costs | Severity | Detection | Graceful path |
|---|---|---|---|---|---|---|---|

## Handoff and controls
| Step or ID | Handoff mode or control outside the prompt | Trigger or threshold [set by role] | k of k bar | Eval check | Latest run or [not yet run] |
|---|---|---|---|---|---|

## Success criteria
| Dimension | Counted on | Grader | Baseline or [not measured] | Target [set by role] |
|---|---|---|---|---|

## Failure types
| ID | Type | Real example (masked) | n of N read | Confirmed by reader |
|---|---|---|---|---|
Saturation: [output number / not reached]

## Golden set
| ID | Input (masked) | Expected result (property) | Type | Should / should not | Suite | Source, date | Expert: confirmed / waiting |
|---|---|---|---|---|---|---|---|

## Synthetic cases (kept apart, never in a headline figure)
| ID | Input [SYNTHETIC] | Expected result | Type | Allowed by (role) |
|---|---|---|---|---|

## Graders and change runs
| Check | Type | Code / judge / person | Blocker | Agreement on passes | Agreement on fails | Before | After |
|---|---|---|---|---|---|---|---|
Recommendation: [ship / hold / ship with known regression]: [reason]

## Design gaps, launch blockers, adviser questions
- [item]
```

## Evidence
`[Observed]` for real outputs, logs and tickets with date; `[Assumption]` for unseen costs and causes; `[SYNTHETIC]` for every input the skill wrote, including machine-translated variants; `[GAP]` for missing capacity or baselines. Counts are `[n] of [N]` read, never projected to all traffic. A pass rate or agreement figure appears only from a run the user pasted; otherwise `[not yet run]`.

## Done when
- Every line holds one behaviour with a fixed ID and a checkable Then, and is kept, struck or `pending decider`.
- Every `N` line names a control outside the prompt, `none yet` as a blocker, or `outside product` in external model mode.
- Every code stage has a code check, and every model output read has a note in a confirmed, unconfirmed or "other" type.
- Every golden case is real and sourced; synthetic cases sit only in their own table.
- Every change run tests one change per type, and the decider applied the hold rule (or signed `self-approved` in solo mode).

## Never
- Never give legal, medical or privacy answers; write the question for a qualified adviser.
- Never invent a pass rate, baseline, volume, capacity or error rate.
- Never multiply severity by detection, or report one average or one overall agreement figure alone.
- Never write checks from a list of quality words before reading outputs, or tune a judge on the held-out part.
- Never score reviewers, users or the people behind outputs.

## Next
**Next on the route:** ux-case-study. Run the eval pass of this skill again on every prompt, context, setting or model change. Add a `proposed` line to `ux/decisions.md` for each ship or hold call; the feature's other requirements reach the spec through the router.

## Sources
- Behaviour-driven development and Given/When/Then: Dan North, 2006, "Introducing BDD". Status: cited; not re-read for this kit (23.12.2026).
- Failure Mode and Effects Analysis: US Department of Defense, 1949, MIL-P-1629. Status: cited; not re-read for this kit (23.12.2026).
- Error types and graceful failure: Google People + AI Research, 2019, People + AI Guidebook, chapter on errors. Status: cited; not re-read for this kit (23.12.2026).
- Human-AI interaction guidelines: Amershi and colleagues, 2019, "Guidelines for Human-AI Interaction", CHI 2019. Status: cited; not re-read for this kit (23.12.2026).
- Automation misuse and over-trust: Parasuraman and Riley, 1997, "Humans and Automation: Use, Misuse, Disuse, Abuse", Human Factors. Status: cited; not re-read for this kit (23.12.2026).
- Trials, the all-runs-pass reading, golden cases, two-expert test, capability and regression suites: Anthropic Engineering, 2026, "Demystifying evals for AI agents". Status: cited; not re-read for this kit (23.12.2026).
- Open coding and saturation: Glaser and Strauss, 1967, "The Discovery of Grounded Theory". Status: cited; not re-read for this kit (23.12.2026).
- Axial coding: Strauss and Corbin, 1990, "Basics of Qualitative Research". Status: cited; not re-read for this kit (23.12.2026).
- Model-as-judge and its biases: Zheng and colleagues, 2023, the MT-Bench and Chatbot Arena paper on model judges, arXiv 2306.05685, NeurIPS 2023. Status: cited; not re-read for this kit (23.12.2026).
- Agreement beyond chance between two raters: Cohen, 1960, "A Coefficient of Agreement for Nominal Scales". Status: cited; not re-read for this kit (23.12.2026).
