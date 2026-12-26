---
name: ux-stakeholder-map
description: Produces a stakeholder map for one UX decision, with each role's decision right and where it was stated, a fact-or-guess tag inside every cell, a power and interest view, the role that owns the product after handover, and one question per key person that could disprove the designer's belief. A guess nobody voiced is deleted, never promoted. Use when the user says "who actually decides here", "map the stakeholders", "who signs off the redesign", "who can block this", "run ux-stakeholder-map", or a sign-off was reopened by someone nobody planned for. Not for writing the call questions (use ux-brief-and-call) or pricing the work (use ux-scope-and-fee).
---

# Stakeholder map

Shows who can change one UX decision, what each of them has actually said, and which conversation comes first.
**Rule above all:** a view is a fact only when the person said or wrote it and the place is recorded; everything else is a guess and carries that label until someone says it.

## When to use
- The engagement starts and the only person the designer knows is the contact who sent the brief.
- After a discovery call, to place the roles and rights that were mentioned.
- A review was overturned by someone who was never on the plan.
- At any later stage, when a decision (scope, release, a design choice) needs to know who decides. The map lives in stage 0 but may be re-run for any decision.
- Question it answers: for this decision, who decides, who must be heard, who can stop it, and who lives with the result after the designer leaves?

## When not to use
- The questions for the next client call: ux-brief-and-call.
- Who pays for what in the offer: ux-scope-and-fee.
- Writing down a decision that was taken: add a line to `ux/decisions.md`.

## Before you start
Open in full: `ux/context.md` (its "Mode" and "Who decides what" parts), the latest `ux/00-engagement/brief-and-call-*.md`, and the latest `ux/00-engagement/stakeholder-map-*.md` if one exists (keep its IDs). If `ux/context.md` is missing, say so and offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- The decision at stake. Its due date: if missing, the map runs and the date reads `[GAP]`.
- Roles involved or affected, and anything they said or wrote, with the source.
- Missing sources: the map still runs and every cell reads `guess`.
- **In-house:** there is no client contact. Questions go to the person who owns the decision area in `context.md`, or to the designer's own lead.
- **Solo:** one person holds every role. The map is one row for the owner plus the roles outside them (users, platforms, any rule-setter); the finding "nobody else decides" is written down, and the open questions are about users and platforms, not sign-off.

**Stop rule:** stops only when no decision is named; then it writes `ux/00-engagement/stakeholder-map-[slug]-v1.md` with the decision block, "Decision: [GAP]" and the one question "Which decision is this map for?".

## Method
The power and interest grid (Mendelow, 1981), crossed with the roles found in organisational buying (Webster and Wind, 1972) and the one-approver rule of DACI (Atlassian Team Playbook). Visiting people before a review follows nemawashi as the Lean Enterprise Institute defines it. It prevents one failure: a plan built on what the designer imagines a senior person wants, treated as fact, so the real objection arrives at the final review.

## Workflow
1. ⛔ Stop rule check: a decision is named. If not, write the stub and ask. Then phrase it as one question with its due date ("Which booking flow goes to build in the spring release, decided by [date]?"). One decision per map; split bundles into separate maps.
2. Open `references/roles-and-rights.md` in full. List roles, not people: the signer, the budget holder, the daily users of the result, any blocker (legal, buying, security, privacy, brand), the brief's author, the builder, and the owner of the product after handover. Add affected groups with little power (support, content, front desk). Number roles `SR-01`, `SR-02`. Names never appear.
3. For each role fill: decision right (decides, approves, advises, can block, informed), where it was stated, stated goal, known constraint. Every cell carries its own tag inside it: `[fact: source, date]` or `[guess]`.
4. ⛔ Approver check: exactly one role approves. Two candidates: stop and ask who breaks a tie (the client contact, or in-house the owner of that decision area). An adviser whose "no" ends the work is a blocker or an approver; move them and say why. Solo: the owner approves, and the map says so.
5. ⛔ Place each role on power (can change the decision, its money or its timing) and interest (how much their work changes). Seniority and loudness do not count. The designer confirms each placement; where a placement rests only on guesses, ask "what would move this role?" and mark the placement `[guess]`.
6. Name each quadrant by what the designer does there. Both low: monitor. Interest only: keep informed. Power only: keep satisfied. Both high: manage closely.
7. For each key person (approver, blockers, manage-closely roles, the owner after handover) write the designer's belief about them, then one question whose answer could prove that belief wrong.
8. Choose the first conversation: the manage-closely role with the most guesses. Before a review, plan the approver last, so they see the version that took in the others' input. Solo: the first conversation is with a user or a platform rule, not with a signer.
9. Set a re-map trigger: a date, or an event (new sponsor, reorganisation, budget change, scope change, approver away, a review overturned).
10. On every update: save the next `v[n]`; replace a guess with what was said and its source; delete any guess nobody ever voiced instead of promoting it; log each change with its date.
11. ⛔ Show the map. The designer confirms it and books the conversations. In client mode every request goes through the contact; nothing goes around them.

## Output
```markdown
# Stakeholder map: [decision in one line]
**Decision this serves:** [the decision]; **Decider:** [approver role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/00-engagement/stakeholder-map-[slug]-v[n].md
Mode: [client / in-house / solo]; Re-map on: [date or trigger]

## Roles
| ID | Role | Decision right | Stated where | Goal | Constraint |
|---|---|---|---|---|---|
| SR-01 | [role] | [right] [fact: source, date] | [source] | [goal] [guess] | [constraint] [fact: source, date] |

## Power and interest
| Quadrant (power / interest) | Roles | What the designer does |
|---|---|---|
| Low / low: monitor | [SR-IDs] | [cadence, channel] |
| Low / high: keep informed | [SR-IDs] | [cadence, channel] |
| High / low: keep satisfied | [SR-IDs] | [cadence, channel] |
| High / high: manage closely | [SR-IDs] | [cadence, channel] |

## Owns it after handover
| Role | What they need from the work | Tag |
|---|---|---|
| [role] | [need] | [fact: source, date] / [guess] |

## Beliefs to test
| Role | Designer's belief | Question that could prove it wrong | Asked on, answer (source) |
|---|---|---|---|

## First conversation and order before review
| Order | Role | Why this order | Question |
|---|---|---|---|
| 1 | [role] | [reason] | [question] |
| last | [approver role] | sees the version with the others' input | [question] |

## Change log
| Date | Cell | Was | Now | Source |
|---|---|---|---|---|
```

## Evidence
- A fact cell is `[Said]` with source and date. A guess cell is `[Assumption]`, held by the designer.
- Counts show their base: "5 of 18 cells are facts".
- A decision right copied from a document is checked against its wording (approval limits, terms of reference).

## Done when
- Exactly one approver, confirmed or flagged with an open question.
- Every cell carries its own tag: fact with a source, or guess.
- The owner after handover has a row, even if it reads `[GAP]`.
- Every key person has a disproving question, and a re-map trigger is set.

## Never
- Never label a person ("difficult", "champion", "resistant") or describe mood, motive or politics.
- Never rank people by worth. The two axes say where a role stands on this decision and nothing about the person.
- Never invent a stakeholder's view or quote, or invent a signer for solo work. A guess stays a guess until someone says it.
- Never use private information as leverage, or plan contact around the client's contact.
- Contractual or regulatory approval rights: write the question and check with a qualified adviser.

## Next
**Next on the route:** ux-scope-and-fee, once the decider and the owner after handover are known. When the decision is taken, add a `proposed` line to `ux/decisions.md` for the decider to accept.

## Sources
- Power and interest grid: Aubrey L. Mendelow, 1981, "Environmental Scanning: The Impact of the Stakeholder Concept", *Proceedings of the Second International Conference on Information Systems*. Status: cited; not re-read for this kit (23.12.2026).
- Buying roles: Frederick E. Webster Jr. and Yoram Wind, 1972, "A General Model for Understanding Organizational Buying Behavior", *Journal of Marketing* 36(2). Status: cited; not re-read for this kit (23.12.2026).
- DACI roles: Atlassian, year not confirmed, *Atlassian Team Playbook: DACI*. Status: cited; not re-read for this kit (23.12.2026).
- Nemawashi: Lean Enterprise Institute, year not confirmed, *Lean Lexicon*. Status: cited; not re-read for this kit (23.12.2026).
