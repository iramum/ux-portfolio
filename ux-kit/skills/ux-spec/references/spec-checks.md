# Spec checks for ux-spec (open in full at step 5; section 3 also at steps 7 and 13)

## 1. Vague words to catch

Every hit is replaced by a measurable definition with a threshold the owner sets, or becomes an open question.

| Word or phrase | Ask | Rewrite pattern (recipe app) |
|---|---|---|
| fast, quick, instant | Measured how, where, on what device and network? | "Search results appear within [set by owner] seconds on [device class] over [network]" |
| simple, easy, intuitive | Easy for whom, shown how? | "[set by owner] of [n] first-time testers save a recipe without help" (link to ux-success-metrics) |
| secure, safe | Against what threat, checked by whom? | Open question to the security owner |
| scalable, robust | Up to what load? | "Handles [set by owner] saved recipes per account" |
| flexible, customisable | Which choices, by whom? | List the settings, each its own requirement |
| user-friendly, seamless, smart | Remove | Describe the behaviour instead |
| etc., and so on, such as | Which items exactly? | Full list, or open question |
| should, may, might (in a requirement) | Required or not? | "must" with a check, or move to non-goals |
| all, every, never (absolute claims) | Including edge cases? | Name the exceptions or confirm none |

## 2. INVEST flags

| Letter | Flag when | Usual fix |
|---|---|---|
| I: independent | The story only works if another story ships first | Merge, or reorder and note the dependency |
| N: negotiable | It prescribes layout, colour or a control | Rewrite as behaviour |
| V: valuable | The "so that" says nothing new, or nothing at all | Ask what the role gains; else open question |
| E: estimable | The team could not size it | There is a hidden open question; write it |
| S: small | It spans several screens or roles | Split by outcome, never by front end and back end |
| T: testable | No observable Then | Rewrite the Then as something a tester can see |

## 3. States: the one list for this skill

The states table (step 7) and the ready check (step 13) both use this list. No other file in the skill lists states.

| State | What to specify |
|---|---|
| Empty | Nothing found, or no data yet: what the person sees and the next action offered |
| First use | The very first visit, before any data or settings exist |
| Loading | What shows while waiting |
| Timeout | What happens if loading takes longer than [set by owner] |
| Partial | Some data arrived, some did not |
| Error | Each failure the person can hit: what they see, what is kept, how they recover |
| Success | What confirms the action worked; it shows only when the action did work |
| Offline | The network is gone mid-task |
| No permission | A person without rights opens it: what they see, whom to ask |
| Long content | The longest realistic text and the biggest realistic list: wrapping, paging, limits |

Allowed cell values: designed (link), built (`file:line`), missing, not needed with a reason, not shown to me. "Partly" is not allowed. A state that does not apply to the product at all (for example, no permission in a single-user app with no accounts) is written once under the table as "not needed for every screen: [reason]" instead of repeated per row.

Built behaviour: a success message that shows even when the action failed is an Error row marked missing, not a Success row marked built.

## 4. Error paths to look for in every story
- Input is invalid or incomplete.
- The network or a service fails mid-action.
- The person goes back, or leaves and returns later.
- Someone else changed the data meanwhile.
- A limit is reached (size, count, quota).

## 5. Completeness test (print one line per check)
1. Problem has no solution words: yes / no, with the words found.
2. Each goal has a non-goal: n of n.
3. Each goal links to a metric in ux-success-metrics: n of n.
4. Each requirement has one behaviour, a check and a source: n of n.
5. Each story has a real role and an error scenario: n of n.
6. Each When holds one event: n of n.
7. Each screen has a full states row: n of n.
8. Open questions with an owner role and a due date: n of n.
9. Read time within the limit: estimated [minutes] against [limit].
10. No item was published or shared: confirmed.
11. Handoff mode only: each screen has one status word and one link: n of n; each rule has an R-id: n of n.

## 6. Finding likely disagreements
Look at: non-goals near a goal's edge; requirements with a threshold still `[set by owner]`; any word that design, engineering and support might each read in their own way; stories built on untested personas.
