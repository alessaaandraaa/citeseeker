import type { ReactNode } from 'react'
import styles from './IssueList.module.css'

interface IssueListProps {
  isEmpty: boolean
  emptyMessage: string
  children: ReactNode
}

export function IssueList({ isEmpty, emptyMessage, children }: IssueListProps) {
  if (isEmpty) return <p className={styles.empty}>{emptyMessage}</p>
  return <ul className={styles.list}>{children}</ul>
}
