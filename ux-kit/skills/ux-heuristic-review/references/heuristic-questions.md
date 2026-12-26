# Heuristic questions, severity scale, over-design prompts

Read this file to the last line before step 3 of the workflow. The heuristic names follow Nielsen (1994), two of them shortened. The questions under each name are ours, written so they can be asked about one task on real screens. Ask the ones that apply. An unused question is skipped, not answered "n/a".

## 1. Explore stage: fit to the brief

At this stage the direction is still open. Heavy checklists kill options, so ask only these:

1. Which line of the brief or problem frame does this direction answer? If none, say so.
2. Who is the user in this sketch, and does that match `ux/context.md`?
3. What is the one thing a user must be able to do here? Is it visible without explanation?
4. Which design principle (if the project has any) does this direction lean on, and which does it give up?
5. What would have to be true about users for this direction to work? Hand that line to ux-assumption-map.

## 2. Refine stage: the ten heuristics as questions

**Visibility of system status**
- After each tap or click, does something on screen change at once so the user knows it registered?
- For anything that takes time (upload, payment, search), is progress shown?
- In a task with several steps, can the user see which step they are on and how many remain?

**Match with the real world**
- Are labels in the words this user group uses (see "words to use" in `ux/context.md`), or in team, legal or database words?
- Do order and grouping follow the way users do the task off-screen (a clinic visit: pick a reason, then a doctor, then a time)?
- Are icons ones this group already reads the same way?

**User control and freedom**
- Can the user leave any step without losing what they entered?
- After an action that changes something (delete, send, book), is there a way to take it back, or a clear point of no return?
- Can a long task be paused and picked up later?

**Consistency and standards**
- Does the same element look and act the same on every screen of the task?
- Does the flow follow the conventions of its platform that users already know (back gesture, tab bar, form patterns)?
- Is each term used with one meaning only?

**Error prevention**
- Are irreversible or costly actions confirmed, with what will happen stated in the confirmation?
- Do inputs prevent wrong values before submit (format shown, picker instead of free text where the set is small)?
- Are defaults the safe choice for this user?

**Recognition rather than recall**
- Does the user ever have to remember something from an earlier screen (a code, a price, a choice) to finish?
- Are the available options visible, or does the user need to know they exist?

**Flexibility and efficiency of use**
- Can someone doing this task for the tenth time go faster (saved details, repeat last, shortcuts) without making the first time harder?

**Aesthetic and minimalist design**
- Does every element on the screen serve this task?
- Does the main action stand out from the rest?
- Run section 5 here.

**Recognising, diagnosing and recovering from errors**
- Does each error message say what went wrong in plain words and what to do next?
- Is the error shown next to the thing that caused it?
- Is what the user typed kept after the error?

**Help and documentation**
- Where a first-time user is most likely to stall, is short help available on the spot, about this task?
- Can the task be done without reading any help at all?

## 3. Severity scale and the three factors

Write all three factors for every problem, then propose a level. No formula turns factors into a level: the reviewer weighs them and writes the reason.

| Factor | Question | Answers |
|---|---|---|
| Frequency | How many users in this group are likely to meet it? In an inspection this is a guess: tag `[Assumption: reviewer]` and give the reason | few / some / most |
| Impact | When they meet it, how hard is it to get past? | no effect / slows them / they need help / they cannot finish |
| Persistence | Does it bite once and get learned, or every time? | once / every time |

| Level | Label | Means for this task |
|---|---|---|
| 0 | Not a problem | On a second look, no user is hurt by it |
| 1 | Cosmetic | Noticed, no harm; fix if time allows |
| 2 | Minor | Slows or confuses, the user still gets through; low priority |
| 3 | Major | Users are likely to fail or need help; fix before the next test or release |
| 4 | Catastrophic | Blocks the task, loses money or data, or puts someone at risk; fix before anyone uses it |

Labels follow Nielsen (1994); the descriptions are ours. When the setting of use changes the impact (bright light, one hand, poor network, low reading confidence), write that setting in the "why it matters" column.

When two raters differ by more than one level, keep both ratings and both reasons. The decider picks; the review does not average.

## 4. Ready to build: states and edge cases

For each screen in the task, ask and record "designed", "missing" or "not needed, because ...":

- Empty: what does the screen show before there is any data?
- Loading: what does the user see while waiting?
- Error: what happens when the request fails or the input is wrong?
- Partial or long content: the longest name, address or list this user group really has.
- First use and heavy use: the screen on day one and after a year of data.
- Interrupted: what happens if the user leaves mid-task and comes back?

A state you were not shown is "not seen", which is different from "missing".

## 5. Over-design prompts

Ask per screen:

- If this element disappeared, which step of the task would get harder? If none, it is a candidate to remove.
- Is anything said twice (a title and a subtitle that repeat, two buttons to the same place)?
- Is there decoration that competes with the main action for attention?
- Is any option offered that this user group almost never needs at this point in the task?

Write each candidate with "what the task loses without it". The designer decides; the review only lists.
