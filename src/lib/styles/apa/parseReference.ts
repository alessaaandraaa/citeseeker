import { normalizeName } from '../../text/normalizeName'
import { normalizeYear } from '../../text/normalizeYear'
import type { Reference } from '../../types'
import { APA_PATTERNS } from './constants'

function firstAuthor(authorPart: string): string {
  const person = APA_PATTERNS.personAuthor.exec(authorPart)
  if (person?.[1]) return person[1].trim()
  const organization = authorPart.replace(APA_PATTERNS.alias, '').replace(/[.,\s]+$/, '')
  return (organization.split(',')[0] ?? organization).trim()
}

export function parseReference(text: string, index: number): Reference | null {
  const yearMatch = APA_PATTERNS.referenceYear.exec(text)
  if (!yearMatch?.[1]) return null
  const author = firstAuthor(text.slice(0, yearMatch.index).trim())
  const key = normalizeName(author)
  if (!key) return null
  return { index, text, author, key, year: normalizeYear(yearMatch[1]) }
}
