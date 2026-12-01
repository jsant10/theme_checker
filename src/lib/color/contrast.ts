import type { RGBA } from './types'

/**
 * Compute the WCAG contrast ratio between two opaque colors.
 *
 * https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
 *
 * `ratio = (L1 + 0.05) / (L2 + 0.05)` where L1 is the lighter relative
 * luminance and L2 the darker, via `relativeLuminance`. Result ranges
 * from 1 (no contrast) to 21 (black vs. white).
 *
 * Both colors must already be opaque — flatten with `blendOverBackground`
 * first if either came from a token with alpha < 1.
 */
export function contrastRatio(_a: RGBA, _b: RGBA): number {
  throw new Error('contrastRatio: not implemented')
}
