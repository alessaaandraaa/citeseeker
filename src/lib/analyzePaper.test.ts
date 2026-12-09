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

describe('analyzePaper with a sectioned reference list', () => {
  const report = analyzePaper(
    [
      'Vocoders improved (Coleman, 2005; Watkinson, 2013), and later models did better (den Oord, 2016).',
      'Spoof detection was studied by Ali et al. (2024) and Wang et al. (2017).',
      'References',
      'Book',
      'Coleman, J. S. (2005). Introducing speech and language processing. Cambridge University Press.',
      'Watkinson, J. (2013). The art of digital audio. Focal Press.',
      'Journal Article',
      'den Oord, V. (2016). Conditional image generation with PixelCNN decoders. Adv. Neural Inf. Process. Syst., 29.',
      'Wang, Y., Skerry-Ryan, R. J., & Stanton, D. (2017). Tacotron. arXiv Preprint arXiv:1703.10135.',
      'Ali, H., Subramani, S., & Malik, H. (2024). Is audio spoof detection robust? ACM Workshop, 283–288.'
    ],
    'apa'
  )

  it('leaves section subheaders out of the reference list', () => {
    expect(report.referenceCount).toBe(5)
    expect(report.unreadableReferences).toEqual([])
  })

  it('checks alphabetical order within each section only', () => {
    expect(report.formatting.map((issue) => [issue.rule, issue.fix, issue.location])).toEqual([
      ['reference-order', 'Before den Oord, V. (2016)', 'Reference 5']
    ])
  })

  it('matches citations whose surname starts with a lowercase prefix', () => {
    expect(report.unlisted).toEqual([])
    expect(report.uncited).toEqual([])
    expect(report.matchedCount).toBe(report.citationCount)
  })
})
