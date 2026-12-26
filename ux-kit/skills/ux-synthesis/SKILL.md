---
name: ux-synthesis
description: Makes one evidence file in either of two modes. Synthesis mode turns a round of real sessions into themes written as claims, counted by session as "n of N", with counter-examples, contradictions, prior beliefs checked and a critique of the interviewer's questions. Trace mode audits a finished deliverable (pages, PDF, deck, case study, spec, including captions, chart labels and notes) claim by claim against its sources, with quote checks, a numbers register and a fix list. A count is sessions, never notes, and a claim is traced only with its source open. Use when the user says "synthesise these interviews", "pull themes out of the transcripts", "affinity map my notes", "what did users tell us", "check the evidence in this deck", "is every claim sourced", "fact-check my case study", "trace these numbers", "run ux-synthesis", or sessions are done, or a deliverable is about to be shared. Not for AI personas or simulated interviews (use ux-synthetic-check) or for how a metric is defined (use ux-success-metrics).
---

# Synthesis

Makes one file per run: either the synthesis of a round of real sessions (`synthesis-*.md`), or the trace audit of a deliverable before it goes out (`trace-*.md`, a separate name so no reader takes an audit for research).
**Rule above all:** count sessions, never notes, as `n of N` with P-codes; and a claim is traced only when its source text is open in front of you.

## When to use
- **Synthesis mode:** two or more real sessions have transcripts or same-day notes, and the team asks what came up, in how many sessions, where people disagree, and what that changes.
- **Trace mode:** a report, readout, case study, spec, web page or one-pager is close to final and will reach people who act on it or judge the work by it. The router also sends here any artifact that cites a file, a number or a quote nobody can find.

## When not to use
- The material comes from a model playing users, AI personas or simulated interviews: ux-synthetic-check. It is never counted here.
- Whether a metric means what its label says: ux-success-metrics (check mode). Trace mode still flags a label that names another metric.
- Stress-testing the argument itself: ux-red-team.

## Before you start
Open in full: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`), the highest `v[n]` of `ux/02-research/research-plan-*.md` and `ux/02-research/interview-guide-*.md`, every transcript and note file of the round in `ux/evidence/`, and the last `ux/02-research/synthesis-*.md` of this study. Trace mode: the last `ux/02-research/trace-*.md` of this deliverable, every format of the deliverable that will be sent (each page, each PDF, each slide with speaker notes and alt text), and every source it could rest on. Read the material once end to end before marking anything.

## Inputs
- Synthesis mode: transcripts or notes, one per session, P-coded, names and contacts removed; the research questions and the decision; the team's prior beliefs (missing: the beliefs table reads "none supplied"); pattern threshold `[set by research lead]` (missing: themes are counted and the thin column reads "rule not set").
- Trace mode: the deliverable in every format that goes out; the closed list of allowed sources (missing: the run uses every file in `ux/evidence/` and `ux/02-research/`, writes "source list assumed, 🔴 not confirmed by owner" and continues); share date and fixer role; thin threshold and rounding rule `[set by deliverable owner]`.
- **Solo:** the designer's own use of the product is `P0 (designer)`: one voice, listed apart, never a session in N. The designer confirms themes and fixes as `self-approved`; where no second coder exists, the file says so.
**Stop rule:** stops only when the material is missing: fewer than 2 real sessions in synthesis mode, or no deliverable in trace mode. Then it writes `ux/02-research/synthesis-[slug]-v[n].md` (trace mode: `ux/02-research/trace-[slug]-v[n].md`) with Status `stopped`, the evidence base (sessions found, `0 of 0` or `1 of 1`), an Excluded list of every `[SYNTHETIC]` or `[Invented]` item found, every research question as `[GAP]`, and the next step: ux-interview-guide or ux-research-plan.

## Method
Thematic analysis (Braun and Clarke, 2006) with bottom-up clustering in the KJ tradition (Kawakita, 1967), counter-examples sought on purpose as in negative case analysis (Lincoln and Guba, 1985), and the five whys (Ohno, 1978) with a stop where evidence ends. Trace mode keeps an audit trail another reader can follow (Lincoln and Guba, 1985), links each statement to its origin as in requirements traceability (Gotel and Finkelstein, 1994), registers every figure with base and period as official statistics codes ask (UK Statistics Authority), and checks Huff's misleading figures (1954). Prevents one failure: the two most vivid sessions become "users want", or a confident headline rests on another base or a tidied quote.

## Workflow
1. ⛔ Stop rule check: count real sessions (synthesis mode) or confirm the deliverable (trace mode). Below the line: write the stopped file and stop.
2. Excluded list: anything made by a model or a simulation (`[SYNTHETIC]`) and anything a person made up and disclosed, such as a demo persona, sample quotes or a designed flow (`[Invented]`). Never counted, never a source.

**Synthesis mode**
3. Evidence base: every session with P-code, date, mode, guide version, transcript or notes only. Notes: one quote or observation per note, ID `P3-07`, tagged `[Said]` or `[Observed]`; our reading in its own field.
4. Codebook: code, one-line definition, a passage that fits, one that does not. Merge near-duplicates early.
5. Cluster bottom-up. Each theme is a claim with a subject and a verb, never a topic label or a feature name. Count distinct sessions as `n of N`; below the threshold: thin; one session: single-voice list. Nothing is dropped for being small.
6. Counter-examples sit in the theme row. Contradictions table: view A, view B, codes; said against did where they differ. Prior beliefs: supported, contradicted or not addressed, with codes.
7. Quote test: exact words with P-code and timestamp, or no quotation marks and the label "paraphrase". Two quotes are never joined.
8. Insight lines: "[who] want [X] but do [Y] because [Z]"; Z cites notes or reads "cause unclear" with a question. Lines the team already believed go to Confirmations.
9. Open `references/five-whys-and-critique.md` in full. Part 1 (optional, one pain): five whys that stop at the first rung needing a guess. Part 2: interviewer critique per session; it feeds the next guide.
10. ⛔ The research lead confirms codebook and themes, with a second coder where one exists, before any insight leaves the file.

**Trace mode**
11. Split every format into atomic claims, C-01, C-02, with page or slide: titles, captions, chart titles, axis labels, legends, alt text, speaker notes, footnotes, image text. Two formats that say different things are two claims and a mismatch.
12. Trace each claim with its source open; record file and line or row. Status from the list under Evidence.
13. Quotes: word by word against the transcript (P-code, time), or, for a desk source, against the cited page with its address and access date. A paraphrase in quotation marks is a mismatch.
14. Open `references/numbers-register.md` in full and fill it for every figure. Then list the hedges in the sources ("target", "estimate", "if", "in our sample") and check each survived.
15. Cold read of the first page or slide as a stranger. Fix list: one line per flag, with the fix type. Summary with counts and the three items that block sharing.
16. ⛔ The owner decides each fix and when to send. This skill never edits the deliverable.

## Output
```markdown
# Synthesis: [study round or deliverable], version [n]
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** stopped | draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/02-research/synthesis-[slug]-v[n].md (synthesis mode) / ux/02-research/trace-[slug]-v[n].md (trace mode)
Mode: synthesis / trace; Sessions: N = [n] ([codes]); P0 (designer): [listed apart / none]; Threshold: [n, set by research lead / rule not set]
## Excluded (never counted)
| Item | Where | Tag ([SYNTHETIC] / [Invented]) | Why |
|---|---|---|---|
## Synthesis mode
### Evidence base
| Code | Date | Mode | Guide | Transcript / notes |
|---|---|---|---|---|
### Codebook
| Code | Definition | Fits | Does not fit |
|---|---|---|---|
### Themes (claims)
| T | Claim | n of N | Sessions | Exact quote (code, time) | Counter-examples | Status (theme / thin) |
|---|---|---|---|---|---|---|
### Single voices, contradictions, beliefs
| Kind (single voice / contradiction / belief) | What | Codes | Status |
|---|---|---|---|
### Insight lines and confirmations
| I | They want / but do / because | Evidence | Cause status |
|---|---|---|---|
### Five whys (if run) and interviewer critique
| Session | Time | Pattern (emotion / workaround / generalisation) | What was said | Question missed |
|---|---|---|---|---|
## Trace mode
Formats traced: [page, PDF, deck, with versions]; Sources allowed: [list / assumed, 🔴 not confirmed]
### Summary
| Status | Count |
|---|---|
Blocking: 1. [C-nn] 2. [C-nn] 3. [C-nn]; Ready: yes / no
### Claims
| C | Format and page | Where (title, body, caption, chart, note) | Claim as written | Source (file:line) | Status | Note |
|---|---|---|---|---|---|---|
### Quotes
| C | As written | In source (code and time, or page and access date) | Match / mismatch |
|---|---|---|---|
### Numbers register and hedges
[table from references/numbers-register.md]
### Fix list
| C | Flag | Fix type | Exact change proposed | Decided (owner role, date) |
|---|---|---|---|---|
## Open questions for the next round
- [GAP] [question] -> [role]
```

## Evidence
- Synthesis tags: `[Said]` quotes, `[Observed]` behaviour, `[Hypothesis]` for "cause unclear" insights, `[GAP]` for research questions no session answered. Counts are distinct sessions: `4 of 9 sessions (P1, P3, P4, P8)`; "users", "most", "everyone" never stand in for a count.
- Trace statuses, one list for the whole skill and its reference: `traced`, `thin`, `mismatch`, `untraced` (no source exists), `untraced: source not in reach` (the source exists but is private or behind a wall), `synthetic` (model output), `illustrative (disclosed)` (invented by a person and labelled so on the page). Traced claims keep the source's own tag.

## Done when
- The file has a mode, a Status, and an Excluded list, even when empty.
- Synthesis: every theme is a claim with `n of N`, codes, one exact quote and its counter-examples; single voices, thin themes, contradictions and beliefs are listed; each session has a critique line or "no pattern found".
- Trace: every claim in every format has a status and a source or a flag; every quote and figure is checked; every flag has a fix line; the summary says ready or not.
- A stopped run names the sessions found and the next step.

## Never
- Never count a synthetic source, an invented persona, a model answer or the designer's own use as a session.
- Never put a paraphrase inside quotation marks, invent a quote, a participant, a count or a cause.
- Never mark a claim traced from memory, or from a source that only points to the real one.
- Never edit the deliverable, or fill a gap with evidence outside the source list.
- Never score or describe a participant; the critique is about the interviewer's questions.

## Next
**Next on the route:** ux-synthetic-check, for every item in the Excluded list and every synthetic flag. Optional, forward: synthesis mode, ux-personas and ux-journey-map for the define phase; trace mode, ux-red-team once the evidence holds, and ux-impact-readout or ux-case-study to apply the fixes. The interviewer critique and a stopped run go back to the research round through the router.

## Sources
- Thematic analysis: Virginia Braun and Victoria Clarke, "Using thematic analysis in psychology", 2006. Status: cited; not re-read for this kit (23.12.2026).
- Affinity clustering: Jiro Kawakita, KJ method, *Hassōhō*, 1967. Status: cited; not re-read for this kit (23.12.2026).
- Negative case analysis and audit trail: Yvonna S. Lincoln and Egon G. Guba, *Naturalistic Inquiry*, 1985. Status: cited; not re-read for this kit (23.12.2026).
- Five whys: Taiichi Ohno, *Toyota Production System*, 1978. Status: cited; not re-read for this kit (23.12.2026).
- Requirements traceability: Orlena Gotel and Anthony Finkelstein, "An Analysis of the Requirements Traceability Problem", 1994. Status: cited; not re-read for this kit (23.12.2026).
- Official statistics practice: UK Statistics Authority, *Code of Practice for Statistics*, 2009, revised 2018. Status: cited; not re-read for this kit (23.12.2026).
- Misleading figures: Darrell Huff, *How to Lie with Statistics*, 1954. Status: cited; not re-read for this kit (23.12.2026).
- Insight line "want X but do Y because Z": practitioner convention, no single originator. Status: described generically.
