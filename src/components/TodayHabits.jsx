import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { getHabits, getLoggedOn, toggleHabitDay } from '../data/habits'
import { isScheduled } from '../lib/habitStats'

// Hábitos que tocan hoy, para tildarlos desde Hoy con un toque
export default function TodayHabits({ date }) {
  const habits = useLiveQuery(getHabits, [])
  const logged = useLiveQuery(() => getLoggedOn(date), [date])

  if (!habits || !logged) return null
  const todays = habits.filter((h) => h.kind !== 'avoid' && isScheduled(h, date))
  if (!todays.length) return null

  const done = todays.filter((h) => logged.has(h.id)).length

  return (
    <div className="card p-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl">Hábitos</h2>
        <Link to="/habitos" className="text-xs text-ink-soft">
          {done} de {todays.length}
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {todays.map((h) => {
          const isDone = logged.has(h.id)
          return (
            <button
              key={h.id}
              onClick={() => toggleHabitDay(h.id, date)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                isDone ? 'border-accent bg-accent text-on-accent' : 'border-card-line'
              }`}
            >
              {isDone && <Check size={14} strokeWidth={2.5} />}
              {h.title}
            </button>
          )
        })}
      </div>
    </div>
  )
}
