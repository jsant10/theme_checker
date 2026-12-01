import type { PairResult } from '@/lib/matrix/types'

export interface SuggestionPanelProps {
  /** The failing pair the user clicked, or null if nothing is selected. */
  selected: PairResult | null
}

/**
 * Shell for the side panel shown when a failing pair is clicked: will
 * display the nearest passing color (via `nearestPassingColor`) alongside
 * the original, with a copy-to-clipboard affordance.
 */
export function SuggestionPanel({ selected }: SuggestionPanelProps) {
  if (!selected) {
    return (
      <aside aria-label="Suggestion panel">
        <p>Select a failing pair to see a suggested fix.</p>
      </aside>
    )
  }

  return (
    <aside aria-label="Suggestion panel">
      <h2>Suggested fix</h2>
      <p>Coming soon: a hue-preserving, lightness-adjusted suggestion will render here.</p>
    </aside>
  )
}
