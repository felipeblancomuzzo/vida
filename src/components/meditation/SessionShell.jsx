import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useWakeLock } from '../../hooks/useWakeLock'

// Pantalla completa para una sesión. Fondo propio y opaco (el cielo del momento, más suave),
// sin desenfocar lo de atrás: así el texto y la X siempre se leen nítidos.
export default function SessionShell({ title, onClose, children }) {
  useWakeLock(true)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.dataset.session = 'on'
    return () => {
      document.body.style.overflow = prev
      delete document.documentElement.dataset.session
    }
  }, [])

  return createPortal(
    <div className="fixed inset-0 z-50 isolate flex flex-col text-ink">
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: 'var(--sky-bg)' }} />
      <div aria-hidden className="session-veil absolute inset-0 -z-10" />
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-md items-center justify-between px-5 pt-[max(1.25rem,calc(env(safe-area-inset-top)+0.5rem))]">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink">{title}</p>
        <button
          onClick={onClose}
          aria-label="Salir"
          className="grid size-10 place-items-center rounded-full border border-card-line bg-card text-ink"
        >
          <X size={20} />
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] animate-[fade-in_400ms_ease-out]">
        {children}
      </div>
    </div>,
    document.body,
  )
}

// Chips simples para elegir una opción
export function Chips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([v, label]) => (
        <button
          key={String(v)}
          type="button"
          onClick={() => onChange(v)}
          className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
            value === v ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
