# Opportunity and scope: writers get from sitting down to the first written line, version 1
**Decision this serves:** which opportunity to pursue, which test runs first, and what ships in [timebox, set by owner]; **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 7: the owner picks the target; step 11: appetite, capacity, Must budget]
File: ux/03-define/opportunity-and-scope-commonplace-v1.md
Outcome: a writer who publishes in several outlets gets from sitting down to the first written line without rebuilding the state of their work by hand first `[Assumption]` held by the owner (from the proposed how-might-we line, `ux/01-frame/problem-frame-commonplace-v1.md`); Owner: owner (solo); Sessions: 0 of 0; Cycle: [set by team]

Inputs read: the frame, jobs map and assumption map (all draft), `ux/02-research/synthesis-commonplace-v1.md` (stopped, 0 of 0), personas (proto, untested), journey map (N = 0), the brief-and-call file, and `index.html`. The trace audit was not read as research; its fix items enter the inventory with their own source, the code line they rest on.

## Inventory (24 items)
| S-id | Item | Source | Tag | Category (after step 12) | Effort | Cancel test or workaround |
|---|---|---|---|---|---|---|
| S-01 | Today: greeting, counts, latest note, four numbers, two weeks of calendar, lists | `index.html:vToday` | [Observed: index.html:vToday] | waits for step 11 | [set by team] | |
| S-02 | Notes: one field, source, tags, photo, stages | `index.html:vNotes` | [Observed: index.html:vNotes] | waits | | |
| S-03 | Calendar: published, planned, missed; move a plan | `index.html:vCalendar`, `index.html:planDialog` | [Observed: index.html:vCalendar] | waits | | |
| S-04 | Ideas from several sources, checked against published pieces | `index.html:vIdeas` | [Observed: index.html:vIdeas] | waits | | |
| S-05 | Empty head: three ideas made from her notes and pieces | `index.html:emptyHead` | [Observed: index.html:emptyHead] | waits | | |
| S-06 | Write with AI: a brief to copy into an outside model | `index.html:writeDialog` | [Observed: index.html:writeDialog] stub: copy only (`index.html:513`) | waits | | |
| S-07 | Darlings: five groups, numbers, twelve weeks of views | `index.html:vDarlings` | [Observed: index.html:vDarlings] | waits | | |
| S-08 | Readers: reader types, pain map | `index.html:vReaders` | [Observed: index.html:vReaders] demo content | waits | | |
| S-09 | Keywords | `index.html:vKeywords` | [Observed: index.html:vKeywords] | waits | | |
| S-10 | Research: forums, reviews, questions to AI | `index.html:vResearch` | [Observed: index.html:vResearch] | waits | | |
| S-11 | Queue: written pieces waiting for the last step | `index.html:vQueue` | [Observed: index.html:vQueue] stub: actions show "Demo:" toasts (`index.html:658`) | waits | | |
| S-12 | About me: five bios, word count, copy | `index.html:vAbout` | [Observed: index.html:vAbout] | waits | | |
| S-13 | How it works | `index.html:vHow` | [Observed: index.html:vHow] | waits | | |
| S-14 | Refresh | `index.html:659` | [Observed] stub: "Demo: data is generated, nothing to refresh" | waits | | |
| S-15 | Social: a "Coming next" screen, in the menu list but in no menu group, so it opens only from the address `?tab=social` | `index.html:583`, `index.html:315-317` | [Observed: index.html:vSocial] stub | waits | | |
| S-16 | Social posts cut from each piece | owner, `case.html:219` | [Assumption] held by owner | waits | | |
| S-17 | A pitch tracker for editors | owner, `case.html:219`, `pdf/case-pdf.html:330` | [Assumption] | waits | | |
| S-18 | A weekly review: one darling to refresh, one to let go | owner, `case.html:219` | [Assumption] | waits | | |
| S-19 | An inbox for readers' questions | owner, `pdf/case-pdf.html:330` | [Assumption] | waits | | |
| S-20 | AI suggests changes to a fading piece | owner, `pdf/case-pdf.html:330` | [Assumption] | waits | | |
| S-21 | Missed plans computed from today's date for every plan | `index.html:361-365` | [Observed] | waits | | |
| S-22 | Metric labels that name what each field counts | `index.html:379-381` | [Observed] | waits | | |
| S-23 | Success messages only after the save or copy worked | `index.html:331`, `index.html:514`, `index.html:657` | [Observed] | waits | | |
| S-24 | Composer text kept when a filter is clicked | `index.html:639`, `index.html:663` | [Observed] | waits | | |

Count: 24.

## Tree
- Outcome: a writer gets from sitting down to the first written line without rebuilding the state of their work by hand `[Assumption]`
  - O-01 know what needs them before opening several places (0 of 0; needs an interview)
  - O-02 find what they noticed earlier when it is time to write (0 of 0; needs an interview)
  - O-03 trust that what the product shows about their work is current (0 of 0; needs an interview)

## Needs an interview
| Believed opportunity | Held by | Question to ask | Whom |
|---|---|---|---|
| O-01 | owner (P0) | "On that day, what did you open or look at before the first line?" | writers, group G1 |
| O-02 | owner (P0) | "Think of the last thing you noticed away from your desk... What did you do with it?" | G1 |
| O-03 | owner (rival to A-04) | "Tell me about the last time something you kept about your own work turned out to be wrong." | G1 |

## Target
| Candidate | Sources | Link to outcome (direct / one step / indirect) | Frequency or stakes seen |
|---|---|---|---|
| O-01 | 0 of 0; P0 only | one step | not seen |
| O-02 | 0 of 0; P0 only | one step | not seen |
| O-03 | 0 of 0; code shows the product's own records go stale (`index.html:361-365`) | indirect | stakes: a public page promises the opposite (`case.html:175`) |
Chosen: waits for the owner (step 7). No candidate has a session behind it; picking now is a choice on belief, and the reason must say so.

## Candidate ideas
Written for O-03, the only candidate with an observed record; they move under the chosen target once the owner picks.
| Idea | Riskiest belief ("We believe that ...") | D/F/V | Evidence now | Test type | Result that kills it |
|---|---|---|---|---|---|
| I-01 plain: one line on Today, "Data from 25 Nov 2026", and "missed" computed from today for every plan (S-21) | We believe that writers notice when a date or a status is stale and stop trusting the screen | D | none | interview probe about a past event | [set by decider] of [set by decider] writers describe no time a record of their work was wrong |
| I-02 the weekly review (S-18) | We believe that writers will open a weekly review and act on one of its two suggestions | D | none | fake door on the next version | [set by decider] |
| I-03 a status line per number: which outlet, which day | We believe that the outlets' terms let the job read and show each number with its date | F, V | none (A-06) | technical spike; terms read by the owner, check with a qualified adviser | the terms forbid a personal tool reading the stats |

F and V lines: I-01 none found; I-02 F: "the job can pick two pieces by a rule the writer accepts", none found for V.

## Parked ideas and excluded inputs
| Item | Branch or reason | Origin (who asked, promised or built: file:function) |
|---|---|---|
| S-01 to S-15 | built features, parked under O-01 (S-01, S-07), O-02 (S-02, S-05), O-03 (S-03, S-11, S-14) and no branch (S-06, S-08 to S-10, S-12, S-13, S-15) | owner, built: `index.html` functions listed |
| S-16 to S-20 | promised next items | owner, `case.html:219`, `pdf/case-pdf.html:330` |
| S-21 to S-24 | fixes to built behaviour, parked under O-03 | code lines listed |
| the demo writer, reader types, pain map | excluded: [Invented] | `data/latest.json` |

## Scope: appetite [set by owner]; Must budget [set by owner]; Primary user: proto-persona "The writer with a day job" (untested, so every item below is [Assumption]); Goal: the first written line
Stopped at ⛔ step 11: appetite, capacity, Must budget and signer are not set. No numbers proposed.

### Walking skeleton
| Activity | Task | Covered by (S-id or workaround) |
|---|---|---|
| Sit down | open one place | S-01 |
| Find out what needs me | see slipped plans | S-03, breaks: S-21 (frozen flags) |
| Choose what to write | pick an idea | S-04, S-05 |
| Start writing | hand over to writing | S-06 stub (copy only); writing happens outside |
Result: breaks at "see slipped plans" on the demo data; the owner decides whether to promote S-21 or accept the gap, after step 11.

### Won't this time
waits for step 11.

### Drop order
waits for step 11.

### Rabbit holes and no-gos
| Kind | Item | Patch or question first |
|---|---|---|
| Rabbit hole | S-17 pitch tracker: depends on editors' email, a system nobody on the team controls | question: which data would it read, and from where? owner |
| Rabbit hole | I-03: outlet terms | question for the owner; check with a qualified adviser |
| No-go | no new screen in the next version until a fix for S-21 to S-23 is decided | proposed; the owner decides |

### Reconciliation
Items in: 24; Placed: 24 (in the parked list); Unplaced: none
