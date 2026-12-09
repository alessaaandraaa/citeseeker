export const REFERENCE_HEADING_PATTERN =
  /^(references|reference list|list of references|bibliography|works cited|literature cited)$/i

export const APPENDIX_HEADING_PATTERN = /^appendi(x|ces)\b/i

export const CHAPTER_HEADING_PATTERN = /^chapter\s+([\divxlc]+|one|two|three|four|five|six|seven|eight|nine|ten)\b/i

export const REFERENCE_SECTION_ENUMERATOR_PATTERN = /^(?:[A-Z]|[IVXivx]+|\d+)[.)]\s+/

export const REFERENCE_SECTION_MAX_WORDS = 6
