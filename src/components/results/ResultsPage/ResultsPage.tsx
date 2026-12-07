import { useState } from 'react'
import { RESULT_TABS, type ResultTabId } from '../../../constants/RESULT_TABS'
import type { PaperReport } from '../../../lib/types'
import { AppHeader } from '../../common/AppHeader/AppHeader'
import { Button } from '../../common/Button/Button'
import { FormattingList } from '../FormattingList/FormattingList'
import { NearMissList } from '../NearMissList/NearMissList'
import { ResultTabs } from '../ResultTabs/ResultTabs'
import { UncitedList } from '../UncitedList/UncitedList'
import { UnlistedList } from '../UnlistedList/UnlistedList'
import { UnrecognizedList } from '../UnrecognizedList/UnrecognizedList'
import styles from './ResultsPage.module.css'

interface ResultsPageProps {
  report: PaperReport
  fileName: string
  styleLabel: string
  onCheckAnother: () => void
}

function countIssues(report: PaperReport): Record<ResultTabId, number> {
  return {
    unlisted: report.unlisted.length,
    uncited: report.uncited.length,
    'near-miss': report.nearMisses.length,
    formatting: report.formatting.length,
    unrecognized: report.unreadableCitations.length + report.unreadableReferences.length
  }
}

export function ResultsPage({ report, fileName, styleLabel, onCheckAnother }: ResultsPageProps) {
  const [activeTab, setActiveTab] = useState<ResultTabId>('unlisted')
  const counts = countIssues(report)
  const tab = RESULT_TABS[activeTab]

  return (
    <>
      <AppHeader
        actions={
          <Button size='small' onClick={onCheckAnother}>
            Check another paper
          </Button>
        }
      />
      <main className={styles.page}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>Results</h1>
          <p className={styles.summary}>
            {fileName} · {styleLabel} · {report.matchedCount} of {report.citationCount} citations matched
          </p>
        </div>

        <ResultTabs active={activeTab} counts={counts} onChange={setActiveTab} />
        <hr className={styles.divider} />

        <section className={styles.section} role='tabpanel' aria-label={tab.heading}>
          <h2 className={styles.heading}>
            {tab.heading} ({counts[activeTab]})
          </h2>
          {activeTab === 'unlisted' && <UnlistedList issues={report.unlisted} emptyMessage={tab.empty} />}
          {activeTab === 'uncited' && <UncitedList references={report.uncited} emptyMessage={tab.empty} />}
          {activeTab === 'near-miss' && <NearMissList issues={report.nearMisses} emptyMessage={tab.empty} />}
          {activeTab === 'formatting' && <FormattingList issues={report.formatting} emptyMessage={tab.empty} />}
          {activeTab === 'unrecognized' && (
            <UnrecognizedList
              citations={report.unreadableCitations}
              references={report.unreadableReferences}
              emptyMessage={tab.empty}
            />
          )}
        </section>
      </main>
    </>
  )
}
