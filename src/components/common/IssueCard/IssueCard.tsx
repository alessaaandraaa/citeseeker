import type { ReactNode } from 'react'
import styles from './IssueCard.module.css'

interface IssueCardProps {
  title?: ReactNode
  meta: ReactNode
  aside?: ReactNode
  children?: ReactNode
}

export function IssueCard({ title, meta, aside, children }: IssueCardProps) {
  return (
    <li className={styles.card}>
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children}
        <p className={styles.meta}>{meta}</p>
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </li>
  )
}
