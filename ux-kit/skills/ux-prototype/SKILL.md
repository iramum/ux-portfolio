---
name: ux-prototype
description: Briefs one prototype so it answers one question, then checks it before any link leaves the team. Brief mode writes a test card, one observable measure, a pass line set and dated before the first session, fidelity per dimension, 2 to 3 structural layouts, a states table, a real versus faked table and what it does not prove; share mode checks the label, the data shown, stored and sent, secrets in files and history, link access, the hosted version and indexing. No pass line, no test; no named yes, no link. Use when the user says "brief a prototype", "what should we prototype", "let's mock this up and test it", "can I send this prototype", "share the prototype link", "is this safe to show the client", "run ux-prototype", or a demo is about to go to people outside the team. Not for the session plan and script (use ux-usability-test) or a full accessibility audit (use ux-accessibility-review).
---

# Prototype

Defines what a prototype must prove and how it will be judged, then makes sure the link shows only what it should.
**Rule above all:** a pass line set and dated before the first session, or the prototype is a demo; a named person's yes before the link leaves, or it stays closed.

## When to use
- **Brief mode:** a team wants to "just build a quick prototype" and nobody has said what it should answer; or a risky assumption or a `[GAP]` from a comparison needs evidence; or an AI feature will be shown on hand-picked examples. It also runs after the build (step 3).
- **Share mode:** a link is about to go to a client, participants, another team or the public; or it is already public and nobody checked.
- It answers: what single question does this answer, what counts as a yes, and if this link reached the wrong person, what would they see and do?

## When not to use
- Tasks, script and session analysis: ux-usability-test.
- A full WCAG check: ux-accessibility-review.
- A production release: the product's own engineering and security review, not this check.

## Before you start
Open in full: `ux/context.md` (segment, who approves sharing, client rules on material), the highest `ux/04-design/ideas-and-options-*.md`, `ux/03-define/spec-*.md` (requirement IDs R-01), `ux/decisions.md`, for AI features the highest `ux/07-ai/ai-contract-and-evals-*.md` (later on the route; until it exists the AI rows of the real versus faked table read `[GAP: no contract yet]`), and the highest `ux/04-design/prototype-*.md` for this prototype. In share mode also get the list of screens and every file and folder the prototype uses. Missing `context.md`: offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- Brief mode: the question or the assumption it tests; target users and how they are reached; tool and time to build. Pass line, drop condition, sample size and deadline are each `[set by <role>]`.
- Share mode: the link, the tool or host, the audience and for how long; the approver's role (missing: `🔴 [to confirm: approver]`); access end date `[set by role]`.
- No requirement IDs: `🔴 [to confirm: requirement IDs]` and the run goes on. No brief when share mode starts: steps 1 to 3 of brief mode run first, from the build.
- **Solo:** in `Mode: solo` the owner sets the pass line and approves sharing as `self-approved`. A public portfolio link uses the portfolio label and the after-the-fact order (step 10) when it is already live.
**Stop rule:** stops only when there is neither a question for the prototype nor a built prototype to look at; then it writes the file with the decision block, "No question and no build yet", and the question to the user that would give one.

## Method
Test card (Strategyzer, 2015): belief, test, measure, criterion, written before the test. Fidelity as separate dimensions (McCurdy et al., CHI 2006; NN/g, 2016). What prototypes prototype (Houde and Hill, 1997): role, look and feel, or implementation. For sharing: least privilege (Saltzer and Schroeder, 1975), config kept out of code (Twelve-Factor App, 2011) and the OWASP Secrets Management Cheat Sheet, data minimisation (UK ICO), and a quick look against WCAG 2.2 (W3C). Prevents a polished demo that convinces the room and answers nothing, and a test link that exposes a real customer list, a working key or unreleased material.

## Workflow
1. ⛔ Stop rule check: a question, or a build to look at. Missing both: write the stub and stop.

**Brief mode**
2. One question; split at "and". Test card: "We believe that [users] will [behaviour] because [reason]", one card per belief. One measure people can be seen doing; opinions are not a measure.
3. Already built: fill the layouts, states and real versus faked rows from the build, cite `[Observed: file:line]`, and mark the brief "demo, not a test" unless a pass line was dated before any session.
4. ⛔ The owner sets the pass line and the drop condition, each with the date set, before the first session. Missing: the brief stays "demo, not a test", Status `draft up to ⛔ step 4: pass line`.
5. Participants: real target users only. Simulated reactions are `[SYNTHETIC]`; the designer's own use is `P0 (designer)`. Neither counts toward the pass line.
6. Fidelity per dimension (interactivity, visual finish, content, navigation depth), each with one reason tied to the question.
7. 2 to 3 layouts that differ in structure (order of steps, where the decision sits, what is shown first). Colour or spacing changes do not count.
8. States table per screen: empty, loading, error, partial, full, no access; each designed, missing or not needed with a reason. Requirement IDs on each screen; a screen with none is out of scope or shows a missing requirement.
9. Real versus faked: what works, what is scripted, what is a picture. Model output made in advance and stored is "scripted (precomputed)", tagged `[Invented]`, and is not an AI result. Only when a model runs at test time, open `references/ai-inputs.md` in full and report picked and random inputs apart. Then "what this does not prove" (never empty) and the gap to production by owning role, no dates. Allowed outcomes after the test: stop, revise, specify for build.

**Share mode**
10. Already public: first revoke any secret found, then remove real data, then fix label, indexing and access. Write "checked after the fact on [date]".
11. Open `references/how-to-look.md` in full. Label on every screen, using the variant for this audience. Copy the real versus faked table and make sure the audience will see it.
12. Data walk: for each screen, file and recording, what is shown, stored and sent, and whether invented, masked or real; unknown counts as real. Client material: cleared, recreated or removed.
13. Secrets in files, history and tool settings (describe, never paste a value): revoke, replace, remove, in that order, routed to the engineering or security lead. "Not found" means "not found by this search".
14. Access and hosting: the sharing setting word for word, the narrowest setting that works, end date and the role who removes it; the hosted version against the intended version (tag, commit or file date); indexing (robots, noindex); outbound links to real third-party accounts.
15. Quick look: contrast on the main screens and one keyboard-only pass; it is never called an audit. Draft the opening words: what it is, what to look at, what is faked, when access ends.
16. ⛔ The approver reads the check and says yes or no. The skill never shares, sends or changes access itself.

## Output
```markdown
# Prototype: [question in plain words]
**Decision this serves:** [stop / revise / specify this direction; share with audience]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/04-design/prototype-[slug]-v[n].md; Built: [not yet / yes, where]; Test or demo: [test / demo, not a test]

## Brief
**Question:** [one]. **We believe that** [users] **will** [behaviour] **because** [reason]. [Hypothesis]
**Measure:** [observable]; **Pass line:** [set by role] (set on [date]); **Drop if:** [result] (set on [date])
**Participants:** [segment, how reached, n set by role]

| Dimension | Fidelity | Why |
|---|---|---|

| Layout | Structure difference |
|---|---|

| Screen | Requirement IDs | Empty | Loading | Error | Partial | Full | No access |
|---|---|---|---|---|---|---|---|

| Part | Real / scripted / precomputed / picture | Visible to audience |
|---|---|---|

What this does not prove: [list]. Gap to production: [work item: owning role; no dates]

## Results (after sessions)
| Input set (picked / random) | n of N passed | Notes |
|---|---|---|
Outcome: stop | revise | specify

## Share check, [date], audience: [who]; [before sharing / after the fact]
| Check | Result | How checked |
|---|---|---|
| Label (variant: review / portfolio) | | |
| Data shown, stored, sent | | |
| Client material | | |
| Secrets (kind only; revoked, replaced, removed; routed to) | | |
| Access setting as shown, new setting, ends, removed by | | |
| Hosted version equals intended version | | |
| Indexing (robots, noindex) | | |
| Outbound links to real accounts | | |
| Quick look: contrast, keyboard | | |
Opening words: [four parts]. Approval: yes / no by [role] on [date] / pending
```

## Evidence
- Results are "n of N" with base and date; only sessions with real target users count. A picked-input result is never quoted without the random-input result beside it.
- Each check row says how it was checked; "not checked" with a reason is allowed, an invented result is not. Data of unknown origin is treated as real.
- Tags from the kit list; built behaviour is `[Observed: file:line]`.

## Done when
- One question, one card per belief, one observable measure, and a dated pass line before the first session, or the brief says "demo, not a test".
- Every screen has requirement IDs and a full states row; "does not prove" and the gap list are filled.
- Every data item is invented, masked or removed; every secret found was revoked, replaced and removed in that order.
- Access has an exact setting, an end date and an owner; the hosted version and indexing are checked; the approver's answer is recorded or the status names the waiting step.

## Never
- Never set or move the pass line after seeing results, and never write "ship the demo" as an outcome.
- Never count `[SYNTHETIC]` reactions or the designer's own use as participants, or report AI results on picked inputs alone.
- Never share, send or open access before the recorded yes, and never paste a secret's value anywhere.
- Never treat "the search found nothing" as proof of no secrets, or call the quick look an accessibility audit.

## Next
**Next on the route:** ux-copy-deck, for the strings of the prototyped flow. Optional, forward: ux-usability-test turns the brief into tasks and a script once the link is cleared; ux-accessibility-review if the quick look found issues; ux-ai-contract-and-evals receives the frozen random input set for a model feature.

## Sources
- Test card. Strategyzer (Alexander Osterwalder and colleagues), 2015, "Validate your ideas with the Test Card". Status: cited; not re-read for this kit (23.12.2026).
- Fidelity dimensions. Michael McCurdy and colleagues, 2006, "Breaking the Fidelity Barrier" (CHI). Status: cited; not re-read for this kit (23.12.2026).
- Low and high fidelity. Nielsen Norman Group, 2016, article on low vs high fidelity prototypes. Status: cited; not re-read for this kit (23.12.2026).
- Prototype roles. Stephanie Houde and Charles Hill, 1997, "What do Prototypes Prototype?". Status: cited; not re-read for this kit (23.12.2026).
- Least privilege. Jerome Saltzer and Michael Schroeder, 1975, "The Protection of Information in Computer Systems". Status: cited; not re-read for this kit (23.12.2026).
- Config outside code. Adam Wiggins, 2011, "The Twelve-Factor App", section "Config". Status: cited; not re-read for this kit (23.12.2026).
- Secrets. OWASP, "Secrets Management Cheat Sheet", year [GAP]. Status: cited; not re-read for this kit (23.12.2026).
- Data minimisation. UK Information Commissioner's Office, guidance on the data minimisation principle, year [GAP]. Status: cited; not re-read for this kit (23.12.2026).
- Accessibility. W3C, 2023, "Web Content Accessibility Guidelines (WCAG) 2.2". Status: cited; not re-read for this kit (23.12.2026).
