import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check, Repeat } from 'lucide-react'
import { getTasksForDate, toggleTask } from '../data/tasks'
import { timeToMinutes, minutesToTime, formatDuration, toDateKey } from '../lib/dates'
import TaskSheet from './TaskSheet'

function useNowMinutes() {
  const [now, setNow] = useState(() => {
    const d = new Date()
    return d.getHours() * 60 + d.getMinutes()
  })
  useEffect(() => {
    const id = setInterval(() => {
      const d = new Date()
      setNow(d.getHours() * 60 + d.getMinutes())
    }, 30_000)
    return () => clearInterval(id)
  }, [])
  return now
}

// Línea del día: tareas con hora, en orden, con su duración y la marca de "ahora"
export default function Timeline({ date }) {
  const tasks = useLiveQuery(() => getTasksForDate(date), [date])
  const now = useNowMinutes()
  const [editing, setEditing] = useState(null)

  const timed = (tasks ?? [])
    .filter((t) => t.time)
    .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time))

  if (!timed.length) return null

  const isToday = date === toDateKey()
  const nowIndex = timed.findIndex((t) => timeToMinutes(t.time) > now)
  const markerAt = !isToday ? -1 : nowIndex === -1 ? timed.length : nowIndex

  return (
    <div className="card p-5">
      <h2 className="font-display text-2xl">Tu día</h2>

      <ol className="mt-4">
        {timed.map((task, i) => {
          const start = timeToMinutes(task.time)
          const end = start + (task.duration ?? 30)
          const running = isToday && now >= start && now < end && !task.done
          const done = Boolean(task.done)

          return (
            <li key={task.id}>
              {i === markerAt && <NowMarker now={now} />}

              <div className="flex gap-3">
                <span className="w-11 shrink-0 pt-3 text-right text-xs tabular-nums text-ink-soft">
                  {minutesToTime(start)}
                </span>

                <div className="relative flex flex-col items-center">
                  <span className={`mt-3.5 size-2 rounded-full ${done ? 'bg-ink-soft/40' : 'bg-accent'}`} />
                  {i < timed.length - 1 && <span className="w-px flex-1 bg-card-line" />}
                </div>

                <div
                  className={`mb-2 flex flex-1 items-start gap-3 rounded-2xl border px-3 py-2.5 transition-colors ${
                    running ? 'border-accent/70 bg-accent/15' : 'border-card-line bg-card'
                  }`}
                  style={{ minHeight: Math.max(48, Math.min((task.duration ?? 30) * 1.1, 140)) }}
                >
                  <button
                    onClick={() => toggleTask(task)}
                    aria-label={done ? 'Marcar como pendiente' : 'Marcar como hecha'}
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                      done ? 'border-accent bg-accent text-on-accent' : 'border-ink-soft/50 hover:border-accent'
                    }`}
                  >
                    {done && <Check size={12} strokeWidth={2.5} />}
                  </button>

                  <button onClick={() => setEditing(task)} className="flex-1 text-left">
                    <p className={done ? 'line-through opacity-45' : ''}>
                      {task.title}
                      {task.routineId && <Repeat size={12} className="ml-1.5 inline text-ink-soft" aria-label="Se repite" />}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {minutesToTime(start)} – {minutesToTime(end)} · {formatDuration(task.duration ?? 30)}
                      {running && <span className="ml-1 text-accent">· ahora</span>}
                    </p>
                  </button>
                </div>
              </div>
            </li>
          )
        })}
        {markerAt === timed.length && <NowMarker now={now} />}
      </ol>

      {editing && <TaskSheet task={editing} onClose={() => setEditing(null)} />}
    </div>
  )
}

function NowMarker({ now }) {
  return (
    <div className="my-1 flex items-center gap-3">
      <span className="w-11 shrink-0 text-right text-xs font-medium tabular-nums text-accent">{minutesToTime(now)}</span>
      <span className="h-px flex-1 bg-accent/70" />
    </div>
  )
}
