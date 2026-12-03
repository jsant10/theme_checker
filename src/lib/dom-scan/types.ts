import type { RGBA } from '../color/types'

/**
 * What kind of WCAG check a scanned subject needs — determines which
 * threshold applies (see `WCAG_THRESHOLDS` in `lib/matrix/types.ts`).
 */
export type SubjectKind = 'text' | 'large-text' | 'ui-component'

/**
 * One scanned thing worth checking: some element's foreground color
 * against its *effective* background (already walked up the ancestor
 * chain and composited, see `getEffectiveBackground`).
 *
 * Unlike the old token-based `Pair`, there's no separate "which
 * foregrounds go with which backgrounds" step here — the DOM already
 * answers that by nesting. `scanPage` produces these directly.
 */
export interface ContrastSubject {
  /** Human-readable locator for reporting, e.g. a CSS selector or tag#id.class chain. */
  description: string
  foreground: RGBA
  background: RGBA
  kind: SubjectKind
}

/**
 * Reads computed style for an element. Matches the shape of
 * `window.getComputedStyle`, but kept as an injectable parameter (rather
 * than called directly) so `scanPage`/`getEffectiveBackground` can be
 * unit-tested with fake styles instead of a real browser/layout engine.
 */
export type StyleReader = (element: Element) => CSSStyleDeclaration
