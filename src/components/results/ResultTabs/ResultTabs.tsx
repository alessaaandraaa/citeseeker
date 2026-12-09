import { RESULT_TAB_IDS, RESULT_TABS, type ResultTabId } from '../../../constants/RESULT_TABS'
import styles from './ResultTabs.module.css'

interface ResultTabsProps {
  active: ResultTabId
  counts: Record<ResultTabId, number>
  onChange: (tab: ResultTabId) => void
}

export function ResultTabs({ active, counts, onChange }: ResultTabsProps) {
  return (
    <div className={styles.tabs} role='tablist' aria-label='Result categories'>
      {RESULT_TAB_IDS.map((id) => (
        <button
          key={id}
          type='button'
          role='tab'
          aria-selected={active === id}
          className={styles.tab}
          onClick={(event) => {
            event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
            onChange(id)
          }}
        >
          <span>{RESULT_TABS[id].label}</span>
          <span className={styles.count}>{counts[id]}</span>
        </button>
      ))}
    </div>
  )
}
