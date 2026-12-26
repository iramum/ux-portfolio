---
name: ux-spec
description: Writes one spec file for one feature or release in two modes. Spec mode states the problem without solution words, goals each paired with a non-goal, numbered single-behaviour requirements (R-01) with a tester's check and a source, stories for real roles with Given/When/Then scenarios and an error path each, a states table and open questions. Handoff mode adds what developers build from: a status table that marks each screen final, in progress or not designed, flows, tokens and components by name, copy by copy-deck ID, accessibility notes and a ready check. Works from a design file or from built code. Use when the user says "write the PRD", "spec this feature", "user stories", "acceptance criteria", "write the handoff", "dev handoff", "is this ready to build", "run ux-spec", or engineers say the requirements are unclear or ask which file is the real one. Not for deciding what goes in the release (use ux-opportunity-and-scope) or writing interface copy (use ux-copy-deck).
---

# Spec

Makes one spec for one feature or release, precise enough to be tested, and then ready enough to be built without guessing.
**Rule above all:** every requirement is one behaviour with a tester's check and a source, a screen the status table does not mark `final` is not built, and a value nobody can find is written `unknown, ask [role]`.

## When to use
- Scope is agreed and design or engineering need one document: what problem, what is left out, what the product must do, what happens on errors and empty data, what is still open (spec mode).
- Design is done or nearly done and engineering needs to know what is settled per screen (handoff mode).
- The feature is already built and nobody wrote down how it behaves (built-behaviour mode: the code is the source).

## When not to use
- What goes in the release is still argued: ux-opportunity-and-scope first. A spec cannot settle scope.
- How success will be measured: ux-success-metrics. The spec links to it.
- Copy is not written yet: ux-copy-deck. The spec points at copy IDs and never writes copy.

## Before you start
Open in full: `ux/context.md` (missing: say so, offer to start it from `ux-kit-router/references/context-template.md`), the highest `v[n]` of `ux/03-define/opportunity-and-scope-*.md`, `ux/03-define/personas-*.md`, `ux/03-define/success-metrics-*.md` (later on the route; on a first pass the metric links read `[GAP: metrics not locked]`), `ux/04-design/copy-deck-*.md` (later on the route; until it exists every copy slot reads `placeholder, owner [role]`), every `ux/02-research/synthesis-*.md` (never a `ux/02-research/trace-*.md` audit), `ux/decisions.md`, the design-system token and component list, and the last `ux/03-define/spec-*.md`. Built behaviour: the code files of the feature, read to the last line. A missing file is named in the header and the lines that depend on it read `[GAP]`.

## Inputs
- Agreed scope with S-ids, primary user and workarounds; or, in built-behaviour mode, the built feature (priority reads "as built").
- Research with P-codes; personas with their tested or untested status. A problem resting only on `[Assumption]` sets Status to `draft, untested`.
- Readers by role and read-time limit `[set by decider]`; constraints (platforms, data, permissions, integrations, committed dates).
- Handoff mode: the design source (design file link, or the coded views when code is the design), the designer's status word per screen, copy deck IDs, token names, build owner and target date. Missing build owner: the file is a pre-handoff draft, `draft up to ⛔ step 15`.
- **Solo:** the designer is also decider and build owner; the walk-through at step 15 is done on purpose and marked `self-approved`. Status words still come from the designer's written words, never from how a screen looks.
**Stop rule:** stops only when there is neither an agreed scope nor a built feature to describe; then it writes `ux/03-define/spec-[slug]-v[n].md` with the problem as `[GAP]`, the candidate items found and their sources, and one line routing to ux-opportunity-and-scope.

## Method
Product requirements practice (Marty Cagan, SVPG, 2005), user stories (Mike Cohn, 2004), the INVEST checks (Bill Wake, 2003), Given/When/Then scenarios from behaviour-driven development (Dan North, 2006), a structured handover note with a definition-of-ready check (team practices, no single originator), accessibility criteria from WCAG 2.2 (W3C), and decisions linked instead of retold (Nygard, 2011). Prevents one failure: "fast" is read three ways, only the happy path is specified, and a developer builds from an old frame or a guessed value because nothing said which version was settled.

## Workflow
**Spec mode**
1. ⛔ Stop rule check: an agreed scope or a built feature. Neither: write the stub and stop.
2. Problem in user terms with evidence and P-codes. A screen, button or feature name in it is a solution that slipped in: move it to "Approach". Competitor facts go only under "Context", with source and date.
3. Goals, each with at least one non-goal a reasonable reader would expect to be included.
4. Requirements R-01, R-02: one behaviour each ("and" splits the row), a check a tester could run, a source (S-id, P-code, `DEC-nn`, or `[Observed: file:function]` for built behaviour), and the priority copied from the scope or "as built". Behaviour that depends on a model's output gets one row that points to the line IDs of the contract in ux-ai-contract-and-evals; this spec never restates that contract.
5. Open `references/spec-checks.md` in full. Scan for vague words; each hit gets a measurable definition with `[threshold set by owner]`, or becomes an open question.
6. Stories: "As a [role], I want [what they can do], so that [what they gain]", with the role from personas or `context.md`, never "a user". Scenarios: Given a starting state, When one event, Then a visible result; every story has an error path. Run the INVEST checks.
7. States table per screen, with the state list from the reference (the only list in this skill). Built behaviour: read each state from the code and cite `file:line`.
8. Open questions with owner role and due date; three likely disagreements; the completeness test printed; read time against the limit.

**Handoff mode**
9. Status table: every screen in scope gets one word from the designer's written words, `final`, `in progress` or `not designed`, and one link (a frame, or the coded view and its route). Names with "v2", "new", "old" or "copy" are flagged for renaming.
10. Flows per screen: where the user arrives from, where each action leads, what Back does. A path nobody designed reads `not designed`. Each rule cites its R-id; a rule with no R-id goes to open questions.
11. Tokens and components by their design-system names. A raw value is a deviation with its reason or `reason unknown, ask [designer]`. When the token set has no type or spacing tokens at all, say so once and list the raw values in one table. Motion as trigger, duration token, easing token.
12. Copy slots carry copy-deck IDs; text only in the design or the code is `placeholder, owner [role]`. Accessibility per screen: focus order, labels for icon-only controls, error announcement, contrast pairs, target size, reduced motion; a missing item is `not specified`.
13. Open `references/ready-check.md` in full and mark each item `present`, `missing` or `unclear`, sorted by what blocks the build first. No percentage.
14. Leak sweep: raw values, adjective motion, lorem text, "TBD" without an owner, any password, key or personal data.
15. ⛔ Walk the spec through with the build owner, who confirms the status table. Until then the status reads `draft up to ⛔ step 15`.
16. ⛔ Stop before publishing: name the target tool and location and wait for a yes. After handoff, log developer questions; an answer that changes the spec makes a new version with a change-log line. A shipped version is never edited.

## Output
```markdown
# Spec: [feature], version [n]
**Decision this serves:** approve this spec for build; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft, untested | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/03-define/spec-[slug]-v[n].md
Mode: spec / handoff / built behaviour; Readers: [roles]; Read-time limit: [set by decider]; Estimated: [minutes]
Sources: scope [v / as built]; design [link / coded views]; copy deck [v / missing]; design system [version / token set incomplete]
## Problem
[User, situation, obstacle; no solution words]. Evidence: [n of N], [P-codes], [tag]
## Context
[Constraints; competitor facts with source and date]
## Goals and non-goals
| Goal | Non-goal (not in this release) | Metric link |
|---|---|---|
## Requirements
| ID | One behaviour | Check a tester runs | Source | Priority (from scope / as built) |
|---|---|---|---|---|
## Stories
### ST-01 (traces to R-01) As a [role], I want [what they can do], so that [what they gain].
Scenario [name]: Given [starting state] When [single trigger] Then [visible result]
Scenario [name, error]: Given [starting state] When [the step that fails] Then [message shown, data kept, way out]
| Story | INVEST flag | Fix |
|---|---|---|
## States per screen (list in references/spec-checks.md)
| Screen | [one column per state] |
|---|---|
## Handoff: what is final
| Screen | Status (final / in progress / not designed) | Link or route | Notes |
|---|---|---|---|
### [Screen]
Flows: in from [..]; out to [..]; Back goes to [..]
| Item | Kind (rule / token / component / copy slot) | Value | R-id, name or copy ID | Deviation and reason |
|---|---|---|---|---|
Accessibility: focus order [..]; labels [..]; errors [..]; contrast [..]; target size [..]; motion [..]
## Ready check
| Item | present / missing / unclear | Blocks build? |
|---|---|---|
## Open questions and likely disagreements
| ID | Question or disagreement (reading A / reading B) | Owner (role) | Needed by | Blocks |
|---|---|---|---|---|
## Completeness test
[one result line per check]
## Developer questions and change log
| Date | Asked by (role) | Question or change | Answer | Version |
|---|---|---|---|---|
```

## Evidence
Tags: `[Observed]` and `[Said]` with P-codes in the problem; `[Observed: file:function]` or `[Observed: file:line]` for built behaviour; `[Assumption]` with its holder for untested roles and stakeholder asks; `[Hypothesis]` for expected outcomes; `[GAP]` for missing facts; `[SYNTHETIC]` and `[Invented]` never as a source. Counts read `n of N participants`. Any number in a requirement or check is opened at its source; a limit or timeout with no source reads `[set by engineering lead]`. Decisions are linked by `DEC-nn`, never retold.

## Done when
- The problem holds no solution words; every goal has a non-goal; every requirement is one behaviour with an R-id, a check and a source.
- Every story names a real role and has an error scenario with one event per When; every screen has a full states row.
- Handoff: every screen has one status word and one link; every rule has an R-id or sits in open questions; the ready check is filled item by item.
- Every open question names its owner role and due date; the build owner confirmed the status table, or the status says it waits.
- Nothing was published without a yes for that exact target.

## Never
- Never invent a requirement, user, quote, state, value, limit or copy line. Missing goes in as `unknown, ask [role]`, 🔴 `[to confirm: ...]` or `[GAP]`.
- Never set priority; copy it from the scope or write "as built".
- Never mark a screen final because it looks finished; only the designer's word makes it final.
- Never add OKRs or targets; success numbers live in ux-success-metrics.
- Never paste credentials, keys or real user data, or edit a shipped version in place.
- Never publish, share a link or post to a tracker without an explicit yes.

## Next
**Next on the route:** ux-success-metrics, to lock what "worked" means. Optional, forward: ux-copy-deck for any `placeholder` copy slot; ux-prototype or ux-usability-test to check the behaviour with people; ux-impact-readout once it ships.

## Sources
- Product requirements: Marty Cagan, "How to Write a Good PRD", Silicon Valley Product Group, 2005, and *Inspired: How to Create Products Customers Love*, 2008. The 2005 article is no longer at its address: its URL now redirects to the SVPG home page (checked 23.12.2026). Status: cited as the origin; not re-read for this kit (23.12.2026).
- User stories: Mike Cohn, *User Stories Applied: For Agile Software Development*, 2004. Status: cited; not re-read for this kit (23.12.2026).
- INVEST: Bill Wake, "INVEST in Good Stories, and SMART Tasks", XP123, 2003. Status: cited; not re-read for this kit (23.12.2026).
- Given/When/Then: Dan North, "Introducing BDD", 2006, and the Gherkin language of the Cucumber project. Status: cited; not re-read for this kit (23.12.2026).
- Definition of ready: agile team practice, no single originator. The Scrum Guide (November 2020) defines only a Definition of Done; "Definition of Ready" does not appear in it (checked 23.12.2026). Status: described generically.
- Accessibility criteria: W3C, *Web Content Accessibility Guidelines (WCAG) 2.2*, 2023. Status: cited; not re-read for this kit (23.12.2026).
- Linking decisions instead of retelling them: Michael Nygard, "Documenting Architecture Decisions", 2011. Status: cited; not re-read for this kit (23.12.2026).
- Design handover notes as a practice: common product practice, no single originator. Status: cited; not re-read for this kit (23.12.2026).
