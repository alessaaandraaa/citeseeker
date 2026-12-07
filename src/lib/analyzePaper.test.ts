import { describe, expect, it } from 'vitest'
import { analyzePaper } from './analyzePaper'
import { PaperCheckError } from './errors'
import { SAMPLE_PAPER as PAPER } from './fixtures/SAMPLE_PAPER'

describe('analyzePaper', () => {
  const report = analyzePaper(PAPER, 'apa')

  it('counts citations and matches', () => {
    expect(report.citationCount).toBe(15)
    expect(report.matchedCount).toBe(11)
    expect(report.referenceCount).toBe(12)
  })

  it('lists citations missing from the reference list', () => {
    expect(report.unlisted.map((issue) => issue.citation.text)).toEqual(['(Reyes & Cruz, 2021)', 'Tan (2018)'])
    expect(report.unlisted[1]?.citation.location).toBe('Chapter 2, paragraph 3')
  })

  it('lists references that are never cited', () => {
    expect(report.uncited.map((reference) => reference.author)).toEqual(['Aquino'])
  })

  it('pairs near-misses instead of reporting them twice', () => {
    expect(report.nearMisses.map((issue) => [issue.citation.text, issue.reference.author, issue.reason])).toEqual([
      ['(Santos, 2019)', 'Santos', 'year'],
      ['(Mendosa et al., 2021)', 'Mendoza', 'name']
    ])
  })

  it('lists formatting problems with a fix for each', () => {
    expect(report.formatting.map((issue) => [issue.rule, issue.written, issue.fix])).toEqual([
      ['citation-order', '(Reyes & Cruz, 2021; Bautista, 2017)', '(Bautista, 2017; Reyes & Cruz, 2021)'],
      ['missing-comma', '(Villanueva 2020)', '(Villanueva, 2020)'],
      ['ampersand', '(Lopez and Ramos, 2022)', '(Lopez & Ramos, 2022)'],
      ['et-al', 'Bautista et. al. (2017)', 'Bautista et al. (2017)'],
      ['use-et-al', '(Mendoza, Lopez, & Ramos, 2021)', '(Mendoza et al., 2021)'],
      ['reference-order', PAPER[23], 'Before Bautista, L. (2017)']
    ])
    expect(report.formatting[1]?.location).toBe('Chapter 2, paragraph 5')
  })

  it('reports citations and references it cannot read', () => {
    expect(report.unreadableCitations).toEqual([])
    expect(report.unreadableReferences.map((reference) => reference.index)).toEqual([12])
  })

  it('fails when there is no reference list', () => {
    expect(() => analyzePaper(PAPER.slice(0, 5), 'apa')).toThrow(PaperCheckError)
  })
})
