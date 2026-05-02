import { useEffect, useRef } from 'react'

/**
 * Calls `fn` immediately, then every `intervalMs` milliseconds.
 * Cleans up on unmount or when deps change.
 */
export function usePolling(fn, intervalMs = 30000, deps = []) {
  const fnRef = useRef(fn)
  fnRef.current = fn

  useEffect(() => {
    fnRef.current()
    const id = setInterval(() => fnRef.current(), intervalMs)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intervalMs, ...deps])
}
