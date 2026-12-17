import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

// Hoja inferior reutilizable: fondo que cierra, Esc que cierra, título y botón de cerrar.
// Se dibuja en <body> (portal) para que ninguna tarjeta con blur la encierre.
export default function Sheet({ title, onClose, children, as: Tag = 'div', ...props }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />

      <Tag {...props} className="card relative mx-3 mb-3 w-full max-w-md rounded-[2rem] p-5 animate-[sheet-in_200ms_ease-out]">
        <div className="flex items-center justify-between">
          <p className="font-display text-xl first-letter:uppercase">{title}</p>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="text-ink-soft">
            <X size={20} />
          </button>
        </div>
        {children}
      </Tag>
    </div>,
    document.body,
  )
}
