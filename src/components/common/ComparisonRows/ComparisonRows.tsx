import { splitAround } from '../../../lib/text/splitAround'
import { HighlightedText } from '../HighlightedText/HighlightedText'
import styles from './ComparisonRows.module.css'

export interface ComparisonRow {
  label: string
  text: string
  highlight: string
  emphasis?: boolean
}

interface ComparisonRowsProps {
  rows: ComparisonRow[]
}

export function ComparisonRows({ rows }: ComparisonRowsProps) {
  return (
    <dl className={styles.comparison}>
      {rows.map((row) => (
        <div key={row.label} className={styles.row}>
          <dt>{row.label}</dt>
          <dd className={row.emphasis ? styles.emphasis : undefined}>
            <HighlightedText tone='accent' {...splitAround(row.text, row.highlight)} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
