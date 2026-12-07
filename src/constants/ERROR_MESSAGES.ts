import type { PaperCheckErrorCode } from '../lib/errors'

export const ERROR_MESSAGES: Record<PaperCheckErrorCode, { title: string; detail: string }> = {
  NOT_DOCX: { title: 'Not a .docx file', detail: 'Save or download your paper as a Word document (.docx).' },
  UNREADABLE_FILE: { title: 'Could not open this file', detail: 'Check that the file is a valid .docx and try again.' },
  NO_REFERENCE_LIST: { title: 'No reference list found', detail: 'Add a "References" heading, then upload again.' },
  EMPTY_REFERENCE_LIST: { title: 'Reference list is empty', detail: 'Add your entries under the "References" heading.' }
}
