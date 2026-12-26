# Judge and regression reference (ux-ai-contract-and-evals)

Open this file in full at workflow step 13. It holds the judge prompt skeleton, the bias checks, the distrust triggers and the regression table. Running example: a team budgeting tool whose assistant writes expense summaries.

## 1. Code first

Before writing a judge, ask whether code can decide the check. Code is cheaper, faster and does not drift. Code stages of the pipeline (input assembly, parsing, totals) are always graded by code, with one trial per case: the same input gives the same output, so repeating it adds nothing.

| Check | Code can decide? | How |
|---|---|---|
| The summary has the three required fields | Yes | Parse the output and test each field |
| No account number appears | Yes | Pattern match |
| Totals add up | Yes | Recompute from the input rows |
| Refunds are not counted as costs | Partly | Code for labelled rows, a judge for free text |
| The summary reads clearly to a team lead | No | Judge or person |

## 2. Judge prompt skeleton (one failure type only)

```
You are checking one thing: [failure type, in the reader's words].
Question: [yes/no question about the output].
PASS means: [definition].
FAIL means: [definition].
Example that passes: [real masked output] because [reason].
Example that fails: [real masked output] because [reason].
Judge the result in the output, not the path the model took to reach it.
Answer with PASS or FAIL, then one line of reason.
Input: [input]
Output to check: [output]
```

One judge, one failure type. A judge tested for "refunds counted as costs" says nothing about "tone with a team lead".

## 3. Splitting the labelled set

- Labels come from the domain reader, working alone, before the judge runs.
- Development part: used to write and tune the prompt.
- Held-out part: touched only to measure. Once it has been used to change the prompt, it is no longer a test; label a fresh one.
- Sizes of both parts, and the minimum number of labelled fails, are `[set by <role>]`. When the reader has failed only a handful of outputs, state that limit first: a judge that says PASS to everything scores well on a set that is mostly passes.

## 4. Agreement, reported in two figures

| Measure | Read as | Source |
|---|---|---|
| Agreement on true passes | Of the outputs the reader passed, how many the judge passed | Pasted held-out run, date |
| Agreement on true fails | Of the outputs the reader failed, how many the judge failed | Pasted held-out run, date |

A chance-corrected figure (Cohen's kappa) may be added beside them. It never replaces the two figures. The bar each must clear is `[set by <role>]`.

## 5. Bias checks

| Bias | Test | What a problem looks like |
|---|---|---|
| Position | In pairwise comparisons, swap the order of the two outputs | The verdict follows the slot, not the content |
| Length | Grade one output twice, once with filler added and once cut down | Longer wins with nothing added |
| Self-preference | Note whether the judge and the graded model come from the same family | The judge favours its own family's style |
| Hard reasoning | Pick items that need arithmetic or several steps | The judge passes wrong totals |

## 6. Stop trusting the judge when

- Agreement on fails falls below the bar set by the owner.
- The graded model, the judge model or the judge prompt changed since the last measure.
- The weekly review finds a grader disagreement the judge keeps repeating.
- The re-measure date passed.
- A code check could now do the job.

## 7. Regression table and the hold rule

| Type | Blocks release? | Runs: cases x trials | Run A, old version | Run B, new version | Difference |
|---|---|---|---|---|---|
| [type] | yes / no | [n x k] | [from pasted run or not yet run] | [from pasted run or not yet run] | [difference] |
| Synthetic (kept apart) | [set by decider] | [n x k] | [run] | [run] | [difference] |

- One change per run: prompt, context source, tool description, setting or model. With two changes in one run, nobody can tell which one moved the result.
- Same cases, same trials, same graders before and after; otherwise the comparison is marked invalid.
- Read every flip (pass to fail, fail to pass). Models vary run to run, so re-run each flipped case before calling it real.
- Hold if any blocker type drops, whatever the average does.
- If a type that does not block release gets worse, record it as a known regression with an owner role and a fix date.

## 8. Model migration add-on

When the model itself changes (a new model, a new version, a retirement notice):
- Find every place the model is called and who owns each.
- List breaking changes only from the provider's own notes, pasted, each line citing its note.
- Re-run every suite, per failure type.
- Read old-model and new-model outputs side by side on a sample, looking at tone, length, format and how often each refuses.
- Keep the old model as fallback until the decider approves the cut-over, and never past its retirement date.
