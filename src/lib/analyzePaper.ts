import { splitPaper } from './document/splitPaper'
import { findReferenceOrder } from './formatting/findReferenceOrder'
import { groupFindings } from './formatting/groupFindings'
import { matchCitations } from './matching/matchCitations'
import { CITATION_STYLES } from './styles/citationStyles'
import type { CitationStyleId, FormattingFinding, PaperReport, Reference, UnreadableReference } from './types'

export function analyzePaper(paragraphs: string[], styleId: CitationStyleId): PaperReport {
  const style = CITATION_STYLES[styleId]
  const { body, referenceSections } = splitPaper(paragraphs)
  const { citations, unreadable, formatting } = style.findCitations(body)

  const references: Reference[] = []
  const unreadableReferences: UnreadableReference[] = []
  const referenceOrder: FormattingFinding[] = []
  let index = 0
  for (const section of referenceSections) {
    const parsed: Reference[] = []
    for (const text of section) {
      index += 1
      const reference = style.parseReference(text, index)
      if (reference) parsed.push(reference)
      else unreadableReferences.push({ index, text })
    }
    references.push(...parsed)
    referenceOrder.push(...findReferenceOrder(parsed))
  }

  const result = matchCitations(citations, references)
  return {
    ...result,
    citationCount: citations.length,
    referenceCount: index,
    formatting: groupFindings([...formatting, ...referenceOrder]),
    unreadableCitations: unreadable,
    unreadableReferences
  }
}
