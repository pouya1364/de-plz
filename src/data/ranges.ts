import type { PLZRange } from '../types'

/**
 * German PLZ ranges mapped to federal states.
 *
 * Source: GeoNames postal code data (https://www.geonames.org, CC BY 4.0),
 * November 2026, checked against OpenPLZ API data.
 *
 * Read before editing:
 * - Ranges break where the state changes between neighbouring assigned PLZs.
 *   Unassigned values in between fall to the side of the roundest number.
 * - Bulk-recipient and PO-box codes have no delivery area and take the state of
 *   the surrounding range. Their GeoNames entries often carry the company's
 *   head office instead, so they are not used as boundaries on their own.
 * - Some PLZs serve places in two states (e.g. 21039, 22113, 22145, 59969).
 *   A range can only name one of them, hence confidence: 'majority' throughout.
 * - The lowest assigned PLZ is 01001 and the highest is 99998. The Leitregionen
 *   05, 43 and 62 are unassigned and are the only gaps.
 * - Values are numbers, so a leading zero is dropped: 01067 is 1067.
 *
 * Ranges are ordered by `from` ascending and must not overlap.
 */
export const plzRanges: PLZRange[] = [
  // 0xxxx
  { from: 1001, to: 1939, state: 'DE-SN', confidence: 'majority' },
  { from: 1940, to: 1999, state: 'DE-BB', confidence: 'majority' },
  { from: 2000, to: 2999, state: 'DE-SN', confidence: 'majority' },
  { from: 3000, to: 3999, state: 'DE-BB', confidence: 'majority' },
  { from: 4000, to: 4599, state: 'DE-SN', confidence: 'majority' },
  { from: 4600, to: 4639, state: 'DE-TH', confidence: 'majority' },
  { from: 4640, to: 4889, state: 'DE-SN', confidence: 'majority' },
  { from: 4890, to: 4999, state: 'DE-BB', confidence: 'majority' },
  { from: 6000, to: 6549, state: 'DE-ST', confidence: 'majority' },
  { from: 6550, to: 6599, state: 'DE-TH', confidence: 'majority' },
  { from: 6600, to: 6999, state: 'DE-ST', confidence: 'majority' },
  { from: 7000, to: 7909, state: 'DE-TH', confidence: 'majority' },
  { from: 7910, to: 7919, state: 'DE-SN', confidence: 'majority' },
  { from: 7920, to: 7951, state: 'DE-TH', confidence: 'majority' },
  { from: 7952, to: 7954, state: 'DE-SN', confidence: 'majority' },
  { from: 7955, to: 7984, state: 'DE-TH', confidence: 'majority' },
  { from: 7985, to: 7986, state: 'DE-SN', confidence: 'majority' },
  { from: 7987, to: 7999, state: 'DE-TH', confidence: 'majority' },
  { from: 8000, to: 9999, state: 'DE-SN', confidence: 'majority' },

  // 1xxxx
  { from: 10000, to: 12528, state: 'DE-BE', confidence: 'majority' },
  { from: 12529, to: 12549, state: 'DE-BB', confidence: 'majority' },
  { from: 12550, to: 14299, state: 'DE-BE', confidence: 'majority' },
  { from: 14300, to: 16999, state: 'DE-BB', confidence: 'majority' },
  { from: 17000, to: 17259, state: 'DE-MV', confidence: 'majority' },
  { from: 17260, to: 17299, state: 'DE-BB', confidence: 'majority' },
  { from: 17300, to: 17325, state: 'DE-MV', confidence: 'majority' },
  { from: 17326, to: 17327, state: 'DE-BB', confidence: 'majority' },
  { from: 17328, to: 19308, state: 'DE-MV', confidence: 'majority' },
  { from: 19309, to: 19359, state: 'DE-BB', confidence: 'majority' },
  { from: 19360, to: 19999, state: 'DE-MV', confidence: 'majority' },

  // 2xxxx
  { from: 20000, to: 21199, state: 'DE-HH', confidence: 'majority' },
  { from: 21200, to: 21459, state: 'DE-NI', confidence: 'majority' },
  { from: 21460, to: 21521, state: 'DE-SH', confidence: 'majority' },
  { from: 21522, to: 21523, state: 'DE-NI', confidence: 'majority' },
  { from: 21524, to: 21599, state: 'DE-SH', confidence: 'majority' },
  { from: 21600, to: 21999, state: 'DE-NI', confidence: 'majority' },
  { from: 22000, to: 22799, state: 'DE-HH', confidence: 'majority' },
  { from: 22800, to: 23919, state: 'DE-SH', confidence: 'majority' },
  { from: 23920, to: 23999, state: 'DE-MV', confidence: 'majority' },
  { from: 24000, to: 25999, state: 'DE-SH', confidence: 'majority' },
  { from: 26000, to: 27489, state: 'DE-NI', confidence: 'majority' },
  { from: 27490, to: 27498, state: 'DE-SH', confidence: 'majority' },
  { from: 27499, to: 27499, state: 'DE-HH', confidence: 'majority' },
  { from: 27500, to: 27599, state: 'DE-HB', confidence: 'majority' },
  { from: 27600, to: 27999, state: 'DE-NI', confidence: 'majority' },
  { from: 28000, to: 28789, state: 'DE-HB', confidence: 'majority' },
  { from: 28790, to: 29399, state: 'DE-NI', confidence: 'majority' },
  { from: 29400, to: 29429, state: 'DE-ST', confidence: 'majority' },
  { from: 29430, to: 29999, state: 'DE-NI', confidence: 'majority' },

  // 3xxxx
  { from: 30000, to: 31999, state: 'DE-NI', confidence: 'majority' },
  { from: 32000, to: 33999, state: 'DE-NW', confidence: 'majority' },
  { from: 34000, to: 34339, state: 'DE-HE', confidence: 'majority' },
  { from: 34340, to: 34358, state: 'DE-NI', confidence: 'majority' },
  { from: 34359, to: 34399, state: 'DE-HE', confidence: 'majority' },
  { from: 34400, to: 34449, state: 'DE-NW', confidence: 'majority' },
  { from: 34450, to: 36399, state: 'DE-HE', confidence: 'majority' },
  { from: 36400, to: 36999, state: 'DE-TH', confidence: 'majority' },
  { from: 37000, to: 37199, state: 'DE-NI', confidence: 'majority' },
  { from: 37200, to: 37299, state: 'DE-HE', confidence: 'majority' },
  { from: 37300, to: 37399, state: 'DE-TH', confidence: 'majority' },
  { from: 37400, to: 37669, state: 'DE-NI', confidence: 'majority' },
  { from: 37670, to: 37689, state: 'DE-NW', confidence: 'majority' },
  { from: 37690, to: 37695, state: 'DE-NI', confidence: 'majority' },
  { from: 37696, to: 37696, state: 'DE-NW', confidence: 'majority' },
  { from: 37697, to: 38479, state: 'DE-NI', confidence: 'majority' },
  { from: 38480, to: 38499, state: 'DE-ST', confidence: 'majority' },
  { from: 38500, to: 38799, state: 'DE-NI', confidence: 'majority' },
  { from: 38800, to: 38899, state: 'DE-ST', confidence: 'majority' },
  { from: 38900, to: 38999, state: 'DE-NI', confidence: 'majority' },
  { from: 39000, to: 39999, state: 'DE-ST', confidence: 'majority' },

  // 4xxxx
  { from: 40000, to: 42999, state: 'DE-NW', confidence: 'majority' },
  { from: 44000, to: 48449, state: 'DE-NW', confidence: 'majority' },
  { from: 48450, to: 48469, state: 'DE-NI', confidence: 'majority' },
  { from: 48470, to: 48479, state: 'DE-NW', confidence: 'majority' },
  { from: 48480, to: 48484, state: 'DE-NI', confidence: 'majority' },
  { from: 48485, to: 48487, state: 'DE-NW', confidence: 'majority' },
  { from: 48488, to: 48489, state: 'DE-NI', confidence: 'majority' },
  { from: 48490, to: 48498, state: 'DE-NW', confidence: 'majority' },
  { from: 48499, to: 48559, state: 'DE-NI', confidence: 'majority' },
  { from: 48560, to: 48999, state: 'DE-NW', confidence: 'majority' },
  { from: 49000, to: 49469, state: 'DE-NI', confidence: 'majority' },
  { from: 49470, to: 49559, state: 'DE-NW', confidence: 'majority' },
  { from: 49560, to: 49999, state: 'DE-NI', confidence: 'majority' },

  // 5xxxx
  { from: 50000, to: 51597, state: 'DE-NW', confidence: 'majority' },
  { from: 51598, to: 51599, state: 'DE-RP', confidence: 'majority' },
  { from: 51600, to: 53399, state: 'DE-NW', confidence: 'majority' },
  { from: 53400, to: 53599, state: 'DE-RP', confidence: 'majority' },
  { from: 53600, to: 53609, state: 'DE-NW', confidence: 'majority' },
  { from: 53610, to: 53629, state: 'DE-RP', confidence: 'majority' },
  { from: 53630, to: 53999, state: 'DE-NW', confidence: 'majority' },
  { from: 54000, to: 55239, state: 'DE-RP', confidence: 'majority' },
  { from: 55240, to: 55256, state: 'DE-HE', confidence: 'majority' },
  { from: 55257, to: 56999, state: 'DE-RP', confidence: 'majority' },
  { from: 57000, to: 57499, state: 'DE-NW', confidence: 'majority' },
  { from: 57500, to: 57999, state: 'DE-RP', confidence: 'majority' },
  { from: 58000, to: 59999, state: 'DE-NW', confidence: 'majority' },

  // 6xxxx
  { from: 60000, to: 61999, state: 'DE-HE', confidence: 'majority' },
  { from: 63000, to: 63699, state: 'DE-HE', confidence: 'majority' },
  { from: 63700, to: 63999, state: 'DE-BY', confidence: 'majority' },
  { from: 64000, to: 65557, state: 'DE-HE', confidence: 'majority' },
  { from: 65558, to: 65588, state: 'DE-RP', confidence: 'majority' },
  { from: 65589, to: 65622, state: 'DE-HE', confidence: 'majority' },
  { from: 65623, to: 65626, state: 'DE-RP', confidence: 'majority' },
  { from: 65627, to: 65628, state: 'DE-HE', confidence: 'majority' },
  { from: 65629, to: 65699, state: 'DE-RP', confidence: 'majority' },
  { from: 65700, to: 65999, state: 'DE-HE', confidence: 'majority' },
  { from: 66000, to: 66479, state: 'DE-SL', confidence: 'majority' },
  { from: 66480, to: 66529, state: 'DE-RP', confidence: 'majority' },
  { from: 66530, to: 66839, state: 'DE-SL', confidence: 'majority' },
  { from: 66840, to: 67999, state: 'DE-RP', confidence: 'majority' },
  { from: 68000, to: 68499, state: 'DE-BW', confidence: 'majority' },
  { from: 68500, to: 68519, state: 'DE-HE', confidence: 'majority' },
  { from: 68520, to: 68599, state: 'DE-BW', confidence: 'majority' },
  { from: 68600, to: 68699, state: 'DE-HE', confidence: 'majority' },
  { from: 68700, to: 69238, state: 'DE-BW', confidence: 'majority' },
  { from: 69239, to: 69239, state: 'DE-HE', confidence: 'majority' },
  { from: 69240, to: 69479, state: 'DE-BW', confidence: 'majority' },
  { from: 69480, to: 69489, state: 'DE-HE', confidence: 'majority' },
  { from: 69490, to: 69508, state: 'DE-BW', confidence: 'majority' },
  { from: 69509, to: 69509, state: 'DE-HE', confidence: 'majority' },
  { from: 69510, to: 69516, state: 'DE-BW', confidence: 'majority' },
  { from: 69517, to: 69999, state: 'DE-HE', confidence: 'majority' },

  // 7xxxx
  { from: 70000, to: 76719, state: 'DE-BW', confidence: 'majority' },
  { from: 76720, to: 76999, state: 'DE-RP', confidence: 'majority' },
  { from: 77000, to: 79999, state: 'DE-BW', confidence: 'majority' },

  // 8xxxx
  { from: 80000, to: 87999, state: 'DE-BY', confidence: 'majority' },
  { from: 88000, to: 88099, state: 'DE-BW', confidence: 'majority' },
  { from: 88100, to: 88146, state: 'DE-BY', confidence: 'majority' },
  { from: 88147, to: 88148, state: 'DE-BW', confidence: 'majority' },
  { from: 88149, to: 88199, state: 'DE-BY', confidence: 'majority' },
  { from: 88200, to: 89199, state: 'DE-BW', confidence: 'majority' },
  { from: 89200, to: 89499, state: 'DE-BY', confidence: 'majority' },
  { from: 89500, to: 89999, state: 'DE-BW', confidence: 'majority' },

  // 9xxxx
  { from: 90000, to: 96499, state: 'DE-BY', confidence: 'majority' },
  { from: 96500, to: 96999, state: 'DE-TH', confidence: 'majority' },
  { from: 97000, to: 97869, state: 'DE-BY', confidence: 'majority' },
  { from: 97870, to: 97889, state: 'DE-BW', confidence: 'majority' },
  { from: 97890, to: 97895, state: 'DE-BY', confidence: 'majority' },
  { from: 97896, to: 97900, state: 'DE-BW', confidence: 'majority' },
  { from: 97901, to: 97919, state: 'DE-BY', confidence: 'majority' },
  { from: 97920, to: 97999, state: 'DE-BW', confidence: 'majority' },
  { from: 98000, to: 99998, state: 'DE-TH', confidence: 'majority' },
]
