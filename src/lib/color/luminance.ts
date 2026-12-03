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

function LinearizeChannel(channel8bit: number): number {
  const srgb = channel8bit / 255;
  if (srgb <= 0.04045) {
    return srgb / 12.92;
  } else{
    return Math.pow((srgb + 0.055) / 1.055, 2.4);
  }

}

export function relativeLuminance({r, g, b}: RGBA): number {
  const R = LinearizeChannel(r);
  const G = LinearizeChannel(g);
  const B = LinearizeChannel(b);
  return R * 0.2126 + G * 0.7152 + B * 0.0722
}
