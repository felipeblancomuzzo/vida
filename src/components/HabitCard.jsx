import { useLiveQuery } from 'dexie-react-hooks'
import { Check, Flame } from 'lucide-react'
import { getHabitDates, toggleHabitDay } from '../data/habits'
import { currentStreak, cleanDays, isScheduled } from '../lib/habitStats'
import { repeatLabel, WEEK, weekdayOf } from '../lib/repeat'
import { addDays } from '../lib/dates'

// Tarjeta de un hábito en la lista: racha, semana actual y botón de hoy
export default function HabitCard({ habit, today, onOpen }) {
  const logged = useLiveQuery(() => getHabitDates(habit.id), [habit.id])
  if (!logged) return null

  const avoid = habit.kind === 'avoid'
  const doneToday = logged.has(today)
  const scheduledToday = isScheduled(habit, today)

  const monday = addDays(today, -((weekdayOf(today) + 6) % 7))
  const week = WEEK.map((w, i) => ({ ...w, date: addDays(monday, i) }))

  return (
    <div className="card p-5">
      <div className="flex items-start gap-4">
        <button onClick={onOpen} className="flex-1 text-left">
          <p className="font-display text-xl leading-tight">{habit.title}</p>
          <p className="mt-1 text-xs text-ink-soft">
            {avoid ? 'Dejar' : repeatLabel(habit.days)}
          </p>
        </button>

        {avoid ? (
          <button onClick={onOpen} className="text-right">
            <p className="font-impact text-3xl">{cleanDays(habit, logged, today)}</p>
            <p className="text-[11px] text-ink-soft">días libre</p>
          </button>
        ) : (
          <button
            onClick={() => toggleHabitDay(habit.id, today)}
            disabled={!scheduledToday && !doneToday}
            aria-label={doneToday ? 'Desmarcar hoy' : 'Hecho hoy'}
            className={`grid size-11 shrink-0 place-items-center rounded-full border transition-colors disabled:opacity-25 ${
              doneToday ? 'border-accent bg-accent text-on-accent' : 'border-ink-soft/40 hover:border-accent'
            }`}
          >
            <Check size={18} strokeWidth={2.5} />
          </button>
        )}
      </div>

      {!avoid && (
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-1.5">
            {week.map(({ day, short, date }) => {
              const done = logged.has(date)
              const off = !isScheduled(habit, date) || date > today
              return (
                <span
                  key={day}
                  className={`grid size-7 place-items-center rounded-full text-[10px] ${
                    done ? 'bg-accent text-on-accent' : off ? 'text-ink-soft/40' : 'border border-card-line text-ink-soft'
                  } ${date === today ? 'ring-1 ring-accent/60 ring-offset-0' : ''}`}
                >
                  {short}
                </span>
              )
            })}
          </div>
          <span className="flex items-center gap-1 text-sm">
            <Flame size={14} className="text-accent" />
            <span className="font-impact text-lg">{currentStreak(habit, logged, today)}</span>
          </span>
        </div>
      )}
    </div>
  )
}
