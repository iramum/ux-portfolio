# Prototype: does a writer get from opening Commonplace to a first written line on a real morning?
**Decision this serves:** stop, revise or specify the morning loop for the next version; share the public demo as it is; **Decider:** owner (solo); **Needed by:** before the test week (date [GAP])
**Status:** draft up to ⛔ [step 4: pass line; step 16: the owner's yes on the share check]
File: ux/04-design/prototype-commonplace-v1.md; Built: yes, `index.html` with `data/latest.json`, served at the public demo address; Test or demo: demo, not a test

## Brief
**Question:** on a real writing morning, does a writer get from opening Commonplace to the first written line? **We believe that** writers who publish in several outlets **will** write a first line on mornings they open Commonplace **because** one screen replaces the places they open first. [Hypothesis]
**Measure:** mornings with a first written line out of mornings the product was opened, per writer, as counts (M-01 in `ux/03-define/success-metrics-commonplace-v1.md`); **Pass line:** [set by owner] (set on: not set); **Drop if:** [set by owner] (set on: not set)
**Participants:** group G1 from `ux/02-research/research-plan-commonplace-v1.md`, reached through [GAP]; n: five, the owner's number (`pdf/case-pdf.html:331`). The owner's own use is P0 (designer) and does not count.

Why "demo, not a test": the product was built before any pass line was written, and none has a date yet.

| Dimension | Fidelity | Why |
|---|---|---|
| Interactivity | high: notes, plans, bios and filters work in the browser [Observed: index.html] | the morning loop must be usable for a week |
| Visual finish | high | not under test; the question is about mornings, not looks |
| Content | invented: one demo writer's pieces and numbers [Invented] | a test week needs each writer's own pieces, which the demo cannot show; see "does not prove" |
| Navigation depth | all twelve menu screens built | only Today, Notes, Ideas and Calendar matter to the question |

| Layout | Structure difference |
|---|---|
| L-1 as built: Today opens on counts, numbers, then the latest note | numbers before the note |
| L-2 note first: Today opens on the composer and the latest note, counts below | the writer's own material before any count |
| L-3 plan first: Today opens on today's plan and its brief, everything else one tap away | the decision (what to write) sits at the top |

| Screen | Requirement IDs | Empty | Loading | Error | Partial | Full | No access |
|---|---|---|---|---|---|---|---|
| Today | R-05, R-06 | built (`index.html:402`) | missing | missing | missing | built | not needed: single user |
| Notes | none in the spec: shows a missing requirement | built: composer always shown | missing | missing: save failure shows success (`index.html:657`) | not needed | built | not needed |
| Calendar | R-01 to R-04 | built (`index.html:459`) | missing | missing | missing | built | not needed |
| Plan dialog | R-07 to R-09 | not needed | not needed | missing (`index.html:621`) | not needed | built | not needed |

| Part | Real / scripted / precomputed / picture | Visible to audience |
|---|---|---|
| Notes, plans, bio edits | real, stored in the browser only (`index.html:331`) | yes |
| Numbers, pieces, groups, alerts | precomputed: one data file made on 2026-11-25, `[Invented]` | yes, with no date on screen |
| Ideas and Empty head | precomputed [Invented] | yes |
| Write with AI | scripted: builds a brief to copy; no model runs (`index.html:513`) | yes: the dialog says "In the real version this opens your AI writing session" |
| Pick a cover, Queue actions, Refresh | scripted: "Demo:" toasts (`index.html:577`, `index.html:658-659`) | yes |
| AI rows | [GAP: no contract yet]; `ux/07-ai/` is later on the route | |

What this does not prove: that writers other than the owner want this morning; anything about real numbers from real outlets; that the scheduled job works for anyone else; that a brief pasted into a model gives a usable draft. Gap to production: the data job for other writers' accounts: owner (builder); outlet terms (A-06): owner; storage that survives a cleared browser: owner (builder).

## Results (after sessions)
| Input set (picked / random) | n of N passed | Notes |
|---|---|---|
| none: no sessions | 0 of 0 | |
Outcome: not run

## Share check, 2026-12-23, audience: public (portfolio); after the fact
The demo is already public. Checked after the fact on 2026-12-23. No secret and no real personal data were found, so the order of work starts at labels and indexing.
| Check | Result | How checked |
|---|---|---|
| Label (variant: portfolio) | missing on the app screens: the only line is in Settings, "In the demo everything runs on invented data" (`index.html:608`); the case pages carry it (`case.html:104`) | read every view function in `index.html` |
| Data shown, stored, sent | shown: invented writer, publication, pieces and numbers [Invented] (`README.md:5`); the demo profile email uses the reserved `example.com` domain; stored: notes, plans, photos and bio edits in the visitor's browser storage; sent: requests for Google Fonts (`index.html:11-12`) and the data file from the same host (`index.html:671`); no analytics script found | grep for script sources, fetch and storage calls |
| Client material | none: own product | |
| Secrets (kind only; revoked, replaced, removed; routed to) | not found by this search: no key, token or password pattern in the files or in the full git history | pattern search over files and `git log -p --all` |
| Access setting as shown, new setting, ends, removed by | static hosting from a public repository (`private: false`, served branch `main`, path `/`, read from the host's API); no end date: "kept public on purpose" needs the owner's yes | host API |
| Hosted version equals intended version | finding: the served branch `main` (commit 6897c99) is three commits ahead of the tag `v1-portfolio` (aa52b50); the hosted `index.html` and `day.html` match commit 6897c99 byte for byte | checksums of the live files against the local files; `git log v1-portfolio..main` |
| Indexing (robots, noindex) | `index.html`, `case.html`, `day.html` carry `noindex, nofollow`; `system.html`, `phone.html` and both PDF sources carry none, and the PDFs themselves cannot; no `robots.txt` at the host root (404) | grep for the robots tag; request for `/robots.txt` |
| Outbound links to real accounts | Darlings opens addresses under `medium.com/the-open-studio/` for invented pieces (`index.html:541`); the profile lists handles on Medium and Instagram; not checked: Medium answered 403 to an automated request; Instagram not tried | request to the Medium address |
| Quick look: contrast, keyboard | contrast and keyboard: handed to `ux/05-test/accessibility-review-commonplace-v1.md`; not done here | |
Opening words: "This is a portfolio prototype of Commonplace, a workspace for writers. Look at the morning screen, Notes and the calendar. Every writer, piece and number is invented, and the data is frozen on 25 Nov 2026; Write with AI only prepares a brief. It stays public as part of my portfolio." Approval: pending (owner)
