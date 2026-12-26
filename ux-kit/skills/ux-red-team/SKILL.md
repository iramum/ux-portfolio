---
name: ux-red-team
description: Gives a cold read of a plan, proposal, readout, case study or other outgoing document as the reader who was not in the room, listing the load-bearing assumptions with evidence for and against, the strongest case against, a pre-mortem with a failure date, early signals and owners, a trace of every claim (linked artefacts included), sceptic questions with the one you hope nobody asks put first, and an edit list by severity. It edits; it never rewrites. Use when the user says "red team this", "poke holes", "what will they push back on", "pre-mortem", "is this ready to send", "run ux-red-team", or a plan or document is about to go to a decider or a public reader. Not for building the deck itself (use ux-impact-readout) or for testing an AI feature's behaviour (use ux-ai-contract-and-evals).
---

# Red team

Reads a plan or a document the way the absent reader will, before it goes out.
**Rule above all:** the output is a list of edits and risks ranked by severity; the original stays the author's, and nothing is rewritten in Claude's voice.

## When to use
A plan, proposal, strategy, ghost deck, readout or portfolio case is close to final and will reach someone who was not part of the work: a decider, a client, a hiring panel, the public. You want to find what they will doubt, what is unsupported, and what could fail, while there is still time to change it.

## When not to use
- The document is an early draft with no claims yet: there is nothing to test.
- You want a new version written for you: this skill only lists edits.
- The thing to test is how a model feature behaves: ux-ai-contract-and-evals.

## Before you start
Open in full: `ux/context.md`, the document to test, the brief or request it answers, `ux/decisions.md`, the evidence files it cites, and every artefact it links to and asks the reader to open (a prototype, a demo, a PDF). No brief or request (self-initiated work, a portfolio piece): say so; step 6 uses the fallback below.

## Inputs
- The document, final or near final, and its linked artefacts.
- Who will read it: role, what they are accountable for, what they already believe. A public or portfolio piece has many readers: pick the one whose "no" costs most (often the hiring reader in the reference) and name the others in one line; run again per reader if the user asks.
- The decision it asks for and the date.
- The user's own pre-mortem reasons, collected before Claude adds any (step 5). Not given in this run: the status is `draft up to ⛔ step 5` and the pre-mortem shows "user reasons pending".
- Missing evidence files: every claim that needs one reads `source or remove`.
**Solo:** in `Mode: solo` the author is also the decider; the author accepts each risk by name as `self-approved`.
**Stop rule:** stops only when there is no document to read; then it writes `ux/06-ship/red-team-[slug]-v1.md` with the decision block and the question "which document, for which reader?".

## Method
Key assumptions check (US Government tradecraft primer on structured analytic techniques, 2009), red teaming as structured challenge (UK Ministry of Defence, *Red Teaming Handbook*, 3rd edition, 2021), and the pre-mortem (Gary Klein, *Harvard Business Review*, 2007). Prevents one failure: the team reads its own document with its own context, misses the gap an outsider sees at once, and the reader says no, or yes to the wrong thing.

## Workflow
1. ⛔ Stop rule check. Read the document as the named reader, once, without notes. Write three lines: what they now believe, what they will ask first, whether they would decide.
2. List the load-bearing assumptions: the ones that, if false, sink the plan. For each: evidence for, evidence against, tag. A belief held strongly with no evidence is `[Assumption]`. "None on file" is a gap, not a pass.
3. Write the strongest case against the plan, in the voice of a fair sceptic, in one paragraph.
4. Trace every claim and number to its source, in the document and in every artefact it links to (a live demo that contradicts the page is a claim that fails). Each gets `traced (file, line)`, `untraced: source not in reach` or `source or remove`. Do not fix the source yourself.
5. ⛔ Pre-mortem: ask the user to imagine the plan failed by a date `[set by user]` and to write their reasons first. Wait. Then add yours, each marked `added by Claude`. The user is not there: write yours under "added by Claude" and mark the user's rows "user reasons pending". For each reason: the early signal, who watches it, what prevention costs. Likelihood is a range or `unknown`; no heat map.
6. Their words against yours: put the reader's or the brief's words next to the document's. Mark where the document talks about itself before the reader's problem, and lines any firm could have written. No brief: use the reader's likely questions from the reference as "their words", and say so.
7. Sceptic questions: open `references/sceptic-questions.md` in full and write the questions this reader's role would raise. Ask the user which question they hope nobody asks and put it first; no answer, put first the question with the weakest answer. For each: a 30-second answer, the number to have ready or `unknown`, and if no answer exists, "I don't know; I will have it by [date]".
8. Sort issues into change now or accepted risk. An accepted risk names who accepts it.
9. Edit list by severity: `blocks` (the reader would say no because of it), `credibility` (the reader would trust the rest less), `polish` (better, but nobody decides on it). Each edit points to a line and says what to change. No full rewrite.
10. Verdict with the reason: `ready to send` (no `blocks` items), `ready after edits` (every `blocks` item can be fixed by editing), or `not ready` (a `blocks` item needs new evidence or new work).
11. ⛔ The author decides what to change and when to send. The skill drafts; a person sends.

## Output
```markdown
# Red team: [document], [date]
**Decision this serves:** [decision the document asks for]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/06-ship/red-team-[slug]-v[n].md
Read as: [reader role, accountable for ..]; Other readers: [roles]; Linked artefacts read: [list]

## First read (three lines)
## Assumptions the plan rests on
| Assumption | Supports it | Argues against it | Tag |
|---|---|---|---|
## Strongest case against
## Claims traced
| Claim | Where (document or linked artefact, line) | traced / untraced: source not in reach / source or remove |
|---|---|---|
## Pre-mortem (fails by [date])
| Reason | By (user / added by Claude / user reasons pending) | Early signal | Watched by | Cost to prevent | Likelihood (range or unknown) |
|---|---|---|---|---|---|
## Their words against ours
| Their words (brief, or reader's likely question) | Our words | Gap |
|---|---|---|
## Sceptic questions
| # | Question | 30-second answer | Number ready or unknown |
|---|---|---|---|
## Change now or accepted risk
| Item | Change now / accept | Accepted by |
|---|---|---|
## Edits by severity
| Severity (blocks / credibility / polish) | Line | Change |
|---|---|---|
Verdict: [..] because [..]
```
Saved as `ux/06-ship/red-team-[slug]-v[n].md`, where `[slug]` names the document tested. The document itself is never changed.

## Evidence
Every claim check names a file and line. Tags: `[Observed]`, `[Said]` with `n of N`, `[Estimate]`, `[Assumption]`, `[Hypothesis]`, `[GAP]`; `[Invented]` material presented as real is a `blocks` edit. Pre-mortem stories are hypothetical and labelled so. Model-played stakeholders are `[SYNTHETIC]`: useful for drafting questions, never evidence of what the real reader thinks.

## Done when
- The first-read lines are written as the named reader.
- Every claim, in the document and its linked artefacts, is traced or marked.
- The pre-mortem holds the user's reasons first, or reads "user reasons pending", and Claude's reasons are marked as added.
- The sceptic list starts with the hardest question and every question has an answer or a dated "I don't know".
- The edit list has a severity on every item and a verdict.

## Never
- Never invent evidence for or against; use `🔴 [to confirm: ...]` or `[GAP]`.
- Never rewrite the document, or replace the author's voice.
- Never frame a question around a person's temperament; frame it around their role and what they answer for.
- Never score likelihood as a precise number with no basis.
- Never send the document or the red-team notes on.

## Next
**Next on the route:** ux-ai-contract-and-evals when the product has a feature run by a model, or the document promises how one behaves (stage 7 is optional); otherwise ux-case-study. Add a `proposed` line to `ux/decisions.md` for each accepted risk. Claims marked `source or remove` and titles to rebuild go back through the router.

## Sources
- Key assumptions check: US Government, *A Tradecraft Primer: Structured Analytic Techniques for Improving Intelligence Analysis*, 2009. Status: cited; not re-read for this kit (23.12.2026).
- Red teaming: UK Ministry of Defence, Development, Concepts and Doctrine Centre, *Red Teaming Handbook*, 3rd edition, 2021. Status: cited; not re-read for this kit (23.12.2026).
- Pre-mortem: Gary Klein, "Performing a Project Premortem", *Harvard Business Review*, September 2007. Status: cited; not re-read for this kit (23.12.2026).
- Prospective hindsight: Deborah Mitchell, J. Edward Russo, Nancy Pennington, *Journal of Behavioral Decision Making*, 1989. Status: cited; not re-read for this kit (23.12.2026).
