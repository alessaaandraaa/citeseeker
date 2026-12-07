import { normalizeName } from '../../text/normalizeName'
import type { FormattingFinding } from '../../types'
import { splitAuthors } from './authorKeys'
import { APA_PATTERNS } from './constants'

export type Finding = Omit<FormattingFinding, 'location'>

export interface WrittenCitation {
  written: string
  authors: string
  years: string
  narrative: boolean
}

export interface CitationPart {
  text: string
  author: string
}

const CORRECT_ET_AL = 'et al.'

function isPersonList(segments: string[]): boolean {
  return segments.length > 1 && segments.every((segment) => !/\s/.test(segment))
}

function checkEtAl({ written }: WrittenCitation): Finding | null {
  const found = APA_PATTERNS.etAl.exec(written)?.[0]
  if (!found || found === CORRECT_ET_AL) return null
  return {
    rule: 'et-al',
    written,
    writtenPart: found,
    fix: written.replace(found, CORRECT_ET_AL),
    fixPart: CORRECT_ET_AL
  }
}

function checkJoiner({ written, authors, narrative }: WrittenCitation): Finding | null {
  const wrong = narrative ? ' & ' : ' and '
  const right = narrative ? ' and ' : ' & '
  if (!authors.includes(wrong) || !isPersonList(splitAuthors(authors))) return null
  return {
    rule: narrative ? 'narrative-and' : 'ampersand',
    written,
    writtenPart: wrong,
    fix: written.replace(wrong, right),
    fixPart: right
  }
}

function checkAuthorCount({ written, authors, years, narrative }: WrittenCitation): Finding | null {
  const segments = splitAuthors(authors)
  if (segments.length < 3 || APA_PATTERNS.etAl.test(authors) || !isPersonList(segments)) return null
  const shortened = `${segments[0]} ${CORRECT_ET_AL}`
  return {
    rule: 'use-et-al',
    written,
    writtenPart: '',
    fix: narrative ? `${shortened} (${years})` : `(${shortened}, ${years})`,
    fixPart: CORRECT_ET_AL
  }
}

export function checkCitation(citation: WrittenCitation): Finding[] {
  const findings: Finding[] = []
  for (const check of [checkEtAl, checkJoiner, checkAuthorCount]) {
    const finding = check(citation)
    if (finding) findings.push(finding)
  }
  return findings
}

export function checkMissingComma(part: string, authors: string, year: string): Finding {
  return {
    rule: 'missing-comma',
    written: `(${part})`,
    writtenPart: '',
    fix: `(${authors}, ${year})`,
    fixPart: ','
  }
}

export function checkCitationOrder(parts: CitationPart[]): Finding | null {
  const sorted = [...parts].sort((a, b) => normalizeName(a.author).localeCompare(normalizeName(b.author)))
  if (sorted.every((part, index) => part === parts[index])) return null
  return {
    rule: 'citation-order',
    written: `(${parts.map((part) => part.text).join('; ')})`,
    writtenPart: '',
    fix: `(${sorted.map((part) => part.text).join('; ')})`,
    fixPart: ''
  }
}
