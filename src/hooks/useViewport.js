import { useEffect, useState } from 'react'

// La parte de la pantalla que de verdad se ve. Cuando se abre el teclado del celular,
// visualViewport se achica: con eso sabemos cuánto lugar queda y si el teclado está abierto.
function read() {
  const vv = window.visualViewport
  if (!vv) return { height: window.innerHeight, offsetTop: 0, keyboard: false }
  const covered = window.innerHeight - vv.height - vv.offsetTop
  return { height: vv.height, offsetTop: vv.offsetTop, keyboard: covered > 120 || vv.height < window.screen.height * 0.6 }
}

export function useViewport() {
  const [viewport, setViewport] = useState(read)

  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return
    const update = () => setViewport(read())
    vv.addEventListener('resize', update)
    vv.addEventListener('scroll', update)
    return () => {
      vv.removeEventListener('resize', update)
      vv.removeEventListener('scroll', update)
    }
  }, [])

  return viewport
}

// Marca <html data-keyboard="open"> y, al enfocar un campo, lo lleva al centro de lo visible
export function useKeyboardAware() {
  const { keyboard } = useViewport()

  useEffect(() => {
    document.documentElement.dataset.keyboard = keyboard ? 'open' : 'closed'
  }, [keyboard])

  useEffect(() => {
    const onFocus = (e) => {
      const el = e.target
      if (!el.matches?.('input:not([type=file]):not([type=checkbox]), textarea, [contenteditable]')) return
      // Esperar a que el teclado termine de abrirse
      setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 320)
    }
    document.addEventListener('focusin', onFocus)
    return () => document.removeEventListener('focusin', onFocus)
  }, [])

  return keyboard
}
