# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

[0.1.1]: https://github.com/pouya1364/de-plz/releases/tag/v0.1.1
[0.1.0]: https://github.com/pouya1364/de-plz/releases/tag/v0.1.0
