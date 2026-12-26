# Success metrics: the Commonplace test week (five writers, one week, the morning only)
**Decision this serves:** what counts as "worked" for the test week the case proposes (`pdf/case-pdf.html:331`); **Decider:** owner (solo); **Needed by:** before the test week opens, date [GAP]
**Status:** draft up to ⛔ [step 8: lock by the owner before the test window]
File: ux/03-define/success-metrics-commonplace-v1.md; Users: writers in group G1 who take part in the test week, with consent; Spec: `ux/03-define/spec-commonplace-v1.md` (plans only) and the test plan line `pdf/case-pdf.html:331`
Locked on: not locked

Plan source, the owner's own words: "What I would test: Five writers, one week each, the morning only. Time from opening the app to the first written line. How many notes become pieces in a month. Which bio lengths get copied most" (`pdf/case-pdf.html:331`). "Five writers" is the owner's number, kept as written; with five people every result is read as counts, never as rates.

## Dimensions
| Dimension | Kept or dropped | Reason |
|---|---|---|
| Task success | kept | the frame's outcome is the first written line; the owner's first test measure |
| Engagement | kept | notes becoming pieces is the loop the product is built around (`pdf/case-pdf.html:162`) |
| Adoption | dropped | five recruited writers adopt by design; no signal could show it |
| Retention | dropped | one week is shorter than any return cycle of a piece; "in a month" in the owner's line does not fit a one-week window, see M-02 |
| Happiness | dropped | outside the purpose; feelings would need a survey with a stated base |

## Goals, signals, metrics
| ID | Dimension | Goal | Success signal | Failure signal | Metric (numerator / denominator / period / segment) | Baseline (value, source, period, n) | Target | Minimum group |
|---|---|---|---|---|---|---|---|---|
| M-01 | Task success | "get from opening the app to the first written line" | a writer writes a first line on the morning they open the product [Hypothesis] | they open the product, then open other places and write nothing that morning | per writer and morning: minutes from first open to the first line written, as a count of mornings with a first line out of mornings opened; median minutes, per writer | [baseline needed]: no data on the writers' mornings before the test | [set by owner] | counts only, five people |
| M-02 | Engagement | "notes become pieces" | a note taken during the week is used in a brief or a plan in the same week | notes are taken and never opened again | notes linked to a brief or a plan / notes taken, per writer, over the test week | [baseline needed] | [set by owner] | counts only |
| M-03 | Task success | the right bio in one click (J-07) | a bio is copied when an editor asks | the writer types a bio by hand | bio copies, by bio length, per writer, over the week | [baseline needed] | [set by owner] | counts only |

M-02 changes the owner's period ("in a month") to the test week, because the window is one week; the owner confirms or extends the window at the lock.

## Guardrails and counter-metrics
| ID | Metric that must not worsen | Protects against | Owner | Threshold |
|---|---|---|---|---|
| G-01 | mornings where the writer reports something missed that the product said was fine (a slipped plan, a stale number), as a count | M-01 rising because the screen hides what needs them | owner | [set by owner] |
| G-02 | notes per writer per day, as a count | M-02 rising because writers take fewer notes | owner | [set by owner] |

## Tracking events
| Event | Fires when | Properties | Read by | Tracked today | Ask drafted for (role) |
|---|---|---|---|---|---|
| `morning_app_opened` | first open of the day | platform | M-01 | no | owner (builder): add a local event log the participant can export |
| `morning_first_line_written` | the writer says they wrote a first line (a button, or a diary entry) | minutes_since_open | M-01 | no | owner |
| `notes_note_saved` | a note is saved and the write succeeded | source | M-02, G-02 | no (and the save can fail silently, `index.html:331`) | owner |
| `notes_note_linked` | a note becomes a brief or a plan | to: brief / plan | M-02 | no | owner |
| `about_bio_copied` | a bio is copied and the clipboard write succeeded | bio_id | M-03 | no | owner |
| `notes_save_failed` | the storage write fails | none | failure signal | no | owner |
Privacy and consent for a local log: check with a qualified adviser.

## Found later (never part of the success claim)
| Metric | Added on | Why |
|---|---|---|
| none | | |

## Check 1: the four Today numbers, label against field, demo data as of 2026-11-25
Question confirmed by: owner (pending); Data: computation only (`data/latest.json`, `"demo": true`); Threshold: not applicable; Minimum group: not applicable
| Check | pass / fail / not checked | How checked |
|---|---|---|
| Label matches field: "Reads, 28 days" | fail | `index.html:379` shows `totals.clicks` (3,114), the search-click field, not reads |
| Label matches field: "Views" | fail | `index.html:380` shows `totals.impr` (12,980), search impressions |
| Label matches field: "New followers" | fail | `index.html:381` shows `totals.apply_clicks` (117), a field named for apply clicks |
| Label matches field: "Pieces live" | pass | `index.html:382` shows `totals.live` (22); 22 pieces in `articles` |
| Label matches field: Darlings "Read ratio" | fail | `index.html:534` shows `gsc.ctr`, search clicks over impressions (420 / 1,876 = 22.4 for the first piece), not Medium's read ratio |
| Formula on screen gives the number on screen: Darlings "Avg read" | pass | `index.html:536`: 25,536 s / 168 sessions / 60 = 2.5 min for the first piece |
| Definition change | not checked | no earlier plan exists |
| Window and time zone | fail | the label says "28 days"; the data's last search day is 2026-11-23 and the file was made on 2026-11-25; on 2026-12-23 the window is a month old and the screen does not say so |
| Duplicate events | not checked | no events in v1 |

| Filter (cleaning log) | Rows before | Rows after |
|---|---|---|
| none | | |

| Metric | Value (n) | Comparison (n) | Change | Above threshold? |
|---|---|---|---|---|
| "Reads, 28 days" | 3,114 | 2,489 | +625 | not applicable: computation only |

Verdict: not reliable yet (as a display): four of the six display checks fail, and the window is not shown. Nothing here is said about users.
Leading [Hypothesis]: none offered; computation only. Changes in the window: inside: none; outside: none. Unknowns: what the private version's fields mean; whether the labels were chosen for the demo only. Metric set changes: none
Confirmed by data owner: pending (owner)
