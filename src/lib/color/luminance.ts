import type { RGBA } from './types'

/**
 * Compute the WCAG relative luminance of an opaque sRGB color.
 *
 * https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
 *
 * Steps: normalize each channel to 0-1, linearize with the sRGB gamma
 * curve, then weight as `0.2126*R + 0.7152*G + 0.0722*B`.
 *
 * `rgba.a` is ignored — callers must pass an already-flattened/opaque
 * color (see `blendOverBackground`) when the source token had alpha.
 */


export function relativeLuminance(color: RGBA): number {
  const linearize = (channel: number): number => {
    const sRGG = channel / 255;
    return sRGB <= 0.04045
  }
}
