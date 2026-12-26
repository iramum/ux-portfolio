# Persona checks (open in full at step 4)

## 1. Variables that can change a design

Pick only the ones that change the decision in front of you. Each value you record needs a P-code.

| Variable | What to record | Example (clinic booking app) |
|---|---|---|
| Job | The J-id from the highest version of `ux/01-frame/jobs-to-be-done-*.md` | J-02: rebook a missed check-up without calling |
| Trigger | What made them start the task last time | A reminder letter arrived |
| Context of use | Place, time, device, who else is there, interruptions | On a bus, phone, one hand, ten minutes |
| Frequency | How often they did it in the period you asked about | Twice in the last year |
| Current way | The tool, person or habit they use now | Phones reception during lunch |
| Workaround | What they do when the current way fails | Asks a family member to call |
| Skill with the task | What they could and could not do unaided, as seen | Could not find the cancel option |
| Constraints | Money, time, access, language, permissions they mentioned | Shared family account |
| Stakes | What goes wrong for them if the task fails | Loses a place on the waiting list |

Age, gender, income or location go in only when a row shows the variable changes the need, with codes. "Most of our users are 30 to 45" is not a reason.

## 2. Label rules
- A label names a role and a behaviour: "The lunchtime rebooker", "The carer booking for someone else".
- No given names, no invented surnames, no alliteration chosen for charm.
- Two personas whose labels differ only in tone are probably one persona.

## 3. Merge test when there are more than four groups
For each pair of groups, ask: if we designed only for group A, what would group B fail to do? If the answer is "nothing that matters to this decision", merge them and write the merge in the output.

## 4. Test questions for proto-persona lines
Ask about one past event, never about opinions or the future.

| Line type | Weak question | Question that tests it |
|---|---|---|
| Frequency | "How often do you book?" | "Tell me about the last time you booked an appointment. When was it?" |
| Current way | "Would you use an app?" | "Walk me through what you did the last time you needed to change a booking." |
| Frustration | "Is calling annoying?" | "What happened the last time you tried to reach the clinic? What did you do next?" |
| Context | "Where do you use your phone?" | "Where were you the last time you dealt with this? What else was going on?" |
| Constraint | "Is cost a problem?" | "The last time you skipped or delayed this, what was the reason?" |

## 5. What counts as a source
| Input | Can feed | Tag |
|---|---|---|
| Interview or observation session with a P-code | Research-based persona | `[Observed]` or `[Said]` |
| Usage data, support tickets, survey aggregates | Context rows of a research-based persona, if base and period are known; proto-persona otherwise | `[Observed]` with file and query |
| Desk research, competitor reviews, team workshop | Proto-persona only | `[Assumption]` with who holds it |
| Model playing a user, simulated interview, generated persona | Nothing | `[SYNTHETIC]`, listed under Excluded inputs |
| Personas, profiles or sample people shown inside the product as content or demo data | Nothing | `[Invented]`, listed under Excluded inputs |
| The designer's own notes on using their product | Proto-persona only | `[Assumption]` held by `P0 (designer)` |
