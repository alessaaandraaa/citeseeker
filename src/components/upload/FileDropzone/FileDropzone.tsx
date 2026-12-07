import { Upload } from 'lucide-react'
import { useState, type DragEvent } from 'react'
import styles from './FileDropzone.module.css'

interface FileDropzoneProps {
  file: File | null
  disabled?: boolean
  onFileChange: (file: File) => void
}

export function FileDropzone({ file, disabled, onFileChange }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setIsDragging(false)
    const dropped = event.dataTransfer.files[0]
    if (dropped && !disabled) onFileChange(dropped)
  }

  return (
    <label
      htmlFor='paper-file'
      className={`${styles.dropzone} ${isDragging ? styles.dragging : ''}`}
      onDragOver={(event) => {
        event.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        id='paper-file'
        type='file'
        accept='.docx'
        className={styles.input}
        disabled={disabled}
        onChange={(event) => {
          const chosen = event.target.files?.[0]
          if (chosen) onFileChange(chosen)
          event.target.value = ''
        }}
      />
      <Upload className={styles.icon} size={56} strokeWidth={1.75} aria-hidden />
      <span className={styles.label}>{file ? file.name : 'Upload a .docx file'}</span>
      <span className={styles.hint}>{file ? 'Choose a different file' : 'Drop it here or click to browse'}</span>
    </label>
  )
}
