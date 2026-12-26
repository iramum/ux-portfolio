**Decision this serves:** which change goes into the next version of Commonplace (DEC-02); **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 1: brief approval by the owner; read before approval, as the example run asked]
File: ux/02-research/desk-research-commonplace-v1.md; written 2026-12-23

# Desk research: what do existing sources say about how writers who publish in several outlets start their work and keep track of their pieces?
Sub-questions, from `ux/01-frame/assumption-map-commonplace-v1.md`: do they open several sources before writing (A-01)? would one first screen replace them (A-02)? do they lose notes taken away from the desk (A-03)? new features or fixes first (A-04)? And the three `claim to check` units from `ux/00-engagement/brief-and-call-commonplace-v1.md` (B-12, B-15, B-16).

## Brief (not approved)
Allowed: the owner's own research notes; published surveys with a method; writers' own public posts; the sources named on `day.html:372`. Banned: model answers, vendor marketing pages as evidence about writers (allowed only as evidence of what a tool offers). Window: 2023 to 2026. Stale before: [set by owner]

## Evidence
| ID | Claim | Tag | Source, date | How gathered, from whom (source's words) | Origin | Established / suggestive and reason | Stale? | Confidence | Flags |
|---|---|---|---|---|---|---|---|---|---|
| E-01 | "Only 6% of independent writers live on it." (`day.html:359`) | [GAP] | Muck Rack, State of Creator Journalism 2025, press release of 2025-10-28 (opened); the full report (not opened) | release: "The self-administered online survey collected 1,890 responses, and after data cleaning, 1,515 qualified journalists remained. Of those, 522 self-identified as creator journalists." | Muck Rack survey, April 2025 | suggestive: the figure is not in the release, and the base is "creator journalists", not independent writers | no | low | vendor (a media database company), not in reach |
| E-02 | The same link gets different click counts on two platforms: "Substack says 15 people clicked the 'friend' link. Medium says 2." | [Said] | a writer's post on Substack, "Medium & Substack Stats Don't Match", 2023-02-10 (opened) | one writer's own two links | that writer | suggestive: one writer, two links | no | low | single source |
| E-03 | A keyword tool "showed volume for 7 searches out of 931" (`case.html:182`) | [GAP] | the owner's keyword export, not in v1 | not stated | owner | suggestive: no file to open | no | low | single source, maker |
| E-04 | "Desk research in November 2026: 34 sources and a Google Trends check" (`day.html:331`) | [GAP] | the owner's research notes, not in v1 | not stated | owner | not sortable until the notes are opened | no | low | maker |
| E-05 | "Writing ideas" is searched far more than any analytics term (`day.html:361`) | [GAP] | Google Trends, worldwide, five years (`day.html:372`), not rerun for this file | not stated | Google Trends | suggestive: terms and dates of the check not recorded | unknown | low | none |
| E-06 | Notes apps "keep notes, but do not know what was published where"; other tools archive or cross-post pieces (`day.html:369-370`) | [GAP] | vendor pricing pages, 26 Nov 2026 (`day.html:372`), not opened for this file | not applicable | the vendors | suggestive: a claim about tools, read by the owner only | no | low | vendor |
| E-07 | A source named "Write Up, 2024" (`day.html:372`) | [GAP] | no title, author or link given | not applicable | unknown | cannot be sorted: the entry names no document | not applicable | low | untraceable as written |

Nothing found on A-01, A-02, A-03 or A-04 in any source read for this file. Silence is the result: these go to sessions.

## Contradictions
| Claim A (source) | Claim B (source) | What would settle it |
|---|---|---|
| "Only 6% of independent writers live on it" (`day.html:359`) | the survey's base is 522 self-identified creator journalists (Muck Rack release, 2025-10-28) | open the full report and quote the line with its base; or rewrite the claim to name the survey's group |

## Open-the-source check
| E-ID | Original opened | Passage, page or section | Result |
|---|---|---|---|
| E-01 | Muck Rack press release, 2025-10-28, via GlobeNewswire (financialcontent.com mirror) | "Of those, 522 self-identified as creator journalists." (Methodology; the same section dates the survey to April 2025) | not confirmed: the 6% figure is not in the release; the full report is offered by "Download the full report here", not opened (no form is filled by this skill) |
| E-02 | lindac.substack.com, "Medium & Substack Stats Don't Match", 2023-02-10 | "Substack says 15 people clicked the 'friend' link. Medium says 2." | confirmed, word for word |
| E-03 to E-07 | none in reach | | untraced: source not in reach |

How many findings the decision rests on: [set by decider]. None of the seven rows touches A-04, the claim the decision rests on most.

## Do not research again
| Settled question | Settled by (source) | Source date |
|---|---|---|
| What base and window the Muck Rack creator survey has | Muck Rack press release, Methodology | 2025-10-28 |
| Whether the Substack and Medium quote on `day.html:360` is real and word for word | the writer's post | 2023-02-10 |

## Open questions for ux-research-plan
| ID | Question | Why open |
|---|---|---|
| Q-01 | Asked to pick one change, do writers name a new feature or a fix to what exists? (A-04) | nothing found |
| Q-02 | What do writers open first on a writing day, and does it stay first? (A-01, A-02) | nothing found |
| Q-03 | Where do notes taken away from the desk end up? (A-03) | nothing found |
| Q-04 | What share of independent writers live on their writing? (E-01) | not in reach; only for the case page, not for sessions |
| Q-05 | Where are the 34 sources and the keyword export? (E-03, E-04) | not in reach: a question for the owner, not for sessions |
