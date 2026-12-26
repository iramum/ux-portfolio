**Decision this serves:** who the next version of Commonplace is designed for first (DEC-02); **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft: proto-personas, untested
File: ux/03-define/personas-commonplace-v1.md; written 2026-12-23

# Personas: Commonplace for the next version
Sessions: 0 of 0; Minimum sources per persona: not asked: no research
Jobs: `ux/01-frame/jobs-to-be-done-commonplace-v1.md`, version 1 (all jobs `[Hypothesis]`)

Finding: research covered one user: the designer. The owner's notes are `[Assumption]` held by `P0 (designer)`; they feed the proto-personas below and are never a persona of their own.

## Excluded inputs
| Input | Reason |
|---|---|
| the demo writer (`data/latest.json` profile; `day.html:205-208`) | [Invented]: content inside the product |
| five reader types (`data/latest.json` audiences) | [Invented]: content inside the product; S-04 in the synthetic check |
| the pain map rows shown as "checked" | [Invented]: S-03 in the synthetic check |
| the day illustrations | [SYNTHETIC], provenance unknown: S-07 |
| `ux/02-research/trace-commonplace-v1.md` | an audit of pages, not research |

## Research-based personas
none: 0 of 0 sessions.

## Thin groups (under the minimum)
| Group | n of N | Why not a persona |
|---|---|---|
| none | 0 of 0 | no sessions |

## Proto-personas (untested)
### The writer with a day job who writes in the margins: status untested
| Line | Source (file, date) | [Assumption] held by (role) | Question that would test it |
|---|---|---|---|
| Job J-01: see what needs attention first at the start of a writing day | `ux/01-frame/jobs-to-be-done-commonplace-v1.md`, 2026-12-23 | owner (P0) | "Can you take me through the last day you sat down to write?" |
| Writes in the evening, after other work | `day.html:359` desk summary, source not opened | owner | "Where were you the last time you wrote a first line? What else was going on that day?" |
| Has started own pieces and not finished them | `pdf/case-pdf.html:117` | owner (P0) | "Tell me about the last piece you started and did not publish. What happened?" |
| Opens several sources before writing | `case.html:112` | owner (P0) | "On that day, what did you open or look at before the first line?" |

### The contributor to several outlets: status untested
| Line | Source (file, date) | [Assumption] held by (role) | Question that would test it |
|---|---|---|---|
| Job J-07: send a bio of the right length when an editor asks | jobs map, 2026-12-23 | owner (P0) | "Walk me through the last time an editor asked you for a bio." |
| Job J-06: know which published pieces still get read | jobs map | owner (P0) | "When did you last look up how an older piece was doing? What made you look?" |
| Numbers for one piece disagree across platforms | `day.html:360`; one writer's post of 2023-02-10 (desk research E-02) | owner | "Tell me about the last time two numbers about your work did not match." |

Two proto-personas, not three or four: the owner's account does not separate more kinds of use.

## Design implications
Proto-persona lines are untested; implications from them carry the mark with them.
| Persona | Because [row, codes] | The design must |
|---|---|---|
| The writer with a day job (untested) | because the first writing time may be short (line 2, no codes) | show what needs them without a setup step (untested) |
| The contributor to several outlets (untested) | because counts disagree across platforms (line 3, one outside post) | say which platform each number comes from (untested) |

## Gaps
| Gap | Question that would close it | Who asks |
|---|---|---|
| Every row | sessions RQ-01 to RQ-03 | owner, through `ux/02-research/research-plan-commonplace-v1.md` |
