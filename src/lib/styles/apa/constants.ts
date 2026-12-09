const YEAR = String.raw`(?:1[6-9]\d{2}|20\d{2})[a-z]?|n\.\s?d\.`
const SURNAME_PREFIX_WORDS = ['de', 'del', 'dela', 'la', 'los', 'van', 'von', 'der', 'den', 'da', 'di', 'du', 'le']
const LEADING_PREFIXES = String.raw`(?:(?:${SURNAME_PREFIX_WORDS.join('|')})\s+)*`
const LOCATOR = String.raw`(?:\s*,\s*(?:pp?\.|para\.|chap\.|ch\.|sec\.|Table|Figure)\s*.*)?`

export const APA_PATTERNS = {
  parentheses: /\(([^()]+)\)/g,
  parentheticalPart: new RegExp(
    String.raw`^(${LEADING_PREFIXES}\p{Lu}.*?),\s*((?:${YEAR})(?:\s*,\s*(?:${YEAR}))*)${LOCATOR}$`,
    'u'
  ),
  narrativeInner: new RegExp(String.raw`^(${YEAR})${LOCATOR}$`, 'u'),
  yearAnywhere: new RegExp(String.raw`(?:^|[\s,])(?:${YEAR})(?=$|[\s,;])`, 'u'),
  missingComma: new RegExp(String.raw`^(${LEADING_PREFIXES}\p{Lu}[^,]*?)\s+(${YEAR})$`, 'u'),
  yearList: new RegExp(YEAR, 'gu'),
  referenceYear: new RegExp(String.raw`\((${YEAR})(?:,[^)]*)?\)`, 'u'),
  personAuthor: /^([^,]+),\s*\p{Lu}\./u,
  prefix: /^(?:e\.g\.,?|i\.e\.,?|see also|see|cf\.|also)\s+/i,
  asCitedIn: /^.*?\bas cited in\s+/i,
  alias: /\s*\[([^\]]+)\]/,
  trailingAlias: /\s*\[([^\]]+)\]\s*$/,
  authorSeparator: /\s*,\s*(?:(?:and|&)\s+)?|\s+(?:and|&)\s+|\s+et\.?\s*al\b\.?/,
  etAl: /\bet\.?\s*al\b\.?/,
  nameToken: /^\p{Lu}[\p{L}'’.-]*$/u
} as const

export const SURNAME_PREFIXES = new Set(SURNAME_PREFIX_WORDS)

export const NAME_PARTICLES = new Set([
  ...SURNAME_PREFIXES,
  'of',
  'for',
  'the',
  'on',
  'and',
  '&',
  'et',
  'et.',
  'al',
  'al.'
])

export const LEAD_WORDS = new Set([
  'according',
  'additionally',
  'also',
  'although',
  'as',
  'based',
  'because',
  'both',
  'by',
  'consequently',
  'conversely',
  'for',
  'from',
  'furthermore',
  'hence',
  'however',
  'in',
  'likewise',
  'meanwhile',
  'moreover',
  'nevertheless',
  'on',
  'per',
  'similarly',
  'since',
  'the',
  'these',
  'this',
  'thus',
  'unlike',
  'when',
  'while',
  'with'
])
