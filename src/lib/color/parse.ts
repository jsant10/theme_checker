import type { ParsedColor } from './types'

/**
 * Parse a raw CSS color value into an RGBA color.
 *
 * Must support, at minimum:
 * - hex: `#1b1b1b`, `#1b1b1bcc`, `#fff`, `#ffffff`
 * - `rgb()` / `rgba()`: `rgb(27 27 27)`, `rgba(27, 27, 27, 0.8)`
 * - `hsl()` / `hsla()`: `hsl(210 40% 50%)`, `hsla(210, 40%, 50%, 0.8)`
 *
 * Named CSS colors (`red`, `transparent`, etc.) and whitespace/case variations
 * are explicitly out of scope for v1 unless we decide otherwise later.
 *
 * Throws (or returns a discriminated error result — TBD during implementation)
 * when `input` isn't a recognizable color.
 */
export function parseColor(input: string): ParsedColor {
  throw new Error(`parseColor: not implemented (received "${input}")`)
}
