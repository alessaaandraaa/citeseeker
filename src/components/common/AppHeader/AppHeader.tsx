import type { ReactNode } from 'react'
import { Logo } from '../Logo/Logo'
import styles from './AppHeader.module.css'

interface AppHeaderProps {
  actions?: ReactNode
}

export function AppHeader({ actions }: AppHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />
        {actions}
      </div>
    </header>
  )
}
