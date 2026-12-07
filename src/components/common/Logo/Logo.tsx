import { LOGO_WORDMARK } from './LOGO_WORDMARK'
import styles from './Logo.module.css'

interface LogoProps {
  size?: 'large' | 'small'
}

export function Logo({ size = 'small' }: LogoProps) {
  return (
    <svg
      className={`${styles.logo} ${styles[size]}`}
      viewBox={LOGO_WORDMARK.viewBox}
      role='img'
      aria-label='citeseeker'
    >
      <path d={LOGO_WORDMARK.path} />
    </svg>
  )
}
