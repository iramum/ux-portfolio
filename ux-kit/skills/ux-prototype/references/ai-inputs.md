# AI prototypes: picked inputs vs random inputs

Read this file in full at Workflow step 9 of ux-prototype, for any prototype whose output comes from a model that runs while the person uses it.

Model output made in advance and stored in the prototype (a fixed answer, a precomputed set) is not tested here. It goes into the real versus faked table as "scripted (precomputed)", tagged `[Invented]`, and the brief says the AI part is not tested.

## Why two sets

A model prototype shown on inputs the builder chose tends to look better than it is. The builder, often without meaning to, picks inputs it handles well. Real use brings inputs nobody chose. Both results matter, and they must never be merged into one number.

| Set | What it is | What it tells you |
|---|---|---|
| Picked | Inputs chosen by the team to show the idea | Whether the idea can work at all |
| Random | Inputs drawn without looking from real or realistic material | How it behaves on what people will actually bring |

## Building the random set

1. Name the source: support tickets, search logs, real uploaded files, notes from sessions. Invented inputs are allowed only if no real source exists, and are tagged `[SYNTHETIC]`.
2. Decide the draw rule before looking at any input (every k-th item, a random number list). Write the rule in the brief.
3. Set the size [set by role]. Do not propose a default.
4. Remove personal data before use, or replace it with invented values. Run the share mode of ux-prototype before anything leaves the team.
5. Freeze the set. Do not swap out inputs that fail.

## Running

- Runs per input: [set by role]. Models can answer differently each time; one run per input hides that.
- Keep the prompt, model version and settings the same across both sets, and write them down.
- Record every output, including the bad ones.

## Reporting

| Set | Inputs | Runs per input | Passed (n of N) | Typical failure |
|---|---|---|---|---|
| Picked | | | | |
| Random | | | | |

Rules:
- "Passed" uses the pass line written in the brief before running.
- Quote the random result whenever you quote the picked one.
- If the random set has not been run, write `[GAP: random set not run]` next to the picked result.

## Example (invented, recipe app)

Feature: "suggest a dinner from what is in your fridge photo".
- Picked: 12 tidy fridge photos taken by the team.
- Random: photos drawn by rule from a set of real uploads volunteered in a past study, faces and labels blurred.
- Report both rows. If the picked set passes and the random set fails, the finding is "works on tidy fridges", not "works".

## Next

Hand the frozen random set to ux-ai-contract-and-evals if the feature moves toward build, so it becomes a standing check.
