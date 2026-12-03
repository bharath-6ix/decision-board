# Demo guide: Convergence 2026 (Miami)

Session frame: a 45 to 60 minute session with a live demo of about 12 minutes. The demo is the Decision Board page as it stands in this repo. Q Space is the independent Toronto field-service provider; Bharath is its dispatcher, and the six named companies are Q Space customers. All data is fictional.

## Message

The page informs; the dispatcher decides. It is read-only: it never changes schedules, writes records, sends messages or calls an AI agent.

## Run of show (12 minutes live)

This flow follows one work order across three separate experiences. It is intentionally not an automated chain.

| Time | Step | What to do | What to say |
|---|---|---|---|
| 0:00-1:00 | Frame Q Space | Open **Decision Board**. Point to the **Q Space** logo and the four tiles (Unscheduled, Emergency, High priority, Needs attention). | Q Space is the independent provider servicing six Toronto customer companies. Its dispatcher starts the day with 20 jobs that have no booking yet. |
| 1:00-2:30 | Identify the priority | Show the ranked queue, click **Needs attention**, and point to **WO 00007**. | The board is not scheduling anything. It is making the evidence visible and showing where the dispatcher should investigate. |
| 2:30-5:00 | Investigate WO 00007 | Open the Toronto Design House showroom job. Show customer, required skill, eligible technicians, parts, latest readiness call, risks and timeline. | The customer commitment may be at risk, but the page does not invent an appointment or claim the parts will arrive. |
| 5:00-7:00 | Stress-test cover | Open **What if**, choose **Mike Smith**, show the jobs affected, then click **Reset**. | This is a browser-only simulation from skills and territory. Nothing is saved or changed, and it does not claim calendar availability. |
| 7:00-9:30 | Scheduling Operations Agent | Switch to the Scheduling Operations Agent in Dynamics 365 Field Service. Ask: "For Q Space work order 00007 at Toronto Design House, recommend a qualified technician and scheduling window using the recorded skill, territory and operating constraints. Explain the recommendation and do not book it yet." | Decision Board established the concern. The Scheduling Operations Agent turns it into an operational proposal; the dispatcher still decides, and no booking is committed. |
| 9:30-11:00 | Dispatcher Copilot | Return to Decision Board and open **Ask Dispatcher Copilot ↗**. Ask: "Prepare an internal handoff for WO 00007: appointment uncertainty, parts status, latest readiness call, risks, and recommended next step. Do not contact the customer." | This is the communication side of the same decision. The copilot prepares a handoff for review; it does not send a message. |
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

- [ ] Work order promise dates cover the demo week. Today they run Dec 2 to Dec 9, 2026.
- [ ] The time-off example still supports the Recover story. The current Mike Smith request is from Oct 8, so select and confirm the live example before the show.
- [ ] There are no bookings in the environment (0 today). The flow above does not need them; do not open booking views unless you restore some.
- [ ] Open the Scheduling Operations Agent in Dynamics and rehearse the exact WO 00007 prompt. Confirm it returns a recommendation without offering or creating an unwanted booking.
- [ ] Capture a fallback screenshot of the Scheduling Operations Agent recommendation.
- [ ] Rehearse the full run in Dynamics and time it.
- [ ] Record a backup run and keep screenshots from `docs/screenshots/`.
- [ ] Confirm the Copilot Studio link opens for your account.
- [ ] Rehearse the Dispatcher Copilot handoff prompt and capture a fallback screenshot.
- [ ] Confirm the whole app returns to light mode before you start.

## Slide outline around the demo

1. The problem: from a dispatch board to a decision board.
2. The domain: Q Space, its dispatcher and technicians, and six customer companies.
3. Architecture: one generative page, Dataverse, Field Service, Scheduling Operations Agent and Dispatcher Copilot as separate surfaces.
4. Live demo (above).
5. Lessons learned: deterministic evidence first, agent recommendations second, human approval at the commit point.
6. Governance: read-only Decision Board, no automatic agent handoff, no booking or outbound customer message in the demo.
7. Q and A.
