import { describe, it } from 'vitest'

describe('resolveTokens', () => {
  it.todo('resolves a single-level alias (--btn-bg: var(--brand-gold))')
  it.todo('resolves a multi-level alias chain')
  it.todo('records the full chain in resolvedFrom')
  it.todo('detects circular aliases and reports an error instead of hanging')
  it.todo('flattens semi-transparent colors by blending over their background')
  it.todo('leaves literal (non-alias) colors with resolvedFrom of length 1')
})
