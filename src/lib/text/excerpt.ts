import type { CitationContext } from '../types'

const BEFORE_LENGTH = 140
const AFTER_LENGTH = 80

export function excerpt(paragraph: string, start: number, length: number): CitationContext {
  const end = start + length
  let from = Math.max(0, start - BEFORE_LENGTH)
  let to = Math.min(paragraph.length, end + AFTER_LENGTH)
  if (from > 0) from = paragraph.indexOf(' ', from) + 1 || from
  if (to < paragraph.length) to = paragraph.lastIndexOf(' ', to) > end ? paragraph.lastIndexOf(' ', to) : to

  return {
    before: (from > 0 ? '…' : '') + paragraph.slice(from, start),
    match: paragraph.slice(start, end),
    after: paragraph.slice(end, to) + (to < paragraph.length ? '…' : '')
  }
}
