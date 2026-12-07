import { normalizeName } from '../../text/normalizeName'
import { APA_PATTERNS } from './constants'

export function splitAuthors(authors: string): string[] {
  return authors
    .split(APA_PATTERNS.authorSeparator)
    .map((segment) => segment.trim())
    .filter(Boolean)
}

export function authorKeys(segments: string[]): string[] {
  const keys = new Set<string>()
  for (const segment of segments) {
    const words = normalizeName(segment).split(' ').filter(Boolean)
    for (let index = 0; index < words.length; index += 1) keys.add(words.slice(index).join(' '))
  }
  return [...keys]
}
