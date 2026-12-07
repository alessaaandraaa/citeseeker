import { editDistance } from '../text/editDistance'
import type { Citation, NearMissIssue, NearMissReason, Reference, UnlistedIssue } from '../types'

export interface MatchResult {
  matchedCount: number
  unlisted: UnlistedIssue[]
  uncited: Reference[]
  nearMisses: NearMissIssue[]
}

interface NearMatch {
  reference: Reference
  reason: NearMissReason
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

function maxTypos(name: string): number {
  if (name.length >= 6) return 2
  return name.length >= 4 ? 1 : 0
}

function findNearMatch(
  citation: Citation,
  byName: Map<string, Reference[]>,
  byYear: Map<string, Reference[]>
): NearMatch | null {
  for (const key of citation.keys) {
    const sameName = byName.get(key)?.[0]
    if (sameName) return { reference: sameName, reason: 'year' }
  }
  for (const reference of byYear.get(citation.year) ?? []) {
    const limit = maxTypos(reference.key)
    if (limit === 0) continue
    for (const key of citation.keys) {
      if (editDistance(key, reference.key) <= limit) return { reference, reason: 'name' }
    }
  }
  return null
}

export function matchCitations(citations: Citation[], references: Reference[]): MatchResult {
  const byKeyAndYear = groupBy(references, (reference) => `${reference.key}|${reference.year}`)
  const byName = groupBy(references, (reference) => reference.key)
  const byYear = groupBy(references, (reference) => reference.year)

  const paired = new Set<number>()
  const unlisted = new Map<string, UnlistedIssue>()
  const nearMisses = new Map<string, NearMissIssue>()
  let matchedCount = 0

  for (const citation of citations) {
    const exactKey = citation.keys.find((key) => byKeyAndYear.has(`${key}|${citation.year}`))
    if (exactKey !== undefined) {
      matchedCount += 1
      for (const reference of byKeyAndYear.get(`${exactKey}|${citation.year}`) ?? []) paired.add(reference.index)
      continue
    }

    const near = findNearMatch(citation, byName, byYear)
    const groupKey = `${citation.keys[0] ?? citation.author}|${citation.year}`
    if (near) {
      paired.add(near.reference.index)
      const key = `${groupKey}|${near.reference.index}`
      const existing = nearMisses.get(key)
      if (existing) existing.occurrences += 1
      else nearMisses.set(key, { citation, ...near, occurrences: 1 })
      continue
    }

    const existing = unlisted.get(groupKey)
    if (existing) existing.occurrences += 1
    else unlisted.set(groupKey, { citation, occurrences: 1 })
  }

  return {
    matchedCount,
    unlisted: [...unlisted.values()],
    uncited: references.filter((reference) => !paired.has(reference.index)),
    nearMisses: [...nearMisses.values()]
  }
}
