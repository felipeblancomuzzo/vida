import { addDays } from '../lib/dates'
import { weekdayOf } from '../lib/repeat'
import { isScheduled } from '../lib/habitStats'

const WEEKS = 53

// Mapa de calor del último año: una columna por semana (lunes arriba), un cuadradito por día
export default function YearHeatmap({ habit, logged, today }) {
  const todayIdx = (weekdayOf(today) + 6) % 7 // lunes = 0
  const start = addDays(today, -(todayIdx + (WEEKS - 1) * 7))
  const avoid = habit.kind === 'avoid'

  const cells = []
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = addDays(start, i)
    let cls = 'bg-ink-soft/10'
    if (d > today) cls = 'bg-transparent'
    else if (d < habit.startDate) cls = 'bg-ink-soft/5'
    else if (avoid) cls = logged.has(d) ? 'bg-ink-soft/60' : 'bg-accent/70'
    else if (logged.has(d)) cls = 'bg-accent'
    else if (!isScheduled(habit, d)) cls = 'bg-ink-soft/5'
    cells.push(<span key={d} title={d} className={`aspect-square rounded-[2px] ${cls}`} />)
  }

  return (
    <div>
      <div
        className="grid gap-[2px]"
        style={{ gridTemplateColumns: `repeat(${WEEKS}, 1fr)`, gridTemplateRows: 'repeat(7, auto)', gridAutoFlow: 'column' }}
      >
        {cells}
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-ink-soft">
        <span>Hace un año</span>
        <span className="flex items-center gap-1.5">
          <span className={`size-2 rounded-[2px] ${avoid ? 'bg-accent/70' : 'bg-accent'}`} />
          {avoid ? 'Libre' : 'Hecho'}
          {avoid && (
            <>
              <span className="ml-2 size-2 rounded-[2px] bg-ink-soft/60" />
              Recaída
            </>
          )}
        </span>
        <span>Hoy</span>
      </div>
    </div>
  )
}
