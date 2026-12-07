import type { FormattingFinding, FormattingIssue } from '../types'

export function groupFindings(findings: FormattingFinding[]): FormattingIssue[] {
  const groups = new Map<string, FormattingIssue>()
  for (const finding of findings) {
    const key = `${finding.rule}|${finding.written}`
    const existing = groups.get(key)
    if (existing) existing.occurrences += 1
    else groups.set(key, { ...finding, occurrences: 1 })
  }
  return [...groups.values()]
}
