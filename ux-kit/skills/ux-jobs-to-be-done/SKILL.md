---
name: ux-jobs-to-be-done
description: Maps the jobs people hire a product or a workaround for (job statements as verb, object and context; the circumstance; functional, social and emotional sides; the four forces; today's alternatives), each line tied to a note or marked as a hypothesis. Built on jobs to be done and the forces of progress. Use when the user says "jobs to be done", "JTBD", "what job is this for", "why would they switch", "what do people use instead", "run ux-jobs-to-be-done", or a request arrives and nobody knows what people were trying to get done. Not for ranking the team's beliefs (use ux-assumption-map) or for describing people by age, plan or role (this map describes situations).
---

# Jobs to be done

Writes down the progress people are trying to make, in which situation, and what pushes them toward or holds them back from a new way.
**Rule above all:** a job is written without the product in it, and every force cites a note from a real person or is marked as a hypothesis.

## When to use
- A request names a feature ("bulk edit", "reminders") and the team has three theories about why.
- Interviews are done and the team still describes features, not progress.
- It answers: what are people trying to get done, when, and what keeps them on today's way?

## When not to use
- No real sessions or notes exist yet: the skill still runs, as a hypothesis draft (see Inputs), and hands its open forces to ux-research-plan. It does not count as research.
- You need the team's beliefs ranked: ux-assumption-map.
- You need the problem and decision agreed: ux-problem-frame.

## Before you start
Open in full, to the last line: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`), the highest version of `ux/01-frame/problem-frame-*.md` if it exists, the highest version of `ux/01-frame/jobs-to-be-done-*.md` (keep its IDs), and every note, transcript and export in `ux/evidence/` the user names.

## Inputs
- Session notes or transcripts with participant codes (P1, P2), anonymised. Names and contact details are removed first.
- Non-session sources by real people (public posts, reviews, support themes, the maker's own account), each with a source and date. They are listed apart from sessions on the Base line.
- The request or the frame this serves, and what people use today, if known.
- Only a request and no notes: the skill runs as a hypothesis draft, marks every job, side and force `[Hypothesis]` with "to confirm in sessions", and sets Status to `draft`.
- **Solo:** the maker's own account is `P0 (designer)`: one voice, flagged for maker bias (they built the product and want it to be needed), never counted in N.

**Stop rule:** stops only when there is neither a request nor a frame nor any note; then it writes `ux/01-frame/jobs-to-be-done-[slug]-v1.md` with the decision block, "Base: 0 of 0 sessions" and the one question "Which request or situation should the jobs explain?".

## Method
Jobs to be done (Christensen, Hall, Dillon and Duncan, 2016): what someone is going through at the moment of choosing predicts what they pick far better than their age, income or job title, so the unit of analysis is the situation and the progress sought in it. The job statement as verb, object and context (Ulwick, 2016). The four forces of progress (Moesta and Spiek, Re-Wired Group; Moesta, 2020). Prevents: a "job" that is a feature renamed ("the job is to bulk edit"), which teaches the team nothing it did not already assume.

## Workflow
1. ⛔ Stop rule check: a request, a frame or a note exists. If not, write the stub and ask. Then read every source in full and write the Base line: sessions (how many, with whom, when), non-session sources (each with type and a bias flag: maker, vendor, single voice), synthetic material. Material from a model playing a user is `[SYNTHETIC]` and demo content is `[Invented]`: either may suggest a candidate job, tagged `[Hypothesis]`, and never supports one.
2. Draft job statements as verb + object + context: "move a dentist appointment without phoning during work hours", not "use the rebook button". A statement with "and" is two jobs; split it. Number them J-01, J-02.
3. Product-gone test: picture a world where the product never existed. If the person would still need this done, it is a job. If not, it is a feature in disguise: ask "what were they trying to achieve with that?" and rewrite one level up.
4. Circumstance for each job: when it happens, where, and what just happened (the trigger). Each with a participant code. Where the notes are silent, write "notes are silent" and add a `[GAP]` question.
5. Three sides per job. Functional: the task itself. Social: how they want to be seen, or who else is affected. Emotional: how they want to feel or what they want to avoid. Fill a side only with a note behind it; otherwise leave it blank with a question. Write how many sessions support each side as `[n] of [N]`; with no sessions write `0 of 0` and the side reads `[Hypothesis]`.
6. Four forces per job, each citing a note and its tag (`[Said]` or `[Observed]`): push (what is wrong with today), pull (what draws them to a new way), habit (what keeps today's way comfortable), anxiety (what worries them about the new). No note: "to confirm" plus the question. Habit and anxiety get the same space as push and pull.
7. Alternatives per job: what people do today, including doing nothing, a workaround (paper, a spreadsheet, a colleague, a phone call), paying someone, and asking a general AI assistant. For each, what makes it acceptable today and where it lets them down.
8. Where what someone said differs from what was observed, keep both in the row. The difference is a finding.
9. ⛔ Show the map. If every force of a job reads "to confirm", that job cannot be chosen yet: Status becomes `draft up to ⛔ step 9: forces to confirm in sessions`, and the open forces go to ux-research-plan. Otherwise the decider picks which job or jobs the team designs for, and which it does not serve. Save as the next version, `ux/01-frame/jobs-to-be-done-[slug]-v[n].md`.

## Output
```markdown
**Decision this serves:** [which job to design for]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/01-frame/jobs-to-be-done-[slug]-v[n].md; written [date]

# Jobs map: [project]
Base: [N] sessions ([P-codes], [dates]) / 0 of 0
Non-session sources: [type, source, date, bias flag: maker / vendor / single voice] / none
Synthetic or invented material: [none / listed, not counted]

## Jobs
| ID | Job: verb, object, context | When it happens and what sets it off | Task side | How they want to be seen | How they want to feel | Tag | Sources |
|---|---|---|---|---|---|---|---|
| J-01 | [job] | [when, where, trigger] (P2, P5) | [side] [n of N] | [side / blank + question] | [side / blank + question] | [Said] / [Observed] / [Hypothesis] | [P-codes / source] |

## Forces
| Job | Push | Pull | Habit | Anxiety |
|---|---|---|---|---|
| J-01 | [note, P-code, tag] | [note, P-code, tag] | [note / to confirm: question] | [note / to confirm: question] |

## Alternatives
| Job | Used today | What makes it acceptable | Where it fails them | Sources |
|---|---|---|---|---|
| J-01 | Doing nothing | [reason] | [failure] | [P-codes] |
| J-01 | General AI assistant | [reason] | [failure] | [P-codes / notes are silent] |

## Said and observed differ
- [J-ID]: said [quote, P-code]; observed [behaviour, P-code, source]

## Chosen
Design for: [J-IDs]; Not served now: [J-IDs and what those people lose]; chosen by [role] on [date]
Not choosable yet: [J-IDs whose forces are all to confirm]
```

## Evidence
- Tags: `[Said]` and `[Observed]` for notes, `[Hypothesis]` for jobs with no note, `[GAP]` for missing circumstance or force, `[SYNTHETIC]` for model-made material, `[Invented]` for demo content.
- Counts show their base: "4 of 9 receptionists". Three notes from one person are one source. A base of zero reads `0 of 0`.
- Single voices, including `P0 (designer)`, are listed as single; counter-examples stay in the row they contradict.

## Done when
- Each job statement is free of product, brand and feature words, and passed the product-gone test.
- Each job states when it happens, or says the notes are silent and asks.
- Every force cites a note or says "to confirm" with a question.
- Doing nothing and a general AI assistant appear among the alternatives.
- The decider chose which jobs to serve and which not, or the status says which jobs wait for sessions.

## Never
- Never invent a quote, a feeling or a trigger. A blank side beats a guessed one 🔴.
- Never write a job for a named individual or build a persona here.
- Never count a model answering as a user, or the maker's own view, as a session.
- Never let pull win by default: a force nobody mapped still decides.
- Never merge two jobs because they share a screen.

## Next
**Next on the route:** ux-assumption-map, for the beliefs about the chosen job that have no evidence. Optional, forward: ux-research-plan takes the forces and circumstances still "to confirm".

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Jobs to be done | Clayton Christensen, Taddy Hall, Karen Dillon, David Duncan, 2016 | *Competing Against Luck*; and the HBR article "Know Your Customers' Jobs to Be Done" (September 2016) | cited; not re-read for this kit (23.12.2026) |
| Job statement (verb, object, context) | Anthony Ulwick, 2016 | *Jobs to Be Done: Theory to Practice* | cited; not re-read for this kit (23.12.2026) |
| Four forces of progress | Bob Moesta and Chris Spiek, Re-Wired Group, 2020 | Bob Moesta, *Demand-Side Sales 101* | cited; not re-read for this kit (23.12.2026) |
| Job stories | Alan Klement, 2016 | *When Coffee and Kale Compete* | cited; not re-read for this kit (23.12.2026) |
