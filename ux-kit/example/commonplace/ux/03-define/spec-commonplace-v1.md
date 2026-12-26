# Spec: plans in the calendar (make, show, miss, move), version 1
**Decision this serves:** approve this spec as the record of how plans behave in v1, and as the base for the next version's fix (S-21 in the scope); **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft, untested
File: ux/03-define/spec-commonplace-v1.md
Mode: built behaviour; Readers: owner (designer, builder); Read-time limit: [set by decider]; Estimated: 9 minutes
Sources: scope as built (`ux/03-define/opportunity-and-scope-commonplace-v1.md`, S-03, S-21, S-23); design: coded views (`index.html:vCalendar`, `index.html:calStrip`, `index.html:vToday`, `index.html:planDialog`); copy deck: missing on this first pass, every copy slot reads `placeholder, owner owner (solo)`; design system: `system.html` (no type or spacing tokens were checked for this spec); metrics: `[GAP: metrics not locked]`

## Problem
A writer who plans pieces for dates needs to learn when a planned piece did not go out, without keeping the status up to date by hand. Evidence: 0 of 0 sessions; the owner's account only, `case.html:175` ("many statuses were stale, because a person had to update them"), `[Assumption]` held by P0.

## Context
- Two sources of plans: plans in the data file (`data/latest.json` calendar, kind `plan`, with an `overdue` flag set when the file was made), and plans the writer adds in the browser (`localStorage` key `cp_plan`, `index.html:359`). [Observed: index.html:361-365]
- The demo data was made on 2026-11-25 and is not refreshed (`index.html:659`).

## Goals and non-goals
| Goal | Non-goal (not in this release) | Metric link |
|---|---|---|
| a plan whose date has passed without a piece shows as missed, with one action to move it | publishing from the calendar | [GAP: metrics not locked] |
| a writer can add a plan with a title and a date | plans shared with an editor | [GAP: metrics not locked] |

## Requirements
| ID | One behaviour | Check a tester runs | Source | Priority (from scope / as built) |
|---|---|---|---|---|
| R-01 | A plan added in the browser shows as missed when its date is before today | add a plan dated yesterday; reload; it shows red with "↻" | [Observed: index.html:362] | as built |
| R-02 | A plan from the data file shows as missed only if its stored flag says so | on 2026-12-23 the data plans of 2026-11-28, 2026-12-03 and 2026-12-10 show as Planned, the one of 2026-11-23 as missed | [Observed: index.html:364, data/latest.json] | as built (this is the defect S-21) |
| R-03 | A missed plan offers "Move it" | on a missed plan, "Move it" opens the plan dialog with its title | [Observed: index.html:443, index.html:440] | as built |
| R-04 | Moving a data plan hides the original and shows the new date | move the 2026-11-23 plan to tomorrow; the old chip disappears | [Observed: index.html:363-364] | as built |
| R-05 | "Due this week" counts plans dated from today to seven days ahead that are not missed | on the demo data from 2026-12-11 on, it reads 0 | [Observed: index.html:374] | as built |
| R-06 | "Upcoming" lists the next three plans or social posts dated today or later | on the demo data, it reads "Nothing planned yet." unless a plan was added | [Observed: index.html:397, index.html:402] | as built |
| R-07 | Saving a plan with an empty title or date does nothing and shows nothing | clear the title, press Save: the dialog stays, no message | [Observed: index.html:621] | as built |
| R-08 | After Save, the message "Planned for [date]" shows | save a plan; the toast shows | [Observed: index.html:622] | as built |
| R-09 | The plan is written to the browser's storage; if the write fails, nothing tells the writer | block storage (private mode with storage full); save; the toast still shows | [Observed: index.html:331] | as built (defect S-23) |

## Stories
### ST-01 (traces to R-01, R-02, R-03) As a writer who plans pieces for dates, I want a plan that missed its date to show as missed, so that I can move it before it is forgotten.
Scenario missed browser plan: Given a plan I added for yesterday When I open Today Then it shows red with "Move it"
Scenario missed data plan, error: Given a plan from the data file dated before today with its stored flag false When I open Today Then it shows as Planned, not missed, and "Move it" is not offered (as built; this is the failure the next version fixes)
### ST-02 (traces to R-07, R-08, R-09) As a writer, I want to add a plan with a title and a date, so that the calendar holds what I mean to publish.
Scenario add: Given the plan dialog When I press Save with a title and a date Then the dialog closes and "Planned for [date]" shows
Scenario add, error: Given the plan dialog with an empty title When I press Save Then nothing happens and no message says why (as built; missing error state)
| Story | INVEST flag | Fix |
|---|---|---|
| ST-01 | T: the data-plan case has no observable "missed" Then | next version: compute from today's date for every plan |
| ST-02 | none | |

## States per screen (list in references/spec-checks.md)
| Screen | Empty | First use | Loading | Timeout | Partial | Error | Success | Offline | Long content |
|---|---|---|---|---|---|---|---|---|---|
| Today: calendar card | built (`index.html:402` "Nothing planned yet.") | missing | missing | missing | missing | missing | not needed: no action | not needed: reads a local file and local storage | built: titles in a `title` attribute (`index.html:396`) |
| Calendar | built (`index.html:459` "Nothing this month.") | missing | missing | missing | missing | missing | not needed | not needed | built: "+n" after four chips (`index.html:441`) |
| Plan dialog | not needed | not needed | not needed | not needed | not needed | missing: empty input gives no message; a failed write still shows success | built (`index.html:622`), but shows even when the write failed, so it counts under Error | not needed | missing |
Not needed for every screen: no permission (single user, no accounts).

## Handoff: what is final
Not run: no build owner other than the owner, and no next-version screens exist. Status `draft, untested`.

## Ready check
Not run (handoff mode not used).

## Open questions and likely disagreements
| ID | Question or disagreement (reading A / reading B) | Owner (role) | Needed by | Blocks |
|---|---|---|---|---|
| OQ-01 | Should a data plan's "missed" come from the stored flag (the job knows if a piece went out) or from today's date (the screen knows the day)? A: the flag, because only the job sees the outlet; B: the date, because a stale flag lies | owner | [GAP] | R-02 fix |
| OQ-02 | Is "missed" a plan dated before today, or before today with no piece published that day? | owner | [GAP] | R-01 |
| OQ-03 | What should Save say when the title is empty? | owner, through ux-copy-deck | [GAP] | R-07 |
Likely disagreements: OQ-01 (design and the data job read "missed" differently); "this week" (calendar week or the next seven days, `index.html:373`); whether moving a plan should keep its history.

## Completeness test
1. Problem has no solution words: yes.
2. Each goal has a non-goal: 2 of 2.
3. Each goal links to a metric: 0 of 2 (metrics not locked).
4. Each requirement has one behaviour, a check and a source: 9 of 9.
5. Each story has a real role and an error scenario: 2 of 2 (role from the proto-persona, untested).
6. Each When holds one event: 6 of 6.
7. Each screen has a full states row: 3 of 3.
8. Open questions with an owner role and a due date: 3 of 3 owners, 0 of 3 dates.
9. Read time within the limit: estimated 9 minutes against [set by decider].
10. No item was published or shared: confirmed.

## Developer questions and change log
| Date | Asked by (role) | Question or change | Answer | Version |
|---|---|---|---|---|
| 2026-12-23 | owner | first version, built behaviour of commit 6897c99 | | v1 |
