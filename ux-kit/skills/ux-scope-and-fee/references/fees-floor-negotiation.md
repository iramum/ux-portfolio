# Fees, floor and negotiation for ux-scope-and-fee

Read in full at step 6 (options mode); sections 3 to 5 again at step 7. No figure in this file is an example to copy. Every number in an output comes from the owner.

## 1. Five fee models

Fill one row per model for this engagement. Judge every row against the result line ("what the client buys").

| Model | Client pays for | Who carries an overrun | Who carries outcome risk | What AI speed does | Needs to work |
|---|---|---|---|---|---|
| Fixed fee per deliverable | A named, accepted deliverable | Designer | Mostly client | Faster work raises the designer's margin; the client price does not move | Tight acceptance criteria, change control |
| Time and materials | Hours or days spent | Client | Client | Faster work shrinks the invoice while the result is worth the same | Trust, a cap or a review point |
| Retainer | Access and capacity over a period | Shared | Client | Does not shrink access; may shrink the output a client expects per month | A written list of what the retainer covers |
| Value-linked | A share of a result the client values in their own figures | Shared | Shared or designer | Neutral; price follows the client's value | The client's stated value figures, a measure both trust |
| Build and handover | The client's team able to run the work, including with their own AI tools | Designer | Client | AI helps the client keep running it after the designer leaves | A clear end state and a handover check |

Rules:
- A value-linked fee without the client's own value figures is a guess. Mark the row "not possible yet: ask for [figure]" and put that question on the agenda of the next call.
- A mix by phase is allowed (fixed fee for the audit, time and materials for open-ended support). Write the reason per phase.

## 2. "Why should we pay for hours?"

Shape of the answer, two or three sentences, in the owner's voice:
1. What the client gets at the end, as a checkable result.
2. That the designer uses AI where it helps, and where.
3. Why the fee follows the result and not the clock.

Never claim that AI makes no difference to the work.

## 3. Floor rate (internal)

| Step | How |
|---|---|
| Fully loaded monthly cost | All costs of running the business, taken from records (tools, AI subscriptions, insurance, workspace, adviser fees), plus the owner's target pay, plus any set-aside the owner names. Each line with its source; a remembered cost without a record is marked estimate |
| Real billable days per month | Working days the owner sets, minus non-billable time (selling, admin, learning, leave) taken from a calendar or time record for a period the owner chooses |
| Floor per day | Fully loaded monthly cost divided by real billable days |
| Hourly floor | The daily floor divided by the billable hours in a day, as the owner sets them |
| What moves it | Change one input at a time by an amount the owner sets; show old and new floor side by side |

Tax set-asides and tax questions: check with a qualified adviser.

## 4. Negotiation page (internal)

| Part | What to write |
|---|---|
| Real alternative | What the owner would actually do with the time if there is no deal. A weak alternative is written as weak |
| Walk-away | The point where the owner stops, set by the owner |
| Client's alternatives | Another designer, an in-house team, their own AI, doing nothing. Each known (with source) or assumed |
| Tradables | Scope, timing, phasing, payment terms, rounds of review, length of support. Each with what the owner asks back |
| Will not give | Each item with a plain reason the owner could say aloud |
| Concession order | Cheapest for the owner first |
| Before any reduction | "Which part of the work would you take out to reach your number?" |

Giving something without getting something is just a price cut. Strike it.
The fee drops only when named scope drops.

## 5. Private page template

Saved apart from the client file, at the path named in the skill's Output. Every figure is the owner's or `[set by owner]`; an estimated input stays marked as an estimate.

```markdown
# INTERNAL: floor and limits, [client label], never sent
**Decision this serves:** where the owner stops on this engagement; **Decider:** [owner role]; **Needed by:** [date of the price call]
**Status:** draft | agreed on [date] by [role] | self-approved on [date]

## Floor
| Input | Value | Source |
|---|---|---|
| Fully loaded monthly cost | [figure] | [records] |
| Real billable days per month | [figure] | [calendar or time export, period] |
| Floor per day | [cost / days] | [Estimate] |
| Moves most with | [input] | [old floor / new floor] |

## Negotiation
| Part | What the owner writes |
|---|---|
| Real alternative if no deal | [what the owner would actually do] |
| Walk-away | [set by owner] |
| Will not give | [item: reason] |
| Question before any reduction | "Which part of the work would you take out to reach your number?" |

| Client alternative | Known or assumed | Source |
|---|---|---|

| Tradable | Offer | Ask back | Cost to owner |
|---|---|---|---|

| Concession order | Item | Ask back |
|---|---|---|
| 1 | [cheapest for the owner first] | [ask] |
```

In-house mode skips this page. In productised mode the floor still runs; the client rows read `[GAP]`.
