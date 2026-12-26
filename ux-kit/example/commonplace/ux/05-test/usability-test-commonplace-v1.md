# Usability test: Commonplace v1 demo (Today, Notes, Calendar), round 1
**Decision this serves:** keep, change or drop the morning loop for the next version (DEC-02, DEC-04, DEC-05); **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 5: success lines not signed; nothing after step 5 may run]
File: ux/05-test/usability-test-commonplace-v1.md; Prototype version: commit 6897c99, served from `main` (see `ux/04-design/prototype-commonplace-v1.md`); Goals from: assumption map (`ux/01-frame/assumption-map-commonplace-v1.md`)
Format: remote, moderated, designer-moderator (solo); Length: [set by research lead]; Pilot: [GAP] (needs someone outside the build)
Sample: G1, writers who publish in several outlets: 🔴 [to confirm] five, the owner's number for the test week (`pdf/case-pdf.html:331`); Why: one segment, first round, looking for the problems that stop a task; Limit: finds problems, does not measure rates

Wired paths [Observed: index.html]: Today, Notes (composer, filters, photo), Calendar (month, mini calendar, plan dialog, "Move it"), Write with AI (copies a brief, no model runs). Faked: every number and piece is invented, frozen on 2026-11-25.

## Goals
| ID | A-ID or fallback line | Decision it feeds |
|---|---|---|
| G-01 | A-03: writers lose notes they take away from the desk; here, can a writer keep a note and find it again | DEC-05 (the false save success and the filter that wipes the composer, heuristic H-02 and H-03) |
| G-02 | A-07: the calendar marks every slipped plan; here, does a writer see what slipped and give it a new date | DEC-04 (how a plan becomes "missed") |
| G-03 | A-01 and A-02: one screen as the first stop of a writing morning; here, can a writer tell from Today what to write first | DEC-02 (next items or fixes first) |

A-02 itself (would writers switch their first stop) cannot be answered by a usability session: it needs the interviews in `ux/02-research/research-plan-commonplace-v1.md`. G-03 tests only whether the screen can be read for that purpose.

## Tasks and success lines (signed: not yet)
| Task | Scenario as read aloud | Tests | Starts at | Done alone | Done after help | Not done |
|---|---|---|---|---|---|---|
| T-01 | "You are on your way home from an exhibition and you noticed a detail you want to use in a piece later. Keep it here, so you can find it next week." | G-01 | Today, first load after the state reset | the note is stored and the participant says where they would look for it, with no moderator prompt about the interface | the same, after one or more prompts about the interface | the note is not stored, or the participant gives up |
| T-02 | "A week from now you want that detail again, and you remember only that it came from an exhibition. Find it." | G-01 | Today, with the T-01 note in place | the participant reaches the note with no prompt | the same, after a prompt | the note is not reached, or the participant gives up |
| T-03 | "Last week you meant to publish a piece and it did not happen. Find out what is still waiting, and pick a new day for it." | G-02 | Today | the participant names a waiting piece and sets a new date, with no prompt | the same, after a prompt | no date is set, or the participant gives up |
| T-04 | "It is a writing morning and you have an hour. Decide what you will write first, and tell me why." | G-03 | Today | the participant names one piece and the reason comes from what the screen shows | the same, after a prompt | no piece is named |

Validity notes: every piece, note and plan here belongs to an invented writer, so T-01 to T-04 test whether the screens can be used, not whether a writer would use them on their own work. T-04 asks for a choice among invented pieces; treat its reasons as `[Said]` about the screen, never as a preference. T-03 has a known defect: the demo data is frozen, so plans after 2026-11-25 never turn "missed" (`index.html:361-365`, trace C-10); the session shows whether people see what the screen does show. Tries or time limits in any line: [set by research lead].

## Script, grid and setup
Opening variant: B, designer-moderator. Read word for word in every session.

**Opening.** "Hi, thanks for making time. I'm [moderator's first name], and nobody else is listening in.
We're trying out an early version of Commonplace, a workspace for writers. We are testing the design, not you. If something is hard, that tells us what to fix, so there is no way to get this wrong.
I worked on this design, and I want to see where it fails. Anything that is hard or confusing is exactly what I need to hear, so please don't spare it.
As you go, please say out loud what you're looking at, what you expect and what you're deciding. It feels odd at first; that's normal.
Some parts may not work yet. If you hit one, I'll tell you.
You agreed to [recording as written in the consent form: none planned, `ux/02-research/research-plan-commonplace-v1.md`]. Is it still fine for me to take notes now?"
Wait for a clear yes.

**Warm-up.** "Before we start: how do you usually start a writing day today?" "When did you last do that? What happened?" Listen; do not argue or correct.

**Each task.** Read the scenario from the table exactly. "Please start whenever you're ready, and tell me when you think you're done." Do not point at the screen.

**When they struggle, wait.** Count to ten. Then, only if they go quiet: 1. "What are you thinking right now?" 2. "What are you looking for?" 3. "What would you expect to happen?" Help only under this rule: [set by moderator]. Any help about the interface marks the task "with help".

**Prompts never used.** "Can you find the Save note button?"; "Was that easy?"; "Most people do it this way."; "Are you sure?"; "Would you use this?"; explaining or defending the design; "good" after a correct step.

**After each task.** "How did that go for you?" "Was anything different from what you expected?"

**Close.** "That's everything I wanted to try. Is there anything you expected to see that wasn't there?" "Anything you'd like to ask me?" "Thank you. [thank-you as written in the research plan: set by budget owner, does not depend on answers]."

| Task | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|
| T-01 | | | | | |
| T-02 | | | | | |
| T-03 | | | | | |
| T-04 | | | | | |

Observer rules: no observer planned; the moderator writes time-stamped notes (time, task, what happened, quote).

Remote setup checklist:
- [ ] Call tool, link sent, tested with the demo link the day before
- [ ] Participant can share screen; instructions sent in plain words
- [ ] Demo opens on the device class in the plan: 🔴 [to confirm] desktop or phone
- [ ] No recording planned; notes stored where the consent form says
- [ ] Backup channel agreed in advance
- [ ] State reset before each participant: the demo keeps notes, plans, photos and bio edits in the browser's local storage (`index.html:331`), so the participant clears site data for the demo address, or opens it in a fresh private window, before T-01; the moderator checks that Notes shows only the invented notes
- [ ] No observers

Pilot checklist: run with someone outside the build, on the real setup; every task can be finished on the wired paths; a second run after the state reset starts like the first; wording understood without explanation; fits the length; changes written into v2 of this file and dated; pilot notes kept apart. Pilot: not run.

## Findings, round 1: not run (0 of 0)
Not counted: `P0 (designer)`, the owner's own use, the origin of the product (`case.html:111-113`); the inspection results in `ux/05-test/heuristic-review-commonplace-v1.md` and `ux/05-test/accessibility-review-commonplace-v1.md`, which stay in those files.

No issues, no verdicts, no rainbow sheet: nothing was observed. Route back to plan mode: sign the lines (step 5), set length, sample and help rule, approve the consent kit with an adviser, recruit G1, pilot.

| Goal | Bar | Result | Verdict | Recommendation | Decider |
|---|---|---|---|---|---|
| G-01 | not signed | 0 of 0 | Not run | [GAP] | owner (solo) |
| G-02 | not signed | 0 of 0 | Not run | [GAP] | owner (solo) |
| G-03 | not signed | 0 of 0 | Not run | [GAP] | owner (solo) |

Second rater: none named; any rating from a later round stays "proposed, one rater" until a person outside the build rates alone. Clips: none (no recording planned).
