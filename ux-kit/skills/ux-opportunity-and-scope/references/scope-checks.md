# Scope checks for ux-opportunity-and-scope (open in full at step 12)

## 1. The cancel test, asked the same way every time
"If this one item were missing on release day, and everything else were ready, would we cancel the release?"

- **Yes, and no workaround exists:** Must.
- **No, or a workaround exists:** Should. Write the workaround in one line.
- **Not sure:** treat as Should and add an open question with an owner.

Ask it per item, never for a group of items. The item someone argues for most loudly gets the same test as every other item.

## 2. Workaround types (any one makes an item a Should)

| Type | Example (team budgeting tool) |
|---|---|
| Manual step by the user | Export to a spreadsheet and total by hand |
| Manual step by the team | Support sets the spending limit on request |
| Existing feature | Use the comment field to tag a cost centre |
| Outside tool | Approvals happen by email for the first release |
| Narrower audience | Release to one pilot team that does not need the item |

A workaround that puts the user at risk (loses money, data, safety, legal standing) is not accepted as a workaround. Write the risk and treat the item as a Must candidate for the owner to decide. For a legal risk, write the question down and add "check with a qualified adviser".

## 3. Reasons for Won't this time
Pick one and add a line of detail. "Out of scope" alone is not a reason.

- Beyond the appetite for this timebox.
- Serves a user who is not the primary user of this release.
- Rests only on an assumption or a simulated interview; needs evidence first.
- Depends on something not ready (a partner, data, an integration).
- Parity with competitors only; no user job found behind it.
- Belongs to a later slice of the story map.

Every Won't gets a revisit date or a trigger ("when pilot teams exceed [set by owner]"). "Later" is not a revisit date.

## 4. "Every competitor has it"
This sentence is a claim about competitors. Before it can support any category, find one of these:
- a job in the highest `v[n]` of `ux/01-frame/jobs-to-be-done-*.md` that the item serves, with session codes;
- a failed cancel test (users cannot complete the goal without it);
- an observed switching reason (users said or showed they leave without it), with codes.
None found: the item is at most a Could, tagged `[Assumption]`, with the holder named.

## 5. Rabbit hole prompts
- Which item depends on a system or partner nobody on the team controls?
- Which item has an edge case nobody has described (empty data, a very large account, a slow network)?
- Which item needs a decision from someone outside the team?
- Which estimate did the team give with the least confidence?
For each, write the patch (simplify, cut a case, fix a default, time-box a spike) or the question that must be answered before work starts, with an owner.

## 6. No-go wording
A no-go is as concrete as a Must. "No reporting" is weak. "No export of transactions to files in this release; totals show on screen only" is usable.

## 7. Stubs in a built product
A feature that exists only as a stub (a button that shows a message and does nothing, faked or frozen data, a screen with no path back) is listed in the inventory with `[Observed: file:function]` and the word "stub". In the walking skeleton it counts as a break, not as covered. The owner decides whether the stub becomes a Must, a Should with a written workaround, or a Won't.

## 8. Reconciliation
At the end, count items by category. In plus out must match. List any S-id not placed. A brief item that vanished is the most common reason a client later says "but we asked for that".
