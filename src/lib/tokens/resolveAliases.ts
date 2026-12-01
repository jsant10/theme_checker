import type { RawToken, ResolvedToken } from './types'

/**
 * Follow alias chains (`var(--brand-gold)`, `{brand-gold}`, etc.) from each
 * raw token to a concrete color, then parse that color (via `parseColor`)
 * and flatten any transparency (via `blendOverBackground`, once a
 * background is known/assumed — exact rules TBD during implementation:
 * likely "blend against the nearest `background`-role token, default to
 * white if none is declared yet").
 *
 * Must detect and report (not silently loop forever on) circular aliases,
 * e.g. `--a: var(--b); --b: var(--a);`.
 */
export function resolveTokens(_rawTokens: RawToken[]): ResolvedToken[] {
  throw new Error('resolveTokens: not implemented')
}
