# Where the project stands, 2026-12-23
**Decision this serves:** which step to take next; **Decider:** owner (solo); **Needed by:** this session
**Status:** for review
Mode: solo (from ux/context.md)

Saved as `ux/status.md` because this example asks for the router's output on disk. This is the first run, before any other skill.

| Stage | Exit artifact | State | Note |
|---|---|---|---|
| 0 Engagement | `ux/00-engagement/scope-and-fee-*.md` | missing | skipped (mode) by default; run by choice, DEC-01 proposed |
| 1 Frame | `ux/01-frame/problem-frame-*.md` | missing | case pages hold a frame-like question (`pdf/case-pdf.html:142`), source only |
| 2 Research | `ux/02-research/synthesis-*.md` | missing | `day.html:331` says desk research only, no interviews |
| 3 Define | `ux/03-define/spec-*.md`, `ux/03-define/success-metrics-*.md` | missing | |
| 4 Design | `ux/04-design/prototype-*.md` | missing | a built app exists outside `ux/` (`index.html`), source only |
| 5 Test | `ux/05-test/usability-test-*.md` | missing | "No interviews and no user tests yet" (`day.html:331`) |
| 6 Ship and learn | `ux/06-ship/impact-readout-*.md` | missing | the demo is public; no usage data exists |
| 7 AI features | `ux/07-ai/ai-contract-and-evals-*.md` | missing | applies: "Write with AI" hands a brief to an external model (`index.html:510`) |
| 8 Portfolio | `ux/08-portfolio/case-study-*.md` | missing | three case versions exist outside `ux/` (`case.html`, `day.html`, `pdf/case-pdf.html`) |

**First break in the trail:** pages cite research that is not in the project (`day.html:331`: 34 sources, notes not found). The skill that takes it is ux-synthesis in trace mode; it runs at stage 2, in route order, because nothing earlier exists yet.
**Next skill:** ux-brief-and-call because stage 0 runs by the owner's choice (DEC-01) and the self-brief is the product's own pages (installed)
**Not now:** ux-prototype or ux-heuristic-review on the built app, because no frame and no research exist yet, and a review would only grade screens against an unstated problem.

## Second run, after the whole route, 2026-12-23
Every skill ran once, in route order. No gate was approved: the files are drafts or honest stops.

| Stage | Exit artifact | State | Note |
|---|---|---|---|
| 0 Engagement | `ux/00-engagement/scope-and-fee-commonplace-v1.md` | missing | the file reads `stopped`: own product, nothing sold (DEC-01) |
| 1 Frame | `ux/01-frame/problem-frame-commonplace-v1.md` | draft | the owner has not picked a how-might-we line |
| 2 Research | `ux/02-research/synthesis-commonplace-v1.md` | missing | the file reads `stopped`: 0 of 0 sessions; the trace audit is not research |
| 3 Define | `ux/03-define/spec-commonplace-v1.md`, `ux/03-define/success-metrics-commonplace-v1.md` | draft | spec of built behaviour; metrics not locked |
| 4 Design | `ux/04-design/prototype-commonplace-v1.md` | draft | demo, not a test; no pass line |
| 5 Test | `ux/05-test/usability-test-commonplace-v1.md` | draft | success lines not signed; round not run, 0 of 0 |
| 6 Ship and learn | `ux/06-ship/impact-readout-commonplace-v1.md` | draft | built, not live: no call, set metrics first |
| 7 AI features | `ux/07-ai/ai-contract-and-evals-commonplace-v1.md` | draft | contract pending the owner; no real outputs to read |
| 8 Portfolio | `ux/08-portfolio/case-study-commonplace-v1.md` | draft | pending permission; the mistake is the designer's to name |

**First break in the trail:** `ux/02-research/synthesis-commonplace-v1.md` reads `stopped`, and every later stage leans on research that has not happened (personas are proto-personas, the journey map is N = 0, the usability round has no participants). Only sessions close it.
**Next skill:** ux-research-plan, because the plan is the earliest file that blocks sessions: the owner agrees the list, signs it, and a qualified adviser approves the consent kit.
**Not now:** a second heuristic or accessibility pass, or a new case page, because they would polish v1 again while DEC-03 keeps it frozen and no writer has been asked.
