# Backstage layer (service blueprint)

Open in full at workflow step 10. Adds what happens behind the actor's view, under the same stages as the journey.
Examples use an invented clinic booking app.

## Rows, top to bottom
| Row | What goes in | Example (invented) |
|---|---|---|
| Actor actions | Copied from the journey's "Doing" row, with the same codes | Patient picks a slot online (P1, P4) |
| Front stage | What staff or the interface do where the actor can see or hear it | Confirmation screen; receptionist call |
| Line of visibility | A drawn line. Everything below it the actor does not see | |
| Backstage | What staff do out of sight to make the front stage happen | Receptionist checks the doctor's paper diary |
| Support systems | Tools, data and other teams the backstage depends on | Clinic calendar; SMS provider |
| Handoffs | Each place where work passes between people, teams or systems, with what passes | Online slot, then receptionist inbox, then paper diary |

## Rules
- Every backstage, support or handoff cell names its source: staff interview (code), system log, process document, observation, or the built code (`[Observed: file:line]`). No source: "not researched".
- Staff are a separate population. Their sessions get their own codes (`S1`, `S2`) and their own "n of N", never mixed with the actor's.
- A handoff with no named owner on either side is listed in the journey's "Moments with no owner".
- Mark each handoff where the journey shows a pain at the same stage. These pairs are the first places to look, not proven causes; the link is a `[Hypothesis]` until checked.
- Documented process and observed practice are separate: if the process document says one thing and staff do another, show both, each with its source.

## Format
Add the rows under the journey grid, aligned to the same stage columns, so each column reads top to bottom from what the actor does to what supports it.
