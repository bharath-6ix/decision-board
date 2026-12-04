# Feature list

One screen: a ranked, sortable queue of unscheduled work with a side panel for the selected job.

![Queue](screenshots/01-queue.png)

## Top bar

| Element | Purpose |
|---|---|
| Microsoft logo and **Decision Board** | Branding in the Microsoft Fluent look |
| **Dark mode** switch | Turns the whole app AMOLED black (Dynamics header and left pane included) and back to the default light look. Remembered per browser. |
| **Refresh** | Reloads live data |
| **Ask Dispatcher Copilot ↗** | Copilot logo, gradient border in the Copilot brand colors. Opens the Copilot Studio authoring preview in a new tab (author access required). |
| **Open Schedule Board ↗** | Field Service icon, border in the icon's gold-to-orange palette. Opens the Field Service Schedule Board in a new tab. |

## Dark mode

A **Dark mode** switch in the top bar turns the whole app true-black (AMOLED); switching it off returns every surface to the default light look. The choice is remembered in the browser, the app starts light by default, and leaving the page restores the normal Dynamics look for other pages.

![Dark mode queue](screenshots/06-dark-queue.png)

![Dark mode Recover](screenshots/07-dark-recover.png)

## Filter counts

| Count | Meaning |
|---|---|
| **Unscheduled** | Open work with no committed appointment; shows the whole queue |
| **High priority** | Emergency or High priority; filters the queue |
| **Needs attention** | The customer has parts that are not Delivered, or the promised time has passed; filters the queue |

## Work to handle next (the queue)

- Columns: **Work order**, **Customer**, **Priority**, **Due (ET)** and **Status** (the attention flag).
- Ranked by recorded priority (Emergency, High, Medium, Low), then due time, then work-order number.
- Click a header to sort ascending, again for descending, a third time to return to ranked order. **Reset to ranked** does it in one click.
- Sorting is stable, and work with no due time sorts last. Headers are real buttons with `aria-sort`.
- Filters and sorting combine.
- **Priority colors** come from the Field Service priority records (`msdyn_prioritycolor`), tinted like the Field Service grid: Emergency red, High amber, Medium blue, Low gray. An unreadable color falls back to a neutral pill.

![Needs attention filter](screenshots/05-needs-attention.png)

## Side panel (select a work order; Esc closes)

### Customer status

![Customer status](screenshots/02-customer-status.png)

- Customer and contact.
- **Skill needed**, read from the work order's Required skill field.
- **Eligible technicians**: how many technicians have the skill and are linked to the work order's service territory. It turns red below 3.
- Appointment evidence, the customer's parts orders with status, and the latest related call.
- A warning when parts are not Delivered ("On Truck" is not "Delivered") or the promise is past due; otherwise "No blockers recorded in the loaded data."
- **Draft customer update** (offered for the Toronto Design House showroom job, WO 00007): an editable, evidence-based update laid out as a heading plus Appointment, Parts, Latest readiness call, Risks and Next step sections with bullets, reviewed by Bharath. It is not AI-generated and nothing is sent.

![Draft update](screenshots/04-customer-draft.png)

### Recover

![Recover](screenshots/03-recover.png)

- Choose the technician who is unavailable (defaults to Mike Smith).
- Lists the other active technicians with the required skill, whether each has it, and **Potential match**, **Unknown** or **Not eligible**.
- Says **No qualified replacement** when nobody qualifies.
- Based on recorded skills, territory and approved time off only. Availability and travel are not checked; the dispatcher validates in Schedule Assistant. Nothing is moved from this page.

### Open in Field Service ↗

Opens the work order record in Field Service (Field Service icon, same border style as the Schedule Board button).

## App navigation

Two groups in the left pane: **Decision Board** (the page) and **Dispatch Data** (Work Orders, Customers, Resources, Territories, Priorities). Home, Recent and Pinned are hidden.

## Principles

- **Read-only.** The page never creates, updates or deletes records.
- **Honest about uncertainty.** Failed or partial reads are shown, not turned into empty lists; missing evidence is "unknown", not "eligible".
- **Eastern-time display** with UTC stored values.
- **Accessible.** Keyboard-operable controls, text labels on every status, and tested contrast of at least 4.5:1, including every priority tint.

## Demo data rules

- Every work order has at least **3 eligible technicians** (`verify-coverage.ps1`).
- Six skills are spread across 40 work orders so the queue and Recover are varied.
- Three Toronto Design House requirements show **Parts pending** because customer-level parts are not recorded Delivered.

## Not included

Embedded agent chat, invoking the Scheduling Operations Agent, live ERP, outbound messages, automatic scheduling, calendar or travel optimization, and AI-generated text.

## What if a technician is out

The **What if** tab lets the dispatcher pick a technician and see, for all unscheduled jobs, which ones lose cover without them: how many eligible technicians each job has before and after, which jobs fall below 3 eligible or have nobody qualified, and who could cover. It is a simulation in the browser only: nothing is saved or changed. It uses skills and territory only, like Recover.

![What if](screenshots/08-what-if.png)

## Today at a glance

Four tiles filter the queue: Unscheduled, Emergency, High priority and Needs attention.

## Territories

The **Territories** tab shows a street map with jobs plotted from the work order latitude and longitude, with zoom and pan (see [Azure Maps](AZURE_MAPS.md)) and a card per territory with jobs, urgent jobs, jobs needing attention and technicians.

![Territories](screenshots/09-territories.png)

Press a dot on the map to expand it: the jobs at that address fan out as small pins and a list card shows each job (work order, customer, priority, due). Pressing a row or pin opens that job. Press the dot again, Esc, click the map, pan, zoom or choose another tile to collapse.

![Expanded map dot](screenshots/11-map-expanded.png)

## VIP customer timeline

For the Toronto Design House showroom job, Customer status adds a timeline of the readiness call, each parts order with its expected date and status, and the promise to the customer.

![VIP timeline](screenshots/10-vip-timeline.png)