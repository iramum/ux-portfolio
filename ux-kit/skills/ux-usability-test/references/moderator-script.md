# Moderator script and session setup for ux-usability-test

Read in full at step 7 (plan mode). Read the script aloud as written, in every session. Words in [brackets] are filled in once, in the plan, before the pilot. The same words each time are what make sessions comparable.

## 1. Script

### Opening (about the first minutes)
Pick one variant in the plan and keep it for the whole round. Every line read aloud must be true for the person reading it.

**Variant A, independent moderator** (did not design the product):
"Hi, thanks for making time. I'm [name], and [observer role, e.g. 'a colleague from the team', or 'nobody else'] is listening in to take notes.
We're trying out an early version of [product, in plain words, e.g. a clinic booking app]. We are testing the design, not you. If something is hard, that tells us what to fix, so there is no way to get this wrong.
I didn't design it, so you won't hurt my feelings. Please be as honest as you like.
As you go, please say out loud what you're looking at, what you expect and what you're deciding. It feels odd at first; that's normal.
Some parts may not work yet. If you hit one, I'll tell you.
You agreed to [recording as written in the consent form]. Is it still fine for me to start the recording now?"

**Variant B, designer-moderator** (the person reading designed it, the usual case when working solo):
Same as variant A, with the third paragraph replaced by:
"I worked on this design, and I want to see where it fails. Anything that is hard or confusing is exactly what I need to hear, so please don't spare it."

Wait for a clear yes. No yes: do not record; take notes only.

### Warm-up (two or three questions)
"Before we start: how do you usually [the job the product does, e.g. book a doctor's visit] today?"
"When did you last do that? What happened?"
Listen; do not argue or correct.

### Each task
Read the scenario from the plan exactly. Then:
"Please start whenever you're ready, and tell me when you think you're done."
Hand over the task card if the plan uses cards. Do not point at the screen.

### When they struggle, wait
Silence is part of the method. Count to ten in your head before saying anything.
Neutral prompts, in this order, only when they go quiet:
1. "What are you thinking right now?"
2. "What are you looking for?"
3. "What would you expect to happen?"
Step in to help only under the rule fixed in the plan `[set by moderator: e.g. after how long stuck, or when they ask to stop]`. Any help about the interface marks the task "with help" in the grid.

### Prompts never used
- "Can you find the [label] button?" (names the answer)
- "Was that easy?" (asks for a rating, gets politeness)
- "Most people do it this way." (leads)
- "Are you sure?" (signals a wrong path)
- "Would you use this?" (asks them to predict; people predict badly)
- Explaining the design, defending it, or saying "good" after a correct step.

### After each task
"How did that go for you?"
"Was anything different from what you expected?"
Write down what they say as `[Said]`; what they did is already in the grid as `[Observed]`.

### Close
"That's everything I wanted to try. Is there anything you expected to see that wasn't there?"
"Anything you'd like to ask me?"
"Thank you. [How and when the incentive arrives, as written in the recruitment part of the research plan.]"
Stop the recording and say so.

## 2. Observer rules
- Observers stay silent and, in person, out of the person's sightline.
- One observer fills the grid; others write time-stamped notes: time, task, what happened, quote.
- Questions for the participant go to the moderator in writing; the moderator asks them at the close, in neutral words.
- No debrief judgements during the session chat.

## 3. Remote setup checklist
- [ ] Call tool, link sent, tested with the prototype link the day before
- [ ] Participant can share screen; instructions sent in plain words
- [ ] Prototype opens on the device class in the plan (phone or desktop)
- [ ] Recording stores where the consent form says, with access limited
- [ ] Backup channel if the call drops (phone number or chat, agreed in advance)
- [ ] Prototype state reset before each participant: local storage and cookies cleared, test account reset, seeded data restored, so nobody sees the previous person's traces
- [ ] Observers in a separate channel, muted, cameras off

## 4. In-person setup checklist
- [ ] Quiet room, booked with time either side
- [ ] Test device charged, notifications off, prototype preloaded, browser history clear
- [ ] Prototype state reset before each participant: local storage and cookies cleared, test account reset, seeded data restored
- [ ] Screen and audio recording checked; camera on hands or screen only if consent covers it
- [ ] Seating: moderator beside, not opposite; observers in another room or behind
- [ ] Water, incentive, signed consent copy ready

## 5. Pilot checklist
- [ ] Run with someone outside the product team, on the real setup
- [ ] Every task can be finished on the wired paths
- [ ] The state reset works: a second run starts exactly like the first
- [ ] Scenario wording understood without explanation
- [ ] Session fits the length set in the plan
- [ ] Changes made after the pilot written into a new plan version and dated
- [ ] Pilot notes kept apart; never counted as data

## 6. Sample, one line
Classic problem-discovery models suggest a handful of people per segment per round finds the most frequent problems; later studies show results between small rounds vary a lot. Which number fits depends on risk, segments and how many rounds follow, so the research lead sets it and writes why.
