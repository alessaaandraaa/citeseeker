import { describe, expect, it } from 'vitest'
import { parseReference } from './parseReference'

describe('parseReference', () => {
  it.each([
    ['Santos, M. (2020). Online learning. Journal, 6(2), 12–25.', 'Santos', '2020'],
    ['de la Cruz, J. P., & Lim, S. (2019a). Title. Publisher.', 'de la Cruz', '2019a'],
    ['Department of Health. (2022, March 5). Guidelines. DOH.', 'Department of Health', '2022'],
    ['García, P. (n.d.). Untitled report. Example University.', 'García', 'n.d.']
  ])('reads the first author and year of "%s"', (text, author, year) => {
    expect(parseReference(text, 1)).toMatchObject({ author, year })
  })

  it('returns null when there is no year', () => {
    expect(parseReference('Student wellness report. Example State University.', 1)).toBeNull()
  })
})
