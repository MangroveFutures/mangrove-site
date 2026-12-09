---
id: design-record-2026-12-09-offers-and-services-page
title: Design record, offers and services page
status: draft for Rosie (two directions; no pick yet)
date: 2026-12-09
agent: cooper
tracked_in: "MangroveFutures/mangrove-site#43"
---

# Offers and services page (draft for Rosie)

Size of job: inside a settled world (the approved `next/` look: Dusk and Silt, Newsreader and Bricolage Grotesque). Phase: alpha. Room: none, because this is a public website page, not a room of the Epoch building.

## Brief
- **For:** a visitor who is a leader, founder or small-business owner reads one page and can say "that is the offer for me, and I know the first step" (PRD, `docs/prds/offers-and-services-page.md`).
- **The one ask, first screen:** the four audiences find their offer within one screen, under the headline (copy blocks `find.*`).
- **Rosie's words, 9 Dec 2026 (mangrove-site#40):** discovery and reframing over implementation; "done with not for"; one ecosystem with shared memory and context; "coherence, not compliance"; "architecture vs rule following". Rosie, 4 Dec 2026: first drafts have looked flat.
- **Would feel wrong:** a tile grid of services, a pricing table, a sales funnel, anything that reads as "buy a tool".
- **Text is held** (Perkins, #42). Design places the blocks; it changes no wording. Each element carries its block id in `data-block`.
- **Open:** which direction; the headline and "done with you, not for you" wording; whether this replaces or sits beside Work with us; session and map lengths; prices (#41).

## Users and journey
Four audiences from the PRD: C-suite one to one, founders (including ADHD), small businesses and teams, groups. Journey: arrive (often from a referral, on a phone) → recognise themselves in one line → read what they leave with → write an email. The page ends in one action, not a booking system.

## Information architecture
Copy order kept: hero → which one is you → three ways in → going further → the idea (diagram) → how we work → proof → start. Three ways in are parallel doors, not ranked, so they are not numbered. Going further is visibly lighter (dashed rule, smaller type) so implementation does not lead. The proof slot shows nothing on the live page until each person agrees in writing.

## Process
- **Started from Mangrove's own material:** `next/site.css` (tokens, `.room`, `.btn`, `.diagram` classes), `next/work-with-us.html` (nav, footer, the `.offer` list idea), `next/research/built-for-people-and-agents.html` (agent layer: Markdown twin, `alternate` link, JSON-LD, noindex, the diagram SVG classes) and its design record.
- **Skills used:** `impeccable` principles applied by hand; `accessibility` browser checks by hand (see Checks). `diagram-design` not loaded: one small diagram in the existing SVG style.
- **Method:** design brief, references, two divergent concepts from two different metaphors, critique, converge.
- **Standard way (`find-the-standard`):** offers as productised-service rungs (PRD); a "which one is you" audience selector is the usual landing pattern for several audiences. We use it, without a funnel or pricing grid.
- **Self-check, "does this look like Claude's default?":** A: no. It is the site's own look; the default risk is a three-card row for the three offers, which I avoided with ruled spec sheets. B: no, with one honest note: the bordered "Which one is you?" box is the most default-looking part of B. No cream, italic serif, pills, tile grid or gradient added.
- **Fonts and colour, on purpose:** the site's Newsreader (light, upright) for headings, Bricolage Grotesque for text, the site's falcon orange for the one accent. No new colour.
- **Agent layer, as on the sibling page:** `next/offers-and-services.md` (text twin), `alternate` link, schema.org WebPage JSON-LD, `noindex`. Not added: an `llms.txt` line and a nav link (ship-time edits, so nothing links to a draft).

## Analogy check
A pictures one thing of another: B's route (a line with stops). It is an honest picture of the thing itself, a path from "see" to "build", and the stops are the real offers. Where it would mislead: "Three ways in" are not steps in order, so B's first three stops sit on the line but the page says they are three doors; the dashed continuation marks the optional rungs.

## Options
**Direction A, "Ledger"** (`next/offers-and-services.html`). The page is a typographic index and spec sheets. The four audiences are a ruled, numbered index beside a very large headline. Each offer is a ruled sheet: name, for-whom and price on the left (sticky on desktop), body and "You leave with" on the right. Going further is lighter, with a dashed rule. The diagram sits beside the idea text. No motion.

**Direction B, "Route"** (`next/offers-and-services-b.html`). The page is a route down the left. The four audiences are a picker; pointing at or focusing one lights its stop on the route with "Your way in" (text as well as colour). Stops fill as they scroll into view (off with reduced motion). The optional rungs continue as a dashed line. The idea diagram runs wide across the page, with a stacked version on phones.

They differ in layout (two-column sheets vs a single spine), type scale (A's headline is the largest on the site; B's is smaller with a picker), motion (none vs a light highlight) and diagram shape (vertical beside text vs horizontal across).

**Recommendation: A.** It is the calmer, quicker read for a busy leader, it carries the first screen best on a phone, and it does not depend on JavaScript for anything. B is more memorable and says "this is a path" literally, but it adds interaction for a four-line choice. B's best idea, the lit stop, could be folded into A later.

Price slot, both: a labelled slot with a place for a range (£ ··· to £ ···, dots not figures) and a place for "By conversation", plus a "Preview slot, filled after #41" note. No number is in the repository. When #41 is decided, the slot's `.v` is replaced and the `.pv` line is deleted.

## Critique
`DEGRADED: single-context`. I ran the checks on my own work in one context; no separate critic was available in this run. Feynman's design review (red-team skill, section 7) is requested on the PR before Rosie picks.
- Hierarchy: both lead with the headline and the audience choice. Fixed after looking: nothing structural needed.
- Weakest part: at 390 px the headline, lead and button come first, so the picker starts at about 480 px and 2 of 4 lines show on the first screen. Wording is held, so I cannot shorten the lead; if Rosie wants all four on the first phone screen, the choice is to move the button below the picker.
- A's large headline is close to the site's existing scale; B's picker box is the only bordered container.
- Colour never carries meaning alone: B's lit stop also says "Your way in"; links are underlined.

## Checks
Rendered at 1280 and 390 px, dark, and 1280 px light; viewed (screenshots in `design/records/shots/`). No sideways scroll at 390 (scrollWidth 390). Copy check: every block id in the copy file is present in both pages (price blocks are `price:*` slots, session body is split in two); prose compared with the copy file, no differences. Hand checks left: a real screen reader and voice control; the Display and reading kit on this page; a Jekyll build.

## Questions for Rosie
1. Direction: A (recommended) or B?
2. "Done with you, not for you" as the how-we-work heading: worded as you want it?
3. Replace Work with us, or sit beside it? (Both pages work either way; neither is linked from the nav yet.)
4. Should all four audience lines show on a phone's first screen, even if it means the contact button moves below them?

Starting point, not agreed: everything above. The recommendation, wording, placement and the question of which pieces to promote are proposals for Rosie to decide.
