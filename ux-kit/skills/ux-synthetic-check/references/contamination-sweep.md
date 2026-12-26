# Contamination sweep

Open in full at workflow step 7. The goal: find every place where synthetic or invented material is now treated as evidence, even after several hops.

## 1. Build the search list
From the synthetic and invented files, collect:
- the file names and folder names;
- every quoted line, as exact text and as its first six or seven distinctive words (paraphrased reuse often keeps those);
- every ID the material produced or was given (insight IDs, claim IDs, "finding 3");
- every persona name and persona role title used in the simulation;
- every number the simulation stated.

## 2. Search
Search all files in `ux/` and every other place the user named: specs, decks, case studies, tickets exported as text, public pages, PDFs (their text layer, or the rendered page when there is none) and screenshots or images (what they show, including sample names and numbers on screen). Also search for these words near any item on the list: "confirmed", "validated", "users told us", "interviews show", "research found", "simulation". A word like "validated" next to a simulation is a hit on its own.

## 3. Record each hit
| Place | Line or page | What it cites | Treated as | Change needed |
|---|---|---|---|---|
"Treated as" is one of: evidence (quote, count, finding), texture (persona colour, example), or already tagged. Evidence and texture both need the `[SYNTHETIC]` or `[Invented]` tag; evidence also needs to leave the evidence section or count.

## 4. Follow the hops
Each hit is a new starting point. A persona that cites a simulation passes the problem to every file that cites the persona. Repeat the search with the persona's name and its key lines, then with the scope items that cite the persona, until a round finds nothing new. Write the chain:

```
sim-locker-panel.md (S-02, S-05) -> persona "Busy commuter" (needs 1, 3) -> scope item 4 "evening pickup window" -> case study draft, slide 6
```

## 5. Look for loops
A loop: a simulation was prompted with a persona file, and that persona file rests on an earlier simulation. The two now seem to confirm each other. Mark the loop and treat both as one source.

## 6. Change, never delete
For each hit, propose the exact edit: add `[SYNTHETIC]` or `[Invented]` after the line, move it out of an evidence section into a "Hypotheses" or "Not yet researched" section, or replace a count with the real count and note what was removed. Show every edit. Apply after the research lead agrees (a person edits published pages), and record date and approver in the sweep table. Scope items that rest only on synthetic material are flagged for the decider; this skill does not remove them from scope.
