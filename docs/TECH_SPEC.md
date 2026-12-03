# Technical specification

## 1. Overview

Decision Board is a model-driven Power Apps app whose single page is a **generative page** (React + TypeScript + Fluent UI v9). It runs inside a Dynamics 365 Field Service environment and reads Dataverse through the generative-page runtime data API. There is no custom backend, external service or LLM call, and the page performs no writes.

| Item | Value |
|---|---|
| App display name | Decision Board (unique name `cr5c8_convergencecommandcenter`; internal names keep the original identifiers) |
| Solution / publisher prefix | `ConvergenceCommandCenter` (unmanaged) / `cr5c8` |
| Page key | `command-center` (`pages/4ded1cbb-de53-4990-9416-00e5e8502fa3`) |
| UI stack | React (host runtime), TypeScript strict, `@fluentui/react-components` v9 (`webLightTheme`) |
| Data access | Generative-page runtime data API with generated `RuntimeTypes.ts` |
| Tests | Node test runner, `react-test-renderer`, TypeScript transpile-on-load |

## 2. Architecture

```
Dispatcher ──► Model-driven app (Decision Board)
                 └─ Generative page (page.tsx)
                      ├─ fetchDashboard: 15 paged reads, cached on window
                      ├─ Pure, exported rule helpers (unit-tested)
                      └─ UI: filter counts · sortable queue · side panel
                                 │ (read only)
                                 ▼
                  Dataverse / Dynamics 365 Field Service
```

- The page has no write calls (enforced by a test).
- Business logic is in pure, exported functions, so the tests exercise the code the UI runs.
- Reads are paginated to completion; if the runtime caps a read, the UI marks the result partial.
- The dataset is cached on `window` under a versioned key and refreshed by **Refresh**.

## 3. Data

### Read sources (15)

`account`, `contact`, `msdyn_workorder`, `msdyn_priority`, `bookableresource`, `bookableresourcebooking`, `bookingstatus`, `msdyn_resourcerequirement`, `msdyn_requirementcharacteristic`, `bookableresourcecharacteristic`, `characteristic`, `msdyn_timeoffrequest`, `msdyn_resourceterritory`, `cr5c8_partsorder`, `phonecall`. Exact columns are in `runtime-query-plan.json`. The page's data-source list in `config.json` also names `territory` and three extension tables, a superset of what it reads.

### Required skill

`msdyn_workorder.cr5c8_requiredskill` ("Required skill", text, 200) holds the skill name(s) required by the work order's resource requirement, for example `Assembly` or `Assembly, Electrical`. The page reads it with the work order and uses it as the primary source for **Skill needed** and **Recover**. The column belongs to the `ConvergenceCommandCenter` solution.

Why: resolving the skill by joining requirement and skill rows in the browser failed in the Dynamics host, where the lookup link on those rows arrived unreadable. A plain-text column on a row the page already reads avoids that. If the field is empty, the page queries the work order's resource requirement and its skill rows on the server, then falls back to the data it already loaded.

Nothing updates the column automatically. After creating work orders or changing requirement skills, run `sync-required-skills.ps1` (`-WhatIf` previews). A Power Automate flow on requirement-skill changes would automate this and is not built. The field has no minimum-proficiency information, so proficiency is not compared when it is the source.

### Priority colors

`msdyn_priority.msdyn_prioritycolor` (hex without `#`) is read with the priority rows. A pill's background is that color at 30% opacity (`#RRGGBB4D`) with the default text color, as the Field Service grid renders it. A missing or unreadable color gives the neutral pill. Tests check text contrast for all four stored colors.

### Data facts

- Priority is a lookup (`_msdyn_priority_value` → `msdyn_priority`), not a number.
- A contact's customer is `_parentcustomerid_value`; `_accountid_value` can be null.
- Booking state comes from `bookingstatus.status` and `msdyn_fieldservicestatus`; an unmapped status is treated as unknown.
- Work-order system status `690970000` = Unscheduled, `690970001` = Scheduled.
- Field Service computes a requirement's remaining duration; direct writes to it are rejected. A requirement with no duration has 0 remaining and is not "open".

### Extension tables

`cr5c8_partdependency`, `cr5c8_customerbriefing` and `cr5c8_demoscenario` remain in the solution with their records but are neither in the navigation nor read by the page.

## 4. Navigation

The left pane has **Decision Board** (the page) and **Dispatch Data** (Work Orders, Customers, Resources, Territories, Priorities). Home, Recent and Pinned are hidden through the sitemap columns `showhome`, `showrecents` and `showpinned`, which the app builder does not manage and the sitemap XML rejects as attributes. `hide-nav-extras.ps1` sets them (`-Show` restores), sends the sitemap XML back with the flags (a flag-only update fails with "The site map is empty"), touches the app module so open sessions reload the navigation, and publishes. The flags survived a full rebuild.

## 5. Rules (exported, tested)

| Function | Behavior |
|---|---|
| `rankUnscheduled` | Open work orders with no valid non-cancelled booking, ordered by priority label (Emergency, High, Medium, Low, unknown), then promised deadline, then work-order number. Also returns the stored priority color. Incomplete booking evidence is flagged, not treated as confirmed. |
| `attentionReasons` | `Parts pending` when an active parts order for the customer is not Delivered; `Past due` when the promised deadline has passed. Parts are matched at account level, not proven per work order. |
| `sortQueueRows` | Stable sort by `wo` (numeric-aware), `customer`, `priority`, `due` or `status`, ascending or descending. Missing due times sort last in both directions; ties keep ranked position. Never mutates its input. |
| `requiredSkillsFromField` / `fetchRequiredSkills` / `requiredSkillsFor` | The three skill sources described above, tried in that order. |
| `coverageFor` | For a selected work order and an unavailable technician, evaluates other active Contact/User resources: required characteristics, territory, recorded time off overlapping the promise window. The same function with no absent technician gives the **Eligible technicians** count (anyone not `excluded`). |
| `classifyCandidate` | `excluded` (missing skill, wrong territory, approved time-off overlap), `unknown` (missing or unreadable evidence), or `potential`. Never claims confirmed availability. |
| `priorityPillStyle` | Turns a stored hex color into the tinted pill style. |
| `buildCustomerStatus` | Deterministic, sourced paragraph for the showroom customer: appointment, parts, latest dated readiness call. Call time uses actual start → actual end → scheduled start → created. |
| `intervalsOverlap`, `validatePromiseWindow` | Half-open `[start, end)` intervals; promise windows are valid, partial or invalid. |

**Eligible technicians** = active technicians with the work order's required skill and a link to its service territory. The UI turns the count red below `MIN_ELIGIBLE` (3). It deliberately ignores availability.

## 6. UI behavior

- State: filter (`all` / `high` / `attention`), sort (`null` = ranked, or key + direction), selected work order, panel tab, unavailable technician, draft.
- Sort cycle per column: ascending → descending → ranked.
- The side panel is docked beside the table on wide screens and stacks below on narrow ones (sticky positioning; no fixed overlay). The page root scrolls (`overflowY: auto`, max height `calc(100vh - 48px)` for the Dynamics header), which a test guards.
- The draft box grows to fit its text (draftRows), so nothing is hidden behind an inner scrollbar; the panel body scrolls instead.
- Esc closes the panel (the listener is registered only while a work order is selected).
- Styling uses Fluent semantic tokens; no Griffel shorthands that `makeStyles` drops. Brand gradients (Copilot, Field Service) are constants outside `stylesForPage`; priority tints are inline styles computed from data.
- The Microsoft logo loads from Microsoft's CDN with `referrerPolicy="no-referrer"`. The Copilot and Field Service logos are inline SVG. The Field Service logo is the icon the Field Service app itself uses, minus its drop-shadow filters.
- An optional shell theme (`microsoft-fluent-theme.xml`) is packaged as web resources and takes effect only when an app-scoped **Custom theme definition** is saved and the app is republished.

### Dark mode (AMOLED)

- **Page theme:** `FluentProvider` uses `amoledTheme` (Fluent `webDarkTheme` with true-black surfaces `#000000`, raised and hover surfaces `#121212` to `#1f1f1f`) when dark mode is on, otherwise `webLightTheme`. Priority pills use a stronger 50% tint on black (`priorityPillStyle(color, true)`).
- **Whole-app darkening:** the page runs in the same document as the Dynamics shell. While dark mode is on it adds the class `decision-board-dark` to `<html>` and one `<style id="decision-board-dark-shell">` that applies `filter: invert(1) hue-rotate(180deg)` to `html` and the same filter again to the page root (`data-decision-board-root`, set on the `FluentProvider`). The two inversions cancel inside the page, so it renders exactly its own dark theme, while the shell (header, left navigation, menus) turns black. Images outside the page root are re-inverted. It needs no knowledge of the shell's markup, so it does not depend on generated class names.
- **Reversible:** switching off, leaving the page or unmounting removes the style tag and class (`applyShellDark(false)`), so other pages are unaffected. Storage key `decisionBoardTheme` (`dark`, or absent for the default); blocked storage is tolerated.
- **Limits:** this is not a supported Dynamics theming API. Shell colors are derived by inversion, so brand colors become their inverted equivalents rather than an exact brand dark theme, and popups drawn by the operating system (such as a native select list) stay light. Verified live in the Dynamics app: on, persists when returning to the page, off, and leaving the page restores the normal shell.

## 7. Integrations

| Integration | Behavior |
|---|---|
| Dispatcher Copilot (Copilot Studio) | Button opens the authoring preview in a new tab. The agent uses Microsoft authentication, so an iframe embed does not work; an embedded experience would need the Microsoft 365 Agents SDK and Entra delegated `CopilotStudio.Copilots.Invoke`. Not implemented. |
| Field Service | **Open Schedule Board** goes straight to the Schedule Board list (`pagetype=entitylist&etn=msdyn_scheduleboardsetting`). **Open in Field Service** opens the selected work order. |
| Scheduling Operations Agent | Not called or configured. |

## 8. Security and privacy

- No credentials, tokens or hard-coded secrets; no raw `fetch`; no `eval`.
- Read-only. The page creates, updates and deletes nothing.
- The only external request is the Microsoft logo image (no business data).
- All data in this repository is fictional. The scripts act on a specific demo environment; review them before pointing them elsewhere.

## 9. Testing

`npm test` runs 19 tests: rule helpers (ranking, overlap, promise windows, candidate classification, sorting for every column and direction, attention rules, coverage), the showroom status paragraph, headless rendering against empty and live-shaped fixtures (filter counts, sorting, filters, panel contents, skill and eligible-count display, priority colors, brand buttons, Esc, scroll container, no writes), Fluent token and contrast checks, and packaged theme assets.

The live-shaped fixtures emulate the Dynamics host: lookups as `/table(UPPERCASE-GUID)`, tables with no `statecode`, unreadable skill lookups, bookings cancelled, and dates shifted relative to today. `runtime-fixtures.json` is the controlled 12-work-order fixture used by tests; `preview/fixtures-live.json` is the larger 20-work-order snapshot used for screenshots. Refresh the latter with `.\capture-runtime-fixtures.ps1 -OutputPath preview/fixtures-live.json`.

```powershell
npm install
npm test
.\node_modules\.bin\tsc.cmd --noEmit --strict --jsx react-jsx --target ES2020 --module ESNext --moduleResolution node --esModuleInterop --skipLibCheck .\pages\4ded1cbb-de53-4990-9416-00e5e8502fa3\page.tsx
node <plugin>\scripts\check-griffel-styles.js --file .\pages\4ded1cbb-de53-4990-9416-00e5e8502fa3\page.tsx
.\verify-baseline.ps1
.\verify-coverage.ps1
```

### Screenshot preview

`npm run preview` bundles the real `page.tsx` with `esbuild`, feeds it `preview/fixtures-live.json` through a read-only stand-in for the data API, and serves it at `http://127.0.0.1:5199/`. It renders the page itself, not the Dynamics shell around it. The images in `docs/screenshots` come from this.

## 10. Build and deployment

1. `download-model-app.js`: fetch the current app (it deletes the nested `RuntimeTypes.ts`; restore the corrected copy).
2. Edit `pages/<id>/page.tsx`; run strict TypeScript, the Griffel check and `npm test`.
3. Dry run, review, then `build-model-app.js --spec app-spec-minimal-ui.json --apply --verify` (reuse-only; `--allow-destructive` only when intentionally dropping navigation entries).
4. Download again and compare the page source hash with what was built.
5. `verify-baseline.ps1` and `verify-coverage.ps1` confirm no unintended record or coverage changes.
6. `hide-nav-extras.ps1` if the left pane shows Home, Recent or Pinned again.

## 11. Known limitations

- `RuntimeTypes.ts` carries two manual fixes that regeneration undoes: numeric priority-option members renamed to valid identifiers (values unchanged) and read-only `phonecall.createdon` added. The corrected copy is `RuntimeTypes-before-queue-ui.ts`.
- Cover options and the eligible count use skills, territory and recorded time off only; calendars, bookings and travel are not evaluated.
- "Needs attention" parts matching is by customer account, not proven per work order.
- The customer-update draft is offered only for the showroom job (WO 00007).
- `cr5c8_requiredskill` is a copy kept in sync by script, not by a flow.
- Automated tests use stand-in components; the live layout was reviewed manually and in the local preview.

### Compatibility rule

The Dynamics host can translate the page to older JavaScript (ES5), where spreading or looping over a Map, Set or iterator silently gives nothing. Use `Array.from(...)` for those. The test suite translates the page to ES5 and checks the map, territory and skill code.
