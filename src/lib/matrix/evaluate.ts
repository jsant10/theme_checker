import type { Pair, PairResult } from './types'

/**
 * Score each pair's contrast ratio (via `contrastRatio`) against its
 * WCAG threshold (via `WCAG_THRESHOLDS[pair.kind]`) and flag pass/fail.
 */
export function evaluatePairs(_pairs: Pair[]): PairResult[] {
  throw new Error('evaluatePairs: not implemented')
}
