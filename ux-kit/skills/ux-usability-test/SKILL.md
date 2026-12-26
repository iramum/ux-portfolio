---
name: ux-usability-test
description: Plans a moderated usability round for one prototype or build and, after the sessions, reads them, in one file. Plan mode writes goals tied to open questions, scenario tasks with no path hints, a three-part success line per task signed before the first session, a moderator script, an observer grid, setup and a pilot; findings mode counts each task as n of N against those signed lines, keeps what people did apart from what they said, builds a rainbow sheet, rates issues with a second rater and gives a verdict per goal. Use when the user says "plan a usability test", "write tasks for the test", "moderator script", "how many people do we need", "write up the usability test", "what did the sessions show", "make a rainbow sheet", "run ux-usability-test", or a prototype is ready and nobody agreed what success looks like. Not for expert inspection without users (use ux-heuristic-review) or interviews about needs (use ux-interview-guide).
---

# Usability test

Turns open design questions into a test two moderators would run the same way, then reads the sessions against the bar written down before anyone was watched.
**Rule above all:** each task's success line is signed and dated before the first real session; with no signed line, a task gets counts and no verdict.

## When to use
- **Plan mode:** a prototype or build exists, the team argues whether people can use it, and nobody has written what counts as "works".
- **Findings mode:** a round of moderated sessions is done and grids, notes or recordings are waiting; or the team is about to decide on "it went well".
- It answers: what are we trying to learn, from which tasks, and which tasks met the bar?

## When not to use
- No prototype yet and the team wants to hear about needs: ux-interview-guide.
- Inspection by an expert, with no participants: ux-heuristic-review or ux-accessibility-review. Their problems never enter this file's issues.
- Which version converts more on live traffic: a controlled experiment, outside this kit; metrics plan in ux-success-metrics.
- Finding and consenting participants: the recruitment part of ux-research-plan.

## Before you start
Open in full: `ux/context.md`; the highest `ux/04-design/prototype-*.md` (question, test card, wired paths, real versus faked); goals in the highest `ux/01-frame/assumption-map-*.md`, or else proposed lines in `ux/decisions.md`, or else the open questions of the highest `ux/01-frame/problem-frame-*.md`, tagged with which one was used; recruitment and consent terms in the highest `ux/02-research/research-plan-*.md`; the highest `ux/05-test/heuristic-review-*.md` for the flow; and the highest `ux/05-test/usability-test-*.md` so a repeat round stays comparable. Missing `context.md`: offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- The prototype or build, its link, the version, and which paths are wired.
- The questions it must answer (A-IDs or the fallback above). Who takes part and how many per segment, length and help rule: `[set by research lead]`.
- Findings mode: per session a participant code (P1), segment, prototype version, filled grid, time-stamped notes, recording link if consent allows; which sessions were pilot, colleagues or synthetic. A session with no grid is read from notes and marked `[from notes only]`.
- **Solo:** in `Mode: solo` the designer is usually the moderator. The script uses the designer-moderator opening (reference §1), the owner signs the lines as `self-approved`, and the second rater is any person outside the build; with none, ratings stay "proposed, one rater". The designer's own use is `P0 (designer)` and never a session.
**Stop rule:** stops only when there is no prototype or build to test; then it writes the file with the decision block, "Nothing to test yet", and a pointer to ux-prototype.

## Method
Moderated testing with thinking aloud (Lewis, 1982; verbal reports, Ericsson and Simon, 1980 and 1993) and the planning and analysis structure of Rubin and Chisnell's handbook (2008). Small rounds from Nielsen and Landauer's problem-discovery model (1993); Faulkner (2003) showed how widely small samples vary, so the plan says what its sample can and cannot show. Rainbow spreadsheet (Sharon, 2013), severity from frequency, impact and persistence (Nielsen, 1994), and a second rater because analysts given the same sessions list different problems (Hertzum and Jacobsen, 2001). Prevents tasks that lead people to the answer, and a bar quietly moved after the sessions.

## Workflow
1. ⛔ Stop rule check: a prototype or build, its version and wired paths. Missing: write the stub and stop.

**Plan mode**
2. Goals G-01, G-02: each names its A-ID or fallback line and the decision it feeds. A goal no task tests is deleted.
3. Tasks T-01, T-02: short scenarios with a reason and a goal, no button, screen or interface words. Each lists the goal it tests and where it starts. Tasks that need "your own" material on invented data get a validity note.
4. Success line per task in three parts: done alone; done after help; not done. Help is any moderator prompt about the interface. Propose wording only; where a line needs a count (tries, time), write the count as `[set by research lead]`.
5. ⛔ The research lead signs and dates the lines before the pilot. Unsigned: Status `draft up to ⛔ step 5: success lines`.
6. Sample per segment `[set by research lead]` with one line of reasoning. Small rounds find problems; they do not measure rates.
7. Open `references/moderator-script.md` in full. Copy the script with the right opening (independent moderator or designer-moderator), fill the tasks, fix the help rule. It is read word for word every session.
8. Observer grid (tasks by participants) and setup checklist from the reference, including the reset of prototype state (local storage, cookies, test accounts, seeded data) between participants.
9. Pilot with someone outside the team; fix wording and timing in a new version. The pilot never counts.

**Findings mode**
10. Counted sessions = 0: write "Round [n]: not run, 0 of 0 sessions", list what was excluded and why, and route back to plan mode. No issues, no verdicts.
11. Separate data: pilot, colleagues, synthetic runs, `P0 (designer)` self-use and inspection results go under "Not counted". Prototype versions are never pooled.
12. Per task per segment: completed, with help, not completed as n of N against the signed line; counts, never percentages. What people did `[Observed]` with time stamps; what they said `[Said]`; where they differ, the action wins and both stay.
13. Open `references/severity-and-rainbow.md` in full. Fill the rainbow sheet, group rows into issues U-01, fill frequency, impact and persistence, propose a severity. A second rater scores alone; splits of more than one level are both kept.
14. What worked, with the same evidence. Verdict per goal from the reference's verdict words; no signed line means "no bar", counts only.
15. ⛔ Recommendation per goal (persevere, pivot, park) with one line why; the decider by role chooses. Show the draft to the research lead before anyone outside the team sees it; add a `proposed` line to `ux/decisions.md` for each choice. Clips only where consent covers sharing.

## Output
```markdown
# Usability test: [prototype], round [n]
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/05-test/usability-test-[slug]-v[n].md; Prototype version: [v]; Goals from: [assumption map / decisions / problem frame]
Format: [remote / in person], moderated; Length: [set by research lead]; Pilot: [date, role]
Sample: [segment]: [set by research lead]; Why: [one line]; Limit: finds problems, does not measure rates

## Goals
| ID | A-ID or fallback line | Decision it feeds |
|---|---|---|

## Tasks and success lines (signed [date] by [role])
| Task | Scenario as read aloud | Tests | Starts at | Done alone | Done after help | Not done |
|---|---|---|---|---|---|---|

## Script, grid and setup
[script from references/moderator-script.md, opening variant: independent / designer-moderator]

| Task | P1 | P2 |
|---|---|---|

## Findings, round [n]: [N] counted sessions / not run (0 of 0)
Not counted: [pilot / colleagues / synthetic / P0 (designer) / inspection results, with IDs or files]

| Task | Segment | Done alone | Done after help | Not done | Bar (signed) | Met? |
|---|---|---|---|---|---|---|

| ID | Where | What happened | n of N | Frequency | Impact | Persistence | Severity (proposed) | Second rater | Evidence |
|---|---|---|---|---|---|---|---|---|---|

What worked: [task or moment; n of N; evidence]

| Goal | Bar | Result | Verdict | Recommendation | Decider |
|---|---|---|---|---|---|

Clips: [link, start to end, issue ID, consent scope]. Rainbow sheet: [table or link]
```

## Evidence
- Every count is n of N with the session codes behind it. Every issue has at least one `[Observed]` row; an issue only said is `[Said]` and lower confidence.
- Success lines carry their signing date; anything changed later is a new version. Severity is "proposed" until the decider agrees.
- Proposed sample or length numbers stay `🔴 [to confirm]` until the lead sets them.

## Done when
- Every goal has a task, every task has three signed lines, and no task names a control or a path.
- Script with its opening variant, grid, setup with the state reset, and a pilot date are present.
- Findings show counts per task per segment and met, not met or no bar; or the round reads "not run, 0 of 0" with its exclusions.
- Each issue has evidence, three factors, a proposed severity and a second rating or "one rater"; each goal has a verdict and a named decider.

## Never
- Never invent a participant number, quote, count, clip time or reason someone struggled; missing stays `🔴 [GAP]`.
- Never write a task that names the control to use, or a script line that is untrue for the person reading it.
- Never move a success line after sessions start, turn small counts into percentages, or pool prototype versions.
- Never count pilot, colleagues, synthetic sessions, the designer's own use or inspection findings as sessions.
- Never share a clip beyond what consent allows, and never rate a participant.

## Next
**Next on the route:** ux-impact-readout, to present the verdicts. Plan mode of this skill again for the next round on a changed prototype; a direction specified for build reaches the spec through the router.

## Sources
| Method | Originator, year | Primary publication | Status |
|---|---|---|---|
| Thinking aloud | Clayton Lewis, 1982 | "Using the 'thinking-aloud' method in cognitive interface design", IBM Research Report RC 9265 | cited; not re-read for this kit (23.12.2026) |
| Verbal reports | K. Anders Ericsson and Herbert A. Simon, 1980; 1993 | "Verbal reports as data", *Psychological Review*; *Protocol Analysis: Verbal Reports as Data*, rev. ed. | cited; not re-read for this kit (23.12.2026) |
| Test planning and analysis | Jeffrey Rubin and Dana Chisnell, 2008 | *Handbook of Usability Testing: How to Plan, Design, and Conduct Effective Tests*, 2nd ed. | cited; not re-read for this kit (23.12.2026) |
| Problem discovery model | Jakob Nielsen and Thomas K. Landauer, 1993 | "A mathematical model of the finding of usability problems", INTERCHI '93 | cited; not re-read for this kit (23.12.2026) |
| Sample spread | Laura Faulkner, 2003 | "Beyond the five-user assumption: Benefits of increased sample sizes in usability testing", *Behavior Research Methods, Instruments, & Computers* | cited; not re-read for this kit (23.12.2026) |
| Rainbow spreadsheet | Tomer Sharon, 2013 | "The Rainbow Spreadsheet: A Collaborative Lean UX Research Tool", *Smashing Magazine* | cited; not re-read for this kit (23.12.2026) |
| Severity ratings | Jakob Nielsen, 1994 | "Heuristic evaluation", in *Usability Inspection Methods* (Nielsen and Mack, eds.) | cited; not re-read for this kit (23.12.2026) |
| Evaluator effect | Morten Hertzum and Niels Ebbe Jacobsen, 2001 | "The evaluator effect: A chilling fact about usability evaluation methods", *International Journal of Human-Computer Interaction* | cited; not re-read for this kit (23.12.2026) |
