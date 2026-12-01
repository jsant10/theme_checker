import type { RoleOverrides, TokenRole } from './types'

/**
 * Classify a resolved token's name into a role using `ROLE_PREFIXES`,
 * unless `overrides` names it explicitly (overrides always win).
 *
 * Tokens that match no known prefix and have no override return
 * `'unknown'` and are excluded from pair generation — we deliberately
 * don't guess, since a wrong guess produces a confusing/noisy matrix.
 */
export function classifyRole(_tokenName: string, _overrides?: RoleOverrides): TokenRole {
  throw new Error('classifyRole: not implemented')
}
