import type { ReactNode } from 'react'
import styles from './IssueCard.module.css'

interface IssueTextProps {
  variant: 'context' | 'reference'
  children: ReactNode
}

export function IssueText({ variant, children }: IssueTextProps) {
  return <p className={styles[variant]}>{children}</p>
}
