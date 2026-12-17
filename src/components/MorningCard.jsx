import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { Moon } from 'lucide-react'
import AutoTextarea from './AutoTextarea'
import { getEntry, saveEntry, getFutureSelf } from '../data/journal'
import { useAutosave } from '../hooks/useAutosave'
import { quoteOfTheDay } from '../content/quotes'
import { addDays, keyToDate } from '../lib/dates'

// "Abrazar el día": cita, tu Intención, lo que anoche dijiste que ibas a mejorar y tu yo en 10 años
const LABELS = { morning: 'Abrazar el día', day: 'Seguir el camino', evening: 'Soltar el día', night: 'Soltar el día' }

export default function MorningCard({ date, phase = 'morning' }) {
  const quote = quoteOfTheDay(keyToDate(date), phase)
  const yesterday = useLiveQuery(() => getEntry(addDays(date, -1)), [date])
  const futureSelf = useLiveQuery(getFutureSelf, [])
  const [initial, setInitial] = useState(null)

  useEffect(() => {
    getEntry(date).then((e) => setInitial(e?.intention ?? ''))
  }, [date])

  return (
    <div className="card p-6">
      <p className="text-[11px] uppercase tracking-[0.2em] text-accent">{LABELS[phase]}</p>
      <p className="mt-3 font-display text-xl leading-snug">“{quote.text}”</p>
      <p className="mt-2 text-sm text-ink-soft">— {quote.author}</p>

      {yesterday?.improve && (
        <div className="mt-5 rounded-2xl border border-card-line bg-card px-4 py-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink-soft">Anoche te propusiste</p>
          <p className="mt-1 text-sm">{yesterday.improve}</p>
        </div>
      )}

      <div className="mt-5 border-t border-card-line pt-4">
        <p className="text-sm text-ink-soft">¿Qué haría hoy tu yo de dentro de 10 años?</p>
        {futureSelf && <p className="mt-1 line-clamp-1 text-xs italic text-ink-soft/80">“{futureSelf}”</p>}
        {initial !== null && <IntentionInput key={date} date={date} initial={initial} />}
      </div>
    </div>
  )
}

function IntentionInput({ date, initial }) {
  const [value, setValue] = useState(initial)
  useAutosave(value, (v) => saveEntry(date, { intention: v }))

  return (
    <AutoTextarea
      value={value}
      onChange={setValue}
      placeholder="Mi intención para hoy…"
      className="mt-3 font-display text-lg leading-snug"
    />
  )
}

// A la tardecita y a la noche, una invitación a cerrar el día
export function ClosingInvite({ date, phase }) {
  // null = no hay entrada todavía; undefined = cargando
  const entry = useLiveQuery(async () => (await getEntry(date)) ?? null, [date])
  if (phase !== 'evening' && phase !== 'night') return null
  if (entry === undefined) return null
  const closed = entry && (entry.good || entry.bad || entry.improve)
  if (closed) return null

  return (
    <Link to="/diario" className="card flex items-center gap-3 px-5 py-4">
      <Moon size={18} className="text-accent" />
      <span className="flex-1 text-sm">Cerrá el día: qué hiciste bien, qué mal y qué mejorás.</span>
    </Link>
  )
}
