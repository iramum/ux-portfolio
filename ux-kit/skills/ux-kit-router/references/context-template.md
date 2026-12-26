# Project files template for ux-kit-router

Read in full at step 1, before `ux/context.md` or `ux/decisions.md` is written. Every skill in the kit opens `ux/context.md` first, so its headings stay fixed: a skill looks for a heading by name. Fill a field only with the user's own words or a file they pointed to, and write the source next to it. Unknown stays `[GAP]` with the question that would close it. Examples use an invented clinic booking app.

## 1. `ux/context.md`

```markdown
# Project context: [product label]
Started: [date]; Last changed: [date]; Changed by: [role]

## Mode
[client / in-house / solo]
- client: a paying client, a contact and a signer outside the designer's team. Stage 0 runs.
- in-house: the designer works inside the organisation that owns the product. Stage 0 is skipped.
- solo: one person holds every role (own product, side project, portfolio piece). Stage 0 is skipped; every `⛔` is answered by that person and marked `self-approved`.

## Product
- What it is, in one sentence: [words, source]
- Built already: [no / yes: where the code, screens or data live]
- Has a feature run by an AI model: [no / yes: which]

## Users
- Who uses it, by situation or role, never by name: [words, source]
- Research done so far: [none / list with dates and files in ux/evidence/]

## Who decides what
| Decision area | Decider (role) | Source |
|---|---|---|
| Scope and priorities | [role] | [where it was stated] |
| Money and fees | [role] | |
| Research plans and participants | [role] | |
| Copy and legal wording | [role] | |
| Release and publishing | [role] | |
In solo mode every row reads "owner (solo)".

## Constraints
- Dates that are fixed, and why: [date, reason, source]
- Platforms, systems, rules: [list, source]
- Budget or appetite: [set by owner]

## Words
- Use: [the users' and the client's own terms]
- Avoid: [terms that confuse or that the client rejected]

## Existing material
| Path | What it is | Date | Counts as |
|---|---|---|---|
| [file outside the ux folder] | [page, prototype, deck, data file] | [date] | source only, not an exit artifact |

## Open questions
- [GAP] [question] -> [role] by [date]
```

Rules:
- `Mode` is the only field the router asks for directly. It never picks a mode for the user.
- A field the user leaves open stays `[GAP]`; the skill that needs it marks its own lines.
- Real names, contact details and identifiers of people never go in. Roles and P-codes only.

## 2. `ux/decisions.md`

```markdown
# Decisions: [product label]

| ID | Decision | Options considered | Downside accepted | Decider (role) | Date | Revisit when | Status |
|---|---|---|---|---|---|---|---|
| DEC-01 | [what was decided] | [at least two, or "none named" + GAP] | [what gets worse] | [role] | [date] | [observable trigger] | proposed / accepted / superseded by DEC-nn |
```

Rules:
- One status vocabulary: `proposed`, `accepted`, `superseded by DEC-nn`. Only the named decider moves a line to `accepted`; in solo mode the owner does, and the row says `self-approved`.
- A decision rebuilt from older material keeps the date of that material and says where it came from. A date that cannot be found is `[GAP]`, never guessed.
- A line is never deleted or rewritten. A changed decision gets a new line, and the old one is marked superseded.
- Any skill may add a `proposed` line. No skill marks a line `accepted` on its own.
