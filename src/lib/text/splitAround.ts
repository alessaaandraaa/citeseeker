export interface SplitText {
  before: string
  match: string
  after: string
}

export function splitAround(text: string, part: string): SplitText {
  const start = part ? text.indexOf(part) : -1
  if (start === -1) return { before: text, match: '', after: '' }
  return { before: text.slice(0, start), match: part, after: text.slice(start + part.length) }
}
