import { excerpt } from '../../text/excerpt'
import { normalizeName } from '../../text/normalizeName'
import { normalizeYear } from '../../text/normalizeYear'
import type { BodyParagraph, Citation, FoundCitations, UnreadableCitation } from '../../types'
import { authorKeys, splitAuthors } from './authorKeys'
import {
  type CitationPart,
  checkCitation,
  checkCitationOrder,
  checkMissingComma,
  type Finding
} from './checkFormatting'
import { APA_PATTERNS } from './constants'
import { narrativeAuthor } from './narrativeAuthor'

interface Position {
  paragraph: BodyParagraph
  start: number
  length: number
}

interface CitationParts {
  text: string
  authors: string
  year: string
  narrative: boolean
}

function cleanPart(part: string): string {
  let cleaned = part.trim().replace(APA_PATTERNS.asCitedIn, '')
  while (APA_PATTERNS.prefix.test(cleaned)) cleaned = cleaned.replace(APA_PATTERNS.prefix, '')
  return cleaned
}

function buildCitation(parts: CitationParts, at: Position, aliases: Map<string, string>): Citation {
  const segments = splitAuthors(parts.authors)
  const first = segments[0] ?? parts.authors
  const keys = authorKeys(parts.narrative ? segments : [first])
  const alias = aliases.get(normalizeName(first))
  if (alias) keys.push(...authorKeys([alias]))
  return {
    text: parts.text,
    author: first,
    year: normalizeYear(parts.year),
    keys,
    context: excerpt(at.paragraph.text, at.start, at.length),
    location: at.paragraph.location
  }
}

function buildUnreadable(part: string, at: Position): UnreadableCitation {
  return {
    text: `(${part})`,
    context: excerpt(at.paragraph.text, at.start, at.length),
    location: at.paragraph.location
  }
}

function addFindings(findings: (Finding | null)[], at: Position, found: FoundCitations) {
  for (const finding of findings) {
    if (finding) found.formatting.push({ ...finding, location: at.paragraph.location })
  }
}

function readNarrative(inner: string, year: string, at: Position, aliases: Map<string, string>, found: FoundCitations) {
  const textBefore = at.paragraph.text.slice(0, at.start)
  const alias = APA_PATTERNS.trailingAlias.exec(textBefore)
  const authors = narrativeAuthor(alias ? textBefore.slice(0, alias.index) : textBefore)
  if (!authors) return
  if (alias?.[1]) aliases.set(normalizeName(alias[1]), authors)
  const written = `${authors} (${inner})`
  found.citations.push(buildCitation({ text: written, authors, year, narrative: true }, at, aliases))
  addFindings(checkCitation({ written, authors, years: inner, narrative: true }), at, found)
}

function readParenthetical(inner: string, at: Position, aliases: Map<string, string>, found: FoundCitations) {
  const parts: CitationPart[] = []
  let orderable = true
  for (const rawPart of inner.split(';')) {
    const part = cleanPart(rawPart)
    if (part !== rawPart.trim()) orderable = false
    const parsed = APA_PATTERNS.parentheticalPart.exec(part)
    const missingComma = parsed ? null : APA_PATTERNS.missingComma.exec(part)
    if (parsed?.[1] && parsed[2]) {
      const alias = APA_PATTERNS.alias.exec(parsed[1])
      const authors = parsed[1].replace(APA_PATTERNS.alias, '').trim()
      if (alias?.[1]) aliases.set(normalizeName(alias[1]), authors)
      for (const year of parsed[2].match(APA_PATTERNS.yearList) ?? []) {
        const text = `(${authors}, ${normalizeYear(year)})`
        found.citations.push(buildCitation({ text, authors, year, narrative: false }, at, aliases))
      }
      const years = part.slice(parsed[1].length).replace(/^\s*,\s*/, '')
      addFindings(checkCitation({ written: `(${part})`, authors, years, narrative: false }), at, found)
      parts.push({ text: part, author: splitAuthors(authors)[0] ?? authors })
    } else if (missingComma?.[1] && missingComma[2]) {
      const authors = missingComma[1]
      const year = missingComma[2]
      found.citations.push(
        buildCitation({ text: `(${authors}, ${year})`, authors, year, narrative: false }, at, aliases)
      )
      addFindings([checkMissingComma(part, authors, year)], at, found)
      parts.push({ text: `${authors}, ${year}`, author: splitAuthors(authors)[0] ?? authors })
    } else if (/^\p{Lu}/u.test(part) && APA_PATTERNS.yearAnywhere.test(part)) {
      found.unreadable.push(buildUnreadable(part, at))
      orderable = false
    }
  }
  if (orderable && parts.length > 1) addFindings([checkCitationOrder(parts)], at, found)
}

export function findCitations(paragraphs: BodyParagraph[]): FoundCitations {
  const found: FoundCitations = { citations: [], unreadable: [], formatting: [] }
  const aliases = new Map<string, string>()
  for (const paragraph of paragraphs) {
    for (const match of paragraph.text.matchAll(APA_PATTERNS.parentheses)) {
      const inner = match[1]?.trim()
      if (!inner) continue
      const at = { paragraph, start: match.index, length: match[0].length }
      const narrativeYear = APA_PATTERNS.narrativeInner.exec(inner)?.[1]
      if (narrativeYear) readNarrative(inner, narrativeYear, at, aliases, found)
      else readParenthetical(inner, at, aliases, found)
    }
  }
  return found
}
