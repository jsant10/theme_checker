import type { RGBA } from '../color/types'

export type TokenSource = 'css' | 'json'

/**
 * A token as it appears in the input, before alias resolution.
 * `value` may itself be another token reference (e.g. `var(--brand-gold)`
 * in CSS, or a `{brand.gold}`-style reference in JSON token formats).
 */
export interface RawToken {
  /** Token name without decoration, e.g. `color-text` (not `--color-text`). */
  name: string
  /** The raw, unresolved value as written. */
  value: string
  source: TokenSource
}

/**
 * A token after alias chains have been followed to a concrete color.
 */
export interface ResolvedToken {
  name: string
  color: RGBA
  /**
   * The chain of token names walked to resolve this value, starting with
   * `name` itself, e.g. `['btn-bg', 'brand-gold']`. Length 1 means the
   * token was a literal color with no aliasing. Useful for debugging and
   * for surfacing "resolved via ..." in the UI.
   */
  resolvedFrom: string[]
}
