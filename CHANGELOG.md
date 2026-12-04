# Changelog

All notable changes to Decision Board are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/): patch for fixes, minor for features, major for breaking changes.

## [Unreleased]

## [3.1.6] - 2026-12-03

### Fixed
- Align the Customer status, Recover and dark-mode documentation captures with the reference queue screenshot so the masthead and KPI area stay consistent across the gallery.

## [3.1.5] - 2026-12-03

### Changed
- Expand the Dec 11 Convergence baseline to 40 work orders, 17 committed bookings and 23 open requirements across all 10 technicians.
- Document the coherent same-day demo: Mike Smith's processed time off, WO 00001 as an open soft-planned requirement, Sarah Jones's review-only SOA proposal, and WO 00007 as the customer-risk handoff.
- Add a one-page Apple-style architecture diagram in editable SVG and 4K PNG, and refresh all screenshots and demo fixtures.

## [3.1.4] - 2026-12-02

### Changed
- Expand the 12-minute Convergence demo guide to follow one work order through Decision Board, the Scheduling Operations Agent, Dispatcher Copilot and the Field Service commit point.
- Add recommendation-only/no-send boundaries, exact agent prompts, and live rehearsal and fallback checks.

## [3.1.3] - 2026-12-02

### Fixed
- Refresh the preview fixture and all documentation screenshots with the current December 2-9, 2026 work-order window; the Needs attention tile now reflects the live single parts-pending job.
- Add an output-path option to the fixture capture script and document the separate test (`runtime-fixtures.json`) and screenshot (`preview/fixtures-live.json`) fixtures.

## [3.1.2] - 2026-12-02

### Changed
- Rebrand the service provider as Q Space and distinguish it from the six customer companies in the glossary, data model and Convergence demo guide.
- Replace the masthead Quisitive wordmark with an optimized Q Space logo for light and dark themes, and remove the redundant provider subtitle.
- Refresh the documentation screenshots for the new masthead and update the logo regression test.

## [3.1.1] - 2026-12-02

### Fixed
- Point Field Service, Schedule Board, work-order and email deep links at the Bharath Demo Lab environment and update all demo-maintenance scripts to use the same organization URL.
- Refresh the checked-in work-order fixtures and baselines for the December 2-9, 2026 demo timeline.

## [3.1.0] - 2026-11-04

### Added
- Press a map dot to expand it: the jobs at that address fan out as small pins and a list card shows each job. Works with mouse, touch and keyboard (Enter or Space); Esc, the close button, panning, zooming or choosing another tile collapse it.
- Repository agent guidance for versioned GitHub releases, changelog updates and relevant screenshots, plus domain glossary and exploration guidance.

## [3.0.0] - 2026-10-30

### Added
- **What if** tab: pick a technician who is out and see which jobs lose cover, with before and after eligible counts and who could cover. A browser-only simulation; nothing is saved.
- **Emergency** tile in the top row.
- **Territories** tab: a street map of job locations with zoom and pan (buttons, drag, arrow keys, Fit all jobs) and a card per territory. It follows the selected tile. OpenStreetMap tiles by default; Azure Maps tiles when a key is added at deploy time (see docs/AZURE_MAPS.md). Bing Maps was not used: Microsoft no longer issues new Bing Maps for Enterprise keys.
- **VIP customer timeline** in Customer status for the Toronto Design House job.
- **Draft actions**: a "reviewed" checkbox, Copy update, Open in Outlook and Check cover in Recover. Copy update also opens a pre-filled Email form linked to the work order. That email form has not been confirmed on the live site.
- **Accessibility and polish**: arrow-key navigation of the queue, skip link, live announcement of filter results, reduced-motion and forced-colors support, a Show all work orders action, plainer error text, and a draft label that says it is built from recorded data and not AI-generated.
- Test that translates the page to older JavaScript (ES5).

### Fixed
- Territories map and cards were empty on the live page: the host translates the page to older JavaScript, where spreading a Map or Set gives an empty list. Page code now uses Array.from. Two older spots (required skills and related customer ids) had the same risk.

### Changed
- Version 3.0.0 reflects the new views and tabs. Nothing was removed; the page is still read-only.
## [2.3.2] - 2026-10-21

### Fixed
- Dark mode now shows the original Quisitive logo colors (blue Q, white wordmark) instead of an inverted logo.

## [2.3.1] - 2026-10-21

### Changed
- The top-bar logo is now Quisitive, embedded in the page (no external image). It turns white in dark mode.

## [2.3.0] - 2026-10-21

### Added
- `docs/DEMO.md`: Convergence 2026 demo guide with run of show, boundaries, pre-show checklist and slide outline.

## [2.2.0] - 2026-10-21

### Added
- **Dark mode** switch in the top bar. Turns the whole app (Dynamics header, left navigation and page) AMOLED black and back to the default light look. The default is light and the choice is remembered in the browser.
- Stronger priority pill tints on black, with contrast tests.
- Dark mode screenshots and documentation.

## [2.1.0] - 2026-10-21

### Changed
- The customer update draft is now organized into sections (Appointment, Parts, Latest readiness call, Risks, Next step) with bullets.
- The reviewer is now Bharath ("Bharath reviews and communicates.").

## [2.0.1] - 2026-10-21

### Fixed
- The customer update draft text was cut off; the text area now grows to fit the draft.

## [2.0.0] - 2026-10-21

### Added
- Initial Decision Board: Field Service dispatcher page with ranked queue, Customer status and Recover (technician cover) side panel.
- Headless regression tests, local preview harness, demo-data scripts and documentation (FEATURES, TECH_SPEC, DATA_MODEL).
