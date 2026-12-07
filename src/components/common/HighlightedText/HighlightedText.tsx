import styles from './HighlightedText.module.css'

interface HighlightedTextProps {
  before: string
  match: string
  after: string
  tone?: 'strong' | 'accent'
}

export function HighlightedText({ before, match, after, tone = 'strong' }: HighlightedTextProps) {
  return (
    <>
      {before}
      <mark className={styles[tone]}>{match}</mark>
      {after}
    </>
  )
}
