import type { Citation, Reference, UnlistedIssue } from '../types'

export interface MatchResult {
  matchedCount: number
  unlisted: UnlistedIssue[]
  uncited: Reference[]
}

function groupBy<T>(items: T[], keyOf: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const key = keyOf(item)
    const group = groups.get(key)
    if (group) group.push(item)
    else groups.set(key, [item])
  }
  return groups
}

export function matchCitations(citations: Citation[], references: Reference[]): MatchResult {
  const byKeyAndYear = groupBy(references, (reference) => `${reference.key}|${reference.year}`)

  const paired = new Set<number>()
  const unlisted = new Map<string, UnlistedIssue>()
  let matchedCount = 0

  for (const citation of citations) {
    const exactKey = citation.keys.find((key) => byKeyAndYear.has(`${key}|${citation.year}`))
    if (exactKey !== undefined) {
      matchedCount += 1
      for (const reference of byKeyAndYear.get(`${exactKey}|${citation.year}`) ?? []) paired.add(reference.index)
      continue
    }

    const groupKey = `${citation.keys[0] ?? citation.author}|${citation.year}`
    const existing = unlisted.get(groupKey)
    if (existing) existing.occurrences += 1
    else unlisted.set(groupKey, { citation, occurrences: 1 })
  }

  return {
    matchedCount,
    unlisted: [...unlisted.values()],
    uncited: references.filter((reference) => !paired.has(reference.index))
  }
}
