import type { ContrastSubject, StyleReader } from './types'

/**
 * Walk the DOM under `root` and collect a `ContrastSubject` for:
 * - every element that renders visible text directly (has a non-whitespace
 *   text node child), paired with its own color and `getEffectiveBackground`
 * - every element with a visible border/outline, paired with its border
 *   color and `getEffectiveBackground` (kind: 'ui-component')
 *
 * Skips elements that are hidden (`display: none`, `visibility: hidden`,
 * `opacity: 0`) — they're not actually visible to anyone, sighted or not.
 *
 * `getStyle` defaults to `window.getComputedStyle` in the browser, but
 * stays an injectable parameter so this is unit-testable against a jsdom
 * fixture with fake styles.
 */
export function scanPage(
  _root: Element,
  _getStyle: StyleReader = (el) => window.getComputedStyle(el),
): ContrastSubject[] {
  throw new Error('scanPage: not implemented')
}
