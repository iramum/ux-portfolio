# Data checks for ux-success-metrics

Open in full at step 10 (check mode). This is the one list of checks; SKILL.md points here and repeats none of it. Each check gets `pass`, `fail` or `not checked`, and one line on how it was checked. `not checked` is allowed; it lowers what you can say.

| Check | What to look at | A fail usually looks like |
|---|---|---|
| Label matches field | The label shown on screen or in the report against the field or query behind it | "Reads" on the dashboard shows search clicks; "followers" shows link clicks |
| Definition change | Metric definition this period vs last, read from the plan in this skill's own file | "Active user" now counts app opens, before it counted sessions over a set length |
| Tracking change | Tag manager, SDK release notes, analytics change log | An event renamed or fired twice after a release |
| Duplicate events | Two events that mean the same action | Both `checkout_start` and `begin_checkout` counted |
| Consent banner | Date the banner or its default changed | Measured users drop on the day the banner went live |
| Bots and spam | Very short sessions, one city, one browser, odd hours | A spike of sessions with zero engagement |
| Internal and test traffic | Office networks, staff accounts, test devices, QA builds | A launch week full of team visits |
| Window and time zone | Same length of period, same time zone, complete days | Last day of the range only half loaded |
| Seasonality and calendar | Same period last year, holidays, pay days, school terms | A dip that happens every year in the same week |
| One-off events | Outages, press, campaigns, app store features | A single day carrying most of the change |
| Sample split | Planned vs actual split in any experiment | A 50/50 test arriving as visibly uneven groups |
| Data freshness | When the export or dashboard last updated | The comparison period still processing |

## Distribution before average
- Look at median and spread as well as the mean.
- Note the share of zeros.
- Note whether a few large values moved the average.

## Computation only (invented or demo data)
When the data is `[Invented]` or `[SYNTHETIC]` (a demo dataset, a prototype on sample data), run only these checks: label matches field, definition, window and time zone, duplicate events, and whether the formula on screen gives the number on screen. The verdict is about the computation ("the display is consistent / is not"), never about users. Write "computation only" in the check header.

## Writing the verdict
- **real move**: checks pass, the move is above the threshold.
- **within normal range**: checks pass, the move is below the threshold. No story.
- **not reliable yet**: a check failed and could not be cleaned.
- **too small to say**: the base is too small for the owner's minimum group or the period is too short.
- **threshold not set**: checks ran, but the owner has not set a movement threshold. No story.

## Example (invented)
A team budgeting tool. Weekly sign-ups fell. Consent banner changed on Monday of that week: `fail` for consent. Cleaning cannot recover users who declined. Verdict: not reliable yet. Fix: compare against the server-side sign-up count, which the banner does not affect.
