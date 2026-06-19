export type GermanState =
  | 'DE-BW'
  | 'DE-BY'
  | 'DE-BE'
  | 'DE-BB'
  | 'DE-HB'
  | 'DE-HH'
  | 'DE-HE'
  | 'DE-MV'
  | 'DE-NI'
  | 'DE-NW'
  | 'DE-RP'
  | 'DE-SL'
  | 'DE-SN'
  | 'DE-ST'
  | 'DE-SH'
  | 'DE-TH'

export type PLZZone = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

/**
 * A range of PLZ values (inclusive) mapped to a state.
 * `confidence: 'exact'` means every PLZ in this range belongs to this state.
 * `confidence: 'majority'` means most PLZs in this range belong to this state,
 * but some PLZs within the range are known exceptions.
 */
export interface PLZRange {
  from: number
  to: number
  state: GermanState
  confidence: 'exact' | 'majority'
}

export interface PLZLookupResult {
  plz: string
  valid: boolean
  state: GermanState | null
  zone: PLZZone | null
  confidence: 'exact' | 'majority' | null
}
