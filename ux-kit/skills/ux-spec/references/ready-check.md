# Ready check for ux-spec (handoff mode, open in full at step 13)

Answer each item with `present`, `missing` or `unclear`. Order the final table by what blocks the build first. The "failing looks like" line shows what a wrong answer of `present` usually hides.

## Blocks the build

| Item | Failing looks like |
|---|---|
| Every screen in scope has one status word and one link | Two frames called "Checkout" and "Checkout v2", both linked |
| Every rule has a requirement ID (R-01 form) | "Users can only book three slots" with no source |
| Error states exist for every action that can fail | The pay button has a success frame and nothing else |
| Empty and first-use states exist | The list screen is only shown full of sample data |
| Back behaviour is written for every screen | Nobody knows if Back on step 3 keeps the form data |
| Open questions have owners and dates | "TBD" in five places, no names |

## Slows the build

| Item | Failing looks like |
|---|---|
| Tokens by name, no raw values | `#1F6FEB` and `14px` in the annotations |
| Components named as in the design system | A custom button that looks like the library one |
| Motion written as trigger, duration token, easing token | "Gentle slide in" |
| Copy slots carry copy IDs | Lorem text in the success message |
| Loading and partial states | A spinner frame only, no state for half-loaded data |

## Accessibility (check with a qualified adviser for legal conformance)

| Item | Failing looks like |
|---|---|
| Focus order written per screen | Tab order left to the browser on a modal |
| Labels for icon-only controls | A bin icon with no accessible name |
| Errors announced and tied to the field | Red outline with no text |
| Contrast pairs named | Grey hint text on a grey field, untested |
| Target size noted for touch | Close icon drawn at a tiny size |
| Reduced-motion version noted | A parallax header with no alternative |

## States to list for each screen

Use the list in `spec-checks.md` section 3. It is the only state list in this skill.

## Code is the design source

When there is no design file and the coded prototype is the design, "link" means the route or view and its file. A state that exists only in code is cited as `file:line`. A state the code shows wrongly (a success message after a failed save) counts as missing.

## Example (invented)

A clinic booking app, screen "Choose a time":
- Status: final, one link.
- States: empty (no slots this week) present; offline `not designed`; error on slot taken `present`.
- Rule: "A slot is held for the user while they confirm" R-07; hold length `[set by engineering lead]`.
- Ready check: offline state `missing`, blocks build: yes.
