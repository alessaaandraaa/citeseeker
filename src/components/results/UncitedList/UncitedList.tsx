import type { Reference } from '../../../lib/types'
import { IssueCard } from '../../common/IssueCard/IssueCard'
import { IssueText } from '../../common/IssueCard/IssueText'
import { IssueList } from '../IssueList/IssueList'

interface UncitedListProps {
  references: Reference[]
  emptyMessage: string
}

export function UncitedList({ references, emptyMessage }: UncitedListProps) {
  return (
    <IssueList isEmpty={references.length === 0} emptyMessage={emptyMessage}>
      {references.map((reference) => (
        <IssueCard key={reference.index} meta={`Reference ${reference.index}`}>
          <IssueText variant='reference'>{reference.text}</IssueText>
        </IssueCard>
      ))}
    </IssueList>
  )
}
