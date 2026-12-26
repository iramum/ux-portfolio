# WCAG 2.2 criteria a designer can check in a design file or a built prototype

Read this file to the last line before step 3 of the ux-accessibility-review workflow.

How to read the tables:
- **Criterion** is the WCAG 2.2 number and name. **Level** is the conformance level the criterion sits at.
- **Look at** says what to inspect in the file. **Fails when** gives the usual design-stage failure, in our words.
- **File shows it?** says how far a static design can answer: **yes** (the file is enough), **partly** (the file can show intent or an annotation; the build still decides), **no** (build testing only; list it under "Needs build testing").
- No threshold is printed here on purpose. Contrast ratios, target sizes and text enlargement figures are copied from the criterion's W3C Understanding page at review time, with the date read.
- Levels were copied from WCAG 2.2 (W3C Recommendation, 2023) and not re-read for this kit (23.12.2026). Confirm a level on the W3C page before relying on it.
- **Built prototype.** When the code or a running page is given, a row marked **partly** or **no** can often be answered from it: names, roles and states from the markup (4.1.2), live regions for status messages (4.1.3), focus order from the DOM order (2.4.3, 1.3.2), labels tied to fields (1.3.1, 3.3.2), the CSS values for contrast and size. Cite `[Observed: file:line]`. What the code cannot show (what a screen reader really announces, behaviour on real devices) stays in section 6.
- Large text: whether text counts as large for 1.4.3 comes from the definition "large scale (text)" in the WCAG 2.2 glossary, explained on the Understanding 1.4.3 page. Copy its size figures from there, with the date read.
- Only levels A and AA are listed. If the team commits to AAA, add the AAA criteria from the W3C list and mark this file as incomplete for that review.

## 1. See and read

| Criterion | Level | Look at | Fails when | File shows it? |
|---|---|---|---|---|
| 1.1.1 Non-text Content | A | Every icon, image and chart that carries meaning | No text alternative is planned in the spec; decorative images are not marked as such | partly |
| 1.2.2 Captions (Prerecorded) | A | Any video with sound | No captions are planned | partly |
| 1.4.1 Use of Color | A | Errors, required fields, status chips, chart series, links inside text | Colour is the only signal (a red border with no text or icon) | yes |
| 1.4.3 Contrast (Minimum) | AA | Text and its background, in every state (default, hover, disabled is exempt but say so) | The ratio from the pasted values is below the threshold on the W3C page | yes, with values |
| 1.4.11 Non-text Contrast | AA | Input borders, icons that carry meaning, focus indicators, chart parts | Boundaries a user needs to find a control are too faint against their surroundings | yes, with values |
| 1.4.4 Resize Text | AA | A frame with text enlarged by the amount the criterion names | Text clips, overlaps or disappears | partly |
| 1.4.5 Images of Text | AA | Banners, buttons, headings | Words are part of an image when live text could do the job | yes |
| 1.4.10 Reflow | AA | A frame at the narrowest width the criterion describes | Reading needs scrolling in two directions (data tables and maps are allowed exceptions) | partly |
| 1.4.12 Text Spacing | AA | Containers with fixed heights or widths around text | Wider line, letter or word spacing would cut the text off | partly |
| 1.4.13 Content on Hover or Focus | AA | Tooltips, popovers, menus that open on hover or focus | The spec does not say how they are dismissed, kept open, or reached with the pointer | partly |

## 2. Operate

| Criterion | Level | Look at | Fails when | File shows it? |
|---|---|---|---|---|
| 2.1.1 Keyboard | A | Every action in the flow, especially drag, swipe and hover actions | An action has no planned way to do it without a pointer | partly |
| 2.2.1 Timing Adjustable | A | Session timeouts, countdowns, auto-advancing steps | The user cannot see, extend or turn off a time limit | partly |
| 2.3.1 Three Flashes or Below Threshold | A | Animations, video, loaders | Something flashes rapidly | partly |
| 2.4.1 Bypass Blocks | A | Repeated navigation on web pages | No way is planned to skip straight to the main content | partly |
| 2.4.2 Page Titled | A | Each screen or page | No title is planned that names the screen's purpose | partly |
| 2.4.3 Focus Order | A | The designer's numbered focus order laid over the frame | The order jumps around or breaks the meaning of the task | yes, with numbering |
| 2.4.4 Link Purpose (In Context) | A | Link and button text | Several links read the same ("More", "Click here") and go to different places | yes |
| 2.4.7 Focus Visible | AA | Every interactive component | No focus style is drawn | yes |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Sticky headers, footers, cookie bars, chat bubbles | A focused item can end up fully hidden behind them | partly |
| 2.5.1 Pointer Gestures | A | Pinch, multi-finger and path gestures | No single-tap or single-click alternative exists | yes |
| 2.5.3 Label in Name | A | Buttons and links with visible text | The spec gives an accessible name that does not contain the visible words | partly |
| 2.5.7 Dragging Movements | AA | Sliders, reorder lists, maps, drag-to-upload | Dragging is the only way to do it | yes |
| 2.5.8 Target Size (Minimum) | AA | The smallest tap or click targets and the space around them | Size and spacing are below what the W3C page states, and no exception applies | yes, with sizes |

## 3. Understand

| Criterion | Level | Look at | Fails when | File shows it? |
|---|---|---|---|---|
| 2.4.6 Headings and Labels | AA | Headings, field labels, button text | They do not say what the section or control is for | yes |
| 3.1.1 Language of Page | A | The spec | The main language is not stated for the build | partly |
| 3.2.3 Consistent Navigation | AA | Navigation across the screens of the flow | Repeated navigation changes order between screens | yes |
| 3.2.4 Consistent Identification | AA | Components with the same job | The same function has different names or icons on different screens | yes |
| 3.2.6 Consistent Help | A | Help, contact or chat entry points | Help moves to a different relative place from screen to screen | yes |
| 3.3.1 Error Identification | A | Error states for every input and submit | The error is not described in text, or the field at fault is not named | yes |
| 3.3.2 Labels or Instructions | A | Every input | There is no visible label, or a placeholder is the only label | yes |
| 3.3.3 Error Suggestion | AA | Error messages | The message says something is wrong but not how to fix it, when a fix is known | yes |
| 3.3.4 Error Prevention (Legal, Financial, Data) | AA | Payments, bookings, contracts, deleting data | No review, confirm or undo step before the submission counts | yes |
| 3.3.7 Redundant Entry | A | Multi-step forms | The user must type again something they already gave in the same process | yes |
| 3.3.8 Accessible Authentication (Minimum) | AA | Sign-in and verification | A memory or puzzle test is the only way in, and paste or a password manager is blocked | partly |

## 4. Structure and meaning

| Criterion | Level | Look at | Fails when | File shows it? |
|---|---|---|---|---|
| 1.3.1 Info and Relationships | A | Headings, lists, tables, groups of fields | A visual structure is not annotated for the build (what is a heading, which label belongs to which field) | partly |
| 1.3.2 Meaningful Sequence | A | Reading order of each frame | The order a screen reader would follow is not annotated where layout and meaning differ | partly |
| 1.3.3 Sensory Characteristics | A | Instructions in the copy | An instruction relies only on shape, colour, size or position ("tap the round button on the right") | yes |
| 1.3.4 Orientation | AA | Mobile frames | The design works in one orientation only, with no stated reason | partly |
| 1.3.5 Identify Input Purpose | AA | Fields asking for the user's own details | The spec does not mark the purpose (name, email, phone) so the build can add it | partly |
| 4.1.2 Name, Role, Value | A | Custom components (toggles, tabs, accordions) | Only the build can show this; list the components for testing | no |
| 4.1.3 Status Messages | AA | Toasts, inline updates, counters | The spec does not say which messages must be announced without moving focus | partly |

## 5. Easy checks the designer can run in the file today

These take minutes and catch common misses. They are a first look, never a full review.

1. Switch each frame to greyscale. Is anything understood only through colour?
2. Read every button and link label on its own, out of the screen. Does each one still say where it goes?
3. Lay the focus order numbers over each frame and follow them with a finger.
4. Look at every input when empty, filled and in error. Is a visible label there in all three?
5. Find the smallest target on each screen and measure it and the gap around it.
6. Duplicate one frame, enlarge the body text by the amount 1.4.4 names, and see what breaks.
7. Make a frame at the narrowest width 1.4.10 describes and check for sideways scrolling.
8. Cover the legend of any chart. Can the chart still be read from labels alone?

## 6. What only build testing can show

Hand this list on with the review. Each item needs the coded product, real devices and, for the last one, people.

- What a screen reader announces: names, roles, states, reading order, on each target platform.
- Keyboard-only use: every action reachable, no trap, focus visible and never hidden.
- Browser zoom, reflow and user text-spacing settings on the real build.
- Reduced-motion settings, timing, auto-play and anything that flashes.
- Voice control and switch access for the main task.
- Status messages announced without moving focus.
- Sessions with disabled people using their own devices and settings: recruit through ux-research-plan and run them with ux-usability-test. A few people do not speak for everyone with a similar disability; report them as "n of N" and by the setup they used.
