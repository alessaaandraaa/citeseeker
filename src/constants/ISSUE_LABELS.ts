import type { FormattingRule, NearMissReason } from '../lib/types'

export const NEAR_MISS_LABELS: Record<NearMissReason, string> = {
  year: 'Different year',
  name: 'Similar name'
}

export const UNREADABLE_LABELS = {
  citation: 'Could not read this citation',
  reference: 'No author or year found'
} as const

export const FORMATTING_LABELS: Record<FormattingRule, { problem: string; written: string; fix: string }> = {
  'et-al': { problem: 'Write “et al.” with one period', written: 'As written', fix: 'Write as' },
  ampersand: { problem: 'Use “&” inside parentheses', written: 'As written', fix: 'Write as' },
  'narrative-and': { problem: 'Use “and” outside parentheses', written: 'As written', fix: 'Write as' },
  'missing-comma': { problem: 'Missing comma before the year', written: 'As written', fix: 'Write as' },
  'use-et-al': { problem: 'Three or more authors: use “et al.”', written: 'As written', fix: 'Write as' },
  'citation-order': { problem: 'List citations alphabetically', written: 'As written', fix: 'Write as' },
  'reference-order': { problem: 'Not in alphabetical order', written: 'In list', fix: 'Move to' }
}
