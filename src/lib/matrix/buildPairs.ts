import type { ResolvedToken } from '../tokens/types'
import type { TokenRole } from '../roles/types'
import type { Pair } from './types'

/**
 * Build the set of pairs worth testing, instead of the full N×N cross
 * product (which is mostly noise — see README). Rules of thumb for v1:
 *
 * - every `text` token × every `background` token → kind `'text'`
 *   (large-text variants are a UI/override concern, not auto-detected here
 *   yet — TBD whether a naming convention like `-lg` drives this)
 * - every `border` token × every `background` token → kind `'ui-component'`
 *
 * Takes the already-classified tokens (role lookup) rather than
 * re-deriving roles itself, so the UI's manual overrides are respected.
 */
export function buildRelevantPairs(
  _tokens: ResolvedToken[],
  _roleOf: (tokenName: string) => TokenRole,
): Pair[] {
  throw new Error('buildRelevantPairs: not implemented')
}
