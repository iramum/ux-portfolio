---
name: ux-interview-guide
description: Writes the guide for one round of user interviews or field visits, where every script line traces to a research-question ID and asks about something the participant already did. Use when the user says "write an interview guide", "draft the questions for users", "prepare the user interviews", "plan a field visit", "contextual inquiry", "run ux-interview-guide", or sessions are booked and the draft questions start with "would you". Not for analysing sessions that already happened (use ux-synthesis) or for choosing methods, recruiting and the screener (use ux-research-plan).
---

# Interview guide

Makes the script and note sheet a moderator carries into one round of interviews or field visits.
**Rule above all:** each line on the script asks about one past episode and carries the ID of the research question it serves; a line with no ID is cut.

## When to use
Real sessions are booked or about to be, and the team asks: what do we ask, in what order and in how many minutes, to learn what the decision needs? Use field-visit mode when the behaviour happens at a place (a pharmacy counter, a depot, a home kitchen) and watching it will show more than asking about it.

## When not to use
- Sessions are done and notes exist: ux-synthesis.
- Methods, participants, the screener and consent: ux-research-plan. The screener lives in the plan only; this guide points to it.
- A task-based test of a prototype: ux-usability-test.
- Nobody can reach real participants: write the open research questions as `[GAP]` and say that a simulated interview will not close them. Simulation output that already exists goes to ux-synthetic-check.

## Before you start
Open in full: `ux/context.md`, the highest version of `ux/02-research/research-plan-*.md` (its research questions, criteria and screener), and the highest version of `ux/02-research/interview-guide-*.md` for this study, so a new round reuses its core block. `context.md` missing: say so and offer to start it from `ux-kit-router/references/context-template.md`. Plan missing: research questions are drafted in step 2 and stay `[Assumption]` until the decider confirms them.

## Inputs
- The decision this round serves and the role that takes it.
- Research questions, or the beliefs they come from.
- The user's own draft questions, if any. They are the "original" column of the strike table.
- Who qualifies, as a behaviour inside a time window, from the plan.
- Mode (call, video, in person, field visit), slot length and participants per round: `[set by research lead]`. Missing: the script is still written; the timebox reads `[GAP]` and Status stays `draft up to ⛔ step 11: timebox`.
- **Solo:** the owner is the research lead and approves the guide `self-approved on [date]`. If the designer moderates sessions about their own product, the opening says so plainly and the guide adds one line asking for criticism ("I made this, so tell me where it fails you").

**Stop rule:** stops only when there is neither a decision nor a research question nor a belief to learn about; then it writes `ux/02-research/interview-guide-[slug]-v1.md` with the decision block, an empty RQ table and the one question "Which decision should these interviews inform?".

## Method
Story-based interviewing (Teresa Torres, 2021), which anchors every topic in one recent real episode, a move that goes back to Flanagan's critical incident technique (1954). The strike list applies Rob Fitzpatrick's rule (2013): compliments, opinions and promises about the future are not data. Field-visit mode follows contextual inquiry (Hugh Beyer and Karen Holtzblatt, 1998). Prevents one failure: a session that ends in a warm "yes, I'd use that", which sounds like evidence and predicts nothing.

## Workflow
1. ⛔ Stop rule check: a decision, a research question or a belief exists. If not, write the stub and ask. Then ask for the decider, the mode and the slot length; missing answers become `[GAP]` and the run goes on.
2. Write research questions as `RQ-01: we need to learn [X] so that [decision]`. They live on the planning page only; nobody reads one aloud to a participant. An RQ that an interview cannot answer (for example "can people find the button") is marked "served by ux-usability-test" or another named skill, and gets no script line.
3. Screener: copy the reference to the plan's screener (file and version). No screener in the plan: write "screener: [GAP], see ux-research-plan".
4. Script: per RQ, one opening line about the most recent real case: "Can you take me through the last time you [behaviour]?" Then walk that episode in order: what set it off, the first step, the moment it got difficult, the way round it, how it ended. Every line carries its RQ ID.
5. Add neutral probes ("What happened next?") and one return line per anchor for drift, so a participant who slides into "usually" or "I would" is brought back to that one episode.
6. Open `references/question-checks.md` in full. Run every line, and every line of the user's draft, through the strike list. Rewrite or cut each hit; the strike table keeps original, problem and rewrite side by side so the team learns the pattern.
7. Timebox: minutes per block, summing to less than the slot with spare minutes `[set by research lead]`. Mark each block "cut if short: yes / no". Consent and the close have their own rows and are never cut. No slot length: minutes read `[GAP]`.
8. Core block: the questions every participant in this round hears, in the same words. Any wording change after a session goes into the change log with the session code it starts from.
9. Field-visit mode: swap step 4 for the visit plan in `references/question-checks.md`: apprentice stance, the four parts of a session, the watch list and the permissions.
10. Note sheet: P-code, quote (exact words), observation (what they did or showed), interpretation (ours, labelled), RQ ID. Three separate columns that are never merged. No names.
11. ⛔ Show the guide. The research lead approves or edits it before the first session. Save as the next version, `ux/02-research/interview-guide-[slug]-v[n].md`; the old version stays. Invitations and consent texts live in the research plan; a person sends them.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/02-research/interview-guide-[slug]-v[n].md; round [n]
Mode: [interview / field visit]; Slot: [min, set by research lead / GAP]; Participants: [n, set by research lead / GAP]

# Interview guide: [study], round [n]

## Research questions (planning only, never read aloud)
| ID | We need to learn | So that we can decide | Served by |
|---|---|---|---|
| RQ-01 | [X] | [decision] | this guide / [skill] |

## Screener
See [research plan file, version]; or [GAP]

## Script
| Block | Min | Line | RQ | Probes | Return line | Cut if short |
|---|---|---|---|---|---|---|
| Consent and opening | [min / GAP] | [line] | none | none | none | no |
| [block] | [min / GAP] | [line] | RQ-01 | [probes] | [return line] | yes / no |
| Close | [min / GAP] | What should I have asked that I didn't? | none | none | none | no |

## Core block (same words for every participant this round)
- [line, RQ]

## Strike table
| Original | Problem | Rewrite or cut |
|---|---|---|

## Field-visit plan (field mode only)
[stance, parts, watch list, permissions]

## Note sheet
| Code | Quote (exact) | Observation | Interpretation (ours) | RQ |
|---|---|---|---|---|

## Change log
| From session | Change | Why |
|---|---|---|

## Open items
- 🔴 [to confirm: ...]
```

## Evidence
The guide holds no findings. Any belief it names is `[Assumption]` with the role that holds it. The note sheet later feeds `[Said]` (quote column) and `[Observed]` (observation column); the interpretation column never becomes either. A dry run is done with a real colleague; a model may check the wording for leading phrases and never answers as a participant.

## Done when
- Every script line has an RQ ID, and every RQ has a line or names the skill that serves it.
- Every anchor points at one past episode, and the strike table shows each rewrite.
- Blocks add up to less than the slot, or the timebox reads `[GAP]` and the status says so; consent and close have rows.
- The note sheet keeps quote, observation and interpretation apart, with codes only.
- The status line shows the research lead's approval.

## Never
- Never have a model play the participant, answer the guide or "pilot" it as a user. A simulated session is not a session.
- Never put a research question, a pitch or the hoped-for answer on the script.
- Never invent a participant, a likely answer or an example quote to fill the guide.
- Never set the sample size, slot length or incentive; those stay `[set by research lead]`.
- Never record names, employers or contact details on the note sheet. Consent, recording and retention: write the question and "check with a qualified adviser".

## Next
**Next on the route:** ux-synthesis, after the sessions. Participants not booked yet: the recruitment part of the research plan runs first.

## Sources
- Story-based interviewing: Teresa Torres, *Continuous Discovery Habits*, 2021. Status: cited; not re-read for this kit (23.12.2026).
- Critical incident technique: John C. Flanagan, "The critical incident technique", *Psychological Bulletin*, 1954. Status: cited; not re-read for this kit (23.12.2026).
- Past facts over opinions and promises: Rob Fitzpatrick, *The Mom Test*, 2013. Status: cited; not re-read for this kit (23.12.2026).
- Contextual inquiry: Hugh Beyer and Karen Holtzblatt, *Contextual Design*, 1998. Status: cited; not re-read for this kit (23.12.2026).
- Interview craft: Steve Portigal, *Interviewing Users*, 2013. Status: cited; not re-read for this kit (23.12.2026).
