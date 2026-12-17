import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Sparkles } from 'lucide-react'
import Sheet from './Sheet'
import AutoTextarea from './AutoTextarea'
import { getFutureSelf, saveFutureSelf } from '../data/journal'
import { FUTURE_SELF_PROMPT } from '../content/journalPrompts'

// Tarjeta "Tu yo en 10 años": muestra el texto y abre la hoja para escribirlo o editarlo
export default function FutureSelfCard() {
  const text = useLiveQuery(getFutureSelf, [])
  const [open, setOpen] = useState(false)

  if (text === undefined) return null

  return (
    <>
      <button onClick={() => setOpen(true)} className="card block w-full p-6 text-left">
        <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-accent">
          <Sparkles size={13} /> Tu yo en 10 años
        </p>
        {text ? (
          <p className="mt-3 line-clamp-4 whitespace-pre-line font-display text-lg leading-snug">{text}</p>
        ) : (
          <p className="mt-3 text-sm text-ink-soft">
            Todavía no lo escribiste. Tocá acá y describí a quién querés ser: es la brújula de toda la app.
          </p>
        )}
      </button>

      {open && <FutureSelfSheet initial={text} onClose={() => setOpen(false)} />}
    </>
  )
}

function FutureSelfSheet({ initial, onClose }) {
  const [value, setValue] = useState(initial)

  async function save() {
    await saveFutureSelf(value)
    onClose()
  }

  return (
    <Sheet title="Tu yo en 10 años" onClose={onClose}>
      <p className="mt-2 text-sm text-ink-soft">{FUTURE_SELF_PROMPT}</p>
      <div className="mt-4 max-h-[50vh] overflow-y-auto rounded-2xl border border-card-line bg-card p-4">
        <AutoTextarea
          autoFocus
          value={value}
          onChange={setValue}
          placeholder="Dentro de 10 años soy…"
          className="min-h-32 font-display text-lg leading-snug"
        />
      </div>
      <div className="mt-5 flex justify-end">
        <button onClick={save} className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent">
          Guardar
        </button>
      </div>
    </Sheet>
  )
}
