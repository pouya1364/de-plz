import type { PLZRange } from '../types'

/**
 * German PLZ ranges mapped to federal states.
 *
 * Source: Deutsche Post Leitregionen (the first two digits of a PLZ define a
 * routing region), cross-referenced with state assignments from the Bundesamt
 * für Kartographie und Geodäsie (BKG) administrative open data.
 *
 * Read before editing:
 * Postal routing follows historical Leitregion boundaries, not administrative
 * state borders. Most ranges are therefore confidence: 'majority' — the great
 * majority of PLZs in the range belong to the stated federal state, but a small
 * number near a region edge belong to a neighbouring state. This is a known,
 * documented limitation, not a bug. The most significant cross-border mixes are
 * flagged inline below.
 *
 * Boundary notes:
 * - The lowest assigned German PLZ is 01067 (Dresden); the range therefore
 *   starts at 1067 rather than 1000, since 01000–01066 are unassigned.
 * - The highest assigned PLZ is 99998; ranges never extend past it.
 * - PLZ values are stored as numbers, so a leading zero is dropped: 01067
 *   is the numeric value 1067.
 *
 * Ranges are ordered by `from` ascending and must not overlap. Unassigned
 * Leitregions (05xxx, parts of 43xxx/62xxx) are intentionally left as gaps.
 */
export const plzRanges: PLZRange[] = [
  // 0xxxx — Sachsen, Brandenburg, Sachsen-Anhalt, Thüringen
  { from: 1067, to: 1999, state: 'DE-SN', confidence: 'majority' }, // Dresden, Meißen, Riesa
  { from: 2000, to: 2999, state: 'DE-SN', confidence: 'majority' }, // Oberlausitz: Bautzen, Görlitz, Zittau
  { from: 3000, to: 3999, state: 'DE-BB', confidence: 'majority' }, // Cottbus, Niederlausitz
  { from: 4000, to: 4999, state: 'DE-SN', confidence: 'majority' }, // Leipzig (04600 Altenburg is DE-TH)
  { from: 6000, to: 6999, state: 'DE-ST', confidence: 'majority' }, // Halle, Dessau, Merseburg
  { from: 7000, to: 7999, state: 'DE-TH', confidence: 'majority' }, // Gera, Jena, Saalfeld
  { from: 8000, to: 8999, state: 'DE-SN', confidence: 'majority' }, // Zwickau, Plauen, Vogtland
  { from: 9000, to: 9999, state: 'DE-SN', confidence: 'majority' }, // Chemnitz, Erzgebirge

  // 1xxxx — Berlin, Brandenburg, Mecklenburg-Vorpommern
  { from: 10000, to: 14199, state: 'DE-BE', confidence: 'majority' }, // Berlin (Berlin tops out at 14199)
  { from: 14200, to: 14999, state: 'DE-BB', confidence: 'majority' }, // Potsdam, Brandenburg an der Havel
  { from: 15000, to: 16999, state: 'DE-BB', confidence: 'majority' }, // Frankfurt (Oder), Eberswalde
  // 17000–19999: Mecklenburg-Vorpommern. Known exceptions on the southern
  // edge belong to Brandenburg (e.g. 17268 Templin, 19322 Wittenberge).
  { from: 17000, to: 19999, state: 'DE-MV', confidence: 'majority' },

  // 2xxxx — Hamburg, Schleswig-Holstein, Niedersachsen, Bremen
  // 20000–22999: Hamburg core, but a substantial share of 21xxx/22xxx is
  // Niedersachsen (Stade, Buchholz) or Schleswig-Holstein (Norderstedt,
  // Ahrensburg). One of the less clean 'majority' ranges in this table.
  { from: 20000, to: 22999, state: 'DE-HH', confidence: 'majority' },
  { from: 23000, to: 25999, state: 'DE-SH', confidence: 'majority' }, // Lübeck, Kiel, Flensburg, Husum
  { from: 26000, to: 27999, state: 'DE-NI', confidence: 'majority' }, // Oldenburg, Emden (27568 Bremerhaven is DE-HB)
  { from: 28000, to: 28999, state: 'DE-HB', confidence: 'majority' }, // Bremen
  { from: 29000, to: 29999, state: 'DE-NI', confidence: 'majority' }, // Celle, Lüchow, Uelzen

  // 3xxxx — Niedersachsen, Nordrhein-Westfalen, Hessen, Sachsen-Anhalt
  { from: 30000, to: 31999, state: 'DE-NI', confidence: 'majority' }, // Hannover, Hildesheim
  { from: 32000, to: 33999, state: 'DE-NW', confidence: 'majority' }, // Ostwestfalen: Bielefeld, Paderborn, Herford
  // 34000–36999: Nordhessen (Kassel, Marburg, Fulda). Eastern edge mixes into
  // Thüringen (e.g. 36433 Bad Salzungen) and a little into NW/NI.
  { from: 34000, to: 36999, state: 'DE-HE', confidence: 'majority' },
  // 37000–37999: Südniedersachsen (Göttingen). Edges reach into Thüringen
  // (37308 Heilbad Heiligenstadt) and Hessen (37242 Bad Sooden-Allendorf).
  { from: 37000, to: 37999, state: 'DE-NI', confidence: 'majority' },
  // 38000–38999: Braunschweig, Wolfsburg, Salzgitter (Niedersachsen). The Harz
  // sub-area is Sachsen-Anhalt (38820 Halberstadt, 38855 Wernigerode).
  { from: 38000, to: 38999, state: 'DE-NI', confidence: 'majority' },
  { from: 39000, to: 39999, state: 'DE-ST', confidence: 'majority' }, // Magdeburg, Stendal, Salzwedel

  // 4xxxx — Nordrhein-Westfalen, Niedersachsen
  { from: 40000, to: 48999, state: 'DE-NW', confidence: 'majority' }, // Rheinland, Ruhrgebiet, Münster
  { from: 49000, to: 49999, state: 'DE-NI', confidence: 'majority' }, // Osnabrück, Lingen, Cloppenburg

  // 5xxxx — Nordrhein-Westfalen, Rheinland-Pfalz
  { from: 50000, to: 53999, state: 'DE-NW', confidence: 'majority' }, // Köln, Bonn, Aachen (53424 Remagen is DE-RP)
  { from: 54000, to: 56999, state: 'DE-RP', confidence: 'majority' }, // Trier, Mainz, Koblenz
  { from: 57000, to: 57999, state: 'DE-NW', confidence: 'majority' }, // Siegen (57518 Betzdorf is DE-RP)
  { from: 58000, to: 59999, state: 'DE-NW', confidence: 'majority' }, // Hagen, Hamm, Sauerland

  // 6xxxx — Hessen, Saarland, Rheinland-Pfalz, Baden-Württemberg
  { from: 60000, to: 65999, state: 'DE-HE', confidence: 'majority' }, // Frankfurt, Wiesbaden (63739 Aschaffenburg is DE-BY)
  // 66000–66999: Saarbrücken (Saarland), but a large part of the region is the
  // Rheinland-Pfalz Westpfalz (66482 Zweibrücken, 66953 Pirmasens). Mixed.
  { from: 66000, to: 66999, state: 'DE-SL', confidence: 'majority' },
  { from: 67000, to: 67999, state: 'DE-RP', confidence: 'majority' }, // Kaiserslautern, Ludwigshafen, Worms, Speyer
  { from: 68000, to: 69999, state: 'DE-BW', confidence: 'majority' }, // Mannheim, Heidelberg (68519 Viernheim is DE-HE)

  // 7xxxx — Baden-Württemberg
  { from: 70000, to: 79999, state: 'DE-BW', confidence: 'majority' }, // Stuttgart, Karlsruhe, Freiburg, Konstanz

  // 8xxxx — Bayern, Baden-Württemberg
  { from: 80000, to: 87999, state: 'DE-BY', confidence: 'majority' }, // München, Augsburg, Kempten
  { from: 88000, to: 88999, state: 'DE-BW', confidence: 'majority' }, // Ravensburg, Friedrichshafen (88131 Lindau is DE-BY)
  // 89000–89999: Ulm (Baden-Württemberg), but a substantial part is Bavarian
  // Schwaben (89231 Neu-Ulm, 89407 Dillingen). One of the less clean ranges.
  { from: 89000, to: 89999, state: 'DE-BW', confidence: 'majority' },

  // 9xxxx — Bayern, Thüringen
  { from: 90000, to: 96999, state: 'DE-BY', confidence: 'majority' }, // Nürnberg, Bamberg (96515 Sonneberg is DE-TH)
  { from: 97000, to: 97999, state: 'DE-BY', confidence: 'majority' }, // Würzburg, Schweinfurt (97877 Wertheim is DE-BW)
  { from: 98000, to: 99998, state: 'DE-TH', confidence: 'majority' }, // Suhl, Erfurt, Weimar, Gera
]
