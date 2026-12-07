import { useState } from 'react'
import { ERROR_MESSAGES } from '../../../constants/ERROR_MESSAGES'
import type { PaperCheckErrorCode } from '../../../lib/errors'
import type { CitationStyleId } from '../../../lib/types'
import { Button } from '../../common/Button/Button'
import { Logo } from '../../common/Logo/Logo'
import { FileDropzone } from '../FileDropzone/FileDropzone'
import { StyleOptions } from '../StyleOptions/StyleOptions'
import styles from './UploadPage.module.css'

interface UploadPageProps {
  styleId: CitationStyleId
  isChecking: boolean
  errorCode: PaperCheckErrorCode | null
  onStyleChange: (styleId: CitationStyleId) => void
  onCheck: (file: File) => void
}

export function UploadPage({ styleId, isChecking, errorCode, onStyleChange, onCheck }: UploadPageProps) {
  const [file, setFile] = useState<File | null>(null)
  const error = errorCode ? ERROR_MESSAGES[errorCode] : null

  return (
    <main className={styles.page}>
      <header className={styles.title}>
        <Logo size='large' />
        <p className={styles.tagline}>keeping your references true and consistent</p>
      </header>

      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault()
          if (file) onCheck(file)
        }}
      >
        <FileDropzone file={file} disabled={isChecking} onFileChange={setFile} />
        {error && (
          <div className={styles.error} role='alert'>
            <strong>{error.title}</strong>
            <span>{error.detail}</span>
          </div>
        )}
        <StyleOptions value={styleId} disabled={isChecking} onChange={onStyleChange} />
        <Button type='submit' disabled={!file || isChecking}>
          {isChecking ? 'Checking…' : 'Check paper'}
        </Button>
      </form>
    </main>
  )
}
