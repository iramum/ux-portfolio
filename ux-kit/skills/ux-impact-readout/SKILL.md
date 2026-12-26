---
name: ux-impact-readout
description: Writes one impact readout for a shipped change or a finished piece of work, in two passes, a post-launch review (intent from documents dated before launch, before and after numbers with source and period, what else moved, a keep, fix or remove call) and a ghost deck of full-sentence titles for the deciders, each title carrying its evidence or [evidence missing]. Design contributed to a result, never caused it; a metric that got worse stays in, and no slide is built before the titles are approved. Use when the user says "did it work", "write up the impact", "post-launch review", "make the readout", "build the deck", "present the findings", "slides for the exec review", "run ux-impact-readout", or a release has been live long enough to measure. Not for setting metrics before launch or checking a number (use ux-success-metrics) or for stress-testing the argument (use ux-red-team).
---

# Impact readout

Says honestly what a shipped change did and what nobody can tell yet, then turns that, or any finished analysis, into titles a decider can read in two minutes.
**Rule above all:** intent comes from what was written before launch, a worse metric sits next to the better ones, and no title says more than its evidence.

## When to use
- A change has been live for the agreed period `[set by product owner]`, and the team must keep, fix or remove it.
- Research, a metric check or a recommendation is done and decision makers must hear it, live or as a pre-read; or a deck needs restyling without changing its claims.

## When not to use
- Nothing has shipped and no analysis is finished: ux-success-metrics sets what will be measured.
- A figure may be wrong: ux-success-metrics in check mode first. Attacking the argument: ux-red-team. A portfolio story: ux-case-study.

## Before you start
Open in full: `ux/context.md`, `ux/decisions.md`, the pre-launch spec and metrics plan with their dates (highest `v[n]` of `ux/03-define/spec-*.md` and `ux/03-define/success-metrics-*.md`), release notes, the source files the readout draws on (`ux/02-research/synthesis-*.md`, `ux/05-test/usability-test-*.md`), any slide template the team uses, and the last `ux/06-ship/impact-readout-*.md`. No template: build plain and say so; never invent a brand.

## Inputs
- What shipped, when and to whom (staged rollouts per stage), and the pre-launch goal and metric (missing: intent is `reconstructed`). Or, for a readout only: the finished source files with their tags.
- Before and after figures with source, period and base, each from a success-metrics check file. Missing figure: `[not measured]`. Unchecked figure: `unchecked`, status stays `draft`.
- The decision asked and the decider; slide budget `[set by presenter]`; live talk, pre-read or both; for research the pattern threshold `[set by researcher]`.
- **Built, not live:** the thing exists (a prototype, a demo, a public page) but nobody uses it for real yet. The review pass writes "built, not live: nothing shipped to measure", every metric row reads `[not measured]`, the call is "no call; set metrics first", and the readout pass may still run on finished source files.
**Solo:** in `Mode: solo` the author may be the decider and the reviewer of the titles. Say so on slide 1 ("decided by the author"), sign `self-approved`, and keep "no second reader" on anything shown to others.
**Stop rule:** stops only when there is neither a shipped change (a built, not live thing counts, see above) nor a finished source file to report; then it writes `ux/06-ship/impact-readout-[slug]-v1.md` with the decision block, "Nothing to review: no release and no finished analysis", and a pointer to ux-success-metrics.

## Method
After-action review: plan, result, reason for the gap, next step, asked in that order (US Army practice; USAID guidance, 2006). Outcome metrics after HEART (Rodden, Hutchinson and Fu, 2010); causal claims only from controlled experiments (Kohavi et al., 2009). The readout follows the pyramid principle (Minto, 1987), the answer stated first, as the US Army writing rule AR 25-50 asks, assertion-evidence titles (Alley, 2003) and slidedocs for reading cold (Duarte, 2014). Prevents: a flattering story built on numbers other events moved, hidden on slide 14 under a topic title.

## Workflow
**Review pass (skip when nothing shipped and the readout covers research only)**
1. ⛔ Stop rule check. Then write the intent, quoting the pre-launch document with its date; no document: `reconstructed from [source, date]`. A metric not named before launch is `chosen afterwards`.
2. One row per change shipped, with ship date and audience.
3. Per metric: before and after value, base, period, source, copied exactly from its check file; a mismatch is fixed or `[GAP]`. Periods match in length and season, or the row says why. A first release with no before period, or nothing set up to measure: the row reads `[not measured]` and says "shipped but unmeasured".
4. Open `references/what-else-moved.md` in full. Fill what else moved in the window (releases, pricing, campaigns, outages, season, tracking changes). An empty table is not allowed: write what you checked.
5. For each gap between intent and result, test the usual reasons from the reference; each is `[Hypothesis]` with the data that would test it.
6. Confidence per metric, H, M or L, by the levels in `references/what-else-moved.md` only. Reconstructed intent caps confidence at L; that file is the one place this rule lives.
7. Write "contributed to" or "is linked with", never "caused" or "drove". A controlled test is reported as its result: "in [named test], the group with the change moved [x]".
8. Call per change: keep, fix or remove, with the row behind it. A cause is a process, a decision or a design gap, never a person. **All rows `[not measured]`:** the call is "no call; set metrics first", the review is dated and kept, and the router sends the project back to the metrics plan. A real effect found in step 4 may still carry a fix call.
9. List questions that go back to discovery.

**Readout pass**
10. Slide 1: the decision asked and the recommendation in two lines, then situation, complication and answer in three short lines.
11. Ghost deck: one full-sentence title per slide, one claim, at most two lines, each with its evidence (file, line, tag, `n of N`) or `[evidence missing]`.
12. Pyramid check: every title supports slide 1, or goes to the appendix with a reason. Read the titles alone, in order; fix titles, not bodies.
13. Sample slide before any research finding. With participants: who, how recruited, dates, who is not covered. Desk research only: "Sources, not participants: [n] sources, [period]; not covered: every user". Findings show `n of N` and an untrimmed quote; below the threshold they are single voices; counter-evidence stays in the main flow.
14. Count titles against the budget. No budget yet: stop the cut here and mark the status `draft up to ⛔ step 15`.
15. ⛔ The data owner checks every figure, and the reviewer the user names approves the ghost deck and the budget. No slide is built before both.
16. Build each slide (rendered slides, if the person makes them, sit beside the file): approved title, then the evidence that proves it. Confidence words are copied unchanged. Open `references/slide-checks.md` in full and run it. The person renders the slides in their own tool (pptx, PDF or HTML from one source); the skill writes the content and the checks only.
17. Read-cold version: ask and answer on page one with the version date, speaker points as short text, source appendix. Then a one-paragraph cover note. Restyling changes layout only; a changed claim goes back to step 11.
18. ⛔ The user decides who sees it and sends it. The skill drafts; a person shares.

## Output
```markdown
# Impact readout: [change or topic], live since [date]
**Decision this serves:** [keep, fix or remove / decision asked]; **Decider:** [role, or "author (solo)"]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/06-ship/impact-readout-[slug]-v[n].md; Shipped: [live since date / built, not live]
Figures checked by: [data owner role] on [date]; Ghost deck approved by: [role] on [date]; Slide budget: [n, set by presenter]

## What was intended
[quote], source [document, date] / reconstructed from [source, date]

## What changed and what happened
| Change | Ship date | Audience |
|---|---|---|

| Metric | Before (value, base, period) | After (value, base, period) | Source | Confidence and reason | Chosen before / afterwards |
|---|---|---|---|---|---|

## What else moved in the window
| Event | Date | Could affect which metric | Checked how |
|---|---|---|---|

## Why the difference, and the call
| Gap | Possible reason [Hypothesis] | Data that would test it |
|---|---|---|

| Change | Keep / fix / remove / no call, set metrics first | Because (row) |
|---|---|---|

Back to discovery: [question] for [role]

## Slide 1
Decision asked: [..]. Recommendation: [..]
Situation: [..] Complication: [..] Answer: [..]

## Ghost deck
| # | Title (full sentence) | Evidence (file, line, tag, n of N) or [evidence missing] | Main flow / appendix, and why |
|---|---|---|---|

## Sample
[participants: who, how recruited, dates, not covered] / [sources, not participants: n sources, period; not covered: every user]

## Slide checks and cover note
Slide checks: [pass / slides that fail, per check]
Cover note: [decision, recommendation, what is needed from them, by when]

## Source appendix
| Slide | Source file and line |
|---|---|
```

## Evidence
- Figures keep value, base, period and date; a failed check is `[GAP]`. Aggregates only: no row about one user; groups under the minimum `[set by data owner]` are suppressed.
- Quotes are `[Said]` with P-code and `n of N`. Every title cites a file and a tag. `[SYNTHETIC]` and `[Invented]` material never backs a title or a result. Counts show their base; a base of zero reads `0 of 0`.

## Done when
- Intent is quoted with a date, or marked reconstructed with confidence L.
- Every metric row has before, after, source and confidence, or reads `[not measured]`; "what else moved" says what was checked.
- Every change has a call tied to a row, or "no call; set metrics first".
- Slide 1 holds the ask and the recommendation, and the titles alone carry the argument.
- Figures were checked and the ghost deck approved, by a role and a date, before slides were built.

## Never
- Never invent a figure, a baseline, a pre-launch goal or a quote; use `🔴 [to confirm: ...]`, `[evidence missing]` or `[GAP]`.
- Never write "caused" or "drove", and never drop a metric because it went down.
- Never trim a quote, soften a confidence word, move counter-evidence to the appendix, or use topic titles such as "Findings".
- Never name a person as the cause of a gap, and never share the file yourself.

## Next
**Next on the route:** ux-red-team, a cold read of the ghost deck before it is shown. Optional, forward: ux-case-study if it goes into a portfolio. Add a `proposed` line to `ux/decisions.md` for each call.

## Sources
- After-action review: USAID, *After-Action Review (AAR) Technical Guidance*, 2006, drawing on US Army practice. Status: cited; not re-read for this kit (23.12.2026).
- HEART metrics: Kerry Rodden, Hilary Hutchinson, Xin Fu, "Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications", CHI 2010. Status: cited; not re-read for this kit (23.12.2026).
- Controlled experiments as the base for causal claims: Ron Kohavi, Roger Longbotham, Dan Sommerfield, Randal Henne, "Controlled experiments on the web: survey and practical guide", *Data Mining and Knowledge Discovery*, 2009. Status: cited; not re-read for this kit (23.12.2026).
- Pyramid principle: Barbara Minto, *The Pyramid Principle*, 1987 (first published in the 1970s). Status: cited; not re-read for this kit (23.12.2026).
- Bottom line up front: US Department of the Army, Army Regulation 25-50, *Preparing and Managing Correspondence*. Status: cited; not re-read for this kit (23.12.2026).
- Assertion-evidence slides: Michael Alley, *The Craft of Scientific Presentations*, 2003. Status: cited; not re-read for this kit (23.12.2026).
- Slidedocs: Nancy Duarte, *Slidedocs*, 2014. Status: cited; not re-read for this kit (23.12.2026).
