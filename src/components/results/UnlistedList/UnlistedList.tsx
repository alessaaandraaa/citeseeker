import type { UnlistedIssue } from '../../../lib/types'
import { HighlightedText } from '../../common/HighlightedText/HighlightedText'
import { IssueCard } from '../../common/IssueCard/IssueCard'
import { IssueText } from '../../common/IssueCard/IssueText'
import { IssueList } from '../IssueList/IssueList'

interface UnlistedListProps {
  issues: UnlistedIssue[]
  emptyMessage: string
}

export function UnlistedList({ issues, emptyMessage }: UnlistedListProps) {
  return (
    <IssueList isEmpty={issues.length === 0} emptyMessage={emptyMessage}>
      {issues.map(({ citation, occurrences }) => (
        <IssueCard
          key={`${citation.text}-${citation.location}`}
          title={citation.text}
          meta={occurrences > 1 ? `${citation.location} · Cited ${occurrences} times` : citation.location}
        >
          <IssueText variant='context'>
            <HighlightedText {...citation.context} />
          </IssueText>
        </IssueCard>
      ))}
    </IssueList>
  )
}
