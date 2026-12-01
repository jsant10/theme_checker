/**
 * The role a token plays when deciding which pairs are worth testing.
 * `unknown` tokens (don't match a naming convention and have no override)
 * are excluded from pair generation rather than guessed at.
 */
export type TokenRole = 'text' | 'background' | 'border' | 'unknown'

/** User-supplied overrides, keyed by resolved token name, that win over naming-convention guesses. */
export type RoleOverrides = Record<string, TokenRole>

/**
 * Naming-convention prefixes checked (in order) to guess a token's role.
 * Documented here so the UI can show "why did you classify this token
 * this way" without re-deriving the logic.
 */
export const ROLE_PREFIXES: Record<Exclude<TokenRole, 'unknown'>, string[]> = {
  text: ['text-', 'color-text', 'fg-'],
  background: ['bg-', 'background-'],
  border: ['border-', 'focus-ring', 'ring-'],
}
