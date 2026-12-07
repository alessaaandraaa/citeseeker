import { UNREADABLE_LABELS } from '../../../constants/ISSUE_LABELS'
import type { UnreadableCitation, UnreadableReference } from '../../../lib/types'
import { HighlightedText } from '../../common/HighlightedText/HighlightedText'
import { IssueCard } from '../../common/IssueCard/IssueCard'
import { IssueText } from '../../common/IssueCard/IssueText'
import { IssueList } from '../IssueList/IssueList'

interface UnrecognizedListProps {
  citations: UnreadableCitation[]
  references: UnreadableReference[]
  emptyMessage: string
}

export function UnrecognizedList({ citations, references, emptyMessage }: UnrecognizedListProps) {
  return (
    <IssueList isEmpty={citations.length + references.length === 0} emptyMessage={emptyMessage}>
      {citations.map((citation) => (
        <IssueCard
          key={`${citation.text}-${citation.location}`}
          title={citation.text}
          meta={`${citation.location} · ${UNREADABLE_LABELS.citation}`}
        >
          <IssueText variant='context'>
            <HighlightedText {...citation.context} />
          </IssueText>
        </IssueCard>
      ))}
      {references.map((reference) => (
        <IssueCard key={reference.index} meta={`Reference ${reference.index} · ${UNREADABLE_LABELS.reference}`}>
          <IssueText variant='reference'>{reference.text}</IssueText>
        </IssueCard>
      ))}
    </IssueList>
  )
}
