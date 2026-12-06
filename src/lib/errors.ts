export type PaperCheckErrorCode = 'NOT_DOCX' | 'UNREADABLE_FILE' | 'NO_REFERENCE_LIST' | 'EMPTY_REFERENCE_LIST'

export class PaperCheckError extends Error {
  readonly code: PaperCheckErrorCode

  constructor(code: PaperCheckErrorCode) {
    super(code)
    this.name = 'PaperCheckError'
    this.code = code
  }
}
