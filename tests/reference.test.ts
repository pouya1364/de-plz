import { describe, expect, it } from 'vitest'
import { getStateFromPLZ } from '../src/core/lookup'
import { plzRanges } from '../src/data/ranges'

// Real postal codes with the state they belong to, kept separate from the range
// table so that a wrong range fails here.
const reference: Record<string, string> = {
  'DE-BB': '01945 03046 03075 04910 12529 14467 15230 16225 17268 17291 17326 19309 19322 19348',
  'DE-BE': '10115 12347 13355 14129 14193',
  'DE-BW': '68159 69117 70173 76131 79098 88045 88147 89073 97877 97900 97980',
  'DE-BY': '63739 80331 87435 88131 89231 89407 90402 96047 97070 97892',
  'DE-HB': '27568 27580 28195 28779',
  'DE-HE': '34117 36037 37242 60311 65549 65589 65627 68519 68623 69239 69509',
  'DE-HH': '20095 21031 22087 22765 27499',
  'DE-MV': '17033 17248 18055 19053 23936 23966',
  'DE-NI': '21244 21680 26122 28832 30159 31535 31536 34346 37073 38100 48455 48499 49074',
  'DE-NW': '32052 33602 37696 40210 48143 48485 49477 50667 53111 57072 59955 59964',
  'DE-RP': '51598 53424 53474 54290 55116 55257 56068 57518 57610 65558 66482 66953 67655 76829',
  'DE-SH': '21465 22846 22926 23552 24103 25813 27498',
  'DE-SL': '66111 66424 66538 66740',
  'DE-SN': '01053 01062 01067 02625 04103 07919 07952 07985 08056 09111',
  'DE-ST': '06108 29410 38820 38855 39104 39576',
  'DE-TH': '04600 06567 07545 07743 36433 37308 96515 98527 99084 99998',
}
const cases = Object.entries(reference).flatMap(([state, codes]) =>
  codes.split(' ').map((plz) => [plz, state] as const),
)

describe('reference postal codes', () => {
  it.each(cases)('%s is in %s', (plz, state) => {
    expect(getStateFromPLZ(plz)).toBe(state)
  })

  // These codes serve places in two states, so either answer is defensible.
  // Pinned to keep results stable between releases.
  it.each([
    ['21039', 'DE-HH'],
    ['22113', 'DE-HH'],
    ['22145', 'DE-HH'],
    ['59969', 'DE-NW'],
  ])('border-spanning %s stays %s', (plz, state) => {
    expect(getStateFromPLZ(plz)).toBe(state)
  })

  it.each(['00999', '05123', '43000', '43999', '62000', '62999'])('%s has no state', (plz) => {
    expect(getStateFromPLZ(plz)).toBe(null)
  })

  it('leaves no gaps other than the unassigned Leitregionen 05, 43 and 62', () => {
    const gaps = plzRanges
      .slice(1)
      .map((r, i) => [(plzRanges[i]?.to ?? 0) + 1, r.from - 1])
      .filter(([from = 0, to = 0]) => from <= to)
    expect(gaps).toEqual([
      [5000, 5999],
      [43000, 43999],
      [62000, 62999],
    ])
  })
})
