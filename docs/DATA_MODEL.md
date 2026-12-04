# Demo data model

Everything here is fictional demo data in the Field Service environment the Decision Board reads. Q Space is the independent service provider: it employs the dispatcher and technicians and manages service territories across Toronto. The six companies in `Account` are Q Space's customer companies, not branches of Q Space. Counts: 40 work orders, 17 scheduled bookings, 10 active technicians, 6 customer companies, 2 parts orders, one readiness call, and 7 skill characteristics (6 in use).

## How the data connects

```
Q Space (service provider)
    ├─ Dispatcher
    ├─ Bookable resource (technician)
    └─ Service territory (Central, East, West)

Work order ── service account ──► Account (Customer Company) ──► Contact
    │  ├─ priority ─► msdyn_priority (name, level, color)
    │  ├─ service territory ─► Territory
    │  └─ cr5c8_requiredskill (text; copy of the requirement's skill)
    └─ Resource requirement (duration, promised window)
           └─ Requirement characteristic ─► Characteristic (skill)

Bookable resource (technician) ─► Bookable resource characteristic ─► Characteristic
                               └─► Resource territory ─► Territory
Customer account ──► Parts order (cr5c8_partsorder)
```

A technician is **eligible** for a work order when they have its required skill **and** are linked to its service territory. The page shows the count and the dispatcher-facing list; `verify-coverage.ps1` enforces at least three per work order.

Q Space is an operating role in the demo narrative, not a seventh `Account`. Representing it as an Account would make the provider and its customer companies peers, even though they have different responsibilities. A provider record or relationship can be added when a real multi-provider, contracting or invoicing requirement appears.
## Technicians

| Technician | Skills | Territories |
|---|---|---|
| Aisha Rahman | Carpentry, Fabric Repair | Central, East, West |
| Carlos Mendes | Carpentry, Delivery & Logistics, Hardware Installation | Central, East |
| Daniel Okafor | Assembly, Carpentry, Hardware Installation | West |
| Ethan Brooks | Assembly, Delivery & Logistics, Hardware Installation | East |
| Jamal Ahmed | Assembly, Delivery & Logistics, Electrical | Central, East, West |
| Mei Lin Chen | Carpentry, Fabric Repair, Hardware Installation | Central, East |
| Mike Smith | Assembly, Carpentry, Electrical, Hardware Installation | Central, West |
| Noah Tremblay | Delivery & Logistics, Electrical, Hardware Installation | Central, West |
| Sarah Jones | Assembly, Carpentry, Fabric Repair | Central, West |
| Sofia Petrov | Assembly, Delivery & Logistics, Fabric Repair | Central, East, West |

## Work orders

| WO | Description | Customer | Priority | Territory | Required skill | Eligible |
|---|---|---|---|---|---|---|
| 00001 | Assemble display shelving | Kensington Upholstery Studio | Medium | Central | Assembly | 4 |
| 00002 | Deliver 6 filing units | Junction Workspace Interiors | Low | West | Delivery & Logistics | 3 |
| 00003 | Sit-stand desk power hookup | Liberty Village Desk Works | High | West | Electrical | 3 |
| 00004 | Assemble cutting tables | Kensington Upholstery Studio | Medium | Central | Carpentry | 5 |
| 00005 | Storage wall assembly | Bloor West Office Furnishings | Medium | West | Assembly | 5 |
| 00006 | Reception desk assembly | Junction Workspace Interiors | Medium | West | Carpentry | 4 |
| 00007 | 24-workstation showroom install | Toronto Design House | High | Central | Assembly | 4 |
| 00008 | Punch list: missing drawer pulls | Bloor West Office Furnishings | High | West | Hardware Installation | 3 |
| 00009 | Reupholster 4 lounge chairs | Kensington Upholstery Studio | High | Central | Fabric Repair | 4 |
| 00010 | Replace chair mechanisms | Leslieville Chair Co | Medium | East | Hardware Installation | 3 |
| 00011 | Deliver ottomans | Leslieville Chair Co | Low | East | Delivery & Logistics | 4 |
| 00012 | Align cubicle panels | Liberty Village Desk Works | Low | West | Hardware Installation | 3 |
| 00013 | Repair 3 chair frames | Leslieville Chair Co | Emergency | East | Carpentry | 3 |
| 00014 | Install 12 reception chairs | Leslieville Chair Co | Medium | East | Assembly | 3 |
| 00015 | Reupholster 6 bar stools | Kensington Upholstery Studio | High | Central | Fabric Repair | 4 |
| 00016 | Wire under-desk power strips | Liberty Village Desk Works | High | West | Electrical | 3 |
| 00017 | Assemble 10 meeting-room tables | Junction Workspace Interiors | Medium | West | Assembly | 5 |
| 00018 | Reupholster 8 dining chairs | Kensington Upholstery Studio | Medium | Central | Fabric Repair | 4 |
| 00019 | Mount wall-hung cabinets | Bloor West Office Furnishings | Low | West | Hardware Installation | 3 |
| 00020 | Deliver and place 5 bookcases | Junction Workspace Interiors | Low | West | Delivery & Logistics | 3 |

Work orders **00021-00040** form the expanded same-day open-requirement batch:

| WO | Description | Customer | Priority | Territory | Required skill |
|---|---|---|---|---|---|
| 00021 | Install reception monitor wall | Junction Workspace Interiors | High | West | Hardware Installation |
| 00022 | Reupholster waiting-room bench | Kensington Upholstery Studio | Medium | Central | Fabric Repair |
| 00023 | Deliver conference chairs | Junction Workspace Interiors | Low | West | Delivery & Logistics |
| 00024 | Assemble collaborative tables | Bloor West Office Furnishings | High | West | Assembly |
| 00025 | Repair showroom cabinet hinges | Leslieville Chair Co | Medium | East | Carpentry |
| 00026 | Wire height-adjustable desks | Liberty Village Desk Works | Emergency | West | Electrical |
| 00027 | Install retail wall shelving | Junction Workspace Interiors | High | West | Hardware Installation |
| 00028 | Repair upholstered lounge seating | Toronto Design House | High | Central | Fabric Repair |
| 00029 | Build client presentation table | Kensington Upholstery Studio | Medium | Central | Carpentry |
| 00030 | Deliver office storage cabinets | Bloor West Office Furnishings | Low | West | Delivery & Logistics |
| 00031 | Assemble showroom stools | Leslieville Chair Co | Medium | East | Assembly |
| 00032 | Install task-chair components | Liberty Village Desk Works | High | West | Hardware Installation |
| 00033 | Reupholster client seating | Toronto Design House | High | Central | Fabric Repair |
| 00034 | Repair partition framing | Junction Workspace Interiors | Medium | West | Carpentry |
| 00035 | Wire hoteling desk bank | Bloor West Office Furnishings | Emergency | West | Electrical |
| 00036 | Deliver display plinths | Kensington Upholstery Studio | Low | Central | Delivery & Logistics |
| 00037 | Mount conference-room display | Leslieville Chair Co | High | East | Hardware Installation |
| 00038 | Assemble project-room furniture | Junction Workspace Interiors | Medium | West | Assembly |
| 00039 | Repair leather meeting chairs | Kensington Upholstery Studio | High | Central | Fabric Repair |
| 00040 | Install cubicle power channels | Liberty Village Desk Works | Emergency | West | Electrical |

## Priorities (Field Service)

| Priority | Level | Stored color |
|---|---|---|
| Emergency | 10 | `A4262C` |
| High | 7 | `EAA300` |
| Medium | 4 | `0078D4` |
| Low | 1 | `69797E` |

## Other demo facts

- The 40 work orders use Dec 11, 2026 promise windows. At the demo baseline, 17 have committed bookings and 23 remain **Unscheduled**.
- Bookings are clustered across all 10 technicians on Dec 11 so the Schedule Board shows a realistic operating day. WO 00001 remains unbooked; Mike Smith was the informal expected resource and now has processed 8:00 AM-5:00 PM ET time off.
- Every resource requirement has a duration so it counts as an open requirement in Field Service. The expanded batch uses 60 minutes by default, 90 minutes for WO 00039, 120 minutes for WO 00009, 00014, 00017, 00024, 00028, 00033 and 00038, and 240 minutes for WO 00007. Remaining duration is calculated by Field Service and cannot be written.
- Parts orders: two, for Toronto Design House (WO 00007): `PO-1001` Sit-Stand Workstation Frames (On Truck) and `PO-1002` Ergonomic Task Chairs (At Warehouse). "On Truck" is not "Delivered", so the showroom job needs attention.
- Mike Smith's Dec 11 sick-day request is approved and processed. It creates the same-day disruption used for the Scheduling Operations Agent demonstration.
- Extension tables `cr5c8_partdependency`, `cr5c8_customerbriefing` and `cr5c8_demoscenario` hold records from the earlier tabbed version and are not read by the page.

## Rebuilding or changing the data

| Task | Script |
|---|---|
| Re-point skills and assign them to technicians | `diversify-skills.ps1`, `diversify-resources.ps1` |
| Guarantee 3+ eligible technicians | `ensure-coverage.ps1`, then `verify-coverage.ps1` |
| Copy requirement skills into the work-order field | `sync-required-skills.ps1` |
| Give requirements a duration | `set-requirement-durations.ps1` |
| Check nothing drifted | `verify-baseline.ps1` |

Back up before changing data, and re-baseline deliberately rather than editing data to match a stale baseline.