# Data, blueprint and lines for ux-ai-with-clients

Read in full at step 4 (statement mode). Examples use an invented clinic booking app.

## 1. Data categories

Use categories, never real records. Mark each category against each tool the designer actually uses.

| Category | Examples in UX work | Usual question to settle |
|---|---|---|
| Client confidential documents | Strategy decks, roadmaps, contracts, pricing | Allowed only in tools under the client's agreement? |
| Personal data of the client's users | Interview recordings, transcripts, survey answers with names, support tickets | Never, or only after removing identifiers, and with the client's written consent? |
| Health, financial or other special data | Patient appointment data, payment details | Usually never into any tool; ask an adviser |
| Access and credentials | Logins, API keys, admin links | Never into any tool |
| Product and design files | Figma files, screenshots of the live product | Allowed with consent? |
| Published material | Public website, app store listing | Allowed |
| The designer's own notes and drafts | Sketches, working notes with client names | Allowed after removing names? |

Marks: `allowed`, `with the client's written consent`, `never`.
Retention: copy what the tool's settings say, with the date they were checked. Is that retention acceptable for this client? Put it on the adviser list in section 5.

## 2. Modes, in plain words for the client

| Mode | Plain sentence |
|---|---|
| none | "People only. No AI tool touches this task." |
| assists | "I do this work. AI helps with one part of it, such as [part]; I check what it gives me." |
| drafts | "AI writes the first version of [item]. I read every line, correct it and answer for the result." |
| [to confirm] | Not marked yet by the designer. Never shown to the client until it is one of the three above |

Write what AI does well first ("AI drafts the first cut of the interview summaries quickly"), then what stays with the person ("I decide which findings go into the report").

## 3. Service blueprint appendix

| Lane | What goes in it |
|---|---|
| Client actions | What the client does, in order: brief, kickoff call, reviews, sign-off. These are the columns |
| Frontstage | What the client sees the designer do: calls, shared drafts, workshops |
| Line of visibility | A divider row |
| Backstage | Work the client does not see, including every AI step, each with "decided by [role]" |
| Support | Tools, AI tools included |
| Failure and waiting points | F or W, each from a real past job |

Each lane is its own row in the skill's Output template; never put several lanes in one cell.

Rules:
- Every AI step names the person who decides on its output. "AI decides" is never written.
- The client-facing version keeps every AI step visible as a one-line note. Nothing is cut to hide AI use.
- Steps describe what happens now, not the process as the designer would like it to run.

## 4. Lines I will not use

Start with these, then add the designer's own:
- "100% human-made" or "no AI" when any task is in assists or drafts mode.
- "AI-powered design" or similar, with no proof of what it gives the client.
- Any line that runs down the client's own AI use or AI in general.
- Any claim about speed or accuracy that the designer has not measured on real jobs.
- Any promise of a human check that does not happen today.

## 5. Questions for an adviser

Write each one with the facts from the statement attached, and end it with "check with a qualified adviser":
- Does a transparency duty such as EU AI Act Article 50 apply to any deliverable here?
- What data protection duties apply to user research data in each tool, and is each tool's retention acceptable for it?
- Do the client's contract clauses on AI clash with the modes above?
- Do the website lines about AI meet advertising rules where the designer sells?
