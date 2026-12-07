import { describe, expect, it } from 'vitest'
import { checkCitation, checkCitationOrder } from './checkFormatting'

function rules(written: string, authors: string, narrative = false) {
  return checkCitation({ written, authors, years: '2020', narrative }).map((finding) => [finding.rule, finding.fix])
}

describe('checkCitation', () => {
  it.each([
    ['(Santos et al, 2020)', 'Santos et al', '(Santos et al., 2020)'],
    ['(Santos et. al., 2020)', 'Santos et. al.', '(Santos et al., 2020)'],
    ['(Santos etal., 2020)', 'Santos etal.', '(Santos et al., 2020)']
  ])('fixes "et al." in %s', (written, authors, fix) => {
    expect(rules(written, authors)).toEqual([['et-al', fix]])
  })

  it('accepts a correct citation', () => {
    expect(rules('(Santos et al., 2020)', 'Santos et al.')).toEqual([])
    expect(rules('(Reyes & Cruz, 2020)', 'Reyes & Cruz')).toEqual([])
    expect(rules('Reyes and Cruz (2020)', 'Reyes and Cruz', true)).toEqual([])
  })

  it('uses "&" inside parentheses and "and" outside them', () => {
    expect(rules('(Reyes and Cruz, 2020)', 'Reyes and Cruz')).toEqual([['ampersand', '(Reyes & Cruz, 2020)']])
    expect(rules('Reyes & Cruz (2020)', 'Reyes & Cruz', true)).toEqual([['narrative-and', 'Reyes and Cruz (2020)']])
  })

  it('leaves "and" inside an organization name alone', () => {
    expect(rules('(Department of Science and Technology, 2020)', 'Department of Science and Technology')).toEqual([])
  })

  it('shortens three or more authors to "et al."', () => {
    expect(rules('(Reyes, Cruz, & Tan, 2020)', 'Reyes, Cruz, & Tan')).toEqual([['use-et-al', '(Reyes et al., 2020)']])
    expect(rules('Reyes, Cruz, and Tan (2020)', 'Reyes, Cruz, and Tan', true)).toEqual([
      ['use-et-al', 'Reyes et al. (2020)']
    ])
  })
})

describe('checkCitationOrder', () => {
  it('flags citations that are not in alphabetical order', () => {
    const finding = checkCitationOrder([
      { text: 'Tan, 2018', author: 'Tan' },
      { text: 'Cruz, 2020', author: 'Cruz' }
    ])
    expect(finding?.fix).toBe('(Cruz, 2020; Tan, 2018)')
  })

  it('accepts citations already in order', () => {
    const parts = [
      { text: 'Cruz, 2020', author: 'Cruz' },
      { text: 'Cruz, 2021', author: 'Cruz' },
      { text: 'Tan, 2018', author: 'Tan' }
    ]
    expect(checkCitationOrder(parts)).toBeNull()
  })
})
