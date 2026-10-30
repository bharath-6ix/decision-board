# Changelog

All notable changes to Decision Board are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/): patch for fixes, minor for features, major for breaking changes.

## [Unreleased]

### Fixed
- The Territories map and cards now follow the selected tile (Emergency, High priority, Needs attention) instead of always showing every job; clicking a tile on Territories keeps you there.
- Territories map and cards were empty on the live page: the host translates the page to older JavaScript, where spreading a Map or Set gives an empty list. Page code now uses Array.from, with a test that translates the page the same way.

### Added
- What if simulator: remove a technician and see which jobs lose cover.
- Emergency tile.
- Territories tab with a street map (OpenStreetMap tiles) with jobs plotted, and territory cards. Zoom and pan, and optional Azure Maps tiles (see docs/AZURE_MAPS.md). Bing Maps was not used: Microsoft no longer issues new Bing Maps for Enterprise keys; Azure Maps would need a key.
- VIP customer timeline in Customer status.
- Keyboard and screen reader support, forced-colors support, draft actions and email form link (from earlier experiments on branches).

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
