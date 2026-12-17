import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useWakeLock } from '../../hooks/useWakeLock'

// Pantalla completa para una sesión: el cielo de fondo, un velo oscuro y la X para salir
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
    <div className="fixed inset-0 z-50 flex flex-col bg-black/45 text-ink backdrop-blur-md animate-[sheet-in_300ms_ease-out]">
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">{title}</p>
        <button onClick={onClose} aria-label="Salir" className="p-1 text-ink-soft">
          <X size={22} />
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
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
          key={v}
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
