# How to look: data, secrets, access

Read this file in full at step 11 of ux-prototype (share mode). It says where to look. It is not a security review, and passing it does not make a prototype safe for production.

## Label, by audience

| Audience | Label on every screen |
|---|---|
| Client, team or test participants | "Prototype for discussion. Not production. Built with [tool] on [date]." |
| Public portfolio | "Portfolio prototype. Invented data, not a live service. Version [tag or date]." Add "Some parts are scripted" when the real versus faked table has scripted or precomputed rows. |

## Already public: order of work

When the link is already live, the check runs after the fact, in this order:
1. Secrets: revoke any key or token found, then replace, then remove.
2. Real personal data: replace with invented values, mask, or remove.
3. Access, indexing and label: narrow the setting, add noindex if the page should not be found by search, add the label.
4. Write "checked after the fact on [date]" in the check header.

## Data walk

Walk the prototype as the audience will, then walk what sits behind it.

| Where | Look for |
|---|---|
| Every screen and state | Names, emails, phone numbers, addresses, account numbers, photos of people, free-text notes |
| Sample data files (CSV, JSON, spreadsheets) | The same, plus IDs that link back to real records |
| Uploaded images and documents | Faces, screens of other tools, letterheads, documents with names |
| Recordings and screenshots | Notifications, open tabs, other people's messages |
| What the prototype sends | Forms that post somewhere, analytics scripts, calls to outside services, model prompts |
| What it stores | Browser storage, a shared sheet, a tool's database, logs |
| Outbound links | Links to real third-party accounts, profiles or publications in sample data; each one is a real party, so it is checked or replaced with an invented one |

Label each item:
- **Invented**: made up for the prototype, matches no real person. Example: a clinic booking app with patients "Ana Test" and "Sam Sample".
- **Masked**: real record with identifying parts removed or replaced. Check that the rest cannot point back to the person (a rare postcode plus a birth date can).
- **Real**: anything else, including anything whose origin you do not know.

Real data has three exits: replace with invented, mask, or remove. Keeping real personal data needs the approver's written note and a reason.

## Secrets

Kinds to look for (describe them; never copy the value anywhere):
- API keys and tokens, including ones in a URL
- passwords and connection strings
- private keys and certificates
- webhook URLs that accept posts
- shared links to private folders or sheets

Where to search:
- every file the prototype ships with, including config and hidden files
- the version history of those files: a key deleted last week is still in history
- the tool's own settings panels and connected accounts
- environment or "secrets" screens of the hosting tool

Test for each one: "if this were public now, what could someone do?" Read data, write data, spend money, send messages as us.

Order of fix:
1. **Revoke** the secret where it was issued, so the copy that leaked stops working.
2. **Replace** it with a new one stored outside the prototype files.
3. **Remove** it from files and history.

Removing first and revoking later leaves a working key in every copy already made. Route each finding to the engineering or security lead.

## Access

1. Open the sharing panel and copy the current setting word for word ("Anyone with the link can view").
2. Pick the narrowest setting that works: named people over a domain, a domain over anyone with the link, view over comment, comment over edit.
3. Set an end date [set by role] and name the role who removes access on that date. If the tool cannot expire links, the reminder goes on that person's calendar.
4. Check what else the link opens: a parent folder, a linked sheet, a connected workspace.

Static hosting (a pages service, a static host, a public repository) has no sharing panel. Check instead:
- whether the repository itself is public or private, read from the host's settings or its API;
- which branch, tag or commit is served, against the version the brief or the case names as intended; a served branch ahead of the intended tag is a finding;
- indexing: a `robots.txt` and a `noindex` tag on every page that should not appear in search results;
- the end date: a static page has none, so write who takes it down, or "kept public on purpose" with the owner's yes.

Example (invented, parcel locker): a prototype shared with "anyone with the link" also exposed the folder of locker site photos. The fix was named-people access on the prototype only, ending after the last test session.

## Quick contrast and keyboard look

- Contrast: check body text and button text on the main screens with a contrast checker. Note any pair that looks weak.
- Keyboard: unplug the mouse. Tab through each main screen. Can you reach every control, use it, and see where focus is?
- Write what you found. Call it a quick look. A full review is ux-accessibility-review.
