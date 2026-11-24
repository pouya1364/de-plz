# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-11-24

Some lookups return a different result than in 0.1.x. The API is unchanged.

### Fixed

- State lookup no longer assigns a single state to regions that are split between several. Results change for roughly 690 PLZs, for example `21680` Stade (now `DE-NI`), `22846` Norderstedt (`DE-SH`), `57610` Altenkirchen (`DE-RP`), `66953` Pirmasens (`DE-RP`), `68623` Lampertheim (`DE-HE`), and `89231` Neu-Ulm (`DE-BY`).
- `isValidPLZ` accepts the bulk-recipient range `01001`–`01066`, for example `01062` (TU Dresden).
- The unassigned Leitregionen `43xxx` and `62xxx` return `null` instead of a state.

### Changed

- Range data is now built from GeoNames (CC BY 4.0) and checked against OpenPLZ API data.

## [0.1.1] - 2026-11-24

### Changed

- Updated development dependencies. No changes to runtime behavior, data, or the public API.

## [0.1.0] - 2026-06-19

### Added

- Initial release.
- `isValidPLZ`, `formatPLZ`, and `getPLZZone` for PLZ format validation and routing-zone lookup.
- `getStateFromPLZ` and `lookupPLZ` for best-effort federal-state lookup with a confidence field.
- PLZ-range-to-state data based on Deutsche Post Leitregionen, cross-referenced with BKG administrative data.
- Dual ESM/CJS build with bundled TypeScript declarations.

[0.2.0]: https://github.com/pouya1364/de-plz/releases/tag/v0.2.0
[0.1.1]: https://github.com/pouya1364/de-plz/releases/tag/v0.1.1
[0.1.0]: https://github.com/pouya1364/de-plz/releases/tag/v0.1.0
