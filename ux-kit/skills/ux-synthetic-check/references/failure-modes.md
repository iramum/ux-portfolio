# Failure modes of synthetic answers

Open in full at workflow step 5. Mark each claim with every mode that applies. A claim can carry several. The modes apply to model output (`[SYNTHETIC]`) and to material a person invented (`[Invented]`).
Examples use an invented parcel locker service.

| Mode | What it looks like | Test | Example (invented) |
|---|---|---|---|
| Agreeable answer | The "user" likes the idea, agrees with the premise of the question, or softens every complaint | Would the claim change if the prompt had framed the idea badly? Rewrite the prompt in your head with the opposite slant | "Yes, a locker near the station would make my life so much easier" after a prompt that described the locker as a solution |
| Averaged voice | Every persona sounds alike; differences are of label, not of behaviour | Swap two personas' names: does any answer stop fitting? | A student, a parent and a pensioner all mention "convenience" and "saving time" in the same order |
| No surprise | Nothing in the material contradicts what the team already believed | List the team's beliefs; count claims that contradict any. Zero is a warning | Every pain found matches the brief's problem statement |
| Knowledge a user would not have | Internal terms, market figures, competitor features or product roadmap details in a "user" mouth | Could a real person in this role know this without being told? | "Your pickup SLA is weaker than the market average" |
| Invented detail | Precise times, amounts, names or events that look like memory but have no source | Is there any real record of this event? | "Last Tuesday I waited 14 minutes at locker B3" |
| Speaks for a group | "People like me", "we all", "most parents" | Is a single participant claiming to know others' behaviour? | "Everyone in my building orders to the locker now" |
| Echoes the prompt | Phrases or structure from the persona file or prompt return as answers | Search the prompt for the claim's key words | Persona file says "values reliability"; answer: "for me reliability is everything" |
| Echoes the product | An invented persona or sample quote needs exactly what the product already does, in the product's own words and screen order | Remove the product: would anyone say this unprompted? | Demo persona: "I wish my lockers sent a code at 7 pm", the exact feature on screen 3 |

## How marks change the verdict
- Any claim marked "knowledge a user would not have", "echoes the prompt" or "echoes the product" is rejected unless real evidence supports it independently.
- A claim marked only "agreeable answer" can be kept as a hypothesis, framed the other way round as well ("We believe users would not use X; we will know when...").
- Material with no claim marked "no surprise" in any file needs a note in the summary: the simulation added nothing the team did not already hold.

## What the marks are not
They describe the output, not the person who ran the simulation or made the demo. Write "S-04: echoes prompt line 12", never "the prompt writer led the model".
