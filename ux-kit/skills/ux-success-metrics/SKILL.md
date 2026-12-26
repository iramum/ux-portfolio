---
name: ux-success-metrics
description: Fixes how one release or test will be judged, then checks whether a number is real before anyone explains it. Plan mode writes a HEART plan (kept and dropped dimensions, goal, success and failure signal, metric with numerator, denominator and period, events) and locks it before launch or before the test window; check mode runs the data checks, applies the owner's threshold, and only then segments and offers one hypothesis. Every baseline comes from data, every target and threshold from a named owner, and below the threshold there is no story. Use when the user says "success metrics", "HEART metrics", "how will we know it worked", "KPIs for this feature", "tracking plan", "why did this drop", "is this number real", "check the data", "run ux-success-metrics", or a launch is close with no agreed result, or a dashboard shows a jump or a dip. Not for judging whether a shipped release worked overall (use ux-impact-readout) or writing the spec (use ux-spec).
---

# Success metrics

One file per release or test: a metrics plan locked before anyone sees results, and dated checks of the numbers read against it.
**Rule above all:** no number is explained until the data checks pass and the move is above the threshold the owner set; until then the answer is "not yet known".

## When to use
- **Plan mode:** a release, redesign or test week is defined, and nobody has agreed in writing which behaviour would show it worked, how it is counted, and what must not get worse.
- **Check mode:** a metric moved and someone wants a reason, or a figure is about to go into a readout, a case study or a report. Also once per reporting period, with the same metric set.
- It answers: what counts as "worked", and is the number in front of us real?

## When not to use
- The release has shipped and the question is what it changed overall: ux-impact-readout, which reads against this plan.
- Two variants compete and you need to know which caused a change: a controlled experiment, outside this kit.
- One long-term number for the whole company: a north-star exercise, broader than one release.
- The data describes one identifiable person who did not consent to a test: stop; this skill reads groups.

## Before you start
Open in full: `ux/context.md` (who decides what), the highest `ux/03-define/spec-*.md` and `ux/03-define/opportunity-and-scope-*.md`, any tracking plan, event list or analytics change log, and the highest `ux/03-define/success-metrics-*.md` for this release. The metric definitions live in this skill's own file; check mode reads them from there. Missing `context.md`: say so and offer to start it from `ux-kit-router/references/context-template.md`. Missing spec: plan mode runs from two lines that describe the release, and says so in the header.

## Inputs
- Plan mode: the change this release or test makes, and the people it is for. What is tracked today (events, dashboards, surveys, support data), each with its period. Owners by role: who decides what counts as worked, who sets targets, who owns each data source, who builds tracking.
- Check mode: the question as asked and by whom; the data or an export with dates; the release, campaign and incident calendar for the window.
- Owner numbers: targets, guardrail thresholds, the movement threshold, the minimum group or period before anyone reads a rate. All `[set by <role>]`. Missing: the run goes on; a check with no threshold ends at "threshold not set: no explanation offered".
- Missing owners: owner cells read `[to confirm]` and the plan cannot pass the lock gate (step 8). Missing baseline data: `[baseline needed]`.
- Data that is invented or a demo (`[Invented]`, `[SYNTHETIC]`): check mode runs as **computation only**. It checks labels, formulas and windows, and never says anything about real users.
- **Solo:** in `Mode: solo` the owner sets every number and locks the plan as `self-approved`. A small test with consented participants may be read person by person, as counts (`2 of 5`), never as rates and never as a rating of anyone.
**Stop rule:** stops only when there is nothing to measure (plan mode: no description of what the release or test changes; check mode: no data or export behind the number); then it writes the file with the decision block, "Nothing to measure yet: [what is missing]", and the question that would supply it.

## Method
For the plan, Google's HEART dimensions with their goal, then signal, then metric chain (Kerry Rodden and colleagues, 2010); guardrail metrics and data-quality checks before analysis from online experimentation practice (Kohavi, Tang and Xu, 2020), with a sample ratio mismatch check where traffic is split (Fabijan et al., KDD 2019); one counter-metric per input metric from the North Star Playbook (Amplitude, 2019); and the trustworthiness principle of the UK statistics code (UK Statistics Authority). Prevents two failures: a target picked after the numbers arrive, and a story built on a tracking change, a bot spike or a mislabelled field.

## Workflow
1. ⛔ Stop rule check, then pick the mode. Plan mode needs a description of what changes; check mode needs the data or export. Missing: write the stub and stop. A check on a release with no locked plan runs, and says "no locked plan" in its header.

**Plan mode (before launch or the test window)**
2. Name the release, its users and the decision; the "worked" decider by role or `[to confirm]`. Open `references/heart-and-events.md` in full. Walk the five HEART dimensions; keep the two or three this release was built to shift. Each dropped one gets a reason (outside the purpose, or no data could show it).
3. Per kept dimension: goal in the user's words; success signal; failure signal; metric with numerator, denominator, period, segment. A metric with no signal above it is deleted.
4. Baseline per metric: value, source, query, period, date read and n, `[Observed]`. No data: `[baseline needed]`. Never estimate one.
5. Targets, guardrails (with what they protect) and one counter-metric per input: thresholds `[set by <role>]`. Claude writes no target, range or benchmark.
6. Minimum group or period per metric `[set by decider]`, written now. Segments under it are merged or not reported.
7. Tracking events per metric, named `[flow]_[object]_[action]`, with when it fires, properties, and the metric that reads it; one failure event per step that can fail. Mark each tracked today yes or no; for each no, draft an instrumentation ask. A person sends it.
8. ⛔ The decider locks the plan on a date before launch or before the test window starts. Missing decider: Status `draft up to ⛔ step 8: lock`. After the lock, a new metric goes to "Found later" and never into the success claim.

**Check mode (after launch, or whenever a number moves)**
9. ⛔ Restate the question as metric, unit, filter, range, comparison range. The asker confirms. Two events that could mean the same action: ask which one.
10. Open `references/data-checks.md` in full and run every check listed there; it is the only list. Each gets `pass`, `fail` or `not checked`, with how. The label shown on screen is compared with the field behind it.
11. Cleaning log: each filter, rows before, rows after. A `fail` that cannot be cleaned ends the check: verdict `not reliable yet` with the fix needed.
12. Base under the minimum group: `too small to say`. Move under the threshold: `within normal range`, "no explanation offered". No threshold set: "threshold not set". No minimum group set: the headline verdict may still be given, and no segments are shown. Each is a finished answer.
13. Only above the threshold: look at the distribution before the average, segment by product area, platform, plan, new or returning, or channel (never by person), list changes inside and outside the product in the window, write one leading `[Hypothesis]` with the data that would disprove it, others below, and an unknowns list that is never empty.
14. Report the same metric set as last period; a metric that went down is never swapped out. ⛔ The data owner confirms the numbers before they go anywhere else.

## Output
```markdown
# Success metrics: [release or test]
**Decision this serves:** what counts as "worked" for [release]; **Decider:** [role]; **Needed by:** [lock date, before launch or test window]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/03-define/success-metrics-[slug]-v[n].md; Users: [segment]; Spec: [file or "two-line description"]
Locked on: [date] by [role] / not locked

## Dimensions
| Dimension | Kept or dropped | Reason |
|---|---|---|

## Goals, signals, metrics
| ID | Dimension | Goal | Success signal | Failure signal | Metric (numerator / denominator / period / segment) | Baseline (value, source, period, n) | Target | Minimum group |
|---|---|---|---|---|---|---|---|---|
| M-01 | | | [Hypothesis] | | | [value] or [baseline needed] | [set by role] | [set by decider] |

## Guardrails and counter-metrics
| ID | Metric that must not worsen | Protects against | Owner | Threshold |
|---|---|---|---|---|

## Tracking events
| Event | Fires when | Properties | Read by | Tracked today | Ask drafted for (role) |
|---|---|---|---|---|---|

## Found later (never part of the success claim)
| Metric | Added on | Why |
|---|---|---|

## Check [n]: [metric, or label against its field], [range] vs [comparison]
Question confirmed by [role] on [date]; Data: [real / computation only]; Threshold: [set by role]; Minimum group: [set by decider]
| Check | pass / fail / not checked | How checked |
|---|---|---|

| Filter (cleaning log) | Rows before | Rows after |
|---|---|---|

| Metric | Value (n) | Comparison (n) | Change | Above threshold? |
|---|---|---|---|---|

Verdict: real move | within normal range | not reliable yet | too small to say | threshold not set
Leading [Hypothesis]: [..]; For: [..]; Disproved by: [..]. Others: [..]
Changes in the window: inside [..]; outside [..]. Unknowns: [..]. Metric set changes: [none / item: reason]
Confirmed by data owner: [role, date] / pending
```

## Evidence
- Baselines and check values are `[Observed]` with query or export and period; derived figures `[Estimate]` with inputs; success signals `[Hypothesis]`; beliefs about why a metric moves `[Assumption]` with holder; missing data `[GAP]`. Demo data is `[Invented]` or `[SYNTHETIC]` and never enters a result.
- Every rate shows its n; small tests show counts only (`3 of 5`). Before a baseline goes in, open its source and check value, base, period and date.
- A figure copied elsewhere must match this file word for word.

## Done when
- Two or three dimensions kept, each dropped one with a reason; every metric traces to a signal and states numerator, denominator and period.
- Every baseline is sourced or `[baseline needed]`; every target, threshold and minimum names its owner.
- Every metric has an event, and every untracked event has a drafted ask.
- The plan is locked with a date before the launch or test window, or the status names the waiting step.
- Each check has a confirmed question, every data check with a method, a cleaning log and one of the five verdicts.

## Never
- Never invent a baseline, target, threshold, benchmark or percentage; missing stays `🔴 [to confirm: ...]` or `[baseline needed]`.
- Never explain a move below the threshold, and never pick the threshold.
- Never add a metric to the success claim after the lock, and never drop a metric because it went down.
- Never report "engagement" undefined, a rate without n, a segment below the minimum, or a segment by person.
- Never rate, rank or profile a participant; never send an ask or a check before the owner confirms it.

## Next
**Next on the route:** ux-ideas-and-options, now that the scope, the spec and the measure of "worked" are written. Optional, forward: ux-impact-readout after launch, reading results against the locked plan.

## Sources
- HEART and goals, signals, metrics: Kerry Rodden, Hilary Hutchinson, Xin Fu, Google, "Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications", Proceedings of CHI 2010. Status: cited; not re-read for this kit (23.12.2026).
- Guardrail metrics, minimum samples and data quality before analysis: Ron Kohavi, Diane Tang, Ya Xu, *Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing*, Cambridge University Press, 2020. Status: cited; not re-read for this kit (23.12.2026).
- Input metrics and counter-metrics: Amplitude, *The North Star Playbook*, 2019. Status: cited; not re-read for this kit (23.12.2026).
- Sample ratio mismatch: Aleksander Fabijan, Jayant Gupchup, Somit Gupta, Jeff Omhover, Wen Qin, Lukas Vermeer, Pavel Dmitriev, "Diagnosing Sample Ratio Mismatch in Online Controlled Experiments: A Taxonomy and Rules of Thumb for Practitioners", KDD 2019. Status: cited; not re-read for this kit (23.12.2026).
- Trustworthiness in official statistics: UK Statistics Authority, *Code of Practice for Statistics*, edition 2.0, 2018. Status: cited; not re-read for this kit (23.12.2026).
