import type { RawToken } from './types'

/**
 * Parse a JSON design-token document into raw tokens.
 *
 * Needs to support at least two common shapes:
 * 1. Flat: `{ "color-text": "#1b1b1b", "btn-bg": "{brand-gold}" }`
 * 2. Nested (Style Dictionary / W3C design-tokens-ish):
 *    `{ "color": { "text": { "value": "#1b1b1b" } } }`,
 *    flattened to a dot- or dash-joined name (`color-text` or `color.text` —
 *    pick one convention and document it during implementation).
 *
 * Alias references (`{brand-gold}` or similar) are kept verbatim in
 * `RawToken.value` — resolution happens in `resolveAliases`.
 */
export function parseJsonTokens(_source: string): RawToken[] {
  throw new Error('parseJsonTokens: not implemented')
}
