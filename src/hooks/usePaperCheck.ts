import { useCallback, useState } from 'react'
import { checkPaper } from '../lib/checkPaper'
import { PaperCheckError, type PaperCheckErrorCode } from '../lib/errors'
import type { CitationStyleId, PaperReport } from '../lib/types'

export type PaperCheckState =
  | { status: 'idle' }
  | { status: 'checking'; fileName: string }
  | { status: 'done'; fileName: string; styleId: CitationStyleId; report: PaperReport }
  | { status: 'error'; code: PaperCheckErrorCode }

export function usePaperCheck() {
  const [state, setState] = useState<PaperCheckState>({ status: 'idle' })

  const run = useCallback(async (file: File, styleId: CitationStyleId) => {
    setState({ status: 'checking', fileName: file.name })
    try {
      const report = await checkPaper(file, styleId)
      setState({ status: 'done', fileName: file.name, styleId, report })
    } catch (error) {
      setState({ status: 'error', code: error instanceof PaperCheckError ? error.code : 'UNREADABLE_FILE' })
    }
  }, [])

  const reset = useCallback(() => setState({ status: 'idle' }), [])

  return { state, run, reset }
}
