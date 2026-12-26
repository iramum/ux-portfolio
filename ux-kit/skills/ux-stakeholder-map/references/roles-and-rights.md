# Roles and rights for ux-stakeholder-map

Read in full at step 2. Examples use an invented parcel locker app.

## Roles to look for

A single person may hold several roles. A role may be empty: leave the row and write `[GAP]`.
Solo work (one person holds every role): keep one row for the owner and rows for roles outside them (users, platform rules, regulators). In-house work has no client contact: the tie-breaker is the owner of that decision area in `ux/context.md`.

| Role | Who it usually is | Why the designer needs them |
|---|---|---|
| Signs | The person whose signature releases the purchase | Without them nothing starts |
| Funds | The budget holder, who may not be the signer | They decide if the money exists this year |
| Uses the result | The team that works with the design every day (operations, couriers, front desk) | Their acceptance decides if the work survives |
| Can block | Legal, procurement, IT security, data protection, brand | One "no" stops the work late and expensively |
| Wrote the brief | Often the contact, sometimes with a chatbot | Knows which lines were decided and which were filler |
| Builds it | Engineering lead, agency, platform vendor | Sets what is feasible and when |
| Owns it after handover | Product owner or operations lead who keeps the product alive once the designer is gone | Decides whether the work is kept, changed or dropped |
| Affected, low power | Support, content, field staff | Rarely approve, often see problems first |

## Decision rights

| Right | Meaning |
|---|---|
| Decides | Makes the call. Only one role per decision |
| Approves | Formal yes needed, without making the choice (finance sign-off on a set budget) |
| Advises | Gives input, has no vote |
| Can block | A "no" from them ends or pauses the work, even if they never approve anything |
| Informed | Told the outcome |

Tests:
- Two roles both say they decide: one decision has two owners. Ask who breaks a tie.
- An adviser whose "no" stops the work is a blocker. Move them and say so.
- A right copied from a document (approval limits, terms of reference) is a fact with that document as source. A right inferred from a job title is a guess.

## Fact or guess

The tag sits inside the cell it describes, never in a separate column.

| Cell content | Tag |
|---|---|
| "The ops lead said on the 12 March call that couriers must not need a new login." | `[fact: call 12.03]` |
| "Ops lead probably worries about training time." | `[guess]` |
| "Finance approves anything above the limit in the procurement policy, section 4." | `[fact: policy, s.4]` |
| "Legal will want to review the consent screen." | `[guess]`, until legal or the contact says so |

## Updating the map

- A guess that someone later says out loud becomes a fact with the new source.
- A guess that nobody voiced by the next review is deleted. It does not quietly become a fact because it was on the map for a long time.
- Every change goes into the change log with its date and source.
- Re-map when the trigger fires, not only on the calendar date.
