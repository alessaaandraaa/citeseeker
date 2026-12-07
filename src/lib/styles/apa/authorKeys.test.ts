import { describe, expect, it } from 'vitest'
import { authorKeys, splitAuthors } from './authorKeys'
import { parseReference } from './parseReference'

describe('splitAuthors', () => {
  it.each([
    ['Santos et al.', ['Santos']],
    ['Santos et al', ['Santos']],
    ['Ahrens-Schwabe et. al.', ['Ahrens-Schwabe']],
    ['Reyes & Cruz', ['Reyes', 'Cruz']],
    ['Reyes, Cruz, and Tan', ['Reyes', 'Cruz', 'Tan']]
  ])('splits "%s"', (authors, expected) => {
    expect(splitAuthors(authors)).toEqual(expected)
  })
})

describe('authorKeys', () => {
  it('gives a hyphenated surname the same key as its reference entry', () => {
    const reference = parseReference(
      'Ahrens-Schwabe, A., Kosch, L., Stocker, G., & Boomgaarden, H. G. (2026). Who cares about artificial intelligence?',
      1
    )
    expect(authorKeys(splitAuthors('Ahrens-Schwabe et. al.'))).toContain(reference?.key)
  })
})
