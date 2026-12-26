# Severity factors and rainbow sheet for ux-usability-test

Read in full at step 13 (findings mode). Examples use an invented clinic booking app.

## 1. Rainbow sheet layout

One row per thing seen, one column per counted participant. Colour each column by segment if there is more than one. A cell holds a mark and, where useful, the time stamp.

| # | Task | Behaviour or observation (what was seen, no reason) | Tag | P1 | P2 | P3 | ... | n of N |
|---|---|---|---|---|---|---|---|---|
| 1 | T1 | Opened the menu looking for "reschedule" | [Observed] | ● 04:12 | | ● 03:50 | | 2 of N |
| 2 | T1 | Said the date picker "looks like a form to fill" | [Said] | | ● 05:01 | | | 1 of N |

How to fill it, in this order:
1. Read every session's notes before writing any row.
2. Add a row the first time you see a behaviour; mark every later person who shows it.
3. Write the action, not the cause: "tapped the logo to go back", not "confused by navigation".
4. Keep `[Said]` rows apart from `[Observed]` rows.
5. A second person reads two sessions and checks that your rows cover what they saw.
6. Only then group rows into issues U-01 and onward.

Pilot, colleague and synthetic sessions, and the designer's own use (`P0 (designer)`), get no column. Problems found by a heuristic or accessibility review are not rows here; they live in those files.

## 2. Three severity factors

| Factor | Question to answer | How to record |
|---|---|---|
| Frequency | How many counted people met it? | n of N, from the rainbow sheet |
| Impact | Once met, what did it cost them? | stopped the task / needed help / slowed them / noticed only |
| Persistence | Does it keep costing them after they learn it? | one time only / every time they pass this point |

Context can raise impact: a problem in a payment or a health step costs more than the same problem in settings. Write the reason when you raise it.

## 3. Proposed severity scale

Scale labels follow Nielsen (1994); descriptions are ours.

| Level | Label | Typical shape |
|---|---|---|
| 0 | Not a usability problem | Raters agree it causes no cost |
| 1 | Cosmetic | Noticed, no cost to the task; fix if time allows |
| 2 | Minor | Slows people or costs a small detour; schedule a fix |
| 3 | Major | Needs help or many tries, or meets many people; fix before release |
| 4 | Catastrophe | Stops the task or causes harm, such as a wrong booking or lost data; fix before anyone else uses it |

The level is a proposal from the three factors, not a formula. Two raters work alone; levels more than one apart are both shown, and the decider picks.

## 4. Confidence notes

- An issue seen only in what people said, never in what they did: lower confidence; mark it.
- An issue seen by one person but at level 4 impact: keep it; frequency does not cancel harm.
- An issue present only in one prototype version: report it under that version.
- A count from a small round tells you the problem exists; it does not tell you how many users in general will meet it.

## 5. Verdict words

| Verdict | Use when |
|---|---|
| Supported | Counts meet the signed bar for that goal |
| Contradicted | Counts miss the signed bar |
| Unclear | Sessions did not reach the task, the prototype broke, or segments split |
| No bar | No signed line existed before testing; report counts only |
| Not run | 0 of 0 sessions counted; no issues and no verdicts are written |
