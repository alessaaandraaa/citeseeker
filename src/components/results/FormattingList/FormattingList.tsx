import { FORMATTING_LABELS } from '../../../constants/ISSUE_LABELS'
import type { FormattingIssue } from '../../../lib/types'
import { ComparisonRows } from '../../common/ComparisonRows/ComparisonRows'
import { IssueCard } from '../../common/IssueCard/IssueCard'
import { IssueList } from '../IssueList/IssueList'

interface FormattingListProps {
  issues: FormattingIssue[]
  emptyMessage: string
}

export function FormattingList({ issues, emptyMessage }: FormattingListProps) {
  return (
    <IssueList isEmpty={issues.length === 0} emptyMessage={emptyMessage}>
      {issues.map((issue) => {
        const labels = FORMATTING_LABELS[issue.rule]
        const meta = [issue.location, labels.problem]
        if (issue.occurrences > 1) meta.push(`Found ${issue.occurrences} times`)
        return (
          <IssueCard key={`${issue.rule}-${issue.written}`} meta={meta.join(' · ')}>
            <ComparisonRows
              rows={[
                {
                  label: labels.written,
                  text: issue.written,
                  highlight: issue.writtenPart,
                  emphasis: issue.rule !== 'reference-order'
                },
                { label: labels.fix, text: issue.fix, highlight: issue.fixPart }
              ]}
            />
          </IssueCard>
        )
      })}
    </IssueList>
  )
}
