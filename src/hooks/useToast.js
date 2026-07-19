import { useCallback, useRef, useState } from 'react'

/* Toast state — a message that auto-hides after ~4.6s, matching the
   original site.js quote-form confirmation. */
export function useToast() {
  const [toast, setToast] = useState({ msg: '', visible: false })
  const timer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast({ msg, visible: true })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setToast((t) => ({ ...t, visible: false }))
    }, 4600)
  }, [])

  return { toast, showToast }
}
