# Decision Board

**Version 3.1.5** · see the [changelog](CHANGELOG.md) · [demo guide](docs/DEMO.md)

A dispatcher workspace for a **Dynamics 365 Field Service** demo, built as one generative React page inside a model-driven app. It reads live Field Service data from Dataverse and answers one question quickly: **which unscheduled work do I handle next, and who could cover it?**

![Decision Board queue with the Customer status panel](docs/screenshots/02-customer-status.png)

The app **informs**; the dispatcher stays in control. It is read-only: it never moves bookings, writes records, sends messages or calls an AI agent.

## What it does

| Area | What you get |
|---|---|
| **Filter counts** | Unscheduled, High priority, and Needs attention (parts pending or past due) |
| **Ranked, sortable queue** | Unscheduled work ranked by priority then due time. Click a column header to sort ascending, descending, then back to ranked. Priority pills use the colors stored on the Field Service priorities. |
| **Customer status** | Customer and contact, skill needed, how many technicians are eligible, appointment, parts and latest call, with an editable, bulleted, evidence-based draft update for the showroom job |
| **Recover** | If a technician is unavailable, who could cover: skill match, territory and time off. Never claims availability. |
| **Dark mode** | A top-bar switch turns the whole app AMOLED black and back to the default light look |
| **Hand-offs** | **Open Schedule Board** and **Open in Field Service** (Field Service icon), and **Ask Dispatcher Copilot** (Copilot Studio preview) |

See the [feature list](docs/FEATURES.md), the [technical specification](docs/TECH_SPEC.md) and the [demo data model](docs/DATA_MODEL.md).

## Architecture

![Decision Board architecture](docs/architecture/decision-board-architecture-4k.png)

Editable vector source: [`docs/architecture/decision-board-architecture.svg`](docs/architecture/decision-board-architecture.svg)

## Screenshots

Rendered from the real page source against a snapshot of the live demo data (`npm run preview`).

| | |
|---|---|
| ![Ranked queue](docs/screenshots/01-queue.png) **Ranked queue** with filter counts and Field Service priority colors | ![Recover](docs/screenshots/03-recover.png) **Recover**: skill and territory cover for a work order |
| ![Dark queue](docs/screenshots/06-dark-queue.png) **Dark mode** (AMOLED) across the whole app | ![Dark Recover](docs/screenshots/07-dark-recover.png) **Recover** in dark mode |
| ![Draft update](docs/screenshots/04-customer-draft.png) **Customer status** with parts pending and a draft update | ![Needs attention](docs/screenshots/05-needs-attention.png) **Needs attention** filter: parts pending and past due |
| ![Expanded map jobs](docs/screenshots/11-map-expanded.png) **Territories**: jobs at one address fan out into selectable pins and a list card | |

## Repository layout

| Path | Purpose |
|---|---|
| `pages/<page-id>/page.tsx` | The generative page: UI and rules |
| `pages/<page-id>/RuntimeTypes.ts` | Generated Dataverse bindings (two manual corrections; see the tech spec) |
| `pages/<page-id>/config.json`, `prompt.txt` | Page data-source list and generation history |
| `app-spec.json` | App metadata downloaded from the environment; tests use it to find the page |
| `app-spec-minimal-ui.json` | Reuse-only deployment spec: names, navigation, web resources |
| `rules.test.cjs` | 31 headless regression tests |
| `runtime-fixtures.json`, `runtime-query-plan.json` | Current demo-data fixtures and the page's read-query plan used by tests |
| `preview/` | Local preview harness that renders the page against `fixtures-live.json` (used for the screenshots) |
| `docs/architecture/` | One-page 4K PNG and editable SVG architecture diagram |
| `microsoft-fluent-theme.xml`, `microsoft-header-logo.png` | Optional app-shell theme and header logo |

### Demo-data scripts (PowerShell, authenticated Azure CLI)

| Script | Purpose |
|---|---|
| `verify-baseline.ps1`, `baseline-*.json` | Drift check for work orders, bookings and parts orders |
| `capture-runtime-fixtures.ps1` | Re-captures the test fixtures by default; pass `-OutputPath preview/fixtures-live.json` to refresh screenshot data |
| `diversify-skills.ps1` | Adds the Delivery & Logistics, Carpentry and Hardware Installation skills and re-points 10 work orders |
| `diversify-resources.ps1` | Gives the newer technicians distinct skill sets |
| `ensure-coverage.ps1` | Adds skills so every work order has at least 3 eligible technicians |
| `verify-coverage.ps1` | Lists eligible technicians per work order; fails if any has fewer than 3 |
| `sync-required-skills.ps1` | Copies each work order's required skill into `cr5c8_requiredskill` |
| `set-requirement-durations.ps1` | Gives requirements a duration so they count as open in Field Service |
| `hide-nav-extras.ps1` | Hides Home, Recent and Pinned in the left pane (`-Show` restores) |

Scripts support `-WhatIf` where they write and are idempotent. The environment URL and IDs inside them are specific to the demo environment; edit them for another environment.

## Run the checks

```powershell
npm install
npm test
.\node_modules\.bin\tsc.cmd --noEmit --strict --jsx react-jsx --target ES2020 --module ESNext --moduleResolution node --esModuleInterop --skipLibCheck .\pages\4ded1cbb-de53-4990-9416-00e5e8502fa3\page.tsx
npm run preview      # then open http://127.0.0.1:5199/
```

## Deploy

1. Download the current app first and review a dry run; do not assume a changed-only build.
2. Build from `app-spec-minimal-ui.json` with `--apply --verify`. Add `--allow-destructive` only when intentionally removing navigation entries.
3. Run `hide-nav-extras.ps1` if Home, Recent and Pinned reappear.
4. Optional shell theme: set the app-level **Custom theme definition** to `cr5c8_commandcenter_microsoftfluent.xml`, then republish only this app. Never set an environment-level value.

The deployment uses the Power Platform skills `model-apps` plugin (`build-model-app.js`, `download-model-app.js`).

## Releasing

For every release: add an entry under a new version in `CHANGELOG.md`, set the same version in `package.json` and the README, commit, tag `vX.Y.Z` and push with tags (`git push --follow-tags`). Use a patch bump for fixes, minor for features and major for breaking changes. When a UI change affects a documented view, update its screenshot in the README gallery.

## Notes

- Internal names keep the original `cr5c8_convergencecommandcenter` / `ConvergenceCommandCenter` identifiers; only display names are "Decision Board".
- **Ask Dispatcher Copilot** opens the Copilot Studio authoring preview in a new tab and needs author access. It is not embedded chat.
- All customer, technician and parts data is fictional demo data.
- Q Space is fictional branding created for this demo. Microsoft, Copilot and Dynamics 365 Field Service names and logos belong to Microsoft; use them under Microsoft's trademark guidelines and without implying endorsement.
