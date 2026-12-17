import { useEffect, useState } from 'react'

const themeColors = { morning: '#5f9bd0', day: '#f6ecdb', night: '#1c0d06' }

function phaseFor(date) {
  const h = date.getHours()
  if (h >= 5 && h < 12) return 'morning'
  if (h >= 12 && h < 19) return 'day'
  return 'night'
}

// Devuelve la fase del cielo y la aplica a <html data-sky="...">
export function useSkyPhase() {
  const [phase, setPhase] = useState(() => phaseFor(new Date()))

  useEffect(() => {
    const id = setInterval(() => setPhase(phaseFor(new Date())), 60_000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.sky = phase
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[phase])
  }, [phase])

  return phase
}
