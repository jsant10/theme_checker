/**
 * WCAG's definition of "large text", which gets the more lenient 3:1
 * threshold instead of 4.5:1: at least 24px (18pt) at any weight, or at
 * least ~18.66px (14pt) when bold (font-weight >= 700).
 *
 * https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
 */
export function isLargeText(_fontSizePx: number, _fontWeight: number): boolean {
  throw new Error('isLargeText: not implemented')
}
