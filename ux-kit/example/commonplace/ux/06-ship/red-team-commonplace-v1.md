# Red team: the Commonplace case page (`case.html`), 2026-12-23
**Decision this serves:** whether the case page can stay public as it is while v1 is frozen (DEC-03), and what the next case must change; **Decider:** owner (solo); **Needed by:** before the case is sent with a job application [GAP: date]
**Status:** draft up to ⛔ [step 5: user reasons for the pre-mortem pending; step 7: the question the owner hopes nobody asks; step 11: the owner decides what to change]
File: ux/06-ship/red-team-commonplace-v1.md
Read as: a hiring reader, accountable for whom the team hires, reading a portfolio cold; Other readers: a writer who might try the tool; a design peer; Linked artefacts read: the demo (`index.html`, `index.html?tab=notes`, both linked from `case.html:93` and `case.html:220`) with its data file. `day.html` and the PDF are not linked from this page; their claims are in `ux/02-research/trace-commonplace-v1.md`.

No brief or request exists: the case is self-initiated. Step 6 uses the hiring reader's likely questions as "their words".

## First read (three lines)
- What they now believe: a designer built a working writing tool for themself with AI-assisted coding, then turned it into a general product shown on invented data.
- What they will ask first: did any writer other than the author use or test it, and how do you know the morning got better?
- Whether they would decide: they would decide to talk, on the craft and the build; they could not decide on outcomes, because the page offers none beyond the author's own morning.

## Assumptions the plan rests on
| Assumption | Supports it | Argues against it | Tag |
|---|---|---|---|
| The demo does what the page says | most screens match (trace C-13 to C-15, C-22) | the calendar promise fails on the demo (`case.html:175` against `index.html:361-365`, C-10); the Today labels name other metrics (C-12) | [Observed] |
| The reader can tell the invented data from real data | `case.html:104` "demo on invented data"; `case.html:114` says the writer and every number are invented | the app screens carry no label except one line in Settings (`index.html:608`); a visitor who opens the demo first sees numbers with no date and no label | [Assumption] (A-08) |
| The product helps writers other than the author | the author's own account (`case.html:112-113`) | 0 of 0 interviews and tests (`ux/02-research/synthesis-commonplace-v1.md`); the long case never says so (trace: hedge lost) | [Assumption] |
| A reader values a solo build made with AI-assisted coding | none on file | none on file | [Assumption] |

## Strongest case against
A fair sceptic would say: this is a well-made personal tool and a page that describes it in the language of a product study, without the study. The jobs, the readers and the decisions are written as if writers had been asked, but nobody other than the author was. The one outcome, "The morning is one screen now" (`case.html:217`), is the author's, and the one promise a visitor can check in a minute, that a missed plan turns red, does not hold on the demo the page links to. The work shows craft and range; it does not yet show that the author tests ideas before building them.

## Claims traced
| Claim | Where (document or linked artefact, line) | traced / untraced: source not in reach / source or remove |
|---|---|---|
| "Built with AI-assisted coding (Claude Code)" | `case.html:102` | untraced: source not in reach (owner's account); `day.html:191` names Figma too (C-01, C-02) |
| "The writer ... and every number, note and quote in the demo are invented" | `case.html:114` | traced (`README.md:5`) |
| "The loop has eight steps. Five of them are hers, one belongs to AI, and two run on their own" | `case.html:137` | source or remove: the app marks indexing as her step (`index.html:580`), so the split reads six, one, one (C-04) |
| "Seven screens, one morning" | `case.html:163` | source or remove: the menu lists 13 entries (`index.html:315`) (C-03) |
| "Ideas come from five sources: her notes, ..." | `case.html:172` | source or remove: notes are not an idea source in the demo data (C-16) |
| "A plan that missed its date turns red with one action: move it." | `case.html:175`; demo `index.html:361-365` | source or remove: fails on the demo for every plan from the data file (C-10) |
| "with twelve weeks of views" | `case.html:178` | traced (`data/latest.json`) |
| "one of them showed volume for 7 searches out of 931" | `case.html:182` | untraced: source not in reach (C-08) |
| "Five reader types ... and a pain map with sources" | `case.html:182` | traced for the five types; the pain map's sources read "demo source" yet the screen marks them checked (`ux/02-research/synthetic-check-commonplace-v1.md`, S-04) |
| "One line, short third person, short first person, CV line, speaker intro." | `case.html:184` | traced (`data/latest.json`) |
| "Every morning a scheduled job collects stats ..." | `case.html:208` | untraced: source not in reach (the private version); the demo has none (`case.html:211`) |
| "The real version already collects my data every morning on its own" | `case.html:218` | untraced: source not in reach (C-20) |
| "with a calendar that marks slipped pieces instead of pretending they are on track" | `case.html:218` | untraced: source not in reach for the real version; on the linked demo it fails (C-10) |
| Demo: Darlings links open pieces under `medium.com/the-open-studio/` | demo, `index.html:541`, `data/latest.json:103` and nine more | untraced: source not in reach; whether that publication exists for real was not checked (Medium answered 403) 🔴 |

## Pre-mortem (fails by [set by user])
User reasons pending.

| Reason | By (user / added by Claude / user reasons pending) | Early signal | Watched by | Cost to prevent | Likelihood (range or unknown) |
|---|---|---|---|---|---|
| user reasons pending | user reasons pending | | | | |
| The reader opens the demo, sees past plans still "Planned" next to the page's promise, and trusts the rest less | added by Claude | a reviewer asks "why does it still say planned?" | owner | one line under the calendar, or a date-based rule in the next version | unknown |
| The reader takes the persona's work for a real writer's, through the outbound Medium links | added by Claude | a question about "the writer" as if real | owner | check the Medium address; point links to a placeholder if the publication exists | unknown |
| The reader reads "Outcome" and finds no number and no other user | added by Claude | the interview opens on "how do you know it worked?" | owner | add the research status line to `case.html`; name the test week as the next step | unknown |
| Model-made illustrations on the day page are found and were not disclosed | added by Claude | a question on how the images were made | owner | one disclosure line (T-04 in `ux/00-engagement/ai-with-clients-commonplace-v1.md`) | unknown |

## Their words against ours
| Their words (brief, or reader's likely question) | Our words | Gap |
|---|---|---|
| "Did real people use or test it, or is this a demo on invented data?" | "Personal tool, demo on invented data" (`case.html:104`) | the page answers the second half only; "no interviews and no user tests yet" (`day.html:331`) is missing here |
| "How do you know it worked? What is the number, its base and its period?" | "The morning is one screen now" (`case.html:217`) | no number; the base is one person, the author |
| "If I open the linked prototype now, does it do what the page says?" | "A plan that missed its date turns red" (`case.html:175`) | it does not, for the data file's plans |
| "What did the AI tools do, and what did you decide or check yourself?" | "Built with AI-assisted coding (Claude Code)" (`case.html:102`); "The human decides" (`case.html:198`) | the split of work between author and tool is not described; images not mentioned |
| "Which part of this was yours alone?" | "Role: Product and UX design, prototype" (`case.html:101`) | answered: a solo project |

The page talks about the product before the reader's question twice: sections 03 and 04 describe the flow and screens before any line says who was asked. Lines any firm could have written: "Quiet by default" (`case.html:199`) and "Speak the writer's language" (`case.html:195`) read as principles without the choice they cost.

## Sceptic questions
The owner was not asked which question they hope nobody asks; the first row is the question with the weakest answer.

| # | Question | 30-second answer | Number ready or unknown |
|---|---|---|---|
| 1 | Did real people use or test it? | "No. I built it for my own mornings and use it myself. No interviews and no tests with other writers yet; the plan is a week with five writers." | 0 of 0 sessions; five planned (`pdf/case-pdf.html:331`) |
| 2 | How do you know it worked? | "For me only: my morning starts on one screen. I have no measure for anyone else yet." | unknown: no before and after for the author either |
| 3 | If I open the prototype now, does it do what the page says? | "Mostly. The calendar's red state needs today's date and the demo data is frozen on 25 Nov 2026, so past plans stay planned. That is a fix for the next version." | three past plans shown as Planned on 2026-12-23 |
| 4 | What did the AI tools do, and what did you check? | "I don't know yet how to say it precisely. I will have a line for every format by [date] from my own records." | unknown |
| 5 | What would you do differently? | "Write the success line and talk to three writers before building the calendar." | unknown: [GAP] the owner's own answer |
| 6 | Where does "7 searches out of 931" come from? | "From a keyword tool export for my own niche; the file is not public." | untraced |

## Change now or accepted risk
| Item | Change now / accept | Accepted by |
|---|---|---|
| Calendar promise fails on the demo | change now would break DEC-03 (v1 frozen); else accept until the next version | owner: pending |
| Research status missing on `case.html` | same: change now or accept | owner: pending |
| Counts and splits that differ (seven screens, the eight-step split, five idea sources) | accept for v1; fix in the next case | owner: pending |
| Outbound Medium links | check first; change now only if the address belongs to a real publication | owner: pending |

## Edits by severity
| Severity (blocks / credibility / polish) | Line | Change |
|---|---|---|
| blocks | `case.html:175` | add "In the demo the data is frozen on 25 Nov 2026, so only plans you add turn red", or move the sentence to "next" |
| credibility | after `case.html:104` or in section 07 | add the research status from `day.html:331`: no interviews and no user tests yet |
| credibility | `case.html:217-218` | say whose morning: "My morning is one screen now"; keep the real version's claims as the author's |
| credibility | `case.html:163` | "Seven of the twelve screens, one morning" |
| credibility | `case.html:137` | count indexing with her steps, or say it runs on its own |
| credibility | `case.html:172` | drop "her notes" from the idea sources, or name Empty head |
| credibility | `case.html:102` | one "Built with" line, the same on every format, naming any image model used |
| credibility | `case.html:182` | link or describe the keyword export, or remove "7 searches out of 931" |
| polish | `case.html:195-200` | for each decision, add the option it gave up |
| polish | demo, Today | a one-line demo label on the first screen, not only in Settings |

Verdict: ready after edits, because the one `blocks` item can be fixed by a line of text; making that edit means the owner lifts DEC-03 for this page, or accepts the risk until the next version.
