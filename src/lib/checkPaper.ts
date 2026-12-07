import { analyzePaper } from './analyzePaper'
import { readParagraphs } from './document/readParagraphs'
import { PaperCheckError } from './errors'
import type { CitationStyleId, PaperReport } from './types'

async function readFile(file: File): Promise<string[]> {
  try {
    return await readParagraphs(await file.arrayBuffer())
  } catch {
    throw new PaperCheckError('UNREADABLE_FILE')
  }
}

export async function checkPaper(file: File, styleId: CitationStyleId): Promise<PaperReport> {
  if (!file.name.toLowerCase().endsWith('.docx')) throw new PaperCheckError('NOT_DOCX')
  return analyzePaper(await readFile(file), styleId)
}
