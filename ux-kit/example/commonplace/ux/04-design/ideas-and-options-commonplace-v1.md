# Ideas and options: a writer learns that a plan slipped, even when the data behind the screen is old
**Decision this serves:** which directions become concept cards, and which option answers "how does a plan become missed?"; **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 6: the owner picks directions; step 12: the owner picks the option]
File: ux/04-design/ideas-and-options-commonplace-v1.md; For: writers who plan pieces for dates (proto-persona, untested); Missing inputs: synthesis (stopped, 0 of 0); the target in the scope file is not chosen yet, so this file works on O-03, the only candidate with an observed record, and says so

Problem line: a writer who plans pieces for dates needs to learn when a plan did not go out, without keeping the status by hand (`ux/03-define/spec-commonplace-v1.md`, Problem). Team list: the owner wrote none for this run; built features are listed as `built`.

## Directions (raw material, not ranked)
| ID | Direction (1 to 3 sentences) | Lens | Distance | Source | Built already? |
|---|---|---|---|---|---|
| I-00 | A plan turns red when its date passes, with "Move it" | none | close-in | built | yes: `index.html:362`, `index.html:443`, for browser plans only |
| I-01 | Compute "missed" from today's date for every plan, whatever the data file says | SCAMPER: modify | close-in | model | no |
| I-02 | Show the date of the data on Today ("Data from 25 Nov 2026") and keep the stored flags | too simple: one sentence of copy | close-in | model | no |
| I-03 | Ask the writer once, the day after a planned date: "Did this go out?", yes or move | SCAMPER: reverse (the writer confirms, the job no longer guesses) | adjacent | model | no |
| I-04 | Join "missed" and "published" into one check: a plan is missed only when the outlet shows no piece that day | SCAMPER: combine | adjacent | model | no: the job reads the outlet (`case.html:197`) but the screen does not cross the two |
| I-05 | Remove the plan's status and show only its date and whether a piece exists for it | SCAMPER: eliminate | close-in | model | no |
| I-06 | A library hold: a plan expires after its date and returns to Ideas as a seed, unless moved | analogy: library holds | adjacent | model | no |
| I-07 | No screens: the morning job sends one line by email listing plans that passed | constraint game: no screens | far | model | no |
| I-08 | Make it worse, then reverse: "hide slipped plans" reversed is "a slipped plan sits above everything on Today" | inversion | close-in | model | partly: `index.html:443` lists missed plans under the strip |
| I-09 | An editor's view: whoever commissioned the piece sees the slip too | SCAMPER: put to other use | far | model | no |

Too simple: I-02, I-05; Empty bands: none; Merged into built: I-00 (and the part of I-08 that exists)

## Concept cards (picked by: waits for the owner)
Written for the three directions that answer the design question below, so the comparison has equal cards; the owner may pick others at step 6.
### Card 1: Missed by today's date
- Problem: plans from the data file never turn red (spec R-02); Who: writers who plan pieces for dates (untested)
- How it works: Every plan, from the data file or from the browser, is compared with today's date. A plan dated before today with no piece linked to it shows red with "Move it". The stored flag is ignored. Today's counters use the same rule. Nothing else changes.
- What's new: the data plans behave like the browser plans. What's hard: a plan whose piece went out but was not linked turns red wrongly (model-proposed risk); the link between plan and piece does not exist in the data today [Observed: `data/latest.json` calendar entries carry no piece link].
- Riskiest assumption: [Hypothesis] writers accept a false "missed" more readily than a missed slip.
- Evidence: [Observed: index.html:362] for browser plans; nothing on writers.
### Card 2: Say how old the data is
- Problem: the same; Who: the same (untested)
- How it works: Today, the calendar and Darlings show one line with the date of the data file. Stored flags stay as they are. When the file is more than [set by owner] days old the line turns red. Nothing else changes.
- What's new: the screen admits its age. What's hard: the slipped plans still show as Planned; the writer has to do the sum (model-proposed risk).
- Riskiest assumption: [Hypothesis] a writer who sees "Data from 25 Nov" checks their plans by hand.
- Evidence: [Observed: data/latest.json generated_at]; nothing on writers.
### Card 3: Ask once
- Problem: the same; Who: the same (untested)
- How it works: The day after a planned date, Today shows the plan with two buttons: "It went out" and "Move it". The answer is stored. A plan nobody answered for [set by owner] days turns red. The data job may answer for the writer when it finds the piece.
- What's new: the writer settles the status once instead of keeping it. What's hard: it adds a question to the morning the product promises to keep short (`pdf/case-pdf.html:213-218`); it contradicts "facts from the source" (`case.html:197`) when the job could know.
- Riskiest assumption: [Hypothesis] writers answer a one-tap question on the day after a plan.
- Evidence: none.

## Question: how does a plan become "missed"?
| ID | Option | Structure in one line | Gives up | Merged from |
|---|---|---|---|---|
| O-00 | Keep current | browser plans by today's date, data plans by the stored flag | slipped data plans show as Planned | I-00 |
| O-01 | Missed by today's date | one rule for all plans, from the date | false "missed" when a piece went out unlinked | I-01, I-08 |
| O-02 | Say how old the data is | flags kept, age shown | the screen still shows the wrong state | I-02 |
| O-03 | Ask once | the writer settles each plan | one more question each morning | I-03, I-04 (the job answers when it can) |

| ID | Criterion | Requirement or preference | Source |
|---|---|---|---|
| C-01 | A slipped plan does not show as Planned | requirement | `case.html:175` promise; spec ST-01 |
| C-02 | No status kept by hand | preference | `case.html:175` ("a person had to update them"); `case.html:197` |
| C-03 | The morning stays a count before anything else | preference | `day.html:238` (owner's rationale) |

| Criterion | O-00 | O-01 | O-02 | O-03 |
|---|---|---|---|---|
| C-01 | - data plans of 28 Nov, 3 Dec, 10 Dec show Planned on 23 Dec [Observed: index.html:364] | + every past plan without a piece is red [Hypothesis] | - flags unchanged, still Planned [Observed: index.html:364] | + unanswered plans turn red after [set by owner] days [Hypothesis] |
| C-02 | + nothing to keep [Observed] | + nothing to keep [Hypothesis] | + nothing to keep [Hypothesis] | - one answer per plan [Hypothesis] |
| C-03 | + no change [Observed] | + no change [Hypothesis] | + one line added [Hypothesis] | - a question on Today [Hypothesis] |
Out on a requirement: O-00 (C-01, the case page's own promise); O-02 (C-01). Both stay visible.

## Pre-mortem
| Option | If chosen, it fails because | Early sign | Owner (role) |
|---|---|---|---|
| O-01 | pieces that went out unlinked turn red and the writer stops trusting red | the writer moves a plan that was in fact published | owner |
| O-03 | the question is skipped and red piles up | unanswered plans older than a week | owner |

## Choice: pending
| Option | Deciding criterion | Why it lost |
|---|---|---|
| waits for the owner | | |
Reopen if: a writer in sessions describes red they ignored, or a published piece shown as missed. Decision line: DEC-04 in ux/decisions.md (proposed)
