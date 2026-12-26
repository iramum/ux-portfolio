# Numbers register

Open in full at step 14 of ux-synthesis (trace mode). Every figure in the deliverable gets a row: body text, headings, charts, axis ticks that carry meaning, tables, captions, speaker notes, footnotes.
Examples use an invented clinic booking app.

## Columns
| Column | What goes in |
|---|---|
| Figure as written | Exactly as it appears, with unit and sign ("3 in 4", "+18%", "2.1 min") |
| Claim | The sentence or label it sits in |
| Source | File and row, cell or line. "None in list" if not found |
| Base | What the figure is a share or count of: "of 9 sessions", "of booking attempts", "of active clinics" |
| Period | Dates the figure covers |
| Status | One value from the status list in the Evidence section of SKILL.md; that list is the only one |
| Mismatch note | What differs, in one line |

## Mismatch checks, in this order
1. **Value.** The source holds a different value.
2. **Base.** Same value, different base. "18% of users" in the deliverable, "18% of booking attempts" in the source: mismatch, even though the number is right. A label that names another metric than the field it shows ("Reads" over search clicks) is flagged here as a base mismatch; how the metric should be defined is settled in ux-success-metrics (check mode).
3. **Period.** The source covers another period, or two figures compared in one chart cover different periods.
4. **Missing base.** A percentage or ratio with no base anywhere near it. Small bases turned into percentages ("67%" from 2 of 3 sessions) are flagged thin as well.
5. **Rounding.** One rule for the whole deliverable, set by its owner. A figure rounded differently from its neighbours, or totals that no longer add up after rounding, is a mismatch.
6. **Direction words.** "Rose", "fell", "doubled", "most": check the change and its size against the source.
7. **Kind of number.** A target, forecast or estimate presented as a result. The source word ("target", "estimate", "if") must travel with the figure.
8. **Chart truth.** Axis starts, scales and labels that make a small change look large or hide a base. Note it; the owner decides.

## Example rows (invented)
| Figure as written | Claim | Source | Base | Period | Status | Mismatch note |
|---|---|---|---|---|---|---|
| "Most patients" | "Most patients rebook by phone" | synthesis T2 | 4 of 9 sessions | round 2 | mismatch | 4 of 9 is not most |
| "-30% no-shows" | Title slide | pilot export row 14 | target for Q3 | plan | mismatch | target shown as result; restore "target" |
| "2.1 min" | Chart caption | analytics export, median | booking sessions | two weeks | traced | |

## Same number, several places
If a figure appears more than once (summary, chart, notes, a web page and its PDF), every instance gets its own row. They must agree with each other as well as with the source.

## Hedges table (same step)
List every confidence word in the sources ("target", "estimate", "if", "may", "early signal", "in our sample") and where it went.

| Source wording (file:line) | Deliverable wording (format, page) | Kept / lost |
|---|---|---|

A hedge lost between source and deliverable is a mismatch and gets a fix line.
