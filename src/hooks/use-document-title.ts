import { useEffect } from 'react'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Solae` : 'Solae · Modest swim sets for teen girls'
  }, [title])
}
