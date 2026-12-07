import type { CitationStyle, CitationStyleId } from '../types'
import { APA_STYLE } from './apa'

export const CITATION_STYLES: Record<CitationStyleId, CitationStyle> = {
  apa: APA_STYLE
}
