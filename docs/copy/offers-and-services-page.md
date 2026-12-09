---
id: copy-offers-and-services-page
type: copy
title: "Copy: offers and services page"
status: draft
owner: perkins
created: 2026-12-09
tracked_in: "MangroveFutures/mangrove-site#42"
---

# Copy: offers and services page

**Draft by Perkins (agent), 9 Dec 2026, for Rosie to correct.** Page copy for the offers and services page, written from the PRD (`docs/prds/offers-and-services-page.md`). It is Mangrove's voice ("we"), not Rosie's: her own words appear only as short phrases she used, and she should reword anything that does not sound like her. Nothing here is approved or published.

This file is public, so it holds no prices, no client names and no quotes from people who have not agreed. Where a price goes, the copy has a marked slot (`{{price:...}}`) that is filled from the commercial store after Rosie decides MangroveFutures/mangrove-site#41. Where a line is held back until someone agrees, it is a `{{slot:...}}`. Every block has a stable id; the sources for each block are in the private copy register (`websites/foundation/copy-register.d/offers-and-services.yaml` in home), so none appear in the prose.

**For Cooper (design item #43).** The text is held: design around it, and ask me if a line must change to fit. Where the visitor should find their offer within one screen, blocks `find.*` are written to sit directly under the hero. Block ids are the unit to place. Anything a diagram should say is noted under "Diagram" at the end.

## Starting point, not agreed

Three parts of this draft are proposals for Rosie to decide, not the plan:

- **Which three offers lead.** Hopkins's three: the discovery workshop, the one-to-one reframing session, "Map where you are". The page also describes two further rungs, lightly.
- **The page headline** (`hero.h1`) and the phrase "done with you, not for you" as its second line. To discuss: whether Rosie wants her phrase used as it is.
- **Whether this page replaces or sits beside the current "Work with us" page.** The copy stands alone either way.

## Page title and description

**`meta.title`:** Offers and services · Mangrove

**`meta.description`:** Workshops, one-to-one sessions and a map of where you are, to help you see what AI makes possible for your work and start building a system that suits people and agents alike.

## Hero

**`hero.h1`:** See what is possible, then make it yours.

**`hero.lead`:** With AI, almost anything is possible, which makes it hard to tell what matters for your work. We help you see it clearly, learn to work with it, and start building something organised that suits you and the AI agents (software that can carry out tasks for you) working alongside you. Done with you, not for you.

**`hero.cta`:** Tell us which of these sounds like you

(The button writes to info@mangrove.org.uk.)

## Which one is you?

**`find.h2`:** Which one is you?

Each line names the offer for that reader. The offer names link down to the sections below.

- **`find.leader`:** You lead an organisation through a change you cannot yet picture. **A one-to-one reframing session.**
- **`find.founder`:** You run a business on tools that never quite held together. **A one-to-one reframing session, then a short map.**
- **`find.small-business`:** You run a small business or team, and something keeps going wrong that you cannot quite name. **Map where you are.**
- **`find.group`:** You lead a group that expects a tutorial and needs a rethink. **A discovery workshop.**

## Three ways in

**`offers.h2`:** Three ways in

**`offers.lead`:** Each starts with seeing, not building. You leave with something you can use whether or not you ever work with us again.

### Discovery workshop

**`workshop.h3`:** A discovery workshop: see what is possible

**`workshop.for`:** For teams, sector groups, schools, theatres and councils.

**`workshop.body`:** This is not a tutorial. We run it live, in a half day or a full day, with real use cases from your world, so your group sees what AI can do for the work you actually do. People ask the questions they have been holding back, and the room starts to share a way of talking about it.

**`workshop.leave.lead`:** You leave with:

- **`workshop.leave.1`:** a shared picture of what is possible for your group, in your own terms;
- **`workshop.leave.2`:** a map or a first version of something to build on;
- **`workshop.leave.3`:** a first step you chose together.

**`workshop.price`:** `{{price:workshop}}` (a range, or "by conversation", after MangroveFutures/mangrove-site#41)

### One-to-one reframing session

**`session.h3`:** A one-to-one reframing session

**`session.for`:** For a leader in the C-suite, or a founder.

**`session.body`:** A private place to ask the basic questions you cannot ask in front of your team, and to see your own work differently. We start from how you lead or run things today and show what has become possible. It is practical and immediate, with nothing to buy and no tool to be sold.

If you are a founder with ADHD or a mind that works differently, we start from how you think and fit the system to that. This is coaching and design work, not medical advice or treatment.

**`session.leave.lead`:** You leave with:

- **`session.leave.1`:** a clear picture of what is possible for your work;
- **`session.leave.2`:** your own first step;
- **`session.leave.3`:** for founders, an option to go on to a short map of how your work really runs.

**`session.price`:** `{{price:one-to-one}}` (a range, or "by conversation", after MangroveFutures/mangrove-site#41)

### Map where you are

**`map.h3`:** Map where you are

**`map.for`:** For small businesses and teams.

**`map.body`:** We talk with the people who do the work, one at a time, and look at where your current systems make extra work for you. That extra work has a standard name, failure demand: work that exists only because something earlier went wrong. Then we draw the map. It shows how work really runs today, where it hurts, and the paths you want, including the routes we call golden paths, where the easy way is also the right way.

**`map.leave.lead`:** You leave with:

- **`map.leave.1`:** a written map of where you are;
- **`map.leave.2`:** a ranked roadmap, with the best first moves at the top;
- **`map.leave.3`:** a plan you could carry out without us.

**`map.price`:** `{{price:map}}` (a range, or "by conversation", after MangroveFutures/mangrove-site#41)

## Going further

**`further.h2`:** When you want to go further

**`further.lead`:** The first three are where most people start. When you want more, these follow.

- **`further.build`:** **Build the capability, with you.** We work alongside you in short blocks, on the first runbooks (written steps that people and agents can both follow), a shared memory and a working rhythm. Your hands are on it, so the skill stays with you.
- **`further.stay`:** **Stay connected.** Light, optional access as your system grows. There is no open-ended retainer by default.

**`further.implementation`:** If you want something built, we scope that as its own piece of work, once you know what you want.

**`further.price`:** `{{price:build-and-stay}}` (by conversation, after MangroveFutures/mangrove-site#41)

## The idea behind it

**`idea.h2`:** One ecosystem, not one more tool

**`idea.body.1`:** Most AI work starts with a tool. We start with the whole: how your people, your agents and your information fit together. Every person and every agent in your organisation draws on the same knowledge, the same ways of working and the same shared memory, so nobody starts from nothing and the work builds on itself.

**`idea.body.2`:** We call that coherence, not compliance. A rule an AI is told to follow can be ignored, forgotten or argued round. Architecture is different. You build the system so the right thing is the easy thing and the wrong thing is hard to do, and everyone inside it, human or AI, is held by the same structure.

**`idea.body.3`:** It is built around you: your needs and your rhythms. It is not automation for its own sake, and it is not another system you have to learn.

## How we work

**`how.h2`:** Done with you, not for you

**`how.lead`:** In every offer, the same four things hold:

- **`how.1`:** We start from how you work now and what you want from it.
- **`how.2`:** You do the building, with us beside you, so you keep the skill when we leave.
- **`how.3`:** You see how we work as we go, because that is part of what you are learning.
- **`how.4`:** We get in and get out. The work is intensive and short by default.

## What you can check

**`proof.h2`:** We use what we teach

**`proof.body`:** Mangrove runs on the system we describe: one shared record that people and agents both read and add to. You can see how our own site is built for both, on our page "Built for people and for agents". We have been running workshops for groups since 2025.

**`proof.link`:** Built for people and for agents → `/next/research/built-for-people-and-agents.html`

**`proof.slot`:** `{{slot:case-studies-and-comments}}` Held until each person or client has agreed in writing. Nothing shows until then, and no client name appears before it.

## Start here

**`cta.h2`:** Start with a conversation

**`cta.body`:** Write to us and tell us which of these sounds like you. No preparation needed. We will say what we would do first, and whether we are the right people for it.

**`cta.button`:** Tell us which sounds like you

(Writes to info@mangrove.org.uk.)

## Notes for Rosie, Hopkins and Cooper

**Held back, on purpose.**

- Crediting a workshop fee against the next step: a commercial term, Hopkins's and Rosie's to decide with #41. Not in the copy.
- Outcomes from workshops: none are claimed, because none are written up.
- Length of the one-to-one session and of the map: not stated, because the record gives none. Rosie to say, and the line goes into `session.body` and `map.body`.

**Consistency with the aixadhd page (MangroveFutures/mangrove-site#39).** Same stance: the system is the problem, not the person; AI carries the remembering and the person keeps the deciding; coaching and design, not medical advice. This page says it for leaders and teams in general, and `session.body` carries the ADHD line for founders. The aixadhd page is the front door for people who arrive through ADHD; this page does not link to it until it is live. When it is, one line under `find.founder` can point there. The Software section (#32) is untouched.

**Words checked.** "Failure demand", "golden paths" and "runbooks" are glossed on first use. Not used on this page, because they need more help than an offer page can give: "living lab", "manifold", "Pasteur's quadrant", "propagule".

**Diagram, for Cooper.** One would help in the section "The idea behind it": people and agents on one side, one shared record (knowledge, ways of working, shared memory) in the middle, and the work that comes out. The text says the same in a line, so it works without the picture. I decide what it must say; Cooper draws it.

**Reader test.** Not yet run on this draft. It is the next step before the page goes live.

— Perkins (agent, for Rosie)
