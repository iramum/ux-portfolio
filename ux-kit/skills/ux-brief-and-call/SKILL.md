---
name: ux-brief-and-call
description: Produces one brief-and-call file for a UX engagement, a brief reading sheet (every unit labelled decision, generic, assumption or contradiction, six constraint checks, forced-choice questions, a scope and price impact table), then a discovery call prepared, recorded in five bins and played back the same day in the client's words. A unit in doubt is generic, and the playback sells nothing. Use when the user says "read this brief before I quote", "what did the client actually decide", "this brief looks AI-written", "get me ready for the client call", "sort my call notes", "write the recap email", "run ux-brief-and-call", or a polished brief arrives and nobody can say what to price. Not for mapping who decides across the client (use ux-stakeholder-map) or for interviews with end users (use ux-interview-guide).
---

# Brief and call

Reads what the client wrote, asks what it leaves open, and keeps what they said on the call apart from what the designer concluded.
**Rule above all:** a line counts as decided only when this client owns it, and a quote is a quote only if the designer could swear to the words.

## When to use
- A brief arrives with every heading filled (often drafted with a chatbot, or as AI-made mockups) and nobody can say what the client would pay for first; or a client call is booked, or just ended with notes that mix quotes and shorthand.
- Question it answers: what did the client decide, what must we ask, and did we hear the answers right?

## When not to use
- Who signs, funds or can block: ux-stakeholder-map.
- Options, prices, the signed scope and change requests: ux-scope-and-fee.
- Interviews with the product's end users: ux-research-plan, then ux-interview-guide.

## Before you start
Open in full: `ux/context.md`, the brief exactly as received with its covering message, the highest `ux/00-engagement/brief-and-call-*.md` for this client, the latest `ux/00-engagement/stakeholder-map-*.md` (later on the route; it exists only on a rerun, so its absence is normal), and the client's public pages if the user allows it (otherwise ask them to paste them). If `ux/context.md` is missing, say so and offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- Brief pass: the brief as received (text, PDF, deck, mockups), in one or several files. Anything heard outside it, with who said it and when.
- Prepare pass: date, length, attendees by role. Record pass: the designer's notes, or a transcript only if everyone agreed to recording at the start. Playback pass: the finished record and the agreed next step. A pass with no input is written "not run yet: [what is missing]", and the file still holds the other passes.
- The intended quote and fee basis. Missing: every fee cell reads `[set by owner]`.
- **Solo:** with `Mode: solo` or `in-house`, the brief is the product's own pages, README or roadmap (a self-brief), each unit with its file; the "client" is the owner or the internal sponsor. In solo mode the call passes read "not applicable (solo)" and section 5 holds questions for the owner; in-house they run for the kickoff with the sponsor. In a self-brief, a unit that states a fact about the world (a number, a study, a source) gets the label `claim to check` and goes to ux-desk-research.
**Stop rule:** stops only when there is nothing written to read (no brief, no notes, no page the user points to); then it writes the file with the Core table all `[GAP]`, the six constraint checks as questions and every pass "not run yet".

## Method
Claim, assumption and gap reading of a requirements document, judged against the quality traits of ISO/IEC/IEEE 29148 (unambiguous, verifiable, consistent), with the brief lens of the BetterBriefs Global Report (one objective, a named audience, a direction). The call follows SPIN questioning (Rackham, 1988): few situation questions, many implication questions, because urgency comes from what a problem touches and costs; value questions follow economic value to the customer (Forbis and Mehta, 1981). The playback is active listening (Rogers and Farson, 1957). Stakeholder interview practice (Gibbons, 2022) is cited as background only. It prevents one failure: a proposal priced on a sentence that only sounded settled, and written in words the client never said.

## Workflow
**Brief pass**
1. ⛔ Stop rule check: is there anything written to read? If not, write the stub and stop.
2. Split the brief into units (a sentence, bullet or mockup element) and number them `B-01`, `B-02` across all files; record each unit's source file.
3. Open `references/labels-and-checks.md` in full. Give each unit one label: decision, generic, assumption (with the role who holds it), contradiction (quote both IDs). Decision or generic in doubt: generic. Two units that compete but can both be true go to "priority questions".
4. Core of the brief: objective (two competing ones both listed, "client to choose"), audience, deliverable, deadline, budget, one row each, with unit ID or `[GAP]`. Then all six constraint checks (money, decider, date and its reason, tried before, success in their measures, out of scope): `found (B-nn)` or `missing`.
5. Mockups sent as the brief: each visible element `meant`, `artefact` or `unknown`; every unknown gets a question; the time to read them is a row in the impact table.
6. One question per generic block, assumption, contradiction, missing constraint and unknown element, forced-choice where possible, with no figure inside. Order: scope or price first, then who to meet.
7. Impact table: each brief item `in`, `beyond` or `unclear` against the intended quote, fee basis or `[set by owner]`. Write the counts line.
8. ⛔ Show the sheet. The designer picks which questions go out. Nothing is quoted while budget, decider or deadline is missing, unless the designer overrides it in the Override line. A person sends the questions.

**Prepare pass**
9. Agenda note: purpose tied to the client's decision, their topics above the designer's, length, three endings named as fine (dated next step, not now, not a fit), consent line (no recording or note-taking bot unless everyone agrees at the start).
10. Open `references/question-bank.md` in full. Guide order: open questions from the brief pass, situation, problem, implication, need-payoff, value, decision process. Delete each situation question the brief or public pages already answer and list it under "Deleted, answered at". Implication questions must outnumber situation questions. Each question gets a "listen for" line.
11. Belief questions (optional): if a stakeholder map exists, one disproving question per key role from it; if not, write beliefs by role marked "to place in ux-stakeholder-map".
12. ⛔ Show note and guide. A person edits and sends the note.

**Record pass** (write the time the notes were sorted)
13. Put each note line in one bin: verbatim, fact, figure, inference, open question. Quote test: not sure of the exact words, move it to fact.
14. Each figure gets unit, period and speaker role, or `[unit to confirm]`. Compare with the brief pass: each clash written flatly, each brief question marked answered, partly or open. Close with the agreed next step, owner role and date, or "none agreed".

**Playback pass**
15. Draft the email: what I heard (verbatim-bin quotes only), what matters most to you in their order, open points as plain questions, next step with date, a correction line. No price, preview, credentials or advice.
16. ⛔ Show the draft. A person sends it, edits it or calls instead.

## Output
```markdown
# Brief and call: [client label], [brief title or date received]
**Decision this serves:** [quote now, ask first, or what to propose]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
**Override:** [none / designer quotes without budget, decider or deadline because: reason, date]
File: ux/00-engagement/brief-and-call-[slug]-v[n].md; Mode: [client / in-house / solo]; Brief files: [list]; Counts: [n] of [N] units are decisions, [n] generic, [n] assumptions, [n] contradictions
## 1. Brief: core
| Element | What the brief says | Unit |
|---|---|---|
| Objective | [text / client to choose / GAP] | [B-nn] |
| Audience | | |
| Deliverable | | |
| Deadline | | |
| Budget | | |
## 2. Brief: unit by unit
| ID | Source file | Unit (shortened) | Label | Held by (role) | Why this label |
|---|---|---|---|---|---|

Priority questions (both can be true, compete for budget): [B-nn vs B-nn: question]
## 3. Six constraint checks
| Constraint | Found / missing | Unit | Question |
|---|---|---|---|
## 4. Mockups (only if sent)
| Element | Meant / artefact / unknown | Basis | Question |
|---|---|---|---|
## 5. Questions for the client (solo: for the owner)
| Q | Question | Units | Changes scope, price or who to meet | Short call |
|---|---|---|---|---|
## 6. Scope and price impact
| Item | In / beyond / unclear | Effect on scope | Fee basis |
|---|---|---|---|
## 7. Call: agenda note (draft; a person sends)
Purpose: [..]; Their topics: [..]; Mine: [..]; Length: [..]; Endings: [..]; Recording: [none / all agreed at start]
## 8. Call: question guide (situation [n], implication [n])
| Type | Question | Listen for | Closes |
|---|---|---|---|

Deleted, answered at: [question: where answered]
## 9. Call: record (sorted at [date, time])
| Bin | Content | Speaker (role) | Unit and period | Note line |
|---|---|---|---|---|

Clashes with the brief: [B-nn vs what was said]; Next step: [step, owner role, date / none agreed]
## 10. Call: playback email (draft; a person sends)
What I heard: [..]; What matters most to you: [..]; What I am unsure about: [..]; What happens now: [..]; Correction line: [..]
```

## Evidence
- Brief units and call lines are `[Said]` (unit ID or speaker role and date); self-brief units are `[Observed: file]`; inferences are `[Assumption]`, held by the designer; missing constraints are `[GAP]` with the question that closes them.
- Counts show their base: "7 of 31 units are decisions", "3 of 5 brief gaps answered".
- A figure is checked word for word against its unit or note line, with unit and period; otherwise `[GAP]`.

## Done when
- Brief pass: every unit has an ID, a source file and one label; every contradiction cites two IDs; all six constraints read found or missing; the counts line is filled.
- Prepare pass: implication questions outnumber situation questions, each has a "listen for" line, and deleted questions say where they were answered.
- Record pass: every quote passed the quote test and names a role; every figure has unit, period and speaker or `[unit to confirm]`.
- Playback pass: only verbatim-bin quotes, the client's order, a dated next step and a correction line. Every fee cell holds the owner's figure or `[set by owner]`; a pass that could not run says why.

## Never
- Never fill a gap with a plausible answer, a usual budget or a guessed intent, and never invent a quote, figure or agreement.
- Never comment on who or what wrote the brief, or on anyone's mood, manner or personality; review the document and the work.
- Never record, transcribe or bring a note-taking bot without everyone's consent; recording rules differ by place: write the question and check with a qualified adviser.
- Never send the questions, the note or the playback; a person does. Never pick one objective for the client when two compete.

## Next
**Next on the route:** ux-stakeholder-map, to place the decider and the key roles; then ux-scope-and-fee once the outcome is in the client's words.

## Sources
- Requirement quality traits: ISO/IEC/IEEE, 2018, *ISO/IEC/IEEE 29148:2018 Systems and software engineering, Life cycle processes, Requirements engineering*. Status: cited; not re-read for this kit (23.12.2026).
- Brief quality (single objective, audience, direction): BetterBriefs, year not confirmed, *Global Report*. Status: cited; not re-read for this kit (23.12.2026).
- Unit labels and forced-choice questions: practitioner convention with no single originator, described in our own words.
- SPIN questioning: Neil Rackham, 1988, *SPIN Selling*. Status: cited; not re-read for this kit (23.12.2026).
- Economic value to the customer: John L. Forbis and Nitin T. Mehta, 1981, "Value-Based Strategies for Industrial Products", *Business Horizons* 24(3). Status: cited; not re-read for this kit (23.12.2026).
- Stakeholder interviews: Sarah Gibbons, 2022, "Stakeholder Interviews 101", Nielsen Norman Group. Background only; no step rests on it. Status: cited; not re-read for this kit (23.12.2026).
- Active listening: Carl R. Rogers and Richard E. Farson, 1957, *Active Listening*. Status: cited; not re-read for this kit (23.12.2026).
- Agreeing purpose and endings before a meeting: Sandler sales training, year not confirmed, "up-front contract". Status: cited; not re-read for this kit (23.12.2026).
