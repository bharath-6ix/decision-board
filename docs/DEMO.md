# Demo guide: Convergence 2026 (Miami)

Session frame: a 45 to 60 minute session with a live demo of about 12 minutes. The demo is the Decision Board page as it stands in this repo. Q Space is the independent Toronto field-service provider; Bharath is its dispatcher, and the six named companies are Q Space customers. All data is fictional.

## Message

The page informs; the dispatcher decides. It is read-only: it never changes schedules, writes records, sends messages or calls an AI agent.

## Run of show (about 12 minutes live)

| Min | Step | What to do | What to say |
|----|------|------------|-------------|
| 1 | Frame | Open **Decision Board**. Point to the **Q Space** logo, then the four tiles (Unscheduled, Emergency, High priority, Needs attention). | Q Space is the independent provider servicing six Toronto customer companies. Its dispatcher starts the day with 20 jobs that have no booking yet. |
| 3 | What needs attention | Read the ranking. Click **High priority**, then **Needs attention**, then **Unscheduled** to reset. Point out the Past due and Parts pending flags. | Ranked by priority, then due time, using the priority colors from Field Service. |
| 4 | VIP customer call | Open **WO 00007** (Toronto Design House, 24-workstation showroom install). Show **Customer status**: Appointment, Parts, Latest readiness call, the **Timeline**, Risks, Next step. | The draft is built from Dataverse facts. The dispatcher reviews it and communicates it; nothing is sent from the page. |
| 3 | What if (centerpiece) | Open the **What if** tab, choose **Mike Smith**. Point at the banner and the table of jobs that drop to 2 eligible. Click **Reset**. | Cover is simulated from skills and territory. Nothing is saved or changed. |
| 3 | Where the work is | Open **Territories**. Zoom in with + and drag to pan, click **Fit all jobs**, press the **5** dot to fan out its jobs and open the list card, then select the Emergency tile to show only that job. | Jobs plotted on a street map and grouped by territory; it follows the selected tile. |
| 3 | Cover a technician | Switch the panel to **Recover**. Show the skill match, the eligible count and the verdict pills. | Eligibility combines skill, territory and approved time off. Every work order has at least 3 eligible technicians. |
| 1 | Hand-offs | Show **Ask Dispatcher Copilot**, **Open Schedule Board** and **Open in Field Service**. | The decision is made in Field Service; this page gets you there with context. |
| 0 | Optional finish | Flip the **Dark mode** switch, then switch back. | Whole-app dark mode, remembered per browser. |

## Boundaries to state out loud

- The map uses OpenStreetMap tiles unless an Azure Maps key is added (docs/AZURE_MAPS.md); it needs internet access.
- Read-only page; no booking, scheduling or messaging actions.
- Parts Orders are a custom Dataverse table standing in for an ERP, not a live ERP integration.
- Ask Dispatcher Copilot opens the Copilot Studio authoring preview and needs author access.
- No time-saving or production outcome is claimed.

## Before showtime (verify, do not assume)

- [ ] Work order promise dates cover the demo week. Today they run Dec 2 to Dec 9, 2026.
- [ ] The time-off example still supports the Recover story. The current Mike Smith request is from Oct 8, so select and confirm the live example before the show.
- [ ] There are no bookings in the environment (0 today). The flow above does not need them; do not open booking views unless you restore some.
- [ ] Rehearse the full run in Dynamics and time it.
- [ ] Record a backup run and keep screenshots from `docs/screenshots/`.
- [ ] Confirm the Copilot Studio link opens for your account.
- [ ] Confirm the whole app returns to light mode before you start.

## Slide outline around the demo

1. The problem: from a dispatch board to a decision board.
2. Architecture: one generative page, Dataverse, Field Service data, Copilot Studio agent link, human decision-maker.
3. Live demo (above).
4. Lessons learned: read-only by design, honest data boundaries, tests on live fixtures, supported publish path.
5. Governance: what the page does not do.
6. Q and A.
