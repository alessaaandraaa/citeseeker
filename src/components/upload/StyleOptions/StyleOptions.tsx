import { CITATION_STYLES } from '../../../lib/styles/citationStyles'
import type { CitationStyleId } from '../../../lib/types'
import styles from './StyleOptions.module.css'

interface StyleOptionsProps {
  value: CitationStyleId
  disabled?: boolean
  onChange: (styleId: CitationStyleId) => void
}

export function StyleOptions({ value, disabled, onChange }: StyleOptionsProps) {
  return (
    <fieldset className={styles.options} disabled={disabled}>
      <legend className={styles.legend}>Citation style</legend>
      {Object.values(CITATION_STYLES).map((style) => (
        <label key={style.id} className={styles.option}>
          <input
            type='radio'
            name='citation-style'
            value={style.id}
            checked={value === style.id}
            onChange={() => onChange(style.id)}
          />
          {style.label}
        </label>
      ))}
    </fieldset>
  )
}
