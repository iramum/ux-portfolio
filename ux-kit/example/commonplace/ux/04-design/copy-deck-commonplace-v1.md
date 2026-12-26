# Copy deck: from a note to a plan (Notes, plan dialog, missed plans)
**Decision this serves:** approve the strings of the note-to-plan flow for the next version; **Decider:** owner (solo), the copy approver in `ux/context.md`; **Needed by:** [GAP]
**Status:** draft
File: ux/04-design/copy-deck-commonplace-v1.md; Source of strings: code, `index.html:418-438` (Notes), `index.html:443` (missed plans), `index.html:617-623` (plan dialog), `index.html:652-665` (save handlers); Longest values from: demo data [Invented], from demo data, to confirm on real data

Flow walked: write a note, save it, press "Plan it", save the plan; later the plan's date passes and it shows as missed; "Move it". The prototype file names this flow's screens (Notes, Plan dialog, Calendar); the spec covers the plan part (R-01 to R-09).

## Terms
| Say | Avoid | Why (source in context.md) |
|---|---|---|
| note, seed, idea, piece, plan | entry, item, post (for a piece) | "Use" line in `ux/context.md` Words, from `case.html:195` |
| Darlings, Commonplace | dashboard words | same |
| 🔴 [to confirm: terms] for "missed" against "slipped" | | `ux/context.md` lists no word for a plan that did not go out; the pages use both (`case.html:129` "slips", `index.html:443` "missed") |

## Strings
| ID | Screen | Type | Visible label (or placeholder only) | Copy | Limit (or no limit: grows) | Longest realistic version | Status | Approver |
|---|---|---|---|---|---|---|---|---|
| notes.title | Notes | heading | | Notes | [set by design lead] | Notes | draft | |
| notes.lede | Notes | body | | Your commonplace book. What you saw, heard and read, before it becomes a piece. | [no limit: grows] | as is | draft | |
| notes.composer.text | Notes | textarea | placeholder only | What did you notice today? | [no limit: grows] | a 134-character demo note wraps without clipping (from demo data, to confirm on real data) | draft | |
| notes.composer.source | Notes | select | no visible label | Exhibition / Studio visit / Overheard / Reading / Comments / Idea | [set by design lead] | Studio visit | draft | |
| notes.composer.tags | Notes | text input | placeholder only | tags, comma separated | [set by design lead] | 22 characters of demo tags | draft | |
| notes.composer.photo | Notes | button | | Add photo | [set by design lead] | as is | draft | |
| notes.composer.save | Notes | button | | Save note | [set by design lead] | as is | draft | |
| notes.toast.saved | Notes | toast | | Saved to your notes | [set by design lead] | as is | draft: shows even when the save failed, see notes.err.storage | |
| notes.card.write | Notes | button | | Write a piece | [set by design lead] | as is | draft | |
| notes.card.plan | Notes | button | | Plan it | [set by design lead] | as is | draft | |
| notes.filter.all | Notes | chip | | All ([n]) | [set by design lead] | All (10) | draft | |
| plan.dialog.title.new | Plan dialog | heading | | Plan a piece | [set by design lead] | as is | draft | |
| plan.dialog.title.move | Plan dialog | heading | | Move it | [set by design lead] | as is | draft | |
| plan.dialog.field.title | Plan dialog | label | Title | Title | [set by design lead] | prefilled from a note: the first 80 characters, cut mid-word with no mark (`index.html:652`) | draft | |
| plan.dialog.field.date | Plan dialog | label | Publish on | Publish on | [set by design lead] | as is | draft | |
| plan.dialog.save | Plan dialog | button | | Save | [set by design lead] | as is; proposed "Save plan" | draft | |
| plan.dialog.cancel | Plan dialog | button | | Cancel | [set by design lead] | as is | draft | |
| plan.toast.saved | Plan dialog | toast | | Planned for [date] | [set by design lead] | Planned for 23 Dec | draft: shows even when the save failed | |
| plan.missed.row | Today, Calendar | body | | Was planned for [date], not published | [no limit: grows] | a 51-character demo title above it wraps (from demo data) | draft | |
| plan.missed.move | Today, Calendar | button | | Move it | [set by design lead] | as is | draft | |
| cal.legend.missed | Calendar | legend | | Missed the date | [set by design lead] | as is; Today's mini legend says "Missed" (`index.html:401`) | draft | |
| cal.data.age | Today, Calendar | status line | | proposed: "Data from [date]." | [set by design lead] | Data from 25 Nov 2026. | draft: new string, option O-02 in `ux/04-design/ideas-and-options-commonplace-v1.md` | |

## Errors
| ID | Cause (confirmed / read in code file:line / not confirmed + question) | Message | Next step | Where shown |
|---|---|---|---|---|
| notes.err.empty | read in code: an empty note with no photo returns silently (`index.html:655`) | proposed: "Write a line or add a photo first." | the field keeps focus | under the composer |
| notes.err.storage | read in code: a failed write to browser storage is swallowed (`index.html:331`), then "Saved to your notes" shows (`index.html:657`) | proposed: "This note was not saved: your browser's storage is full or blocked. Copy the text before you leave." | the text stays in the field | under the composer, in place of the toast |
| plan.err.empty | read in code: an empty title or date returns silently (`index.html:621`) | proposed: "Add a title and a date to save this plan." | focus moves to the empty field; typed values kept | next to the empty field |
| plan.err.storage | read in code: the same swallowed write (`index.html:331`, `index.html:622`) | proposed: "This plan was not saved: your browser's storage is full or blocked." | the dialog stays open with its values | in the dialog |
| notes.err.filter | read in code: clicking a filter re-renders Notes and clears what was typed (`index.html:639`); only the photo path keeps the fields (`index.html:663`) | no message proposed: the fix is to keep the text, not to explain its loss | keep the composer's text across a re-render | not applicable |
| notes.err.photo | cause not confirmed: what happens when an image cannot be read (`index.html:358`); question for the builder (owner): does `readPhoto` fail silently? | proposed: "This photo could not be added. Try another file." | the note keeps its text | under the composer |

## Empty states
| ID | View | Why empty | Message | Action |
|---|---|---|---|---|
| notes.empty | Notes, a filter with no notes | no results for this filter, or first use | as built: "Nothing here yet." (`index.html:427`); proposed, first use: "Nothing here yet. Write what you noticed today in the field above." | focus the composer |
| cal.upcoming.empty | Today, calendar card | no plan dated today or later | as built: "Nothing planned yet." (`index.html:402`), also shown when past plans exist on frozen data | proposed: "+ Plan a piece" next to the message |
| cal.month.empty | Calendar | nothing this month | as built: "Nothing this month." (`index.html:459`) | "+ Plan a piece" is already in the header |

## Over limit
| ID | Length vs limit, or clipping | Proposed fix |
|---|---|---|
| plan.dialog.field.title | a note of 134 characters becomes a title cut at 80, mid-word, with no mark | cut at the last word before the limit and show the full note under the field; limit [set by design lead] |
