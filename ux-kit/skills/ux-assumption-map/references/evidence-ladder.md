# Evidence ladder

Open this in full at step 5 of ux-assumption-map. Each claim gets one level: the highest level whose test it passes. Write what the evidence is and where it lives next to the level.

| Level | What counts | Example (clinic booking app) | What does not count at this level |
|---|---|---|---|
| 1 Opinion | Someone believes it. Includes the founder, a senior lead, a vote in a meeting, a slide | "Patients want to rebook in one tap," said the product lead | Repeating it louder, or more people agreeing |
| 2 Anecdote | One or a few stories from real people, unsystematic: a support ticket, a sales call note, a comment | Two tickets in May ask how to move an appointment | A count drawn from anecdotes as if it were a rate |
| 3 Market data | Figures about a wider group, gathered by others: published surveys, industry reports, public statistics | A national survey on how people book doctor visits, with its method and year | A vendor's marketing figure without a method; a rival having the feature |
| 4 User study | Our own planned research with real people: interviews, usability sessions, a survey we ran | In [n] of [N] sessions, patients looked for "change" on the confirmation screen | Sessions where a model played the patient |
| 5 Real-usage test | Behaviour in the live product or a live test: analytics, an A/B result, a fake-door click count, a pilot | [n] of [N] visitors to the confirmation screen tapped a rebook link during the test window (export, date) | A test whose pass line was set after the results |

## Always rated as level 1, whatever they look like
- A competitor or a well-known app has the feature.
- A confident statement by anyone senior.
- A team vote, a workshop sticky count.
- Any answer produced by a model playing a user, a persona or a "synthetic" panel (tag `[SYNTHETIC]`).
- Demo personas, sample data or a designed flow made up by a person (tag `[Invented]`).
- A quote that nobody can trace to a session file.

## Two checks before a rating above 2
1. **Is it about the same people in the same situation?** Data about a different group, market or year is one level lower, or stays at its level with the gap written down.
2. **Is it independent?** Three notes from one participant are one source. Two articles quoting one survey are one survey.

## Where level 3 sits on the map
Level 3 has its own column on the map ("market data"). An important claim at level 3 is "check fit": if it passed check 1 above it is watched, if not it goes to research first. A published report is tagged `[Observed]` with report, publisher, year and base.

## Writing the rating
`A-04; Level 4; usability round 2, sessions P3, P5, P7 (ux/evidence/round2/), 11.03; [n] of [N] participants`
