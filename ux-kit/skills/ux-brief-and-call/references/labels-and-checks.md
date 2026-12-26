# Labels and checks for ux-brief-and-call

Read this file in full at step 3 (brief pass). Examples use an invented clinic booking app.

## 1. The four labels, with the test for each

| Label | Test | Passes | Fails |
|---|---|---|---|
| Decision | Does it name something only this client could have chosen, and would they be wrong if they denied it? | "Patients book from the existing patient portal; no new app store listing." | "Create a seamless booking experience." |
| Generic | Could this unit be pasted into another clinic's brief, or a parcel locker's, without editing? | "Improve user satisfaction across touchpoints." | A named release date with its reason. |
| Assumption | Is it stated as fact, with no data, source or owner behind it? | "Most patients prefer to book on mobile." (no data given) | "Front desk logs show 412 phone bookings in March" (has a source; check it). |
| Contradiction | Can both units be true at once? | B-04 "launch before the summer break" and B-17 "after the new booking system goes live in autumn". | Two goals that compete for budget but can both be true (that is a priority question, label each separately). |

Rules:
- One label per unit. If a unit holds two claims, split it into two units first.
- Doubt between decision and generic: generic.
- Doubt between assumption and generic: assumption, if it asserts a fact; generic, if it states a wish.
- A figure is a decision only if the client owns it (their budget, their date). A market figure quoted without source is an assumption.
- Never label tone, length or style. Only content is labelled.

## 2. The six constraint checks

| Check | Counts as found when | Does not count |
|---|---|---|
| Budget or range | A figure, a range, a cap, or "no budget set yet" stated by the client | "Cost-effective", "within reason" |
| Who decides | A role with authority over this purchase is named | "The team", "stakeholders" |
| Deadline and its reason | A date **and** why that date (an event, a contract, a season) | A date alone: record the date, mark the reason missing |
| Tried before | What was attempted, by whom, and what happened | "Previous efforts fell short" |
| Success in their measures | A measure the client already tracks, in its unit (bookings per week, calls to the front desk) | "Better engagement", "delight" |
| Out of scope | An explicit list of what is not part of the work | Silence. Silence means missing |

## 3. Forced-choice question patterns

Use these shapes. Fill them with the client's own units; never add a figure or a range.

- **One funded goal:** "If only one of [goal A], [goal B], [goal C] got budget this year, which would it be?"
- **Date or scope:** "If the date and the full scope cannot both hold, which one moves?"
- **Who signs:** "When this is ready to approve, whose yes ends the discussion?"
- **Measure:** "Which number you already track would tell you, six months on, that this worked?"
- **Tried before:** "What was tried on this before, and what stopped it?"
- **Out:** "Which of these items could wait for a later phase without hurting the launch?"
- **Contradiction:** "B-04 says [x] and B-17 says [y]. Which one holds?"

Remove before sending:
- Any question that grades the brief ("this section is unclear").
- Any question the brief or the client's public pages already answer.
- Leading forms ("Wouldn't you agree that…").

## 4. Mockups sent as the brief

For each visible element ask: did the client choose this, or did the tool produce it?

| Sign | Likely |
|---|---|
| The client mentions it in their text, or it repeats across several screens on purpose | meant |
| Placeholder names, sample data, mismatched fonts, features nobody described | artefact |
| Neither | unknown: ask |

Write the question as: "Screen 3 shows [element]. Is that something you want, or did it come with the draft?"
The time spent on this step is real work. The owner decides whether it is priced or absorbed.
