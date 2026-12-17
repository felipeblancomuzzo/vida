import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useViewport } from '../hooks/useViewport'

// Hoja inferior reutilizable: fondo que cierra, Esc que cierra, título y botón de cerrar.
// Se dibuja en <body> (portal) para que ninguna tarjeta con blur la encierre.
// Ocupa solo la parte visible de la pantalla: con el teclado abierto queda justo encima
// de él y su contenido se desplaza adentro, así nunca se tapa lo que estás escribiendo.
export default function Sheet({ title, onClose, children, as: Tag = 'div', ...props }) {
  const { height, offsetTop } = useViewport()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Que la página de atrás no se desplace mientras la hoja está abierta
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return createPortal(
    <div className="fixed inset-x-0 z-50 flex items-end justify-center" style={{ top: offsetTop, height }}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />

      <Tag
        {...props}
        className="card relative mx-3 mb-3 flex max-h-[calc(100%-1.5rem)] w-full max-w-md flex-col rounded-[2rem] animate-[sheet-in_200ms_ease-out]"
      >
        <div className="flex shrink-0 items-center justify-between px-5 pt-5">
          <p className="font-display text-xl first-letter:uppercase">{title}</p>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="text-ink-soft">
            <X size={20} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>
      </Tag>
    </div>,
    document.body,
  )
}
