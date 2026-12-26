# Change request for ux-scope-and-fee

Read in full at step 16 (change mode). Each change request is a section of the scope-and-fee file, under "Change requests"; there is no separate file and no second change log. Examples use an invented recipe app.

## Template

```markdown
### CR-[nn]: [date asked]
Decision: [accept, defer, swap or decline this ask]; Decider: [client role]; Needed by: [date]; State: waiting for the decider / chosen on [date]

#### The ask
In the requester's words: "[exact text]"; [role]; [date]; [channel]
Source of the idea: [requester / their team / their AI tool / unknown]
Summary (no "small", "quick", "just", "tiny"): [one line]

#### Against the signed SOW (version [n])
SOW line: "[quoted line]"; [in / out / unclear]

#### Impact
| Dimension | Effect | Basis |
|---|---|---|
| Effort | [owner's estimate, or unknown, to find out by date] | [Estimate: inputs] |
| Cost | [at owner's rate] | [rate source] |
| Dates | [what moves] | [timeline] |
| Other deliverables | [effect] | [D-ID] |

#### Options
| Option | Result | Price | Leaves the scope or shifts |
|---|---|---|---|
| Accept and price | [...] | [set by owner] | [dates or items that shift] |
| Defer | to [phase] | [...] | [...] |
| Swap | [new item] in | no change | out: [named item of similar size] |
| Decline | [one plain reason] | none | nothing |
```

## Change-log row

One row per CR in the "Change log" section of the same file, with the columns shown in the skill's Output template.

## Rules

- **Quote, do not paraphrase.** The ask goes in exactly as written. The summary line is separate.
- **Unclear is normal.** "The SOW says 'meal planner'. It does not say whether the shopping list belongs to it." Mark unclear, list it for the next SOW version, and still offer the four options.
- **Accept is never free.** It carries a price and names the dates or items that shift.
- **Swap names one item.** "Drop D-06, the print stylesheet, of similar size" is a swap. "We will make room somewhere" is not.
- **The swap protects the must-haves.** Never swap out an item the client marked as needed for the outcome.
- **AI is not a discount.** A change that takes minutes to generate still needs prompting, review, checks against the design system and accessibility, and someone who answers for it. Price that time.
- **Same route for the client's AI.** A list of extra screens a chatbot proposed is treated like any other ask: no faster yes, no automatic no.
- **No work before the choice.** The designer does not start, sketch or "quickly try" the change before the named decider picks an option in writing.

## Contract effects

If a change touches liability, IP, payment terms or the end date of the agreement, write it as a question for an adviser and check with a qualified adviser before agreeing.
