import { plzRanges } from '../data/ranges'
import type { GermanState, PLZLookupResult } from '../types'
import { isValidPLZ } from './validate'

/**
 * Look up the most likely federal state for a given PLZ.
 * Returns null if the PLZ is not valid or not found in any range.
 *
 * A few PLZs serve places in two states; for those one of the two is returned.
 * Bulk-recipient and PO-box codes take the state of the surrounding range.
 * See README for details.
 */
export function getStateFromPLZ(input: string): GermanState | null {
  if (!isValidPLZ(input)) return null
  const num = Number(input)

  const match = plzRanges.find((r) => num >= r.from && num <= r.to)
  return match ? match.state : null
}

/**
 * Full lookup result with metadata — useful when you need the confidence
 * level and zone, not just the state.
 */
export function lookupPLZ(input: string): PLZLookupResult {
  const valid = isValidPLZ(input)
  if (!valid) {
    return { plz: input, valid: false, state: null, zone: null, confidence: null }
  }

  const num = Number(input)
  const match = plzRanges.find((r) => num >= r.from && num <= r.to)

  return {
    plz: input,
    valid: true,
    state: match?.state ?? null,
    zone: Number(input[0]) as PLZLookupResult['zone'],
    confidence: match?.confidence ?? null,
  }
}
