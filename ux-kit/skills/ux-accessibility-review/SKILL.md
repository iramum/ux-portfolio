---
name: ux-accessibility-review
description: Produces an accessibility check of a flow, criterion by criterion, at the WCAG 2.2 level the team has committed to, on a design file or on a built prototype. Each row answers fail, pass or "cannot tell from what was given"; each fail carries the change to make; a closing list names what needs testing with assistive technology. Use when the user says "accessibility review", "check my screens against WCAG", "is this contrast ok", "are my targets big enough", "a11y check before handoff", "run ux-accessibility-review", or a tool has declared the design accessible and nobody trusts it. Not for general usability problems (use ux-heuristic-review) or sessions with disabled people (use ux-research-plan, then ux-usability-test).
---

# Accessibility review

Takes the WCAG 2.2 criteria a design file or a built prototype can speak to, answers each one for this flow, and hands the rest to testing with assistive technology.
**Rule above all:** a row says pass only when the file or the code itself proves it; anything it cannot prove is written "cannot tell from what was given".

## When to use
- The flow is past exploration and nobody has held it against the committed level.
- A plugin, a scan or a model reported "accessible" and the team doubts it.
- It answers: where does this fall short now, what exactly changes to fix it, and which questions only assistive-technology testing can settle?

## When not to use
- The worry is general ease of use (unclear order, misread labels): ux-heuristic-review.
- Disabled people should try it: ux-research-plan to recruit, then ux-usability-test. Reading a file is no substitute for them.
- Someone needs an audit or a conformance statement: that is work for a qualified accessibility auditor.

## Before you start
Open in full, to the last line: `ux/context.md` (who uses the product and on what devices; missing: say so and offer to start it from the template in ux-kit-router), the latest `ux/05-test/heuristic-review-*.md` of this flow if any (its list for this skill), the design-system token file if any, and the previous `ux/05-test/accessibility-review-*.md` for this flow.

## Inputs
- The stage: **design file** (frames and states, nothing built) or **built prototype** (code or a running page; cite `[Observed: file:line]`, and answer rows the file could not, such as 4.1.2 and 4.1.3, from the code).
- The frames, states or pages to check, named one by one.
- Real values: colours for text, icons, borders and backgrounds (hex, or tokens with their values, or the CSS), type sizes, target sizes, gaps. Missing: every contrast row reads "cannot tell: values needed".
- The committed WCAG 2.2 level `[set by product owner or accessibility lead]`. Not committed: the check runs at A and AA, and the header reads 🔴 "level not committed: rows at AA shown so the owner can choose". The commitment changes which rows count, not the measurements.
- The intended focus order, numbered, and the platform (web, iOS, Android).
**Solo:** in `Mode: solo` the designer commits the level and takes or declines each fix, marked `self-approved`.
**Stop rule:** stops only when nothing to check was given (no frames, no pages, no code); then it writes `ux/05-test/accessibility-review-[slug]-v1.md` with the decision block, an empty Criteria table and the question "which frames or pages, in which states?".

## Method
WCAG 2.2 (W3C, 2023), applied at design stage with the W3C WAI design tips and Easy Checks, and to built pages by reading their code. W3C WAI is explicit that tools cannot judge every criterion and a person has to. For native apps the criteria are applied by analogy, following W3C's WCAG2ICT guidance. Prevents: a deck line "accessibility done" for a product that nobody using assistive technology has ever tried.

## Workflow
1. ⛔ Stop rule check: what to check, and its stage. Then ask for the level and the values; a missing level runs as above, marked 🔴.
2. Write the scope down. Frames, states or pages you were not given read "not reviewed"; they never pass by default.
3. Open `references/wcag-design-checks.md` and read it to the end. Use every criterion at or below the level, in its four groups: see and read, operate, understand, structure. On a built prototype, follow the reference's rule for code before answering a "partly" or "no" row.
4. Contrast: compute the ratio from pasted values only, and print both colours and the ratio. Copy the threshold from the W3C Understanding page for 1.4.3 (and 1.4.11 for non-text), with the date opened. Whether text counts as large comes from the definition "large scale (text)" in the WCAG 2.2 glossary and the Understanding 1.4.3 page; copy the size figures from there with the date. Page not reachable: keep the ratio, mark `[GAP: threshold not checked]`. Colours guessed from a picture give "cannot tell".
5. Focus order: lay the designer's numbers, or the DOM order of the build, against reading order and the meaning of the task. Ask about every control with no focus style.
6. Answer each row: fail, pass, cannot tell from what was given. One criterion that fails in several places gets one row with every place listed. For a fail, write the change: the token to swap, the label to add, the size or gap, the order to renumber, or the code line to change. Whether to make it is the designer's call.
7. Copy the quick checks from section 5 of the reference into the output, each marked run or not run.
8. Copy section 6 of the reference into "Needs assistive-technology testing", filled with the places in this flow.
9. Legal duties: write the question (which rules apply, for which market) and end it with "check with a qualified adviser". Do not answer it.
10. ⛔ Show the draft. The designer takes or declines each fix; the product owner commits the level and sets the date for testing with assistive technology. Add `proposed` lines to `ux/decisions.md` for both.

## Output
```markdown
# Accessibility review: [flow], [date]
**Decision this serves:** [fixes made before handoff; level committed; date of assistive-technology testing]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/05-test/accessibility-review-[slug]-v[n].md
Stage: [design file, nothing built / built prototype, files read]; Level: WCAG 2.2 [level], committed by [role] / 🔴 not committed; Platform: [web / iOS / Android]
Reviewed: [frames, states, pages]; Not reviewed: [list]

## Criteria
| Criterion | Level | Where (frame, element or file:line) | Answer | Values or what was given | Change to make |
|---|---|---|---|---|---|
| [number, name] | [A / AA] | [places] | [fail / pass / cannot tell from what was given] | [colours, ratio, threshold and date read] | [change, or what is needed to answer] |

## Quick checks
| Check | Run / not run | Result |
|---|---|---|

## Needs assistive-technology testing
- [item from reference section 6]: [where in this flow]
- Sessions with disabled people: [planned for date / not planned yet]

## Questions for a qualified adviser
- [question]

Line to use when sharing: "Accessibility check of [scope] on [date], from [design file / built prototype]. This is no audit and makes no claim of conformance."
```
Saved as `ux/05-test/accessibility-review-[slug]-v[n].md`.

## Evidence
- Pasted values are `[Observed]`, with the frame; values and behaviour read in code are `[Observed: file:line]`. A ratio you worked out is `[Estimate]`, both inputs shown.
- A threshold quoted from memory is `[GAP]`; only an opened, dated W3C page counts.
- Guesses about how a disabled person would get on are `[SYNTHETIC]` and stay out of the output.

## Done when
- Every row names its criterion by number and carries one of the three answers, with every place it applies.
- Every fail has a concrete change; every contrast row shows values and a dated threshold, or reads "cannot tell" or `[GAP]`.
- The header states the stage and whether the level is committed.
- "Needs assistive-technology testing" and the sharing line are present; legal points appear only as questions.

## Never
- Never invent a colour, a ratio, a size or a threshold; what is missing stays 🔴 `[GAP]`.
- Never use the words "accessible" or "compliant" about the result. A table with no fails says "no fails in what was shown".
- Never let an unseen frame, state or page pass.
- Never role-play a disabled user or predict their experience.
- Never answer a legal duty; check with a qualified adviser.

## Next
**Next on the route:** ux-usability-test; when disabled people will try the design, its round recruits them through the research plan's recruitment part. The accepted fixes and the testing list reach the spec's next version through the router.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Success criteria by level, and the "large scale (text)" definition | W3C Accessibility Guidelines Working Group, 2023 | *Web Content Accessibility Guidelines (WCAG) 2.2*, W3C Recommendation; "Understanding Success Criterion 1.4.3: Contrast (Minimum)" | cited; not re-read for this kit (23.12.2026) |
| Design-stage tips | W3C Web Accessibility Initiative (WAI) | "Designing for Web Accessibility – Tips for Getting Started" | cited; not re-read for this kit (23.12.2026) |
| Quick first checks | W3C Web Accessibility Initiative (WAI) | "Easy Checks – A First Review of Web Accessibility" | cited; not re-read for this kit (23.12.2026) |
| Criteria applied to apps | W3C, 2024 | *Guidance on Applying WCAG 2 to Non-Web Information and Communications Technologies (WCAG2ICT)*, W3C Group Note | cited; not re-read for this kit (23.12.2026) |
| Testing with disabled people | W3C WAI | "Involving Users in Evaluating Web Accessibility" | cited; not re-read for this kit (23.12.2026) |
