# What else moved, and why a change missed its goal

Read in full at step 4 of ux-impact-readout. The section "Confidence levels" is the only place the kit sets them; the SKILL.md points here.

## Events to check in the same window
For each, write the date range checked and where you looked.

| Event | Where to look |
|---|---|
| Other releases or experiments | Release notes, experiment list |
| Pricing, plan or offer changes | Pricing history, finance |
| Marketing campaigns, emails, ads | Marketing calendar |
| Outages, slow pages, app store issues | Incident log, status page |
| Seasonal or calendar effects | Same period last year, public holidays |
| Tracking or definition changes | Analytics change log, tag manager history |
| Consent banner or cookie changes | Consent tool history |
| Competitor or press events | News, support tickets mentioning them |
| Support or policy changes | Support lead |

## Usual reasons a design change missed its goal
Each one is a hypothesis until data supports it. Write the data that would test it.

| Reason | Data that would test it |
|---|---|
| People never found the new thing | Exposure or view rate of the entry point |
| The old way is still easier or habit wins | Share of users still on the old path |
| The job was different from what we assumed | Interviews, support tickets, search terms |
| The metric measured something else | Event definition, a sample of raw events |
| Only some groups changed | Segment by platform, plan, new vs returning |
| Too soon to tell | Length of the period against normal week-to-week swing |

## Confidence levels
- **H**: a controlled comparison or a staged rollout with a holdout, the move is larger than normal swings, and nothing else moved.
- **M**: before and after only, other events checked and none found, move larger than normal swings.
- **L**: other events in the window, small move, short period, or intent reconstructed after launch. Reconstructed intent always caps confidence at L, whatever else holds.

## Example (invented)
A parcel locker app shipped a new pickup screen on 3 March. Pickup time fell, but a holiday week sits in the after period and a reminder email changed on 5 March. Confidence: L, because two other events moved in the same week. Call: keep, and rerun the comparison over a normal period.
