---
name: ux-scope-and-fee
description: Produces one scope-and-fee file for a UX engagement, one to three options that climb a named axis with a decoy test and a fee model built on a checkable result, then the statement of work with acceptance criteria a third person could check, then every change request priced, swapped, deferred or declined in writing, plus a private page with the floor rate and the negotiation plan. Every number is the owner's, and the fee drops only when scope drops. Use when the user says "give the client options", "how should I charge for this", "what is my minimum day rate", "write the SOW", "acceptance criteria for my deliverables", "it's just one small change", "is this in scope", "run ux-scope-and-fee", or one take-it-or-leave-it price keeps getting a no. Not for "AI should make it cheaper" (use ux-ai-with-clients) or reading the brief (use ux-brief-and-call).
---

# Scope and fee

Shapes the honest ways a client can buy the work, fixes what was bought and how each piece is accepted, and handles every new ask against that baseline.
**Rule above all:** every price, rate, date and limit belongs to the owner, the model never proposes a figure, and no changed work starts before a named decider chooses in writing.

## When to use
- Options mode: discovery is done and one number would only allow yes or no; a price call or "sharpen the number" is coming.
- SOW mode: the client picked an option and the scope must be written before work starts.
- Change mode: during delivery a new ask arrives ("can you also", a list a chatbot suggested, a forwarded idea).
- Question it answers: which options are honest, what exactly was bought, when is each part done, and is this new ask inside it?

## When not to use
- A discount asked because the designer uses AI, or "couldn't we just ask AI?": ux-ai-with-clients.
- The brief is unclear or the call has not happened: ux-brief-and-call.
- Who signs or can block: ux-stakeholder-map.

## Before you start
Open in full: `ux/context.md`, the highest `ux/00-engagement/brief-and-call-*.md`, `ux/00-engagement/stakeholder-map-*.md` if they exist, `ux/00-engagement/ai-with-clients-*.md` (later on the route; it exists only on a rerun), the highest `ux/00-engagement/scope-and-fee-*.md` for this client, and the owner's price list, cost records (accounting export or a list with sources) and calendar or time export. If `ux/context.md` is missing, say so and offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- The outcome to buy: the client's words with their call-file line, or in productised mode the owner's own offer statement.
- The owner's rates, monthly costs, target pay and time records for the floor. Any figure not supplied stays `[set by owner]`; the file runs and nothing is filled in.
- SOW mode: the accepted option, the dates each side can commit to, the accepting role. Change mode: the ask in the requester's words, who asked, when, and the signed SOW version. A change with no signed SOW is logged as "no baseline: run SOW mode first" and gets no options.
- **Solo:** productised mode (no client yet, for a public offer or a post): the outcome is the owner's offer statement, every client field reads `[GAP]`, and the file is marked "pre-client". In-house mode: options are scope options priced in team time, the SOW is a scope agreement with the sponsor, and the floor page is skipped. Own product, not sold (no client and no public offer): nothing is bought, so the stop rule fires and the stub reads "not applicable (solo): own product, not sold" in place of the question; the route goes on to ux-ai-with-clients.
**Stop rule:** stops only when there is no outcome to buy (no client words and no offer statement); then it writes the file with "The client buys: `[GAP]`", the question that would close it, and every other section empty.

## Method
Tiered options without the decoy trap described by Huber, Payne and Puto (1982); deliverables written as results and measurable standards, after the US Federal Acquisition Regulation's rule for performance work statements (FAR 37.602), used as a writing rule only; a break-even floor; BATNA from Fisher and Ury (1981). Changes follow change control against a signed baseline, with the swap taken from MoSCoW (Clegg and Barker, 1994): a new item comes in only when an item of similar size goes out. It prevents three failures: a menu with an option built to be refused, a fee that drops in the first minute of a call, and a deliverable like "support the redesign" that never finishes.

## Workflow
1. ⛔ Stop rule check: is there an outcome to buy, in the client's words or the owner's offer statement? If not, write the stub and stop.

**Options mode**
2. State the purchase as a result a third person could check ("a tested booking flow the front desk can run without help, accepted by [role]"), never as days.
3. Name the axis the options climb: how far the result goes, depth, or who does the work. More hours of the same work is not a new option.
4. Draft one to three options the owner would gladly deliver. One sentence says what the next option up adds; no sentence, merge them. One honest option: offer one and say why.
5. Per option: what it leaves out, what it needs from the client, the assumptions under it, each concrete enough for the client's finance person to check.
6. Open `references/fees-floor-negotiation.md` in full. Compare its five fee models against the result line. A value-linked fee without the client's value figures reads "not possible yet: ask for [figure]". Write "why not hours" in two or three sentences, with the designer's AI use stated plainly.
7. Private page: floor = fully loaded monthly cost (each line with its source) / real billable days; negotiation page per the reference. Strike any concession with no ask back.
8. ⛔ The owner sets every price. Then test every pair of options for a decoy, across result, scope, client effort and price; an option that loses on all four is removed or rebuilt. Search the client file for the floor figure, the walk-away figure and the words "floor", "walk-away", "internal"; any hit is removed. A person sends the options.

**SOW mode** (after the client picks)
9. The outcome as the client would put it, one sentence, with its source line (call file, or the sponsor's note in-house).
10. Deliverables as things handed over, `D-01`, `D-02`: contents, format and what passes, in words a third person could check; accepting role, review period and rounds `[set by owner]` unless agreed.
11. ⛔ What silence after the review period means: chosen by the owner and the client, never by the skill. Not chosen: the SOW cannot go out.
12. Timeline with both sides' dates and the line "late client input moves every date that depends on it"; assumptions, each with its change trigger.
13. Won't list: copy the chosen option's "Leaves out" row word for word, save both blocks as text and compare them with a diff tool (`diff a.txt b.txt`); paste "no difference" or the diff. Not compared: write "not compared".
14. AI and data line points to the highest `ux/00-engagement/ai-with-clients-*.md` (later on the route; until it exists the line reads `[GAP: run ux-ai-with-clients]`). Liability, IP, confidentiality, payment and termination stay placeholders for an adviser.
15. ⛔ The owner and the client signer approve; an adviser reviews the terms; a person sends it.

**Change mode**
16. Open `references/change-request.md` in full. Add a `CR-nn` section: the ask word for word, a summary without "small", "quick", "just" or "tiny", the SOW line it touches (in, out or unclear), sizing at the owner's rates, and four options: accept and price, defer, swap (one named item of similar size leaves, never a must-have), decline.
17. Add the row to the change log section of this file; nowhere else.
18. ⛔ No work on the ask before a named client decider chooses an option in writing.

## Output
```markdown
# Scope and fee: [client label]
**Decision this serves:** [which option to offer / sign this scope / what to do with CR-nn]; **Decider:** [owner role; client signer role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/00-engagement/scope-and-fee-[slug]-v[n].md; Mode: [client / in-house / productised, pre-client]
The client buys: [checkable result] ([source line]); Axis: [named axis]
## 1. Options
| Row | Option 1 | Option 2 | Option 3 |
|---|---|---|---|
| Result | | | |
| Scope | | | |
| Leaves out | | | |
| Needs from client | | | |
| Rests on | | | |
| Adds over the one below | | | |
| Fee model | | | |
| Price | [set by owner] | [set by owner] | [set by owner] |
## 2. Decoy test (run after prices are set, on [date])
| Pair | Loses on all four? | Change made |
|---|---|---|
## 3. Fee model and why not hours
Recommended: [option] because [client priority, source line]. Why not hours: [2 to 3 sentences]
## 4. Statement of work, version [n]
Outcome: [one sentence] ([source]). Silence after the review period means: [chosen by owner and client]
| ID | Deliverable | Contains, format, passes when | Accepted by | Review period | Rounds | At acceptance: pass / fail, date |
|---|---|---|---|---|---|---|

Timeline (late client input moves every date that depends on it):
| Date | Designer delivers | Client provides | Owner (role) |
|---|---|---|---|

| Assumption | If it does not hold |
|---|---|

Not included (from option [n], diff result: [no difference / diff]): [list]
AI use and client data: see ai-with-clients, version [n]. Terms: [placeholders], check with a qualified adviser.
## 5. Change requests
[one CR-nn section per ask, from references/change-request.md]
## 6. Change log
| CR | Date asked | Ask (summary) | SOW line | In / out / unclear | Option chosen | Price | Chosen by (role) | Date chosen |
|---|---|---|---|---|---|---|---|---|
```
Private page, never shown to the client: `ux/00-engagement/_internal/scope-and-fee-[slug]-floor-v[n].md`, with the floor and negotiation tables from `references/fees-floor-negotiation.md` section 5.

## Evidence
- Client outcomes, value figures and asks are `[Said]` with source line or role and date. The owner's costs are `[Observed]` with the record; the floor and change sizing are `[Estimate]` with every input shown.
- The client's alternatives are `[Said]` with source, or `[Assumption]`.
- Counts show their base: "2 of 7 deliverables lack a pass criterion".

## Done when
- Options: every option differs in result or scope in one sentence, and the decoy test ran after the prices were set.
- Every price, rate, floor, walk-away, date and round is the owner's or `[set by owner]`, and the client file holds no internal figure.
- SOW: every deliverable has contents, a pass line, an accepting role, review period and rounds; silence is chosen; the won't list was diffed; every assumption has a trigger.
- Change: the SOW line is quoted, a swap names its item, the log row exists, and a named decider is waiting to choose.

## Never
- Never invent or suggest a market rate, a "typical" fee, a discount percentage, a date or a number of rounds.
- Never add a decoy option, a false deadline, an anchor or pressure wording, and never offer the same work for less money.
- Never write a deliverable as an open activity ("ongoing support"), or price a change at zero because AI made it fast.
- Tax, contract and payment terms: write the question and check with a qualified adviser.
- Never send options, a SOW or a change request; a person does.

## Next
**Next on the route:** ux-ai-with-clients, to state how AI is used on the work and to answer a price challenged because of AI. Add a `proposed` line to `ux/decisions.md` for each change decided.

## Sources
- Decoy effect: Joel Huber, John W. Payne and Christopher Puto, 1982, "Adding Asymmetrically Dominated Alternatives: Violations of Regularity and the Similarity Hypothesis", *Journal of Consumer Research* 9(1). Status: cited; not re-read for this kit (23.12.2026).
- Results and measurable standards: US Federal Acquisition Regulation, current edition (year not confirmed), *FAR 37.602 Performance work statement*. Status: cited; not re-read for this kit (23.12.2026).
- Break-even analysis: US Small Business Administration, year not confirmed, break-even guidance for small businesses. Status: cited; not re-read for this kit (23.12.2026).
- BATNA: Roger Fisher and William Ury, 1981, *Getting to Yes: Negotiating Agreement Without Giving In*. Status: cited; not re-read for this kit (23.12.2026).
- MoSCoW: Dai Clegg and Richard Barker, 1994, *Case Method Fast-Track: A RAD Approach*. Status: cited; not re-read for this kit (23.12.2026).
- Change control against a signed baseline: practitioner convention with no single originator, described in our own words.
