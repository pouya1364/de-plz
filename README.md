# de-plz

[![npm version](https://img.shields.io/npm/v/de-plz.svg)](https://www.npmjs.com/package/de-plz)
[![bundle size](https://img.shields.io/bundlephobia/minzip/de-plz)](https://bundlephobia.com/package/de-plz)
[![license](https://img.shields.io/npm/l/de-plz.svg)](./LICENSE)
[![downloads](https://img.shields.io/npm/dm/de-plz.svg)](https://www.npmjs.com/package/de-plz)

German postal codes (Postleitzahlen / PLZ) — validation, federal-state lookup, and routing-zone helpers, fully typed.

## Why this?

Almost every German form, checkout, or address feature needs to validate a PLZ and often to map it to a federal state (Bundesland). Existing packages tend to bundle a huge full-address dataset, go unmaintained, or ship without real TypeScript types. `de-plz` does one thing well: it takes a PLZ and tells you whether it's valid, which routing zone it belongs to, and its most likely federal state — small, fully typed, and with zero runtime dependencies.

## Installation

```bash
npm install de-plz
```

Ships both ESM and CommonJS builds with bundled type declarations. Node 18+.

## Accuracy & Known Limitations

PLZ areas follow postal routing, not state borders. The range table breaks wherever the state changes between neighbouring PLZs, and returns the correct state for about 99.9% of delivery PLZs when checked against OpenPLZ API data.

What it can't get exactly right:

- **PLZs that span two states.** Some PLZs serve places on both sides of a border, for example `21039` and `22113` (Hamburg / Schleswig-Holstein), `19273` (Mecklenburg-Vorpommern / Niedersachsen), and `69434` (Baden-Württemberg / Hessen). One of the two states is returned.
- **Bulk-recipient and PO-box codes.** These have no delivery area and take the state of the surrounding range.

Every range is therefore reported with `confidence: 'majority'`, available through `lookupPLZ()`.

A PLZ is valid if it is five digits in the assigned range `01001`–`99998`. This does not mean that the specific PLZ has been assigned.

## Quick start

```typescript
import { isValidPLZ, getStateFromPLZ, formatPLZ, getPLZZone } from 'de-plz'

// Validate format (5 digits, within the assigned range)
isValidPLZ('10115') // true
isValidPLZ('1011')  // false — too short
isValidPLZ('00000') // false — outside the assigned range

// Most likely federal state for a PLZ (ISO 3166-2 code)
getStateFromPLZ('10115') // 'DE-BE' — Berlin
getStateFromPLZ('80331') // 'DE-BY' — Bayern
getStateFromPLZ('99998') // 'DE-TH' — Thüringen

// Normalize a PLZ string (trims whitespace; throws on invalid input)
formatPLZ(' 10115 ') // '10115'
formatPLZ('1011')    // throws — invalid input, not silently padded

// Leading-digit Deutsche Post routing zone (0–9)
getPLZZone('10115') // 1
getPLZZone('80331') // 8
```

## API

### `isValidPLZ(input): boolean`

Whether the string is a structurally valid German PLZ: exactly five digits within the assigned range `01001`–`99998`. This checks format only — it does not guarantee the specific PLZ has been assigned to a delivery area.

```typescript
isValidPLZ('80331') // true
isValidPLZ('1011A') // false
```

### `getStateFromPLZ(input): GermanState | null`

The most likely federal state for the PLZ, as an ISO 3166-2 code, or `null` if the input isn't valid or falls in an unassigned gap. See **Accuracy & Known Limitations** — this is a best-effort lookup.

```typescript
getStateFromPLZ('50667') // 'DE-NW' — Köln
getStateFromPLZ('abc')   // null
```

### `lookupPLZ(input): PLZLookupResult`

Full result with metadata — validity, state, routing zone, and confidence in one object. Use this when you need the `confidence` field, not just the state.

```typescript
lookupPLZ('10115')
// → { plz: '10115', valid: true, state: 'DE-BE', zone: 1, confidence: 'majority' }

lookupPLZ('abc')
// → { plz: 'abc', valid: false, state: null, zone: null, confidence: null }
```

### `formatPLZ(input): string`

Trims surrounding whitespace and returns the normalized PLZ. Throws if the result isn't a valid PLZ — it never pads or truncates, since a malformed code should be caught rather than guessed at.

```typescript
formatPLZ(' 10115 ') // '10115'
formatPLZ('1011')    // throws Error
```

### `getPLZZone(input): number | null`

The Deutsche Post routing zone — the leading digit of the PLZ (0–9) — or `null` for invalid input.

```typescript
getPLZZone('01067') // 0
getPLZZone('80331') // 8
```

### Types

```typescript
type GermanState =
  | 'DE-BW' | 'DE-BY' | 'DE-BE' | 'DE-BB' | 'DE-HB' | 'DE-HH'
  | 'DE-HE' | 'DE-MV' | 'DE-NI' | 'DE-NW' | 'DE-RP' | 'DE-SL'
  | 'DE-SN' | 'DE-ST' | 'DE-SH' | 'DE-TH'

type PLZZone = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

interface PLZRange {
  from: number
  to: number
  state: GermanState
  confidence: 'exact' | 'majority'
}

interface PLZLookupResult {
  plz: string
  valid: boolean
  state: GermanState | null
  zone: PLZZone | null
  confidence: 'exact' | 'majority' | null
}
```

## Federal states

State lookups return ISO 3166-2 codes:

| Code | State | Code | State |
|---|---|---|---|
| `DE-BW` | Baden-Württemberg | `DE-NI` | Niedersachsen |
| `DE-BY` | Bayern | `DE-NW` | Nordrhein-Westfalen |
| `DE-BE` | Berlin | `DE-RP` | Rheinland-Pfalz |
| `DE-BB` | Brandenburg | `DE-SL` | Saarland |
| `DE-HB` | Bremen | `DE-SN` | Sachsen |
| `DE-HH` | Hamburg | `DE-ST` | Sachsen-Anhalt |
| `DE-HE` | Hessen | `DE-SH` | Schleswig-Holstein |
| `DE-MV` | Mecklenburg-Vorpommern | `DE-TH` | Thüringen |

## Notes on the data

- **Source.** Postal code data from [GeoNames](https://www.geonames.org), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (November 2026), condensed into ranges and checked against [OpenPLZ API](https://www.openplzapi.org) data.
- **Assigned range.** The lowest assigned PLZ is `01001` and the highest is `99998`. The Leitregionen `05`, `43`, and `62` are unassigned and return `null`.
- **Numbers, not strings.** Lookups compare numeric values internally, so a leading zero is significant only for format validation — `01067` is the numeric value `1067`.

## Contributing

Issues and pull requests are welcome — especially corrections to the range data backed by an official source. To work on the library:

```bash
npm install
npm test          # watch mode
npm run test:run  # single run
npm run typecheck
npm run lint
npm run build
```

## License

MIT © pouya1364

---

Companion package to [dach-holidays](https://www.npmjs.com/package/dach-holidays) — public holidays for the DACH region (Germany, Austria, Switzerland), every state, Bundesland, and canton.
