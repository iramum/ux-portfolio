---
name: ux-ai-with-clients
description: Produces one AI-with-clients file for a UX engagement, a statement of each task's AI mode and its human checker, client data by category against each tool, when the client is told and a service blueprint, then, when a client says "couldn't we just ask AI?" or "AI should make it cheaper", an honest task split, an activity map that counts the new work AI adds, proof marked shown or claimed, four options and reply drafts. "AI decides" is never an entry, and net saving counts measured rows only. Use when the user says "should I tell the client I use AI", "write my AI disclosure", "which client data can go into which tool", "my client thinks AI can do this", "they want a discount because I use AI", "run ux-ai-with-clients", or a client sets the work beside a chatbot. Not for an AI feature inside the product (use ux-ai-contract-and-evals) or setting the base price (use ux-scope-and-fee).
---

# AI with clients

Says where AI works in this engagement, who answers for each result and what happens to the client's data, and prepares the honest answer when the client doubts the work or the fee because AI exists.
**Rule above all:** describe what the designer really does, say first and fully what AI does well here, and never offer the same work for less money.

## When to use
- Statement mode: a proposal or SOW says nothing about AI, a client asks which parts a machine makes or where their recordings go, or asks for no AI on their work.
- Pushback mode: a client asks, often lightly, "couldn't we just ask AI?", asks for money off "because you use AI", or sets the quote beside a chatbot's output. Prepare-ahead: the designer wants the answer ready before the question comes.
- Question it answers: where does AI work, who checks it, what data goes where, and what honest answer goes back?

## When not to use
- A feature of the product itself is run by a model: ux-ai-contract-and-evals.
- Options, base fee, signed scope and change requests: ux-scope-and-fee.
- Contract clauses on AI written by the client's lawyers: write the questions and take them to an adviser.

## Before you start
Open in full: `ux/context.md`, the highest `ux/00-engagement/scope-and-fee-*.md` (and its private floor page in pushback mode), the highest `ux/00-engagement/ai-with-clients-*.md`, the designer's real tool list with each tool's data settings, and the time records of the jobs used as evidence. If `ux/context.md` is missing, say so and offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- The engagement's tasks, from the scope-and-fee file or listed by the designer. A task the designer has not marked gets the mode `[to confirm]` and the file is a first draft.
- Every AI tool used on the work, its plan or account type, what data could go into it. Any client policy, question or clause about AI or data, quoted.
- Pushback mode: the client's words exactly, the channel, who else will hear. Missing: the run is "prepared ahead", skips steps 8, 9 and 15, and writes no reply.
- Time records for recent jobs of the same kind, before and with AI (how many jobs is `[set by owner]`). Missing: every time is `estimate` and no net saving is stated. Proof from past jobs: missing, every value line reads "claimed, not shown". Opt-out prices and margin effects stay `[set by owner]`.
- **Solo:** `Mode: solo` (own product or portfolio piece): the statement covers how AI was used on the work as told on the case study or product page; "when told" rows become those pages; opt-out and pushback read "not applicable (solo)". The tasks come from the pages that say how the work was made (case study, README, product page), so a stopped scope-and-fee stub does not stop this skill. `Mode: in-house`: the client is the sponsor and the team, and the opt-out is a team decision.
**Stop rule:** stops only when the work cannot be named (no scope-and-fee file, no task list from the designer and, in solo mode, no page that says how the work was made); then it writes the file with an empty Tasks table and the question "which tasks does this engagement have?".

## Method
A task-by-task view that tells automation (the tool does the task) apart from augmentation (a person does it with the tool's help), after Handa and colleagues (Anthropic Economic Index, 2025), set out as a service blueprint (Shostack, 1984). How much to tell follows the transparency principle of the OECD AI Principles (2019). Pushback follows LAER (listen, acknowledge, explore, respond; Carew International) and separates the position from the interest behind it (Fisher and Ury, 1981); time is costed per activity, after time-driven costing (Kaplan and Anderson, 2004), and exposure is judged task by task (Eloundou and colleagues, 2023). It prevents three failures: a client who finds an AI step nobody mentioned, a designer who denies what AI visibly does, and a quiet discount that says the old price was never real.

## Workflow
1. ⛔ Stop rule check: can the work be named as tasks? If not, write the stub and stop.

**Statement mode**
2. List every task with its ID (`T-01`, `T-02`). Give each one mode: **none**, **assists** (a person does it, AI helps with a part), **drafts** (AI makes a first version, a person checks every line), or `[to confirm]`. Say what AI does well before what stays with the person.
3. Name the checker for each task by role (alone: the designer). A step with no human check today is written as it is.
4. Open `references/data-and-blueprint.md` in full. Fill the data table (each data category against each tool: allowed, with the client's written consent, never), a "never into any tool" row, and retention as stated in the tool's settings with the date read.
5. When the client is told: one row each for website, proposal, SOW and deliverable notes. Opt-out: what the client may ask for and what it changes, `[set by owner]`; the owner decides whether opt-outs are offered.
6. Blueprint: columns are client actions in order; one row per lane (frontstage, line of visibility, backstage with every AI step and who decides, support, failure and waiting from past jobs only). Lines I will not use, then adviser questions, each ending "check with a qualified adviser". Reread as the client and rewrite any line that blurs AI use.
7. ⛔ The owner approves the statement before it goes on a website or into a proposal; a person sends it.

**Pushback mode**
8. Write the client's words unedited, who said them and where. Name the interest behind them (fee, time, "we could do it ourselves", pressure from above, fairness), or the question that would find out.
9. Write what is true first, in one sentence with no "but".
10. For each task in the Tasks table fill "AI alone?": done well, with a person, or person only with the reason (a trade-off judgment, context only the client holds, accountability, cost of being wrong, access to users). Fill "done well" first and never move a task out of it to protect the fee. A task never tried with AI is marked `untested`, never "person only".
11. Open `references/activity-map.md` in full. Fill the activity table (old way, current way, measured with job ref or estimate) and the extra-effort table, one row per new activity AI brings. Net saving = old minus (current plus extra effort), from measured rows only; estimates listed apart.
12. List the work that has lost its full-price status. Proof items each marked `shown` (a past job) or `claimed, not shown`; claimed items stay out of the reply. Offer to show the workflow, using the blueprint.
13. Four options (names in the reference, section 6), each with its margin effect, cost to the owner and ask back. A concession with no ask back is struck.
14. ⛔ The owner chooses the option.
15. Draft a spoken reply (three to five sentences) and a short email in the order of the reference, section 5. A person says or sends it.

## Output
```markdown
# AI with clients: [client label]
**Decision this serves:** [what the client is told about AI and data / which option to offer back]; **Decider:** [owner role; client role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/00-engagement/ai-with-clients-[slug]-v[n].md; Mode: [client / in-house / solo]; Answerable person: [role]
## 1. Tasks
| ID | Task | Mode: none / assists / drafts / [to confirm] | What AI does | Checked by (role) | AI alone? done well / with a person / person only: reason / untested |
|---|---|---|---|---|---|
## 2. Client data
| Data category | [Tool 1] | [Tool 2] | Retention (as stated, date read) |
|---|---|---|---|
| Never into any tool | [categories] | | |
## 3. When you are told
| Place | Line |
|---|---|
| Website | |
| Proposal | |
| SOW | [pointer to the scope-and-fee version] |
| Deliverables | [note when AI shaped the substance] |
## 4. Opt-out
| You can ask for | Changes in time | Changes in price |
|---|---|---|
## 5. Lines I will not use, and questions for an adviser (each: check with a qualified adviser)
## 6. Service blueprint
| Lane | [client action 1] | [client action 2] | [...] |
|---|---|---|---|
| Frontstage | | | |
| Line of visibility | | | |
| Backstage (AI step, decided by [role]) | | | |
| Support (tools) | | | |
| Failure / waiting (past job) | | | |
## 7. Pushback: their words (or "prepared ahead")
> [exact, unedited]; [role]; [where]. Interest: [..]; What is true: [..]
## 8. Activity map (tables from references/activity-map.md, section 2)
Net saving, from measured rows: [time / not stated]; Estimates: [rows]
## 9. Lost its full-price status, and proof
| What the client gets | Past job | Shown / claimed, not shown |
|---|---|---|
## 10. Options
| Option | Client gets | Effect on margin | Cost to owner | Ask back |
|---|---|---|---|---|
## 11. Replies (drafts; a person says or sends)
Spoken: [..]
Written: [..]
```

## Evidence
- Modes, checkers and the client's words are `[Said]` with role and date. Tool settings are `[Observed]` if read in the tool on a date, else `[Assumption]`.
- Times are `[Observed]` with the job reference or `[Estimate]` with inputs; failure points and proof items are `[Observed]` with the past job.
- Counts show their base: "4 of 11 tasks use drafts mode", "net saving rests on 5 of 9 activities measured".

## Done when
- Statement: every task has one mode (or `[to confirm]`) and a checker by role; every tool is in the data table with a "never" row; each blueprint lane has its own row and no cell reads "AI decides"; every legal point is an adviser question.
- Pushback: "done well" was filled first and untested tasks are marked; extra effort has rows of its own; net saving rests on measured rows only; only shown proof reaches the reply; every concession has an ask back.

## Never
- Never hide, shrink or soften AI use, and never promise less AI or more checking than the designer practises.
- Never run down AI, the client's tools or how they use them.
- Never invent a time, a saving, a tool setting, an accuracy claim, a client result or a percentage.
- Never put real client records or user data into the file as examples, and never answer a legal question as advice.
- Never publish, say or send anything; a person does.

## Next
**Next on the route:** ux-problem-frame. Optional, forward: ux-ai-contract-and-evals if the product itself runs a model. A changed scope or charging model goes back through the router to the scope-and-fee file.

## Sources
- Automation and augmentation by task: Kunal Handa and colleagues, 2025, "Which Economic Tasks are Performed with AI? Evidence from Millions of Claude Conversations", Anthropic Economic Index. Status: cited; not re-read for this kit (23.12.2026).
- Service blueprint: G. Lynn Shostack, 1984, "Designing Services That Deliver", *Harvard Business Review*. Status: cited; not re-read for this kit (23.12.2026).
- Transparency: OECD, 2019, *Recommendation of the Council on Artificial Intelligence* (OECD AI Principles). Status: cited; not re-read for this kit (23.12.2026).
- Transparency duties: European Union, 2024, *Regulation (EU) 2024/1689 (Artificial Intelligence Act)*, Article 50, as a question for an adviser only. Status: cited; not re-read for this kit (23.12.2026).
- LAER: Carew International, year not confirmed, LAER model (listen, acknowledge, explore, respond). Status: cited; not re-read for this kit (23.12.2026).
- Interests behind positions: Roger Fisher and William Ury, 1981, *Getting to Yes: Negotiating Agreement Without Giving In*. Status: cited; not re-read for this kit (23.12.2026).
- Costing each activity by its time: Robert S. Kaplan and Steven R. Anderson, 2004, "Time-Driven Activity-Based Costing", *Harvard Business Review* (November 2004). Status: cited; not re-read for this kit (23.12.2026).
- Task-level exposure: Tyna Eloundou, Sam Manning, Pamela Mishkin and Daniel Rock, 2023, "GPTs are GPTs: An Early Look at the Labor Market Impact Potential of Large Language Models". Status: cited; not re-read for this kit (23.12.2026).
- What clients hire beyond the output: Clayton M. Christensen, Taddy Hall, Karen Dillon and David S. Duncan, 2016, "Know Your Customers' 'Jobs to Be Done'", *Harvard Business Review* (September 2016). Status: cited; not re-read for this kit (23.12.2026).
