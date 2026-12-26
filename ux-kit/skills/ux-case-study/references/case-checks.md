# Case checks (ux-case-study)

Open this file in full at workflow step 12. It holds four passes: anonymisation, titles-only, generic text, and do-not-claim. Run all four on the whole case, including sentences you wrote in this run. Then it gives the permission statuses and a walkthrough skeleton.

Running example: the patient check-in flow of a clinic booking app.

## 1. Anonymisation pass

Search the case for each kind below. Any hit is replaced before anything else happens.

| Kind | Replace with |
|---|---|
| A person's real name, including first names and initials | A role: Product lead, Engineer 1, Clinic manager, Participant P3 |
| Email, phone, social handle, personal link | Nothing; remove it |
| Client or employer name, brand, logo | A label: Client A. A generic descriptor ("a regional clinic network") only if cleared in the permission table |
| Domain, app store link, URL of a live product | Nothing, or "the live product" |
| Account, ticket, order, contract or project numbers | Nothing, or a neutral label: Ticket T1 |
| Internal codenames and team names | A plain description: "the check-in project" |
| Screenshots with any of the above | Recreated on invented data, and marked "recreated" in the permission table |
| Quotes that identify the speaker by detail | Shortened until the speaker cannot be identified, and marked as shortened |

The key from labels to real names, if the designer keeps one, stays with the designer. It is never written into the case, the project folder or a chat summary.

## 2. Titles-only read

Copy out the case title and every section title, in order, and read them alone.
- Does the list tell the story: the change, the role, the decisions, the mistake, the outcome?
- Is each title a sentence that makes a claim ("Moving insurance questions before the visit cut the desk queue"), or a topic label ("Insurance step")?
- The headings in the SKILL.md template are slots in square brackets ("[Claim: my part in one sentence]"). A slot left as written, or filled with a topic word, fails this read.
- Fix titles. Do not fix the story by adding body text under weak titles.

## 3. Generic-text pass

Each pattern below makes a case read like everyone else's. Replace it with a specific fact from the record, or cut it.

| Pattern | Fix |
|---|---|
| "The team loved it", "stakeholders were thrilled" | What someone did after seeing it, by role, with a source, or cut |
| An opening that restates the project name | Open with the change or the problem the user met |
| A closing paragraph that summarises the case | End on the lesson's "now what", or end at the outcome |
| "User-centred", "data-driven", "end-to-end" with no example | The one example that proves it, or cut |
| "We improved the experience" | What changed for whom, measured or labelled |
| A process diagram anyone could draw (research, define, ideate, test) | The decision that process produced, with its options |
| Three bold claims in a row escalating to "most importantly" | The strongest point where it belongs, without the ramp |
| A count chosen for rhythm (five learnings, seven principles) | The real number |

The writing rules of the kit also apply: plain English at B2, short sentences, no em dashes, no "not X but Y" reveals, none of the filler words the kit bans.

## 4. Do-not-claim pass

Read every sentence that starts with "I" or describes a result. Each one must survive all five questions.

| Question | If the answer is no |
|---|---|
| Did the designer do this, or was it the team? | Rewrite as "we" or name the role who did it |
| Did the designer make the final call, or propose it? | Say "proposed" and name the role who decided |
| Is there a source the designer could show for this number? | Mark `[not measured]`, or `fictional / illustrative` at the figure |
| Is this item cleared to show? | Remove it, or recreate it on invented data and mark it |
| Did real people do this, or a simulation? | Tag `[SYNTHETIC]`, say "simulated" in the sentence, do not count it |

## 5. Permission statuses

| Status | Meaning | May it be published? |
|---|---|---|
| cleared | The owner (by role) said yes for this use, with a date | Yes |
| recreated | Rebuilt on invented data; nothing of the original remains | Yes, with the label "recreated on invented data" |
| unknown | Nobody has asked yet | No. Name the role to ask and the exact question |
| not shareable | The owner said no, or a contract forbids it | No. Remove it from every version |

Contract and confidentiality questions are written down and end with "check with a qualified adviser".

## 6. Walkthrough skeleton

Slot length and the minutes kept for questions are set by the designer, from what the interviewer said. Fill the minutes so they add up to the slot. No slot given yet: write each part as a share of the slot (for example opening one tenth, questions one quarter) and turn shares into minutes once the slot is known.

| Part | What it covers |
|---|---|
| Opening | The change in one sentence, and the designer's role |
| Stakes | What was at risk, for whom |
| Decision 1 to n | Options, choice, what it gave up, the path not pursued; one proof at most |
| The mistake | What went wrong and what happened next |
| Outcome | Figures with source, base and period, or the label, or "not measured" |
| Lesson | What, So what, Now what |
| Questions | The time kept for questions |

Likely questions to prepare, each with a one-line honest answer: why that option and not the other; which part was yours alone; where the number comes from; what you would do another way; what the model did.

Say the walkthrough aloud once against a clock before the day.
