import type { RawToken } from './types'

/**
 * Parse a block of CSS custom properties (a `:root { ... }` rule, or just
 * the bare declarations) into raw tokens.
 *
 * Input example:
 * ```css
 * :root {
 *   --color-text: #1b1b1b;
 *   --btn-bg: var(--brand-gold);
 *   --brand-gold: #ffc72c;
 * }
 * ```
 *
 * Each `--name: value;` becomes a `RawToken` with `name` stripped of the
 * leading `--`. Values that are `var(--other-name)` references are kept
 * as-is here (verbatim) — alias following happens in `resolveAliases`.
 */
export function parseCssCustomProperties(_source: string): RawToken[] {
  throw new Error('parseCssCustomProperties: not implemented')
}
