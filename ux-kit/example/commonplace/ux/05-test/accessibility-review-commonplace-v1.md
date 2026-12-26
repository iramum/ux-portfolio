# Accessibility review: from a note to a plan, and the morning check of plans, 2026-12-23
**Decision this serves:** which fixes go into the next version; which WCAG 2.2 level the product commits to; when assistive-technology testing happens; **Decider:** owner (solo); **Needed by:** [GAP]
**Status:** draft up to ⛔ [step 10: the owner takes or declines each fix and commits the level]
File: ux/05-test/accessibility-review-commonplace-v1.md
Stage: built prototype, files read: `index.html` (all 675 lines, CSS at lines 16-290); Level: 🔴 level not committed: rows at AA shown so the owner can choose; Platform: web, desktop and phone browsers
Reviewed: Today (calendar strip, missed row, legends), Notes (composer, filters, note cards), plan dialog, Write with AI dialog, side menu, toasts; Not reviewed: Darlings, Readers, Keywords, Research, Queue, About me, How it works, Social, Settings content; `case.html`, `day.html`, `system.html`; the PDFs

Thresholds were copied on 2026-12-23 from W3C "Understanding Success Criterion 1.4.3", "1.4.11" and "2.5.8" (WCAG 2.2): "a contrast ratio of at least 4.5:1", large-scale text "at least 3:1", "18 point text or 14 point bold text is judged to be large enough"; non-text "a contrast ratio of at least 3:1 against adjacent color(s)"; targets "at least 24 by 24 CSS pixels", with a spacing exception. Ratios below are `[Estimate]`, computed from the CSS values with the WCAG relative-luminance formula.

## Criteria
| Criterion | Level | Where (frame, element or file:line) | Answer | Values or what was given | Change to make |
|---|---|---|---|---|---|
| 1.4.3 Contrast (Minimum) | AA | (a) missed-plan chip text, 11px (`index.html:154`, `index.html:160`); (b) empty-state text, 13px (`index.html:93`); (c) Settings entry in the side menu, an active button (`index.html:38`, `index.html:628`) | fail | (a) `#C94A4A` on `#FBECEC`: 4.01:1; (b) `#8C8C8C` on `#FFFFFF`: 3.36:1; (c) `#B3B3B3` on `#FFFFFF`: 2.1:1; threshold 4.5:1, none of the three is large text | (a) darken the missed text token, or `--ink` text with the red as a side mark; (b) `--body` `#6B6B6B` (5.33:1) for empty states; (c) `--body` for Settings: it works, so it needs 4.5:1 even if it is meant to look quiet |
| 1.4.3 Contrast (Minimum) | AA | body and lede text (`index.html:57`, `index.html:91`), planned chip (`index.html:157`), green links (`index.html:71`) | pass | `#6B6B6B` on white 5.33:1; `#7A5A00` on `#FFFAE1` 6.08:1; `#1A8917` on white 4.53:1 | none; the green link passes by 0.03 |
| 1.4.11 Non-text Contrast | AA | (a) borders of text, date and select inputs, and of filter chips (`index.html:120`, `index.html:95`); (b) "Planned" ring in the mini calendar legend (`index.html:401`) | fail | (a) `#E5E5E5` on `#FFFFFF`: 1.26:1; (b) `#FFC017` on `#FFFFFF`: 1.64:1; threshold 3:1. The "Missed" ring `#C94A4A` on white, 4.6:1, passes | (a) a border of at least 3:1 against white, or a filled field; (b) a darker ring, or a fill plus text |
| 1.4.1 Use of Color | A | missed plans (`index.html:440`) | pass | red is paired with "↻" and, in the row, "Was planned for [date], not published" | none |
| 3.3.2 Labels or Instructions | A | note field and tags field (`index.html:422`, `index.html:424`); source picker (`index.html:423`) | fail | the placeholders "What did you notice today?" and "tags, comma separated" are the only labels; the `select` has no label | visible labels: "What did you notice?", "Tags", "Source" |
| 1.3.1 Info and Relationships | A | plan dialog (`index.html:619`) | fail | `<label>Title</label>` and `<label>Publish on</label>` have no `for`, and do not wrap their inputs | tie each label to its input |
| 3.3.1 Error Identification | A | plan dialog Save with an empty field (`index.html:621`); note Save with nothing typed (`index.html:655`) | fail | the action returns with no message | an error in text next to the field (strings in `ux/04-design/copy-deck-commonplace-v1.md`) |
| 4.1.3 Status Messages | AA | toasts (`index.html:342`) | fail | a `div` added and removed after 2.4 s, with no `role="status"` or `aria-live` | one live region for toasts |
| 2.4.7 Focus Visible | AA | editable bios on About me (`index.html:598`; seen only as the flow's neighbour); text inputs (`index.html:121`); buttons, chips, menu entries | fail (bios) | bios: `outline:none` inline on a `contenteditable` block, nothing else changes on focus. Inputs pass: outline removed, border turns `#191919`. Buttons: cannot tell from what was given, no rule removes the browser's ring | a focus style for the bio block; test buttons in each browser |
| 2.4.3 Focus Order | A | dialogs (`index.html:615-616`) | fail | focus stays behind the dialog when it opens and is not returned when it closes | move focus into the dialog on open, back to the opener on close |
| 2.1.1 Keyboard | A | dialogs | cannot tell from what was given | buttons are real `button` elements, so they take focus; whether focus can wander behind the open dialog needs the build | keyboard-only pass |
| 2.5.8 Target Size (Minimum) | AA | small buttons 30px high on desktop, 36px on the phone; chips 32px; mini calendar days 30px (`index.html:69`, `index.html:95`, `index.html:200`, `index.html:252-253`); text links such as "Add photo" on note cards (`index.html:71`, `index.html:434`: 13px text, no padding) | cannot tell from what was given | heights of buttons, chips and days are above 24 CSS px, widths not computed; the rendered height of text links not computed | measure text links in the browser; buttons, chips and days need no change for height |
| 3.1.1 Language of Page | A | `index.html:2` | pass | `lang="en"` | none |
| 2.4.2 Page Titled | A | `index.html:8` | fail | one title for every screen: "Commonplace. Oops, I wrote it again." | set the title per screen ("Notes, Commonplace") |
| 1.1.1 Non-text Content | A | sparkline (`index.html:526`), icon-only "More" (`index.html:631`), corner buttons (`index.html:398`) | pass | `role="img" aria-label="Views by week"`; `aria-label="More"`; `aria-label="Open calendar"` | none |
| 3.2.4 Consistent Identification | AA | missed state: "Missed" in the mini calendar legend (`index.html:401`), "Missed the date" on the Today count and the calendar legend (`index.html:388`, `index.html:442`) | fail | same state, two names | one name |

## Quick checks
| Check | Run / not run | Result |
|---|---|---|
| 1. Greyscale | not run | needs a render |
| 2. Labels out of context | run | "Move it" and "Plan it" read clearly alone; "Save" in the plan dialog does not say what it saves |
| 3. Focus order over frames | run, from the DOM | dialogs break it (row 2.4.3) |
| 4. Inputs empty, filled, in error | run, from the code | no visible label in any state for the note and tags fields; no error state |
| 5. Smallest target | run, from the CSS | 30px mini calendar days; text links not measured |
| 6. Text enlarged | not run | |
| 7. Narrowest width | not run | the PDF claims "No horizontal scroll at 390 pixels" (`pdf/case-pdf.html:315`); not verified here |
| 8. Chart without legend | not run | |

## Needs assistive-technology testing
- What a screen reader announces: the note composer, the plan dialog, toasts, the missed row.
- Keyboard-only use: dialogs (trap, return of focus), filter chips, the editable bios.
- Browser zoom, reflow and text spacing: Today on a 390-pixel screen, with long demo titles.
- Reduced motion: none found in the reviewed code.
- Voice control and switch access: "Move it", "Plan it", "Save note".
- Status messages announced without moving focus: every toast.
- Sessions with disabled people: not planned yet.

## Questions for a qualified adviser
- Does any accessibility law apply to a free personal portfolio demo, and to a future version offered to other writers, in the markets where it would be offered? Check with a qualified adviser.

Line to use when sharing: "Accessibility check of the note-to-plan flow and the morning plan check on 2026-12-23, from the built prototype. This is no audit and makes no claim of conformance."
