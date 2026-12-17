import { useEffect, useState } from 'react'
import AutoTextarea from './AutoTextarea'
import { getEntry, saveEntry } from '../data/journal'
import { useAutosave } from '../hooks/useAutosave'
import { MOODS, CLOSING_FIELDS } from '../content/journalPrompts'

// Cierre del día de una fecha: ánimo + qué hice bien / mal / qué mejoro. Se guarda solo.
export default function JournalForm({ date, withIntention = false }) {
  const [initial, setInitial] = useState(null)

  useEffect(() => {
    let alive = true
    getEntry(date).then((e) => alive && setInitial(e ?? {}))
    return () => {
      alive = false
    }
  }, [date])

  if (!initial) return null
  return <Fields key={date} date={date} initial={initial} withIntention={withIntention} />
}

function Fields({ date, initial, withIntention }) {
  const [entry, setEntry] = useState({
    intention: initial.intention ?? '',
    good: initial.good ?? '',
    bad: initial.bad ?? '',
    improve: initial.improve ?? '',
    mood: initial.mood ?? null,
  })

  // Si no se muestra la intención, no se toca (se escribe a la mañana en Hoy)
  useAutosave(entry, ({ intention, ...rest }) => saveEntry(date, withIntention ? { intention, ...rest } : rest))

  const set = (key) => (value) => setEntry((e) => ({ ...e, [key]: value }))

  return (
    <div className="space-y-5">
      {withIntention && (
        <Field label="Intención">
          <AutoTextarea value={entry.intention} onChange={set('intention')} placeholder="Lo que te propusiste ese día." />
        </Field>
      )}

      <Field label="Cómo te sentiste">
        <div className="mt-1 flex gap-1.5">
          {MOODS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => set('mood')(entry.mood === m.value ? null : m.value)}
              className={`flex-1 rounded-full border py-1.5 text-xs transition-colors ${
                entry.mood === m.value ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </Field>

      {CLOSING_FIELDS.map((f) => (
        <Field key={f.key} label={f.label}>
          <AutoTextarea value={entry[f.key]} onChange={set(f.key)} placeholder={f.placeholder} />
        </Field>
      ))}
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block border-b border-card-line pb-3">
      <span className="text-[11px] uppercase tracking-[0.2em] text-accent">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  )
}
