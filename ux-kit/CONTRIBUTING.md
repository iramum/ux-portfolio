# How skills in ux-kit are written

Every skill in this kit follows the same frame, so a reader who knows one knows them all.
Two checks keep the frame honest: `lint_skills.py` (sections present) and `originality_check.py` (our own words).

## 1. One skill, one artifact

A skill makes one thing a person can open, check and decide on: a plan, a map, a spec, a log.
If a request needs two artifacts, it needs two skills, and the first one names the second under `## Next`.

## 2. The project folder

Every skill reads and writes inside one folder per project:

```
ux/
  context.md          product, mode, users, constraints, words to use and avoid, who decides what
  decisions.md        numbered decisions (DEC-01, DEC-02), with downside and revisit trigger
  evidence/           raw notes, transcripts, exports; never edited after capture
  00-engagement/      brief and call, stakeholder map, scope and fee, AI with clients
  01-frame/           problem frame, assumption map, jobs
  02-research/        research plan, desk research, interview guide, synthesis, synthetic check
  03-define/          journey, personas, opportunity and scope, spec, success metrics
  04-design/          ideas and options, copy deck, prototype
  05-test/            heuristic review, accessibility review, usability test
  06-ship/            impact readout, red team
  07-ai/              AI contract and evals
  08-portfolio/       case studies
```

`ux/context.md` is the first file every skill opens. ux-kit-router creates it, and `ux/decisions.md`, from `ux-kit-router/references/context-template.md`, after the user says yes. Any other skill that finds it missing says so, offers to start it from that template, and does not guess the product.

**File names.** A skill writes `ux/<stage folder>/<skill name without ux->-[slug]-v[n].md`, for example `ux/01-frame/problem-frame-booking-v2.md`. `[slug]` is the feature, flow, study or client label in lowercase with hyphens. A new version gets the next `v[n]`; an earlier version is never overwritten. A skill that reads another skill's output opens the highest `v[n]` of `ux/<folder>/<name>-*.md`. One exception: ux-synthesis in trace mode saves `ux/02-research/trace-[slug]-v[n].md`, so an audit of a deliverable is never read as research. `_build/contract_check.py` checks that every path a skill reads is a path some skill writes.

**The route.** The stage table in ux-kit-router, read row by row and left to right, is the one order the skills run in, from stage 0 to stage 8 (stage 7 only when the product has a feature run by a model). A skill reads only files written before it on the route. A file written later may be named only with "(later on the route; [what the skill does until it exists])" right after the path. `## Next` opens with `**Next on the route:**` and the skill after it, and names only skills later on the route; the last skill says "none". Going back (a rerun, a new research round, a stopped file) is the router's job, never a skill's.

**Mode.** `context.md` says which of three modes the project runs in:
- `client`: a paying client, a contact and a signer outside the designer's team.
- `in-house`: the designer works inside the organisation that owns the product.
- `solo`: one person holds every role. An own product, a side project or a portfolio piece.

## 3. Frontmatter

```yaml
---
name: ux-<thing>             # same as the folder name
description: <What it produces, one clause>. <Its core rule or method, one clause>. Use when the user says "<phrase>", "<phrase>", "run ux-<thing>", or <the situation in plain words>. Not for <neighbour> (use ux-<other>).
---
```

The description is what a model reads to pick the skill. Literal phrases people really type make it fire. The `Not for` clause stops two neighbouring skills from fighting over one request.

**The card on the kit page.** A new skill can carry its own card text, so the page needs no other edit. The build puts the skill into its stage, makes its card and its zip, and counts it in the total:

```yaml
kit-stage: Define                 # the stage id (s3) or its name
kit-moment: <when to open it, in the designer's words>
kit-get: <the one file it writes>
kit-short: <the same, shorter, for the card>      # optional
kit-decide: <what stays with a person>
kit-built-on: <Method>, <Author>, <Year>; <Method>, <Author>, <Year>
```

If a field is missing, the build stops and names it. Add the skill to the stage table in ux-kit-router too: `contract_check.py` fails until the router lists it.

## 4. Body sections, in this order and with these headings

| Heading | What goes there |
|---|---|
| `# <Title>` | Two lines: what the skill makes, then **Rule above all:** one sentence |
| `## When to use` | The situation and the question it answers |
| `## When not to use` | The neighbouring case, and which skill takes it |
| `## Before you start` | Files to open in full: `ux/context.md`, the upstream artifact by name, the last version of this artifact. Missing: say so |
| `## Inputs` | What it needs. What happens when an input is missing: it runs and marks every affected line, or it stops. Say which |
| `## Method` | The named method, its originator and year, and the one failure it exists to prevent |
| `## Workflow` | Numbered steps, concrete enough that two runs on the same input give comparable output. `⛔` marks a stop where a person must answer before work goes on |
| `## Output` | A fixed template in a code block: file path, every heading, placeholders in `[brackets]`. The first lines are always the decision block (see §6) |
| `## Evidence` | Which tags apply (§5), how counts are written, how numbers are checked |
| `## Done when` | 3 to 6 lines a reviewer can tick |
| `## Never` | The guardrails that keep the skill from turning into a generic chatbot |
| `## Next` | `**Next on the route:**` and the skill after this one on the route, then optional forward branches, by name |
| `## Sources` | Method, originator and year, where to read it, and whether we re-read it for this kit |

Body length: 50 to 120 lines. Long checklists, question banks and scales go into `references/<name>.md`, and the workflow says at which step to open them in full.

## 5. Evidence tags (the same in every skill)

| Tag | Means |
|---|---|
| `[Observed]` | Seen in behaviour, a recording, a log, a dataset or the built code. Cite the source (P-code, file, query, date). For code write `[Observed: file:line]` or `[Observed: file:function]` |
| `[Said]` | A person said it. Cite who (P-code or role) and where. Saying is not doing |
| `[Estimate]` | A number worked out from stated inputs. Show the inputs |
| `[Assumption]` | Believed, not checked. Name who believes it |
| `[Hypothesis]` | A claim written so a test can fail it |
| `[GAP]` | Needed and not known. Add the question that would close it |
| `[SYNTHETIC]` | Produced by a model playing a user, or by any simulation. Never counted as a user, never evidence |
| `[Invented]` | Made up on purpose by a person and disclosed as such: a demo persona, sample data, a designed flow, placeholder copy. Never evidence, never counted |

Counts always show their base: `4 of 9 participants`, never "most users". A base of zero is written `0 of 0` and means "not researched". Single voices are listed apart. Counter-examples stay in the finding they contradict.

The designer's own use of their product is one voice: `[Said]` or `[Observed]` with the code `P0 (designer)`, listed apart and never counted as a user.

Numbers: before a number goes into an output, open its source, check the figure word for word, its base, its period and its date. A number that fails the check is marked `[GAP]` with the reason. A source that exists but cannot be opened (private, behind a form or a login) is written `untraced: source not in reach`, never as checked.

IDs: one or two capital letters, a hyphen and two digits (`B-01`, `RQ-01`, `R-01`); `DEC-01` in `decisions.md` is the one exception. Participants are `P1`, `P2`. An ID never changes once given; when two items merge, the lower ID survives and the other one points to it.

## 6. Rules every skill carries

1. **Never invent evidence.** No participant, quote, finding, metric, price, date or source that the inputs do not contain. Missing goes in as `🔴 [to confirm: ...]` or `[GAP]`.
2. **The owner's numbers stay blank.** Sample size, budget, fee, rate, threshold, deadline, retention period: `[set by <role>]`. A default that looks like a decision is still an invented number.
3. **Synthetic is never evidence** (tag `[SYNTHETIC]`, see §5).
4. **Keep what was seen apart from what it means,** and today's state apart from the proposed one: separate columns or separate files.
5. **Decision first.** Every output opens with:
   ```
   **Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
   **Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
   ```
   An output with no decision is a catalogue, and nobody reads catalogues. `draft up to ⛔` means the skill did all it can before a person answers; the file names the step that waits and what is still missing. Two more words are allowed where a skill defines them: `stopped` (the stop rule fired; the file is the stub the rule describes) and `pending permission` (drafted, but nothing may be shown until every permission row is cleared).
6. **Stops are real.** Sending, publishing, deleting, overwriting, sharing a link, spending money: `⛔` stop, name the exact action and its target, wait for a yes. A skill drafts messages between people; a person sends them.
7. **Rate problems, never people.** Severity belongs to issues. Participants, clients, colleagues and candidates are never scored, ranked or profiled by any skill.
8. **Legal, privacy, tax, employment and accessibility law:** the skill writes the question down and sends it to a qualified adviser; it never answers it as advice.
9. **Read in full.** Every file a skill opens is read to its last line. A section at the end often overrides the start.
10. **No personal data in the kit, none needed to run it.** A skill never asks for, stores or repeats names, contacts or identifiers of real people. Participants are P-codes, stakeholders are roles, clients are labels. Raw material stays in the user's own `ux/evidence/`, which belongs in `.gitignore` and never in a shared repo.
11. **Solo mode.** When `context.md` says `Mode: solo`, one person may hold every role. The `⛔` gates still stop: the person answers them on purpose, and the file says `self-approved on [date]`. Anything shown to someone else (a client, a hiring panel, a public page) carries "self-approved, no second reader" until a second person reads it. A skill never invents a client, a team or a decider to fill a role.
12. **One stop rule.** The `## Inputs` section ends with one line that starts `**Stop rule:**`. It names the only missing input that stops the run and the stub file the run writes then. Every other gap runs and is marked. The first `⛔` in the workflow checks exactly that input, nothing else.
13. **Already built.** When the product already exists, the built thing is a source: screens, code, data files. Cite it as `[Observed: file:line]`. A skill written for "before the build" says what changes when it runs after.

## 7. Writing

- Plain English a second-language reader follows at B2. Short sentences. One idea per bullet.
- Concrete over abstract: "4 of 9 drivers missed the button", not "users struggled with discoverability".
- No em dashes, no "not X but Y" reveals, no filler words ("crucial", "robust", "seamless", "leverage", "delve").
- Examples use invented, obviously generic products (a clinic booking app, a parcel locker, a team budgeting tool). No real company or client.
- **Our own words.** Methods belong to everyone; sentences do not. Write from your understanding of the method and its primary source. Do not paraphrase another skill collection line by line. `originality_check.py --strict` must report 0 hits before a skill is merged.

## 8. Before a skill is merged

```
python3 -I _build/lint_skills.py --strict kits/ux-kit/skills/<name>
python3 -I _build/originality_check.py --strict kits/ux-kit/skills/<name>
python3 -I _build/public_check.py kits/ux-kit
python3 -I _build/contract_check.py
```

`contract_check.py` checks the kit as a whole: every `ux/` path a skill reads is written by some skill, and by a skill earlier on the route or with a stated fallback; every `## Next` names the route successor first and points only forward; every skill named in a file exists, the router lists every skill once, every `## Inputs` ends with a stop rule, every output opens with the decision block, and no file holds an em dash or a middot.

Then run it once on a real input and read the whole output. A skill that has never run is marked `status: draft` in the kit README.
