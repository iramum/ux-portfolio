---
name: ux-case-study
description: Writes one portfolio case study told through 3 to 5 decisions, with the designer's role, a who-decided-what table, the mistake, an outcome that is sourced, labelled illustrative or marked not measured, a "may I show this" table, a 40-word and a one-page version, and a timed walkthrough outline. The case file holds no real names, contacts or client identifiers, every section title is a claim, and the case is fitted to a reader by choosing which true details lead, never by changing them. Use when the user says "case study", "portfolio case", "write up this project for my portfolio", "prepare my portfolio review", "check my existing case", "run ux-case-study", or a finished project has to be shown to a hiring panel. Not for a post-launch review for the team (use ux-impact-readout) or a cold read before sending (use ux-red-team).
---

# Portfolio case study

Makes one case file a designer can show outside the team: what changed, what they decided, what it cost and how they know.
**Rule above all:** every claim in the case is something the designer did, can show and is allowed to show; anything else is cut, labelled or left blank.

## When to use
The project is done, or far enough along that real choices were made, and the portfolio shows polished screens with a line like "the team loved it". Example: the patient check-in flow of a clinic booking app, redesigned by a designer working with a product lead and two engineers. The question it answers: which choices were mine, what did each one cost, what came of it, and am I allowed to show it?

## When not to use
- The reader is the team itself and the point is the result: ux-impact-readout.
- The case is written and only needs a cold read: ux-red-team.
- The project is under a contract that limits what can be shown: list the question here; a qualified adviser answers it.

## Before you start
Open in full: `ux/context.md`, `ux/decisions.md`, the highest `v[n]` of `ux/02-research/synthesis-*.md`, `ux/05-test/usability-test-*.md`, `ux/06-ship/impact-readout-*.md` and `ux/06-ship/red-team-*.md` (its edits on the published case or its pages) if they exist, and the last `ux/08-portfolio/case-study-*.md`. **Existing-case mode:** if a published case already exists (a page, a PDF), open it in full too. Missing files: say which, and mark every claim that depended on them `[GAP]`.

## Inputs
- The project's dated record: brief, decisions, screens, session notes, outcome data with its source. No decision log: decisions may be rebuilt from dated sources (version history, file dates, dated messages), each with its source and date; a date that cannot be found is `[GAP]`.
- The designer's own account of their part and of the other people involved, by role, and the mistake in their own words. A mistake the designer did not name is never written for them: the slot reads `[GAP: the designer's mistake]`.
- What the employer or client allows to be shown, and the reader the case is for (role). Slot length and question time `[set by designer]`. Missing slot: the walkthrough is written in shares of the slot (opening a tenth, and so on), not minutes.
- Missing other items: the case runs, marks each affected line `🔴 [to confirm: ...]` or `[GAP]`, and never fills a gap from the story.
**Solo:** in `Mode: solo` (own product, side project) the designer owns every permission row for their own material and clears it `self-approved`; rows for anything owned by others (a client, a former employer, a third-party source, model-made images) still need their owner.
**Stop rule:** stops only when there is no project record at all (no files, no account from the designer); then it writes `ux/08-portfolio/case-study-[slug]-v1.md` with the decision block and the question "which project, and where is its record?".

## Method
Decisions told with their options and the path not pursued, after design-rationale practice (MacLean and colleagues, 1991); reflection as What, So what, Now what (Rolfe and colleagues, 2001); action titles that carry the argument when read alone (Minto, 1987; Alley, 2003); results written as contribution with their base and period. The permission table, the AI-did / I-did line and fit by selection are kit practice with no single originator. It prevents the fluent case that falls apart at the first "why?" or "how do you know?", and the case that quietly claims a team's result or a simulation as research.

## Workflow
1. ⛔ Stop rule check. Anonymise before writing a single sentence. Every person becomes a role (Product lead, Engineer 1, Participant P3). Every client and employer becomes a label (Client A), with a generic descriptor only if cleared. Remove contacts, domains, logos, account and ticket numbers, internal codenames and anything else that identifies a client. A key from labels to real names stays with the user and is never written into any file.
2. Title: the change in one sentence (who can now do what, or what stopped happening). "Check-in redesign" is a label; "Patients finish check-in before reaching the desk" is a title. Every section title in the template is a slot for a claim of this kind, never a topic word.
3. Role: one claim title on the designer's own part, then the who-decided-what table. "I" for the designer's work, "we" for the team's.
4. Decisions, 3 to 5, from `ux/decisions.md` or rebuilt from dated sources: context, options, what was chosen, what it gave up, the path not pursued with the reason. A decision with no losing option on file: find it in the record, or cut the decision. Show a screen only when it proves that decision, and never more than one.
5. The mistake, in the designer's words: what went wrong, how it was found, what was done next. Then What happened / So what it changed / Now what the designer does differently, naming one concrete change.
6. Research claims as `[n] of [N]` sessions with source and date, each marked real or synthetic. Simulations and model-played users are `[SYNTHETIC]`; demo personas and sample data are `[Invented]`; neither is counted or called research with users. Nobody tested it: write `not tested with users`; never delete the section.
7. Outcome per result: figure, source, base, period, other changes in that period; or `fictional / illustrative` at the figure; or `[not measured]`. Write "contributed to", never "caused". A result that got worse stays in.
8. AI did / I did: one line naming what a model produced (text, code, images) and what the designer decided, checked or rewrote.
9. ⛔ May I show this: one row for every screen, figure, quote, image and label. Status is cleared, recreated, unknown or not shareable. Each unknown row names the role to ask and the question. Steps 10 to 13 may be drafted behind this gate, but every version is stamped "pending permission" and nothing leaves until every row is answered.
10. Fit to the reader named: reorder, choose which true details lead and which shrink. Never change a fact, figure, role, date or scope. List what moved and why. No reader named: skip and say so.
11. Write the 40-word and the one-page version from the same facts; every figure is identical across all three lengths.
12. Open `references/case-checks.md` in full. Run its passes on the whole case, including your own new sentences: anonymisation, titles-only read, generic text, do-not-claim. **Existing-case mode:** then compare the new case with the published one claim by claim, and list each published claim as kept, changed (and why) or cut (and why).
13. Walkthrough outline, in minutes or shares, with the question time kept, and the likely questions with a one-line honest answer each.
14. ⛔ Publishing, sending or uploading is the user's act. Show the case and the table; act only on an explicit yes, and only with every row cleared. If the portfolio has a publish script, it reads this table and refuses any row that is not cleared; nobody works around that refusal.

## Output
```markdown
# [Title: the change, in one sentence]
**Decision this serves:** [publish this case / use it in round X]; **Decider:** designer; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | pending permission | for review | agreed on [date] by designer | self-approved on [date]
File: ux/08-portfolio/case-study-[slug]-v[n].md
Reader: [role, slot]; Period of the work: [dates]; Existing case compared: [path / none]

## [Claim: my part in one sentence]
| Decision | Proposed by (role) | Final call (role) | My part |
|---|---|---|---|
## [Claim: the 3 to 5 choices that shaped it, in one sentence]
| # | Context | Options | Chosen | What it gave up | Path not pursued, why | Source, date | Proof (screen ref or none) |
|---|---|---|---|---|---|---|---|
## [Claim: what went wrong and what I now do differently]
What happened: [..]; So what: [..]; Now what: [one concrete change] / [GAP: the designer's mistake]
## [Claim: what people did, or "not tested with users"]
| Question or task | [n] of [N], real, [SYNTHETIC] or [Invented] | Source, date |
|---|---|---|
## [Claim: what came of it, with its base]
| Result | Figure, or fictional / illustrative, or [not measured] | Source | Base | Period | Other changes in that period |
|---|---|---|---|---|---|
## [Claim: how AI tools were used and what I decided]
Model produced: [..]; Designer decided, checked or rewrote: [..]
## May I show this
| Item (label only) | Kind | Owner (role) | Status | Ask whom (role), what | Cleared on |
|---|---|---|---|---|---|
## Fitted for [reader]
| What moved | Why | Facts changed: none |
|---|---|---|
## Against the published case (existing-case mode)
| Published claim | Kept / changed / cut | Why |
|---|---|---|
## 40-word version (pending permission until every row is cleared)
## One-page version (pending permission until every row is cleared)
## Walkthrough outline ([slot] min or shares, [questions] kept)
| Part | Minutes or share | One idea | Proof shown |
|---|---|---|---|
Likely questions: [question]: [one-line answer]
```
Saved as `ux/08-portfolio/case-study-[slug]-v[n].md`.

## Evidence
Tags: `[Observed]` for sessions, logs, code and outcome data (cite file and date), `[Said]` for what a stakeholder said (role, where), `[SYNTHETIC]` for simulated research, `[Invented]` for demo personas and sample data, `[GAP]` and `🔴 [to confirm: ...]` for what the record lacks. Counts show their base. Before a figure enters the case, open its source and check value, base, period and date; a figure that fails goes in as `[GAP]` with the reason.

## Done when
- The title and every section title state a claim, and no real name, contact or client identifier appears anywhere.
- 3 to 5 decisions each show options, what was given up and a path not pursued with a dated source; the mistake is the designer's or reads `[GAP]`.
- Every outcome is sourced with base and period, labelled illustrative at the figure, or marked not measured; every research claim says real, synthetic or invented.
- Every item has a permission row; the short versions match the full case figure for figure and read "pending permission" while any row is unknown.

## Never
- Never write a real person's name, a contact, a client name, a logo or a client identifier into the case; use roles and labels.
- Never claim a team result, someone else's decision, someone else's mistake or an unsourced number as the designer's own.
- Never present a simulated interview, a model-played user or a demo persona as talking to users.
- Never alter a fact to fit a reader; fit by selection only.
- Never publish, upload or send; the designer does that after the table is cleared.

## Next
**Next on the route:** none; this is the last stage. Before the case is shown, run the router: it asks for a cold read as the hiring reader when no red-team file is newer than the case. On the next project, add dated lines to `ux/decisions.md` from day one, so its case writes from records instead of memory.

## Sources
- Design rationale and options with criteria: MacLean, Young, Bellotti and Moran, 1991, "Questions, Options, and Criteria", Human-Computer Interaction 6(3). Status: cited; not re-read for this kit (23.12.2026).
- Reflection in three questions: Rolfe, Freshwater and Jasper, 2001, "Critical Reflection for Nursing and the Helping Professions". Status: cited; not re-read for this kit (23.12.2026).
- Titles that carry the argument: Minto, 1987, "The Pyramid Principle"; Alley, 2003, "The Craft of Scientific Presentations". Status: cited; not re-read for this kit (23.12.2026).
