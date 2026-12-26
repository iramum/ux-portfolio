# Plain-language edit: passes

Read this file in full before edit mode in ux-copy-deck. The aim is a text the reader understands on first reading, which still says and promises exactly what the original did.

## Step 0. Lock list

Before touching anything, list every locked item in the source text and count them:
- numbers, amounts, percentages, dates, times, durations
- names of people, products, places, plans
- legal and policy strings (terms, consent text, disclaimers)
- every term from the "say" list in `ux/context.md`
- links and their targets

Write `Locked items: n`. After the edit, count again and write `Locked items unchanged: n of n`. If the two numbers differ, the edit is not done: find what changed and put it back, or raise it as a question.

## Passes, in order

| Pass | What to do | Example (invented, team budgeting tool) |
|---|---|---|
| 1. Reader | Name who reads this and what they want to do next | "A team member who just got a 'budget exceeded' notice" |
| 2. Point first | Put what the reader must know or do in the first sentence | "Your team is over its March budget by $120." first, the reasons after |
| 3. One idea per sentence | Split sentences that hold two actions or two conditions | "Approve or reject the expense. You can add a note." |
| 4. Common words | Swap rare words for everyday ones, except locked terms | "utilise" to "use", "prior to" to "before" |
| 5. Active voice | Say who does what | "Your manager approves the request" not "The request is approved" |
| 6. Cut | Remove words that do no work | "In order to" to "To"; drop "please note that" |
| 7. Structure | Turn a sequence into numbered steps, a set into a list | Three steps to reset a budget become 1, 2, 3 |
| 8. Read aloud | Read the result as the reader; fix anything you stumble on | |

## Edit table

Each change gets a row and a reason. "Sounds better" is not a reason.

| # | Before | After | Reason (pass + why) |
|---|---|---|---|
| 1 | | | |

## Unclear passages

If you cannot tell what a passage means, do not guess. Turn it into a question for the author:

| Passage | Question |
|---|---|
| "Limits may apply" | Which limits, and where can a reader see them? |

## Decision

⛔ The author of the text decides which edits to accept. The skill proposes; it never publishes the edited version.

## What good looks like

- The first sentence tells the reader what to do or what happened.
- No sentence needs a second reading.
- `Locked items unchanged: n of n` with equal numbers.
- Every edit has a reason tied to a pass.
