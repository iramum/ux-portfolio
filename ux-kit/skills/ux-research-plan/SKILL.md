---
name: ux-research-plan
description: Writes one research plan file that a person signs before anyone is booked (decision on line one; research questions kept apart from session questions; a method per question with what it cannot answer; cheapest evidence first; a timebox with debriefs and analysis; checkpoints written in advance), then the recruitment part of the same file (criteria as recent actions, a keep-out list, a screener with hidden qualifiers and a decoy, channels with an owner, an ID-only tracker, a consent kit with separate ticks). Use when the user says "write a research plan", "which method should we use", "we have two weeks to learn X", "recruit participants", "write a screener", "consent form", "run ux-research-plan", or someone wants to book sessions and nothing is written down. Not for what existing sources already say (use ux-desk-research) or the questions asked in the session (use ux-interview-guide).
---

# Research plan

Turns the open questions behind a decision into a signed plan, and then gets the right real people booked with consent that covers what will happen.
**Rule above all:** no decision, no study; when time is short the plan cuts scope, never the people, and an empty quota is reported, never filled.

## When to use
- A research-first list or a stakeholder's question needs a study, and nobody wrote down what it must learn or who to recruit.
- The last round brought the wrong people, or an AI notetaker now joins sessions and the consent form predates it. It answers: which choice does this study inform, what must be learned, how, with whom, when, and what do people agree to?

## When not to use
- Nobody can name the decision: ux-problem-frame first. Existing sources might settle the question: ux-desk-research.
- The plan is signed and you are writing what to ask in sessions: ux-interview-guide (interviews) or ux-usability-test (tasks). Those skills never write a screener; this one does.

## Before you start
Open in full, to the last line: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`), the highest `v[n]` of `ux/01-frame/problem-frame-*.md`, `ux/01-frame/assumption-map-*.md` and `ux/02-research/desk-research-*.md` if they exist, the last `ux/02-research/research-plan-*.md` (keep its IDs), and the team's current consent form if any. A missing upstream file is named on the plan's "Upstream" line. Frame and assumption map both missing: take the decision and the candidate questions from `ux/decisions.md`, then from the open questions of the highest `ux/00-engagement/brief-and-call-*.md`, then from the user's words, and write which one was used on the Upstream line.

## Inputs
- The decision, its decider by role and its date.
- Candidate questions: the research-first list, desk research open questions, or the stakeholder's words.
- Constraints: fixed dates, who can moderate and take notes, access to participants, budget owner, tools that record or transcribe. Missing: the row reads `[GAP]` in the Constraints block.
- The team's own description of the people it hopes to meet, unedited, and the channels on offer.
- **Solo:** when `Mode: solo`, owner, moderator, note-taker and decider are one person. The plan runs; a "roles held by one person" risk line is required, sign-off is `self-approved`, and the consent kit needs a qualified adviser's yes or the file stays `draft up to ⛔ step 12`.
**Stop rule:** stops only when no decision anyone will take can be named; then it writes `ux/02-research/research-plan-[slug]-v[n].md` with the decision block reading `[GAP]`, the candidate questions listed unsorted, and one line: "No study is planned until a decision is named; run ux-problem-frame."

## Method
Round planning from the UK government's service guidance (Government Digital Service, from 2016), Christian Rohrer's map of research methods (2014), Erika Hall's least effort that can answer the question (2013), and the plan parts in Maria Rosala's "Research Plans" (2024). Recruiting by past behaviour with distractor options (Kathryn Whitenton, 2019) and informed consent as respect for persons (Belmont Report, 1979) with separate, specific ticks. Prevents two failures: a sponsor who wanted percentages gets a handful of conversations, and the sessions fill with people a teammate happens to know, since the criteria were vague and booking had no owner.

## Workflow
**Plan part**
1. ⛔ Stop rule check: line one is the decision, decider by role and date. None can be named: write the stub and stop.
2. Collect candidate questions with their upstream IDs (A-, Q-, F-). Rewrite each as a research question, RQ-01, RQ-02: what the team needs to learn. A research question is never read out to a participant.
3. ⛔ The owner agrees the list. How many to keep: `[set by owner]`.
4. For each RQ choose a method on three lines: what people say or what they do; why and how, or how many; in their own context, in a set-up session, or with no contact. Write why it fits and what it cannot answer. A method that needs a survey or a live experiment is named as such and marked "outside this kit".
5. Cheapest rung first: records the team owns (analytics, support themes, past studies), published sources, and only then sessions with people. Pick the cheapest rung that could prove the claim wrong; fill "why not cheaper" for every people line.
6. Fill the Constraints block. Then the timebox, one row per stage with an owner: recruiting lead time, pilot, sessions, debrief after each session, analysis sized to the number of sessions, readout. Analysis time is never zero.
7. Checkpoints written now: per date, the results that mean stop, continue or switch, and what the switch is to. Then out of scope and risks with owners. Solo: add the risk that one person frames, runs and judges the study. If the work does not fit: cut RQs, cut a group, or narrow the decision; never replace sessions with model-made answers.
8. ⛔ The owner signs the plan part. Nothing below runs to a real person before that.
**Recruitment part**
9. Groups from the plan, each criterion as behaviour plus recency: "has [done X] in the last [period, set by research lead]". Self-labels ("power user") become an action. Keep-out list (works in research, design or this industry; took part recently; knows the team) and a welcome line offering adjustments.
10. Open `references/screener-patterns.md` in full and write the screener: disqualifiers first, qualifiers hidden among plain options, ranges, one decoy (search it first and confirm it is not a real name), one short open question. Answer key in its own section. Length cap and quotas: `[set by research lead]`.
11. Channels, cheapest and closest first, one owner role each. Booking tracker by P-ID and slot only; contacts live in the tool the team was cleared to use. Incentive `[set by budget owner]`; no-show buffer `[set by research lead]`. Fraud checks at screening (decoy ticked, pasted or empty open answer, impossible combination) and at session start (answers against what the person describes). A mismatch goes to the owner; nobody is labelled.
12. Open `references/consent.md` in full and fill the consent section of this file: information sheet, one tick per item (AI transcription on its own, public case-study quotes on its own), verbal script, withdrawal, retention `[set by privacy lead]`. ⛔ A privacy lead or, where there is none, a qualified adviser approves it; until then Status stays `draft up to ⛔ step 12`.
13. Draft invitation, confirmation and reminder messages. ⛔ The owner sends every message; the skill contacts nobody. An empty quota is reported under Gaps with a decision asked of the research lead.

## Output
```markdown
# Research plan: [study], version [n], [date]
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/02-research/research-plan-[slug]-v[n].md
Upstream: frame [v / missing]; assumption map [v / missing]; desk research [v / missing]
## Research questions (never read to participants)
| ID | What we need to learn | Comes from | Why it matters to the decision |
|---|---|---|---|
## Method per question
| RQ | Method | Says or does | Why/how or how many | Context | Why it fits | Cannot answer | Cheapest rung | Why not cheaper |
|---|---|---|---|---|---|---|---|---|
## Constraints
| Constraint | Value | Source |
|---|---|---|
| Fixed dates | [dates / GAP] | |
| Moderator (role) | [role / GAP] | |
| Note-taker (role) | [role / GAP] | |
| Access to participants | [route / GAP] | |
| Budget owner (role) | [role / GAP] | |
| Recording and transcription tools | [tools / none] | |
## Timebox
| Stage | Dates | Owner (role) |
|---|---|---|
| Recruiting lead time | | |
| Pilot | | |
| Sessions | | |
| Debrief after each session | | |
| Analysis | | |
| Readout | | |
## Checkpoints (written [date], before work starts)
| Date | Stop if | Continue if | Switch to [what] if |
|---|---|---|---|
## Out of scope and risks
| Item | Kind (out of scope / risk) | Owner (role) | What we do |
|---|---|---|---|
## Recruitment
| Group | Action and how recently | Quota | Keep out |
|---|---|---|---|
Welcome line: [text]
### Screener (candidate view)
[questions in order]
### Answer key (team only)
| Q | Qualifies | Disqualifies | Decoy (checked not real on [date]) | Why |
|---|---|---|---|---|
### Channels
| Order | Channel | Owner (role) | Sign-off needed from |
|---|---|---|---|
### Booking tracker (IDs only)
| Slot | P-ID | Status | Messages sent (dates) | Fraud flag (for owner) |
|---|---|---|---|---|
## Consent (built from references/consent.md; approved by [privacy lead / qualified adviser role] on [date])
[information sheet, ticks, verbal script, withdrawal, retention]
## Gaps
- [group]: [n] of [quota] booked; decision asked of [role] by [date]
```

## Evidence
- Each RQ cites its upstream ID, or `[Assumption]` with who holds it; criteria are `[Said]`. The plan claims no finding: any number in it is opened at its source, or marked `[Estimate]` with inputs. Tracker counts show their base: "[n] of [quota] booked". Fraud flags are `[Observed]` mismatches, never a label. `[SYNTHETIC]` users may pilot wording, never fill a session.

## Done when
- The decision block is filled, or the stub says why there is no plan. Every RQ has a method, a limit and a cost rung; each timebox stage has its own row and owner; checkpoints were written before work starts.
- Each criterion names an action and a window; the screener has hidden qualifiers, a checked decoy and a separate key; the tracker holds IDs only.
- Consent has one tick per item and a privacy lead or qualified adviser approved it, or the status says it waits.

## Never
- Never fill in a sample size, quota, incentive, retention period or deadline: `[set by role]` 🔴.
- Never mix research questions with session questions, squeeze analysis to zero, or plan model-made users as a stand-in for people.
- Never contact, invite, remind or pay anyone, or fill an empty quota with colleagues, friends or a model. Never score or profile a candidate, bundle consent into one tick, or answer a legal or privacy question as advice.

## Next
**Next on the route:** ux-interview-guide, for interview sessions. Optional, forward: ux-usability-test for task sessions. This skill again if a quota stays empty and the scope must narrow.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Planning a round of research | Government Digital Service, from 2016 | GOV.UK Service Manual, "Capturing research questions"; "Plan a round of user research" | cited; not re-read for this kit (23.12.2026) |
| Method landscape | Christian Rohrer, 2014 | "When to Use Which User-Experience Research Methods", Nielsen Norman Group | cited; not re-read for this kit (23.12.2026) |
| Cheapest evidence first | Erika Hall, 2013 | *Just Enough Research* | cited; not re-read for this kit (23.12.2026) |
| Research plan parts | Maria Rosala, 1 November 2024 | "Research Plans: Organize, Document, Inform", Nielsen Norman Group (corrected 23.12.2026: the earlier citation "Writing an Effective Guide for a UX Research Plan", 2021, names no existing article) | page checked 23.12.2026 |
| Recruitment brief, finding participants, consent | Government Digital Service, from 2016 | GOV.UK Service Manual, "Write a recruitment brief", "Finding participants for user research", "Getting informed consent for user research" | cited; not re-read for this kit (23.12.2026) |
| Behaviour screening with distractors | Kathryn Whitenton, 2019 | "Screening Questions to Select Research Participants", Nielsen Norman Group | cited; not re-read for this kit (23.12.2026) |
| Informed consent, respect for persons | US National Commission for the Protection of Human Subjects, 1979 | *The Belmont Report* | cited; not re-read for this kit (23.12.2026) |
| Specific, separate consent | European Union, 2016 | General Data Protection Regulation (EU) 2016/679, Article 7 | cited; not re-read for this kit (23.12.2026) |
