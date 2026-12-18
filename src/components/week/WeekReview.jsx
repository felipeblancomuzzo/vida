import { useEffect, useState } from 'react'
import AutoTextarea from '../AutoTextarea'
import { getReview, saveReview, weekStart } from '../../data/weekly'
import { useAutosave } from '../../hooks/useAutosave'
import { todayKey } from '../../lib/dates'

const FIELDS = [
  { key: 'good', label: 'Lo que salió bien', placeholder: 'Lo que tu yo de dentro de 10 años celebraría.' },
  { key: 'grateful', label: 'Lo que agradezco', placeholder: 'Personas, momentos, cosas simples.' },
  { key: 'next', label: 'Para la semana que viene', placeholder: 'Una o dos cosas, no más.' },
]

// Revisión de la semana: se guarda sola, una por semana
export default function WeekReview() {
  const week = weekStart(todayKey())
  const [initial, setInitial] = useState(null)

  useEffect(() => {
    getReview(week).then((r) => setInitial(r ?? {}))
  }, [week])

  if (!initial) return null
  return <Fields key={week} week={week} initial={initial} />
}

function Fields({ week, initial }) {
  const [review, setReview] = useState({
    good: initial.good ?? '',
    grateful: initial.grateful ?? '',
    next: initial.next ?? '',
  })
  useAutosave(review, (value) => saveReview(week, value))

  return (
    <div className="space-y-5">
      {FIELDS.map((f) => (
        <label key={f.key} className="block border-b border-card-line pb-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-accent">{f.label}</span>
          <AutoTextarea
            value={review[f.key]}
            onChange={(v) => setReview((r) => ({ ...r, [f.key]: v }))}
            placeholder={f.placeholder}
            className="mt-2"
          />
        </label>
      ))}
      <p className="text-[11px] text-ink-soft">Se guarda solo.</p>
    </div>
  )
}
