export const RESULT_TAB_IDS = ['unlisted', 'uncited', 'near-miss', 'formatting', 'unrecognized'] as const

export type ResultTabId = (typeof RESULT_TAB_IDS)[number]

export const RESULT_TABS: Record<ResultTabId, { label: string; heading: string; empty: string }> = {
  unlisted: { label: 'Unlisted', heading: 'Unlisted Citations', empty: 'No unlisted citations.' },
  uncited: { label: 'Uncited', heading: 'Uncited References', empty: 'No uncited references.' },
  'near-miss': { label: 'Near-miss', heading: 'Near-misses', empty: 'No near-misses.' },
  formatting: { label: 'Formatting', heading: 'Formatting', empty: 'No formatting problems.' },
  unrecognized: { label: 'Unrecognized', heading: 'Unrecognized', empty: 'Everything could be read.' }
}
