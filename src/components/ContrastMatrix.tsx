import type { PairResult } from '@/lib/matrix/types'

export interface ContrastMatrixProps {
  results: PairResult[]
}

/**
 * Shell for the contrast results grid: one row per pair, with ratio,
 * pass/fail, and a click-through to `SuggestionPanel` for failures.
 *
 * TODO: render an actual grid/table, color failures red, and wire the
 * failures-only filter from `FailuresFilter`.
 */
export function ContrastMatrix({ results }: ContrastMatrixProps) {
  return (
    <section aria-label="Contrast matrix">
      <h2>Contrast matrix</h2>
      <p>Coming soon: {results.length} pair(s) will render here as a grid.</p>
    </section>
  )
}
