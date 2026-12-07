import { useState } from 'react'
import { ResultsPage } from './components/results/ResultsPage/ResultsPage'
import { UploadPage } from './components/upload/UploadPage/UploadPage'
import { usePaperCheck } from './hooks/usePaperCheck'
import { CITATION_STYLES } from './lib/styles/citationStyles'
import type { CitationStyleId } from './lib/types'

export function App() {
  const [styleId, setStyleId] = useState<CitationStyleId>('apa')
  const { state, run, reset } = usePaperCheck()

  if (state.status === 'done') {
    return (
      <ResultsPage
        report={state.report}
        fileName={state.fileName}
        styleLabel={CITATION_STYLES[state.styleId].label}
        onCheckAnother={reset}
      />
    )
  }

  return (
    <UploadPage
      styleId={styleId}
      isChecking={state.status === 'checking'}
      errorCode={state.status === 'error' ? state.code : null}
      onStyleChange={setStyleId}
      onCheck={(file) => run(file, styleId)}
    />
  )
}
