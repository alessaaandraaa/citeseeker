import { writeFile } from 'node:fs/promises'
import { Document, HeadingLevel, Packer, Paragraph } from 'docx'
import { SAMPLE_PAPER } from '../src/lib/fixtures/SAMPLE_PAPER.ts'

const OUTPUT = new URL('../samples/sample-thesis.docx', import.meta.url)
const HEADINGS = new Set(['CHAPTER 1', 'CHAPTER 2', 'References'])
const SUBHEADINGS = new Set(['Introduction', 'Review of Related Literature'])
const referencesStart = SAMPLE_PAPER.indexOf('References')

const paragraphs = SAMPLE_PAPER.map((text, index) => {
  if (HEADINGS.has(text)) return new Paragraph({ text, heading: HeadingLevel.HEADING_1 })
  if (SUBHEADINGS.has(text)) return new Paragraph({ text, heading: HeadingLevel.HEADING_2 })
  if (index > referencesStart) return new Paragraph({ text, indent: { left: 720, hanging: 720 } })
  return new Paragraph({ text })
})

const document = new Document({ sections: [{ children: paragraphs }] })
await writeFile(OUTPUT, await Packer.toBuffer(document))
