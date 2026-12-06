export type CitationStyleId = 'apa'

export interface BodyParagraph {
  text: string
  location: string
}

export interface CitationContext {
  before: string
  match: string
  after: string
}

export interface Citation {
  text: string
  author: string
  year: string
  keys: string[]
  context: CitationContext
  location: string
}

export interface UnreadableCitation {
  text: string
  context: CitationContext
  location: string
}

export interface Reference {
  index: number
  text: string
  author: string
  key: string
  year: string
}

export interface UnreadableReference {
  index: number
  text: string
}

export type FormattingRule =
  | 'et-al'
  | 'ampersand'
  | 'narrative-and'
  | 'missing-comma'
  | 'use-et-al'
  | 'citation-order'
  | 'reference-order'

export interface FormattingFinding {
  rule: FormattingRule
  written: string
  writtenPart: string
  fix: string
  fixPart: string
  location: string
}

export interface FormattingIssue extends FormattingFinding {
  occurrences: number
}

export interface FoundCitations {
  citations: Citation[]
  unreadable: UnreadableCitation[]
  formatting: FormattingFinding[]
}

export interface CitationStyle {
  id: CitationStyleId
  label: string
  findCitations: (paragraphs: BodyParagraph[]) => FoundCitations
  parseReference: (text: string, index: number) => Reference | null
}

export interface UnlistedIssue {
  citation: Citation
  occurrences: number
}

export type NearMissReason = 'year' | 'name'

export interface NearMissIssue {
  citation: Citation
  reference: Reference
  reason: NearMissReason
  occurrences: number
}

export interface PaperReport {
  citationCount: number
  matchedCount: number
  referenceCount: number
  unlisted: UnlistedIssue[]
  uncited: Reference[]
  nearMisses: NearMissIssue[]
  formatting: FormattingIssue[]
  unreadableCitations: UnreadableCitation[]
  unreadableReferences: UnreadableReference[]
}
