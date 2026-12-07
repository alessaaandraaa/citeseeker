import type { FormattingFinding, Reference } from '../types'

function shortEntry(reference: Reference): string {
  const yearAt = reference.text.indexOf('(')
  const authorPart = yearAt > 0 ? reference.text.slice(0, yearAt).trim() : reference.author
  return `${authorPart} (${reference.year})`
}

export function findReferenceOrder(references: Reference[]): FormattingFinding[] {
  const findings: FormattingFinding[] = []
  let previous: Reference | undefined
  for (const reference of references) {
    if (!previous || reference.key.localeCompare(previous.key) >= 0) {
      previous = reference
      continue
    }
    const target = references.find((other) => other.key.localeCompare(reference.key) > 0)
    if (!target) continue
    findings.push({
      rule: 'reference-order',
      written: reference.text,
      writtenPart: '',
      fix: `Before ${shortEntry(target)}`,
      fixPart: '',
      location: `Reference ${reference.index}`
    })
  }
  return findings
}
