import { useEffect, useRef } from 'react'

// Guarda solo después de que dejás de escribir un momento, y al salir de la pantalla
export function useAutosave(value, save, delay = 600) {
  const latest = useRef(value)
  const saved = useRef(value)
  const saveRef = useRef(save)
  saveRef.current = save
  latest.current = value

  useEffect(() => {
    if (value === saved.current) return
    const id = setTimeout(() => {
      saved.current = value
      saveRef.current(value)
    }, delay)
    return () => clearTimeout(id)
  }, [value, delay])

  useEffect(
    () => () => {
      if (latest.current !== saved.current) saveRef.current(latest.current)
    },
    [],
  )
}
