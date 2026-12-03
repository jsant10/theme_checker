import type { ContrastSubject, SubjectKind } from '../dom-scan/types'

/** WCAG 2.2 contrast thresholds, by subject kind. */
export const WCAG_THRESHOLDS: Record<SubjectKind, number> = {
  text: 4.5,
  'large-text': 3,
  'ui-component': 3,
}

export interface SubjectResult {
  subject: ContrastSubject
  ratio: number
  threshold: number
  passes: boolean
}
