import type { ResolvedToken } from '../tokens/types'

/** What WCAG success-criterion bucket a pair falls into. */
export type PairKind = 'text' | 'large-text' | 'ui-component'

/** WCAG 2.2 contrast thresholds, by pair kind. */
export const WCAG_THRESHOLDS: Record<PairKind, number> = {
  text: 4.5,
  'large-text': 3,
  'ui-component': 3,
}

/** A single text/background or border/background pair worth testing. */
export interface Pair {
  /** The text or border-ish token. */
  foreground: ResolvedToken
  /** The background token it's meant to sit on. */
  background: ResolvedToken
  kind: PairKind
}

export interface PairResult {
  pair: Pair
  ratio: number
  threshold: number
  passes: boolean
}
