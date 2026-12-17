import { useEffect, useRef, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { addTask } from '../data/tasks'
import { toDateKey, addDays } from '../lib/dates'

// Botón flotante + hoja inferior para anotar algo en segundos, desde cualquier pantalla
export default function QuickAdd() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [when, setWhen] = useState('today')
  const [saved, setSaved] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    const today = toDateKey()
    await addTask(title, when === 'today' ? today : addDays(today, 1))
    setTitle('')
    setSaved(true)
    setTimeout(() => setSaved(false), 1200)
    inputRef.current?.focus()
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Anotar rápido"
        className="fixed bottom-28 right-5 z-20 grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/20 transition-transform active:scale-95 md:right-[calc(50%-14rem)]"
      >
        <Plus size={24} />
      </button>

      {open && (
        <div className="fixed inset-0 z-30 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setOpen(false)} />

          <form
            onSubmit={handleSubmit}
            className="card relative mx-3 mb-3 w-full max-w-md rounded-[2rem] p-5 animate-[sheet-in_200ms_ease-out]"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-xl">Anotar</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="text-ink-soft">
                <X size={20} />
              </button>
            </div>

            <input
              ref={inputRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="¿Qué tenés en mente?"
              className="mt-4 w-full bg-transparent text-lg outline-none placeholder:text-ink-soft/70"
            />

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex gap-2">
                {[
                  ['today', 'Hoy'],
                  ['tomorrow', 'Mañana'],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setWhen(value)}
                    className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                      when === value ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={!title.trim()}
                className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent transition-opacity disabled:opacity-30"
              >
                {saved ? 'Anotado' : 'Agregar'}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
