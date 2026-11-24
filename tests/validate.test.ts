import { describe, expect, it } from 'vitest'
import { formatPLZ, getPLZZone, isValidPLZ } from '../src/core/validate'

describe('isValidPLZ', () => {
  it('accepts valid 5-digit PLZ', () => {
    expect(isValidPLZ('10115')).toBe(true)
    expect(isValidPLZ('80331')).toBe(true)
  })

  it('rejects too short or too long', () => {
    expect(isValidPLZ('1011')).toBe(false)
    expect(isValidPLZ('101155')).toBe(false)
  })

  it('rejects non-numeric input', () => {
    expect(isValidPLZ('ABCDE')).toBe(false)
    expect(isValidPLZ('1011A')).toBe(false)
  })

  it('rejects the unused 00xxx range', () => {
    expect(isValidPLZ('00000')).toBe(false)
    expect(isValidPLZ('00999')).toBe(false)
  })

  it('accepts the bulk-recipient codes below the first delivery area', () => {
    expect(isValidPLZ('01001')).toBe(true)
    expect(isValidPLZ('01053')).toBe(true)
    expect(isValidPLZ('01062')).toBe(true)
  })

  it('rejects values just outside the assigned range', () => {
    expect(isValidPLZ('01000')).toBe(false)
    expect(isValidPLZ('99999')).toBe(false)
  })

  it('rejects empty string', () => {
    expect(isValidPLZ('')).toBe(false)
  })
})

describe('formatPLZ', () => {
  it('trims whitespace', () => {
    expect(formatPLZ(' 10115 ')).toBe('10115')
  })

  it('throws on invalid input rather than guessing', () => {
    expect(() => formatPLZ('1011')).toThrow()
    expect(() => formatPLZ('abcde')).toThrow()
  })
})

describe('getPLZZone', () => {
  it('returns the leading digit as a number', () => {
    expect(getPLZZone('10115')).toBe(1)
    expect(getPLZZone('80331')).toBe(8)
  })

  it('returns null for invalid PLZ', () => {
    expect(getPLZZone('abc')).toBe(null)
  })
})
