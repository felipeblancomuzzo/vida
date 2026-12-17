import { ChevronLeft, ChevronRight } from 'lucide-react'
import { WEEK } from '../lib/repeat'

function monthInfo(month) {
  const [y, m] = month.split('-').map(Number)
  const first = new Date(y, m - 1, 1)
  const daysInMonth = new Date(y, m, 0).getDate()
  const offset = (first.getDay() + 6) % 7 // lunes = 0
  const title = first.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })
  return { y, m, daysInMonth, offset, title }
}

export function shiftMonth(month, delta) {
  const [y, m] = month.split('-').map(Number)
  const d = new Date(y, m - 1 + delta, 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

// Calendario mensual: los días con entrada tienen un punto (más intenso cuanto mejor el ánimo)
export default function MonthCalendar({ month, onMonth, entries, today, onSelect }) {
  const { daysInMonth, offset, title } = monthInfo(month)
  const byDate = new Map(entries.map((e) => [e.date, e]))

  return (
    <div>
      <div className="flex items-center justify-between">
        <button onClick={() => onMonth(shiftMonth(month, -1))} aria-label="Mes anterior" className="p-1 text-ink-soft">
          <ChevronLeft size={18} />
        </button>
        <p className="text-sm first-letter:uppercase">{title}</p>
        <button
          onClick={() => onMonth(shiftMonth(month, 1))}
          disabled={month >= today.slice(0, 7)}
          aria-label="Mes siguiente"
          className="p-1 text-ink-soft disabled:opacity-20"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
        {WEEK.map((w) => (
          <span key={w.day} className="pb-1 text-[10px] text-ink-soft">
            {w.short}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={`e${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const date = `${month}-${String(i + 1).padStart(2, '0')}`
          const entry = byDate.get(date)
          const future = date > today
          return (
            <button
              key={date}
              disabled={future}
              onClick={() => onSelect(date)}
              className={`mx-auto flex size-9 flex-col items-center justify-center rounded-full text-sm transition-colors disabled:opacity-25 ${
                date === today ? 'ring-1 ring-accent/70' : ''
              } ${entry ? 'hover:bg-card' : 'text-ink-soft'}`}
            >
              {i + 1}
              <span
                className="mt-0.5 size-1 rounded-full bg-accent"
                style={{ opacity: entry ? 0.35 + ((entry.mood ?? 3) / 5) * 0.65 : 0 }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
