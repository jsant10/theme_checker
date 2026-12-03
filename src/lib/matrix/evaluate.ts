import type { ContrastSubject } from '../dom-scan/types'
import type { SubjectResult } from './types'

/**
 * Score each scanned subject's contrast ratio (via `contrastRatio` from
 * `lib/color/contrast`) against its WCAG threshold (via
 * `WCAG_THRESHOLDS[subject.kind]`) and flag pass/fail.
 */
export function evaluateSubjects(_subjects: ContrastSubject[]): SubjectResult[] {
  throw new Error('evaluateSubjects: not implemented')
}
