import { splitPaper } from './document/splitPaper'
import { findReferenceOrder } from './formatting/findReferenceOrder'
import { groupFindings } from './formatting/groupFindings'
import { matchCitations } from './matching/matchCitations'
import { CITATION_STYLES } from './styles/citationStyles'
import type { CitationStyleId, PaperReport, Reference, UnreadableReference } from './types'

export function analyzePaper(paragraphs: string[], styleId: CitationStyleId): PaperReport {
  const style = CITATION_STYLES[styleId]
  const { body, references: referenceTexts } = splitPaper(paragraphs)
  const { citations, unreadable, formatting } = style.findCitations(body)

  const references: Reference[] = []
  const unreadableReferences: UnreadableReference[] = []
  referenceTexts.forEach((text, position) => {
    const index = position + 1
    const reference = style.parseReference(text, index)
    if (reference) references.push(reference)
    else unreadableReferences.push({ index, text })
  })

  const result = matchCitations(citations, references)
  return {
    ...result,
    citationCount: citations.length,
    referenceCount: referenceTexts.length,
    formatting: groupFindings([...formatting, ...findReferenceOrder(references)]),
    unreadableCitations: unreadable,
    unreadableReferences
  }
}
