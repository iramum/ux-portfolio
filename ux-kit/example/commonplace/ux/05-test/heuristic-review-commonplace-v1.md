# Heuristic review: from a note to a plan, and the morning check of plans, 2026-12-23
**Decision this serves:** which fixes go into the next version before any test week; **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 9: no human pass]
File: ux/05-test/heuristic-review-commonplace-v1.md
Task: open Today, keep a line you noticed as a note, plan it for a date, and later see that the plan slipped (from jobs J-01, J-02, J-05 in the jobs map 🔴 [to confirm: task]); User group: writers who publish in several outlets (proto-persona, untested); Stage: refine (not stated; run at refine)
Evaluators: 1 (model), human: 0. No human pass; the order rule could not be kept. Seen: S01 Today, S02 Notes, S03 note card, S04 plan dialog, S05 Calendar month, S06 missed-plan row, S07 Write with AI dialog; states read in code; files read: `index.html` (all 675 lines), `data/latest.json`; strings from `ux/04-design/copy-deck-commonplace-v1.md`. Not seen: the private version with real data [GAP]; the phone layout was read in code only, not on a device [GAP]

## Problems
| ID | Screen | Code (file:line, if built) | What happens | Heuristic | Why it matters for this user | Frequency | Impact | Persistence | Severity | Raised by |
|---|---|---|---|---|---|---|---|---|---|---|
| H-01 | S01, S05 | `index.html:364`, `index.html:374`, `index.html:397` | plans from the data file keep the flag written on 2026-11-25: on 2026-12-23 three past plans read Planned, "due this week" reads 0 and Upcoming says "Nothing planned yet." | Visibility of system status | the case promises a calendar that "does not pretend" (`pdf/case-pdf.html:248`); a writer reading it at breakfast gets the opposite of the promise | [Assumption: reviewer, most: every visitor to the demo after 2026-12-10] | they cannot tell, so they cannot act | every time | 3 proposed | model |
| H-02 | S02 | `index.html:331`, `index.html:657` | "Saved to your notes" shows even when the browser refused to store the note | Recognising and recovering from errors | a note typed at an opening, on a phone in private mode, is gone with a success message on screen | [Assumption: reviewer, few: storage full or blocked] | they lose the note | every time it happens | 3 proposed | model |
| H-03 | S02 | `index.html:639`, `index.html:663` | clicking a filter chip while typing re-renders Notes and clears the composer | User control and freedom | the chips sit just under the composer (`index.html:426`); a writer checking "Seeds" before saving loses the line | [Assumption: reviewer, some] | they retype from memory | every time | 3 proposed | model |
| H-04 | S01 | `index.html:379-381` | "Reads", "Views" and "New followers" show search clicks, search impressions and an apply-click field | Match with the real world | a Medium writer reads "Reads" and "Views" as Medium's own stats and compares them; they will not match (`day.html:360` is exactly that complaint) | [Assumption: reviewer, most] | wrong reading, no error | every time | 2 proposed | model |
| H-05 | S04 | `index.html:621` | Save with an empty title or date does nothing and says nothing | Recognising and recovering from errors | on a phone the date field can be cleared by accident; the dialog seems broken | [Assumption: reviewer, few] | slows them | once | 2 proposed | model |
| H-06 | S07 | `index.html:514` | "Brief copied" shows even when the clipboard write failed | Visibility of system status | the writer switches to their model and pastes nothing, or an old clipboard | [Assumption: reviewer, few] | slows them | every time it fails | 2 proposed | model |
| H-07 | S01, S05 | none | no screen says how old the data is; "Reads, 28 days" sits on a month-old window | Visibility of system status | the writer cannot tell a quiet week from a frozen file | [Assumption: reviewer, most on the demo] | wrong reading | every time | 2 proposed | model |
| H-08 | S04, S07 | `index.html:615-616` | dialogs close on the background or a button; Escape does nothing | User control and freedom; Consistency and standards | keyboard users expect Escape to leave a dialog | [Assumption: reviewer, some] | slows them | every time | 2 proposed | model |
| H-09 | S04 | `index.html:652` | "Plan it" fills the title with the note's first 80 characters, cut mid-word | Recognition rather than recall | the writer has to rewrite the title from memory of the note, which the dialog no longer shows | [Assumption: reviewer, some: long notes] | slows them | every time | 1 proposed | model |
| H-10 | S01, S05 | `index.html:401`, `index.html:442` | the missed state is "Missed" on Today and "Missed the date" in Calendar; planned is a yellow ring on Today and a pale fill in Calendar | Consistency and standards | one state, two names and two looks | [Assumption: reviewer, some] | no effect | every time | 1 proposed | model |

## What works
- S06: one missed plan, one action, "Move it", with the date it missed in words ("Was planned for [date], not published"), so the writer acts without reading the calendar.
- S02: one field and a source picker; nothing else is required before Save, which fits a line typed standing at an opening.
- S03: "Plan it" on every note carries the note into a plan without retyping (apart from H-09).

## Over-design check
| Screen | Element that could go | What the task loses without it |
|---|---|---|
| S01 | the mini month calendar, when the two-week strip and the missed row are on the same screen | a month view at a glance; the full calendar is one tap away |
| S01 | "Taking off" list at the start of a writing day | a reason to feel good before writing; nothing in this task |
| S05 | "Social" layer toggle, while social posts are "Coming next" (`index.html:583`) | nothing in this task |

## Passed to ux-accessibility-review
- S02: the note field and the tags field are labelled by placeholders only; the source select has no label.
- S04, S07: focus does not move into a dialog when it opens, and does not return when it closes.
- S01: legend swatches and the planned ring are yellow `#FFC017` on white; check non-text contrast.
- Side menu: entries marked "later" are `#B3B3B3` on white (`index.html:38`); check text contrast.
- S02: chips and the photo button may be small touch targets on the phone.

## Fixes, ranked
| Rank | Fix | Problem IDs | Cost (proposed, confirmed by owner) | Before next test? |
|---|---|---|---|---|
| 1 | compute "missed" and "due" from today's date for every plan, or show the data's age (DEC-04) | H-01, H-07 | small | yes |
| 2 | show success only after the storage write returns, and an error in place otherwise | H-02, H-06 | small | yes |
| 3 | keep the composer's text across re-renders | H-03 | small | yes |
| 4 | relabel the four numbers by what they count | H-04 | small | yes |
| 5 | say why Save did nothing | H-05 | small | no |
| 6 | Escape closes a dialog | H-08 | small | no |
| 7 | cut the title at a word and show the note under it | H-09 | small | no |
| 8 | one name and one look for missed and planned | H-10 | small | no |

## Limits of this review
1 evaluator (model); human pass: none. An inspection forecasts problems; it cannot show how often users meet them. Questions only users can answer: do writers read "Reads" as Medium reads (H-04)? do they open Notes filters before saving (H-03)? do they trust red, or ignore it (H-01)?
