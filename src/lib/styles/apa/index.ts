import type { CitationStyle } from '../../types'
import { findCitations } from './findCitations'
import { parseReference } from './parseReference'

export const APA_STYLE: CitationStyle = {
  id: 'apa',
  label: 'APA 7th Edition',
  findCitations,
  parseReference
}
