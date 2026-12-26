# Project context: Commonplace v1
Started: 2026-12-23; Last changed: 2026-12-23; Changed by: owner (solo)

## Mode
solo
- solo: one person holds every role (own product, side project, portfolio piece). Stage 0 is skipped; every `⛔` is answered by that person and marked `self-approved`.
- This example runs stage 0 anyway, by the owner's choice to show the whole route on one product: see DEC-01 in `ux/decisions.md`.

## Product
- What it is, in one sentence: "A workspace for writers who publish on Medium: notes, ideas, calendar and the life of every published piece in one place." (source: `README.md:3`)
- Built already: yes. A static page that reads one data file: `index.html` (the app), `data/latest.json` (demo data made by `make_demo_data.py`), case pages `case.html` and `day.html`, a design system page `system.html`, PDFs in `pdf/`. Version read: commit 6897c99 (2026-11-26); the public site serves the same bytes for `index.html` and `day.html` (checksums compared 2026-12-23). The portfolio tag `v1-portfolio` points three commits earlier (aa52b50). Every `file:line` in this project refers to commit 6897c99.
- Has a feature run by an AI model: no model runs inside v1. "Write with AI" builds a brief to copy into a model the writer runs elsewhere (`index.html:510-515`). Stage 7 applies in external-model mode.

## Users
- Who uses it, by situation or role, never by name: writers who publish on Medium and contribute to digital magazines, three or four pieces a month next to other work (`case.html:99`, `case.html:121`). The writer shown in the demo is an invented persona (`README.md:5`, `day.html:208`).
- Research done so far: none with users. The case page says "Desk research in November 2026: 34 sources and a Google Trends check. No interviews and no user tests yet." (`day.html:331`). The research notes it refers to are not in v1: [GAP].

## Who decides what
| Decision area | Decider (role) | Source |
|---|---|---|
| Scope and priorities | owner (solo) | `case.html:104` "Personal tool" |
| Money and fees | owner (solo) | |
| Research plans and participants | owner (solo) | |
| Copy and legal wording | owner (solo) | |
| Release and publishing | owner (solo) | |

## Constraints
- Dates that are fixed, and why: none found in v1. [GAP]
- Platforms, systems, rules: static page, vanilla JS, no build (`README.md:8`); notes, plans and bios kept on the device in the demo (`pdf/case-pdf.html:177`); the app page is `noindex, nofollow` (`index.html:6`). v1 is frozen as a portfolio version and is not changed by this project.
- Budget or appetite: [set by owner]

## Words
- Use: Commonplace, Darlings, seeds, pieces, notes, plans (`case.html:195`: "The product borrows words writers already use instead of dashboard words.")
- Avoid: dashboard words (same line). [GAP] which ones, by example.

## Existing material
| Path | What it is | Date | Counts as |
|---|---|---|---|
| `index.html` | the app, 675 lines | 2026-11-26 (commit) | source only, not an exit artifact |
| `data/latest.json` | demo data, `demo: true`, generated 2026-11-25T12:52:15Z | 2026-11-25 | source only |
| `case.html` | case study, long web version | 2026-11-26 | source only |
| `day.html` | case study, "one day" version with desk research summary | 2026-11-26 | source only |
| `pdf/case-pdf.html`, `pdf/Commonplace-case.pdf` | case study as a PDF, with "What I would test" | 2026-11-26 | source only |
| `system.html` | design system page | 2026-11-26 | source only |

## Open questions
- [GAP] Where are the desk research notes behind `day.html:331`? -> owner by 2026-12-30
- [GAP] What is this project for: the next version of the product, or a stronger case study? -> owner by 2026-12-30
- [GAP] Is there any appetite (hours per week) for the next version? -> owner by 2026-12-30
