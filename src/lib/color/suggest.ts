import type { RGBA } from './types'

/**
 * Given a failing foreground/background pair, suggest the nearest foreground
 * color that reaches `targetRatio` against the same background.
 *
 * Approach: convert `foreground` to HSL, keep hue and saturation fixed, and
 * binary-search lightness (toward black or toward white, whichever is
 * reachable and closer) until `contrastRatio` against `background` crosses
 * `targetRatio`. This keeps the suggested color recognizably "the same
 * brand color", just lighter or darker.
 *
 * Returns the adjusted color; does not mutate `foreground`.
 */
export function nearestPassingColor(
  _foreground: RGBA,
  _background: RGBA,
  _targetRatio: number,
): RGBA {
  throw new Error('nearestPassingColor: not implemented')
}
