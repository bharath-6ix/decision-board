# Demo guide: Convergence 2026 (Miami)

Session frame: a 45 to 60 minute session with a live demo of about 12 minutes. The demo is the Decision Board page as it stands in this repo. Q Space is the independent Toronto field-service provider; Bharath is its dispatcher, and the six named companies are Q Space customers. All data is fictional.

## Message

The page informs; the dispatcher decides. It is read-only: it never changes schedules, writes records, sends messages or calls an AI agent.

## Session plan (52 minutes + 8 minutes Q&A)

| Time | Segment | Purpose |
|---|---|---|
| 0:00-3:00 | Cold open | Put the audience in Bharath's position: 23 unscheduled requirements, 17 existing bookings, one technician absence and one at-risk customer commitment. Ask, "What would you look at first?" |
| 3:00-10:00 | The dispatch problem | Contrast a record-focused dispatch board with a decision board. Explain that the goal is to reduce decision time without taking control away from the dispatcher. |
| 10:00-17:00 | Q Space and the domain | Introduce Q Space, its dispatcher and technicians, the Central/East/West territories, and the six customer companies. Clarify that the customer `Account` is not the service provider. |
| 17:00-29:00 | Live demo | Run the exact 12-minute flow below: Decision Board, Scheduling Operations Agent, Dispatcher Copilot and the Field Service commit point. |
| 29:00-38:00 | Debrief the decision | Reconnect the demo to the core idea: deterministic evidence first, agent recommendation second, human approval last. Distinguish `eligible` from `available` and attention from failure. |
| 38:00-46:00 | Build and delivery | Show the architecture: one generative React page, Dataverse/Field Service data, tested rules, preview fixtures, source control and a supported deployment path. |
| 46:00-52:00 | Governance and close | State what did not happen: no automatic handoff, no booking, no outbound customer message and no claim of production savings. Return to the opening question. |
| 52:00-60:00 | Q&A / buffer | Use remaining time for questions or recover from a slow live interaction. Keep backup screenshots ready. |

**45-minute cut:** Keep the 12-minute live demo fixed. Shorten the domain and build sections by seven minutes and reserve six to eight minutes for Q&A. Do not add more clicks to recover the time.

## Run of show (12 minutes live)

This flow follows one work order across three separate experiences. It is intentionally not an automated chain.

| Time | Step | What to do | What to say |
|---|---|---|---|
| 0:00-1:00 | Frame Q Space | Open **Decision Board**. Point to the **Q Space** logo and the four tiles (Unscheduled, Emergency, High priority, Needs attention). | Q Space has 17 committed bookings and 23 open requirements for Dec 11. One technician is unavailable for the day. |
| 1:00-2:30 | Identify the priority | Show the ranked queue, click **Needs attention**, and point to **WO 00007**. | The board is not scheduling anything. It is making the evidence visible and showing where the dispatcher should investigate. |
| 2:30-4:30 | Investigate WO 00007 | Open the Toronto Design House showroom job. Show customer, required skill, eligible technicians, parts, latest readiness call, risks and timeline. | The 240-minute commitment is due at 4:00 PM ET. The page exposes the parts uncertainty; it does not invent an appointment or claim the parts will arrive. |
| 4:30-6:30 | Explain Mike's disruption | Close WO 00007 and open **Recover** / **What if** for Mike Smith. | Mike was yesterday's informal expected resource for WO 00001. The requirement remains open; no WO 00001 booking was committed. Mike has processed Dec 11 time off from 8:00 AM to 5:00 PM ET. |
| 6:30-9:30 | Scheduling Operations Agent | Open the Dec 11 Schedule Board, select Mike plus relevant Assembly/Central technicians, and run **Suggest schedule** with characteristics, territories and time windows enabled. | This is operational optimization, not a generative prompt. The validated proposal places the open WO 00001 requirement with Sarah Jones. Review it; do not Apply on stage. |
| 9:30-11:00 | Dispatcher Copilot | Return to Decision Board and open **Ask Dispatcher Copilot ↗**. Ask for a concise internal handoff for WO 00007 that states Sarah's WO 00001 proposal is unapplied, parts remain unconfirmed and the 4:00 PM ET commitment is at risk. | Copilot prepares a reviewed handoff. It does not book WO 00007, apply the schedule or contact the customer. |
| 11:00-12:00 | Commit point | Return to Decision Board and point to **Open Schedule Board ↗** and **Open in Field Service ↗**. | The board informed the decision, the Scheduling Operations Agent proposed an action, and Dispatcher Copilot prepared the handoff. A human still approves, and Field Service remains the system where work is committed. |

Optional if the session runs longer: show **Territories** to explain geographic concentration, then **Recover** to inspect a candidate technician. Do not add these to the 12-minute version.

## Boundaries to state out loud

- The map uses OpenStreetMap tiles unless an Azure Maps key is added (docs/AZURE_MAPS.md); it needs internet access.
- Read-only page; no booking, scheduling or messaging actions.
- Parts Orders are a custom Dataverse table standing in for an ERP, not a live ERP integration.
- Ask Dispatcher Copilot opens the Copilot Studio authoring preview and needs author access.
- Decision Board does not invoke either agent automatically. The dispatcher carries the work-order context between three separate experiences.
- The Scheduling Operations Agent is demonstrated as a recommendation-only step in Dynamics. The demo does not create or modify a booking.
- Dispatcher Copilot prepares reviewed text; the demo does not contact the customer.
- No time-saving or production outcome is claimed.

## Before showtime (verify, do not assume)

- [ ] Work order promise dates are on Friday, Dec 11, 2026.
- [ ] The opening counts are 17 Scheduled and 23 Unscheduled.
- [ ] Mike Smith has processed 8:00 AM to 5:00 PM ET time off on Dec 11.
- [ ] WO 00001 remains Unscheduled. Its 60-minute Assembly/Central requirement has no hard booking; Mike was only the informal preferred resource.
- [ ] Open the Scheduling Operations Agent from the Dec 11 Schedule Board. Include Sarah/Jamal and run **Suggest schedule** with characteristics, territories and time windows enabled.
- [ ] Confirm the proposal places WO 00001 with an eligible technician (the rehearsed result is Sarah Jones) and do not click Apply.
- [ ] Capture a fallback screenshot of the Scheduling Operations Agent recommendation.
- [ ] Rehearse the full run in Dynamics and time it.
- [ ] Record a backup run and keep screenshots from `docs/screenshots/`.
- [ ] Confirm the Copilot Studio link opens for your account.
- [ ] Rehearse this concise Dispatcher Copilot prompt: "Give me a brief internal handoff for WO 00007 only. Include current status and 4:00 PM ET commitment, parts risk, technician coverage, Sarah's unapplied WO 00001 proposal, and next action. Verified facts only, maximum 5 bullets, no customer contact."
- [ ] Capture a fallback screenshot of the Copilot handoff.
- [ ] Confirm the whole app returns to light mode before you start.

## Slide outline around the demo

1. The problem: from a dispatch board to a decision board.
2. The domain: Q Space, its dispatcher and technicians, and six customer companies.
3. Architecture: one generative page, Dataverse, Field Service, Scheduling Operations Agent and Dispatcher Copilot as separate surfaces.
4. Live demo (above).
5. Lessons learned: deterministic evidence first, agent recommendations second, human approval at the commit point.
6. Governance: read-only Decision Board, no automatic agent handoff, no booking or outbound customer message in the demo.
7. Q and A.
