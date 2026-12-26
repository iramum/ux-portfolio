# Five whys with a stop rule, and the interviewer critique

Open in full at step 9 of ux-synthesis (synthesis mode).
Examples use an invented recipe app.

## Part 1. Five whys with a stop rule

Pick one pain from the themes. Ask why it happens, and answer only from the notes. Repeat.

Rules:
- Each rung cites note IDs (`P2-04, P5-11`). A rung with no note ID is a guess.
- Where the notes show two causes, the ladder splits into two branches and each continues on its own.
- Stop rule: the first rung that only speculation could answer ends the branch. Write "unverified below this point" and the question, for real users or real data, that would verify the next rung.
- Fewer than five rungs is a normal result. Four rungs with evidence beat five where the last one is made up.
- At the end, mark the rung to act on: low enough that a fix there keeps the pain from coming back, high enough that this team has the reach to change it.

Format:

```markdown
### Pain: [theme claim] ([n of N])
1. Why? [answer] (notes: [IDs])
2. Why? [answer] (notes: [IDs])
   2a. [branch] (notes: [IDs])
   2b. [branch] (notes: [IDs])
3. Why? unverified below this point. Question that would verify: [question]; Method: [interview / log query / field visit]
Solve at rung: [n], because [reason]
```

Example (shape only, not data): "Users abandon the weekly plan" → "they lose track of which recipes need shopping" (notes) → "the shopping list lives in a separate app" (notes) → why they keep it there: no note answers this → unverified below this point; question: "Last time you shopped for a planned recipe, where was the list and why there?"

## Part 2. Interviewer critique

The critique looks at the structure of the conversation: a signal in the participant's answer, and what the interviewer did next. It never judges the participant, and it never rates the interviewer as a person. One line per pattern per session, at most the clearest case of each.

### Pattern A. Dropped emotion
- Signal: the participant shows a feeling (annoyance, fear, relief, surprise, "I just gave up", a sigh, a laugh at their own problem).
- Miss: the next interviewer line changes topic, asks a closed question about something else, or says "okay" and moves on.
- Not a miss: the interviewer stayed on the same moment, even clumsily; or the emotional word was neutral in context ("funny how easy that was").
- Write: the quote, the time, and one question that would have stayed with it ("What was going through your head right then?").

### Pattern B. Workaround without the why
- Signal: the participant describes doing something outside the product to finish a task inside it (a screenshot sent to themselves, a paper list, a second app, asking a family member).
- Miss: none of three follow-ups was asked: the reason (what the product did not give them), the frequency (when it last happened, and the time before), the context of the last case.
- Not a miss: at least one of the three was asked; or the step is a normal use of the product, not a workaround.
- Write: the quote, the time, and the single most useful missed follow-up. For discovery, prefer the reason; for sizing, prefer frequency; for an edge case, prefer the last case.

### Pattern C. Generalisation without an example
- Signal: "always", "never", "usually", "every time", "as a rule" attached to something the participant does or decides.
- Miss: the interviewer accepts it, or asks for detail built on it, without asking for the last real case.
- Not a miss: the generalisation is about a fact, not a behaviour ("my phone is always low on space"); or a last case was asked for, even if the answer was thin.
- Write: the quote, the time, and "Can you take me through the last time you [the action in the quote]?"

### When a pattern does not appear
Write "Pattern [A/B/C]: not found in this session." Do not stretch a borderline case to fill the row.

### Where the critique goes
Each missed question becomes a candidate line for the next round's guide, with the research question it serves. The research lead decides which ones enter the core block.
