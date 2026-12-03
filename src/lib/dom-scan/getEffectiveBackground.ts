import type { RGBA } from '../color/types'
import type { StyleReader } from './types'

/**
 * Walk up from `element` toward the document root, reading each
 * ancestor's `background-color` via `getStyle`. Most elements have a
 * transparent background, so this keeps climbing until it finds an
 * opaque one — compositing any semi-transparent backgrounds it passes
 * along the way with `blendOverBackground` (from `lib/color/blend`).
 *
 * Falls back to white if the whole chain to the document root is
 * transparent (the real browser default).
 */
export function getEffectiveBackground(_element: Element, _getStyle: StyleReader): RGBA {
  throw new Error('getEffectiveBackground: not implemented')
}
