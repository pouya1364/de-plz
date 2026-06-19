import { describe, expect, it } from 'vitest'
import { getStateFromPLZ, lookupPLZ } from '../src/core/lookup'
import { isValidPLZ } from '../src/core/validate'

describe('getStateFromPLZ', () => {
  it('finds Berlin for a well-known Berlin PLZ', () => {
    expect(getStateFromPLZ('10115')).toBe('DE-BE')
  })

  it('finds Bavaria for a well-known Munich PLZ', () => {
    expect(getStateFromPLZ('80331')).toBe('DE-BY')
  })

  it('finds Hamburg for a well-known Hamburg PLZ', () => {
    expect(getStateFromPLZ('20095')).toBe('DE-HH')
  })

  it('finds Saxony for Dresden and Leipzig', () => {
    expect(getStateFromPLZ('01067')).toBe('DE-SN')
    expect(getStateFromPLZ('04103')).toBe('DE-SN')
  })

  it('finds Lower Saxony for a Braunschweig PLZ', () => {
    expect(getStateFromPLZ('38100')).toBe('DE-NI')
  })

  it('finds Saxony-Anhalt for a Magdeburg PLZ', () => {
    expect(getStateFromPLZ('39104')).toBe('DE-ST')
  })

  it('returns null for invalid PLZ', () => {
    expect(getStateFromPLZ('abc')).toBe(null)
  })

  it('returns null for the unassigned 99999 value', () => {
    expect(getStateFromPLZ('99999')).toBe(null)
  })

  // 05xxx is a valid 5-digit format but an unassigned Leitregion gap, so the
  // format check passes while the state lookup has no range to match.
  it('treats the unassigned 05xxx Leitregion as valid format with no state', () => {
    expect(isValidPLZ('05123')).toBe(true)
    expect(getStateFromPLZ('05123')).toBe(null)
  })
})

describe('lookupPLZ', () => {
  it('returns full metadata for a valid PLZ', () => {
    const result = lookupPLZ('10115')
    expect(result.valid).toBe(true)
    expect(result.state).toBe('DE-BE')
    expect(result.zone).toBe(1)
    expect(result.confidence).toBe('majority')
  })

  it('returns valid: false with nulls for invalid PLZ', () => {
    const result = lookupPLZ('abc')
    expect(result.valid).toBe(false)
    expect(result.state).toBe(null)
    expect(result.zone).toBe(null)
    expect(result.confidence).toBe(null)
  })
})
