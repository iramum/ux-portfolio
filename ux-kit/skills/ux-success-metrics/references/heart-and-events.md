# HEART and events for ux-success-metrics

Open in full at step 2 (plan mode). Examples use an invented clinic booking app.

## 1. The five dimensions, with prompts

| Dimension | Ask | Signal ideas (clinic booking app) | Metric shape |
|---|---|---|---|
| Happiness | How do people feel about it, in their words? | Rating after booking; complaint themes | Share of respondents choosing [set by owner] or above, per period |
| Engagement | How much or how often do people who use it use it? | Bookings per active account | Average actions per active user per week |
| Adoption | Do new people start using it? | First online booking by an account that phoned before | New users of the feature / eligible users, per period |
| Retention | Do people come back to it? | Second booking within [set by owner] days | Users active in period 2 / users active in period 1 |
| Task success | Can people finish the task, quickly and without errors? | Booking completed; time from start to confirm; error screens seen | Completed / started; median time; errors / attempts |

Choose only the dimensions this release was built to shift, two or three at most. A small product may have no usable signal for some dimensions. Say so in the dropped list; do not invent a proxy.

## 2. Writing a signal pair
- Success signal: what people would do if the goal is met. "Patients who missed a visit rebook online without calling."
- Failure signal: what they would do if it is not. "Patients open the rebook screen and then call reception the same day."
Both must be observable in data or sessions. Feelings count only when asked in a survey or interview with a stated base.

## 3. Metric definition checklist
- Numerator: which events, with which filters.
- Denominator: who could have done it (eligible users, sessions, attempts).
- Period: day, week, rolling 28 days; and the time zone.
- Segment: new or returning, platform, any group the release targets.
- Exclusions: internal staff, test accounts, bots, with how each is detected.
- Known tracking issues: consent banners, sampling, renamed events, and from which date. A change in tracking sits next to the number it affects.

## 4. Counter-metrics: how an input gets gamed

| Input metric | How it could rise while users lose | Counter-metric |
|---|---|---|
| Booking completion rate | Fewer fields, so bad bookings go through | Share of bookings cancelled or corrected within [set by owner] days |
| Time to book | Steps removed that users needed | Support contacts per booking |
| Reminder open rate | More reminders sent | Unsubscribes per reminder sent |
| Sessions per user | People get lost and loop | Task success rate on the same flow |

## 5. Event contract

Name: `[flow]_[object]_[action]`, lowercase, `snake_case`, no spaces, no personal data in the name.
- Step events: `rebook_slot_viewed`, `rebook_slot_selected`.
- Success: `rebook_booking_confirmed`.
- Failure, one per step that can fail: `rebook_payment_failed`, `rebook_slot_unavailable`.

| Event | Fires when | Properties | Read by metric |
|---|---|---|---|
| `rebook_flow_started` | The rebook screen opens | entry_point, platform | Adoption, task success denominator |
| `rebook_booking_confirmed` | The confirmation shows | duration_ms, steps_taken | Task success numerator |
| `rebook_payment_failed` | The payment step returns an error | error_code | Failure signal |

Properties never hold names, emails, phone numbers or free text a person typed. Privacy and consent questions: write them down and add "check with a qualified adviser".

## 6. Small samples and small tests
A rate built on a few people swings widely from week to week. Before anyone reads a change, the owner sets a minimum number of people or a minimum period per metric. Below it, the read-out says "too small to say" and reports the count only. This applies to segments too: a segment under the minimum is merged or left out.

A small test with participants who consented (a test week with five people, a pilot group) is read as counts per task or per metric ("3 of 5 rebooked online"), never as a rate and never as a score for a person. A product used by one person (its designer) has no user metrics: write `P0 (designer)` and keep it apart.

## 7. Lock and "found later"
The lock date is before launch, or before the test window opens when there is no launch (a prototype test week, a pilot). After it, the table above does not change. A metric someone thinks of after seeing data goes to "Found later" with the date and the reason. It can inform the next release; it is never used to say this one worked.
