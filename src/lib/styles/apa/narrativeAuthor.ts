import { APA_PATTERNS, LEAD_WORDS, NAME_PARTICLES, SURNAME_PREFIXES } from './constants'

const MAX_TOKENS = 10

function bare(token: string): string {
  return token.replace(/[,;:]$/, '')
}

function isNameToken(token: string): boolean {
  const word = bare(token)
  return APA_PATTERNS.nameToken.test(word) || NAME_PARTICLES.has(word)
}

function isLeading(token: string): boolean {
  const word = bare(token)
  if (LEAD_WORDS.has(word.toLowerCase())) return true
  return !/^\p{Lu}/u.test(word) && !SURNAME_PREFIXES.has(word)
}

export function narrativeAuthor(textBefore: string): string | null {
  const tokens = textBefore.trimEnd().split(/\s+/)
  const picked: string[] = []
  for (let index = tokens.length - 1; index >= 0 && picked.length < MAX_TOKENS; index -= 1) {
    const token = tokens[index]
    if (!token || !isNameToken(token)) break
    picked.unshift(token)
  }
  while (picked[0] && isLeading(picked[0])) picked.shift()
  const phrase = picked.join(' ').replace(/[,;:]$/, '')
  return phrase || null
}
