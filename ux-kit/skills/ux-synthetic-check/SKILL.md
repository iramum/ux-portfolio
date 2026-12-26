---
name: ux-synthetic-check
description: Checks AI personas, simulated interviews, model-written "user" answers and person-invented demo material (demo personas, sample data, a designed day) against real evidence, turns each surviving claim into a hypothesis with a real study, and finds every downstream file, page, PDF and image that already cites it. Synthetic and invented material is never evidence. Use when the user says "check these AI personas", "we simulated some interviews", "can we use synthetic users", "the model played our customer", "is our demo data being used as research", "validate this simulation", "run ux-synthetic-check", or a persona, scope or case study may rest on model output or made-up content. Not for real interview transcripts (use ux-synthesis) or for tracing every claim in a finished deck (use ux-synthesis in trace mode).
---

# Synthetic check

Makes one check file: every synthetic or invented claim sorted against real evidence, survivors rewritten as hypotheses with a study each, and a sweep of every place the material has already reached.
**Rule above all:** a model's answer, or a persona a person made up, is a guess about users, never a finding from users; it is tagged `[SYNTHETIC]` or `[Invented]` wherever it appears.

## When to use
- Someone ran a model as a persona, a "synthetic user" or an interview panel, and the team wants to know what of it can be used.
- A person wrote demo personas, sample quotes or sample numbers for a prototype, and these may now read as research in personas, scope, a case study or a public page.
- Simulated or invented lines may have reached personas, scope, specs or a case study.

## When not to use
- Real sessions to synthesise: ux-synthesis.
- A finished deliverable to trace claim by claim: ux-synthesis in trace mode. Run this check first if synthetic or invented material is suspected.
- A request to produce simulated answers: this skill never generates them.

## Before you start
Open in full: `ux/context.md`, the material itself (every file, not a summary), the real evidence in `ux/evidence/` and the highest versions of `ux/02-research/synthesis-*.md` (never a `ux/02-research/trace-*.md` audit as evidence), and every place that could cite it: the folder `ux/03-define/` (later on the route: empty on a first pass, so the router sends a rerun once it and the folders after it fill), plus public pages, PDFs and screenshots the user names. Ask for those outside places by name; they are where invented content most often turns into a claim. Context missing: say so and offer to start it from `ux-kit-router/references/context-template.md`.

## Inputs
- Provenance of each item: model, prompt or persona file and date for `[SYNTHETIC]`; who made it and for what (demo, illustration, placeholder) for `[Invented]`.
- What it was used for so far, and the real evidence on the same topic, or "none".
- Where downstream artifacts live (personas, scope, specs, decks, case studies, public pages, PDFs, images).
- Missing provenance: the run goes on and every claim is marked "provenance unknown".
- **Solo:** the owner is the research lead who agrees the tag edits, signed `self-approved on [date]`. If the owner made the demo content, say so in the provenance line; it is a fact about the material, not a fault.

**Stop rule:** stops only when the material to check itself is missing; then it writes `ux/02-research/synthetic-check-[slug]-v1.md` with the decision block, an empty claims table and the one question "Which files hold the simulated or invented material?".

## Method
The check uses what research on language models as stand-ins for people has shown: they can echo average survey patterns of a group (Lisa Argyle and colleagues, 2023), they tend to agree with whoever asks (Mrinank Sharma and colleagues, 2023), and they flatten differences inside identity groups (Angelina Wang, Jamie Morgenstern and John Dickerson, 2025). Practitioner guidance (Nielsen Norman Group, 2024) treats synthetic output as a source of questions, never of findings. Material a person invented fails the same way: it shows what the maker expected. Prevents one failure: a simulated or made-up line is quoted as a user, then a persona rests on it, then scope rests on the persona, and no one can say where the evidence ran out.

## Workflow
1. ⛔ Stop rule check: the material is there. If not, write the stub and ask. Then ask for provenance, past use, real evidence and downstream places, including public pages, PDFs and images. Missing answers are marked and the run goes on.
2. Stamp each item with its tag and provenance. A text file gets the stamp on its first line. A file that cannot carry a stamp (JSON, a frozen release, a published page, an image) gets it in a sidecar note next to it, in the generator that makes it, or in the project README; say which. Show every stamp before adding it.
3. List the claims: one row per statement about users (need, behaviour, reason, quote, number), ID `S-01`, `S-02`, with file and line, and its tag.
4. Match each claim to real evidence: supported (name the real P-code or source and quote it), contradicted (name it), or no real evidence. A supported claim credits the real source; the synthetic or invented line adds nothing to its count.
5. Failure modes: open `references/failure-modes.md` in full and mark each claim against it.
6. Verdict per claim with no real evidence: keep as a hypothesis or reject. A kept one is rewritten "We believe [X]; we will know when [real result]" and gets a study: method, who, sample size `[set by research lead]`, and the result that would reject it. A rejected one goes to the rejected list with its reason.
7. Contamination sweep: open `references/contamination-sweep.md` in full and follow it. Search every downstream place by file name, quoted text, derived IDs, persona names and numbers, including the text of pages and PDFs and what images show. Each hit is listed with place, line or page, what it cites and the tag change needed.
8. Chains: draw each path the material travelled (simulation or demo file, then persona, then scope, then spec, then case study). Flag loops, where a simulation was built from a persona that was built from a simulation.
9. ⛔ Show the exact tag edits for each downstream place. Apply only after the research lead agrees; edits to published pages are made by a person. Nothing is deleted; lines are tagged and moved out of evidence sections. Save as the next version, `ux/02-research/synthetic-check-[slug]-v[n].md`.

## Output
```markdown
**Decision this serves:** [decision]; **Decider:** [role]; **Needed by:** [date]
**Status:** draft | draft up to ⛔ [step n: what waits] | for review | agreed on [date] by [role] | self-approved on [date]
File: ux/02-research/synthetic-check-[slug]-v[n].md; written [date]

# Synthetic check: [slug]
Provenance: [model, prompt or persona file, date, run by] / [made by role, for demo / illustration] / provenance unknown
Stamps: [file: first line / sidecar / generator / README]

## Claims
| ID | Claim | Tag | Place:line | Real evidence: supported / contradicted / none | Real source (code, quote) | Failure modes |
|---|---|---|---|---|---|---|
| S-01 | [claim] | [SYNTHETIC] / [Invented] | [file:line] | [status] | [P-code, quote / none] | [modes] |

## Hypotheses to test
| ID | We believe; we will know when | From | Method | Who | n | Rejecting result |
|---|---|---|---|---|---|---|
| H-01 | [belief; result] | S-01 | [method] | [who] | [set by research lead] | [result] |

## Rejected
| ID | Claim | Reason |
|---|---|---|

## Contamination sweep
| Place | Line or page | Cites | Current tag | Change needed | Applied (date, by role) |
|---|---|---|---|---|---|

## Chains
[source file] -> [persona] -> [scope item] -> [deliverable]; loops: [list or "none"]
```

## Evidence
`[SYNTHETIC]` on every model-made line and `[Invented]` on every person-made demo line, here and in every place the sweep touches. Real sources keep their own tags (`[Said]`, `[Observed]`) and counts as "n of N" real sessions; synthetic and invented lines never enter N. Kept claims carry `[Hypothesis]`. A topic with no real evidence at all is `[GAP]`.

## Done when
- Every synthetic or invented claim has a row with its tag, a match status and failure-mode marks.
- Every claim without real evidence is either a hypothesis with a study or on the rejected list.
- Every downstream place that cites the material, pages, PDFs and images included, is listed with the tag change, applied or pending.
- Every chain and loop is drawn, and every stamp says where it lives.

## Never
- Never generate synthetic answers, personas or interviews in this skill.
- Never count a synthetic or invented line as a session, a quote or a data point, or let "confirmed by simulation" stand.
- Never delete the material or the lines that cite it; tag and move.
- Never edit a published page yourself; propose the edit.
- Never present a hypothesis from this check as a finding in any downstream file.

## Next
**Next on the route:** ux-personas, which keeps every `[SYNTHETIC]` and `[Invented]` item from this check out of its rows. Optional, forward: ux-red-team before a public page the sweep touched is shared. The hypothesis studies go to the next research round through the router.

## Sources
- Language models as stand-ins for survey groups: Lisa P. Argyle and colleagues, "Out of One, Many", *Political Analysis*, 2023. Status: cited; not re-read for this kit (23.12.2026).
- Sycophancy in language models: Mrinank Sharma and colleagues, "Towards Understanding Sycophancy in Language Models", 2023. Status: cited; not re-read for this kit (23.12.2026).
- Flattening of identity groups: Angelina Wang, Jamie Morgenstern and John P. Dickerson, *Nature Machine Intelligence*, 2025. Status: cited; not re-read for this kit (23.12.2026).
- Practitioner guidance on synthetic users: Nielsen Norman Group, "Synthetic Users" article, 2024. Status: cited; not re-read for this kit (23.12.2026).
