---
name: ux-copy-deck
description: Builds a copy deck for one flow, with one row per string (id, screen, type, visible label, copy, character limit, longest realistic version, status, approver), an errors table that pairs every message with its cause and next step, an empty states table, and say/avoid terms read from ux/context.md. Also has a plain-language edit mode that keeps locked items unchanged and gives a reason for every edit. Use when the user says "write the microcopy", "make a copy deck", "our error messages are useless", "simplify this text", "run ux-copy-deck", or strings are being written straight into designs or code. Not for long-form content strategy or marketing copy, or a full screen-reader audit (use ux-accessibility-review).
---

# Copy deck and plain-language edit

Puts every string of one flow in one table, so wording, limits and approval are checked in one place before build.
**Rule above all:** a string is done only when its longest real version fits and a named person has approved it.

## When to use
- Strings live only in design files or in code and drift between screens.
- Error messages say what went wrong for the system, not what the person should do next.
- A text needs to be easier to read without changing what it commits to (edit mode).

Question it answers: what does each screen say, does it fit, and who signed off?

## When not to use
- Marketing pages, campaigns, articles: those are content work, not interface strings.
- Translating the product: the deck is an input to that work, not the work.
- Auditing contrast or screen-reader labels in full: ux-accessibility-review.

## Before you start
Open `ux/context.md` in full: words to use and avoid, product names, who approves copy. Open the screens or flow notes (the highest `v[n]` of `ux/04-design/prototype-*.md` and `ux/03-define/spec-*.md` if they exist), the last `ux/04-design/copy-deck-*.md` for this flow, and any fixed legal or policy strings. **Built flow:** the flow exists only as code or a running page; read the strings from the code and cite `[Observed: file:line]`. No say/avoid list in context.md: write 🔴 [to confirm: terms] and ask the owner of context.md.

## Inputs
- The flow and its screens (names, IDs, or files when built).
- Character limits per component `[set by design or engineering lead]`; never assume one. A field that grows with its content (a textarea, a wrapping card) reads `[no limit: grows]`, and its check is "wraps without clipping or overlap" instead of "fits".
- Real data for longest values: longest names, addresses, amounts, dates in the supported formats. Only demo data exists: use it, tag it `[Invented]`, and mark every longest version "from demo data, to confirm on real data".
- Failure causes, for the errors table: confirmed by engineering, or read in the code (`[Observed: file:line]`).
**Solo:** in `Mode: solo` the designer is the copy approver and signs `self-approved`; legal and policy strings still go to a qualified adviser.
**Stop rule:** stops only when no flow is named (no screens, no files); then it writes `ux/04-design/copy-deck-[slug]-v1.md` with the decision block, empty tables and the question "which flow, which screens?".

## Method
- Error message guidance (Nielsen, 2001, as the origin; the current Nielsen Norman Group article by Neusesser and Sunwall, 2023; GOV.UK Design System "Error message" pattern): say what happened in plain words, say how to fix it, keep what the person typed, show it next to the field.
- Plain language (Digital.gov plain language guides; ISO 24495-1:2023): the reader, short sentences, common words, active voice.

Prevents: strings that read well in the design file and break on real data, and errors that leave people stuck.

## Workflow
1. ⛔ Stop rule check. Copy the terms from `ux/context.md` into the say/avoid table. Use only "say" terms in the deck.
2. Give every string an ID tied to its screen (`book.confirm.title`). One row per string, buttons and hints included.
3. Label column: for every input, note the visible label. A field whose only label is a placeholder reads "placeholder only" and goes to ux-accessibility-review as well.
4. Write each string. Buttons name the action ("Book this slot"); "Submit", "OK" and "Click here" are not allowed.
5. Fill the limit from the component spec, `[no limit: grows]`, or `[set by role]`. Do not guess a limit.
6. Build the longest realistic version from the longest real values, not from lorem ipsum. Over the limit, or clipping in a growing field: add the row to the over-limit list with a proposed fix.
7. Errors: one row per cause. Cause read in code: cite the line. Cause not confirmed: write "cause not confirmed" and a question for engineering. A failure the code hides (no message, or a success message on failure) is an error row too. Every message says the next step and keeps the person's input.
8. Empty states: for each list or view that can be empty, say why it is empty (first use, no results, cleared, no access) and the one action that helps.
9. ⛔ Set status `draft` and leave the approver blank until the copy approver from context.md signs. Only that role moves a string to `approved`.
10. Edit mode: open `references/plain-language-passes.md` in full and run its passes.

## Output
```markdown
# Copy deck: [flow]
**Decision this serves:** [approve strings for flow before build]; **Decider:** [copy approver role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/04-design/copy-deck-[slug]-v[n].md; Source of strings: [design file / code, files read]; Longest values from: [real data / demo data [Invented]]

## Terms
| Say | Avoid | Why (source in context.md) |
|---|---|---|
## Strings
| ID | Screen | Type | Visible label (or placeholder only) | Copy | Limit (or no limit: grows) | Longest realistic version | Status | Approver |
|---|---|---|---|---|---|---|---|---|
## Errors
| ID | Cause (confirmed / read in code file:line / not confirmed + question) | Message | Next step | Where shown |
|---|---|---|---|---|
## Empty states
| ID | View | Why empty | Message | Action |
|---|---|---|---|---|
## Over limit
| ID | Length vs limit, or clipping | Proposed fix |
|---|---|---|
```
Saved as `ux/04-design/copy-deck-[slug]-v[n].md`. Edit mode writes `ux/04-design/copy-deck-[slug]-edit-v[n].md`, which opens with the decision block, then `Locked items unchanged: n of n`, then the edit table (before, after, reason).

## Evidence
A claim that people misread a string needs a tag: `[Observed]` from a session, `[Said]` from feedback, or `[Assumption]`. A string or cause read in code is `[Observed: file:line]`. Counts keep their base ("4 of 7 participants missed the hint"). Never invent a cause for an error; read it in the code or ask engineering. Legal strings are copied exactly and any proposed change to them carries the note "check with a qualified adviser" before it reaches the deck.

## Done when
- Every string on the flow's screens has a row, and every row has a limit, `[no limit: grows]` or `[set by role]`.
- Every input has its visible label noted, and placeholder-only labels are flagged.
- Every longest realistic version is built from real values (or demo data, marked) and fits, or sits in the over-limit list.
- Every error has a next step, and every unconfirmed cause has a question to engineering.
- Edit mode shows `Locked items unchanged: n of n` with both numbers equal, and a reason on each edit.

## Never
- Never use "Submit", "OK" or "Click here" as a button label.
- Never change a locked item in edit mode: numbers, names, dates, legal strings, say-list terms.
- Never mark a string approved without the named approver.
- Never blame the person in an error message.

## Next
**Next on the route:** ux-heuristic-review, on the flow with its strings in place. Optional, forward: ux-accessibility-review for labels, hints and errors; ux-usability-test for strings whose meaning is `[Assumption]`. Approved string IDs reach the spec's next version through the router.

## Sources
- Error messages, origin: Jakob Nielsen, 2001, "Error Message Guidelines", Nielsen Norman Group. Status: cited; not re-read for this kit (23.12.2026).
- Error messages, current article: Tim Neusesser and Evan Sunwall, 14 May 2023, "Error-Message Guidelines", Nielsen Norman Group (a new article, not a revision of the 2001 text). Status: byline and date checked 23.12.2026; body not re-read for this kit.
- Error message pattern: GOV.UK Design System, "Error message" component guidance, year [GAP]. Status: cited; not re-read for this kit (23.12.2026).
- Plain language: Digital.gov, plain language guides. The former plainlanguage.gov guidelines page now redirects there, and the original "Federal Plain Language Guidelines" (PLAIN, 2011) are archived in the PlainLanguage.gov GitHub repository. Status: redirect checked 23.12.2026; guides not re-read for this kit.
- Plain language standard: ISO, 2023, *ISO 24495-1:2023 Plain language, Part 1: Governing principles and guidelines*. Status: cited; iso.org not opened (returns 403), not re-read for this kit (23.12.2026).
