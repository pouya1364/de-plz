const PLZ_PATTERN = /^\d{5}$/

/**
 * Check whether a string is a structurally valid German PLZ.
 * Must be exactly 5 digits. Does NOT check whether the PLZ
 * actually exists/is assigned — only format validity.
 *
 * Assigned PLZs run from 01001 to 99998. The lowest delivery area is
 * 01067 (Dresden); the codes below it belong to bulk recipients.
 */
export function isValidPLZ(input: string): boolean {
  if (!PLZ_PATTERN.test(input)) return false
  const num = Number(input)
  return num >= 1001 && num <= 99998
}

/**
 * Normalize a PLZ string by trimming surrounding whitespace.
 * Throws if the result isn't a valid 5-digit PLZ — this function
 * does NOT silently pad or truncate, since a malformed PLZ should
 * be caught by the caller rather than guessed at.
 */
export function formatPLZ(input: string): string {
  const trimmed = input.trim()
  if (!isValidPLZ(trimmed)) {
    throw new Error(`Invalid PLZ: "${input}". Expected a 5-digit German postal code.`)
  }
  return trimmed
}

/**
 * Get the Deutsche Post routing zone (the first digit of the PLZ).
 * Returns null if the input is not a valid PLZ.
 */
export function getPLZZone(input: string): number | null {
  if (!isValidPLZ(input)) return null
  return Number(input[0])
}
