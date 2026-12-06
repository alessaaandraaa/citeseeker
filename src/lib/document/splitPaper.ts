import { PaperCheckError } from '../errors'
import type { BodyParagraph } from '../types'
import { APPENDIX_HEADING_PATTERN, CHAPTER_HEADING_PATTERN, REFERENCE_HEADING_PATTERN } from './constants'

export interface SplitPaper {
  body: BodyParagraph[]
  references: string[]
}

function isReferenceHeading(paragraph: string): boolean {
  return REFERENCE_HEADING_PATTERN.test(paragraph.replace(/[:.]$/, '').trim())
}

function locateBody(paragraphs: string[]): BodyParagraph[] {
  const body: BodyParagraph[] = []
  let chapter = ''
  let count = 0
  for (const text of paragraphs) {
    const heading = CHAPTER_HEADING_PATTERN.exec(text)
    if (heading?.[1]) {
      chapter = `Chapter ${heading[1].toUpperCase()}`
      count = 0
      continue
    }
    count += 1
    body.push({ text, location: chapter ? `${chapter}, paragraph ${count}` : `Paragraph ${count}` })
  }
  return body
}

export function splitPaper(paragraphs: string[]): SplitPaper {
  const headingIndex = paragraphs.findLastIndex(isReferenceHeading)
  if (headingIndex === -1) throw new PaperCheckError('NO_REFERENCE_LIST')

  const afterHeading = paragraphs.slice(headingIndex + 1)
  const appendixIndex = afterHeading.findIndex((paragraph) => APPENDIX_HEADING_PATTERN.test(paragraph))
  const references = (appendixIndex === -1 ? afterHeading : afterHeading.slice(0, appendixIndex)).filter(
    (paragraph) => !/^\d+$/.test(paragraph)
  )
  if (references.length === 0) throw new PaperCheckError('EMPTY_REFERENCE_LIST')

  return { body: locateBody(paragraphs.slice(0, headingIndex)), references }
}
