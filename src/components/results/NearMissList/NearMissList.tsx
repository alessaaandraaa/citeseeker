import { NEAR_MISS_LABELS } from '../../../constants/ISSUE_LABELS'
import type { NearMissIssue } from '../../../lib/types'
import { ComparisonRows } from '../../common/ComparisonRows/ComparisonRows'
import { IssueCard } from '../../common/IssueCard/IssueCard'
import { IssueList } from '../IssueList/IssueList'

interface NearMissListProps {
  issues: NearMissIssue[]
  emptyMessage: string
}

function highlightParts({ citation, reference, reason }: NearMissIssue) {
  if (reason === 'year') return { inText: citation.year, inList: reference.year }
  return { inText: citation.author, inList: reference.author }
}

export function NearMissList({ issues, emptyMessage }: NearMissListProps) {
  return (
    <IssueList isEmpty={issues.length === 0} emptyMessage={emptyMessage}>
      {issues.map((issue) => {
        const parts = highlightParts(issue)
        const meta = [issue.citation.location, NEAR_MISS_LABELS[issue.reason]]
        if (issue.occurrences > 1) meta.push(`Cited ${issue.occurrences} times`)
        return (
          <IssueCard key={`${issue.citation.text}-${issue.reference.index}`} meta={meta.join(' · ')}>
            <ComparisonRows
              rows={[
                { label: 'In text', text: issue.citation.text, highlight: parts.inText, emphasis: true },
                { label: 'In list', text: issue.reference.text, highlight: parts.inList }
              ]}
            />
          </IssueCard>
        )
      })}
    </IssueList>
  )
}
