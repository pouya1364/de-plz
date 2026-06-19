import { describe, expect, it } from 'vitest'
import { getStateFromPLZ } from '../src/core/lookup'
import { plzRanges } from '../src/data/ranges'

describe('range boundaries', () => {
  it('every range start resolves to its declared state', () => {
    for (const range of plzRanges) {
      const plz = String(range.from).padStart(5, '0')
      expect(getStateFromPLZ(plz)).toBe(range.state)
    }
  })

  it('every range end resolves to its declared state', () => {
    for (const range of plzRanges) {
      const plz = String(range.to).padStart(5, '0')
      expect(getStateFromPLZ(plz)).toBe(range.state)
    }
  })

  it('ranges do not overlap', () => {
    const sorted = [...plzRanges].sort((a, b) => a.from - b.from)
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].from).toBeGreaterThan(sorted[i - 1].to)
    }
  })
})
