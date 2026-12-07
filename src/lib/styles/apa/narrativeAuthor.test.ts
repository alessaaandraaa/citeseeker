import { describe, expect, it } from 'vitest'
import { narrativeAuthor } from './narrativeAuthor'

describe('narrativeAuthor', () => {
  it.each([
    ['As Tan', 'Tan'],
    ['Similarly, Cruz and Reyes', 'Cruz and Reyes'],
    ['findings by Santos et al.', 'Santos et al.'],
    ['As Ahrens-Schwabe et. al.', 'Ahrens-Schwabe et. al.'],
    ['According to the Department of Health', 'Department of Health'],
    ["In this study, de la Cruz's", "de la Cruz's"]
  ])('reads the author from "%s"', (textBefore, expected) => {
    expect(narrativeAuthor(textBefore)).toBe(expected)
  })

  it('returns null when no name comes before the year', () => {
    expect(narrativeAuthor('the data collected in')).toBeNull()
  })
})
