import { useLiveQuery } from 'dexie-react-hooks'
import { getPendingBefore, moveTasks } from '../data/tasks'

// Aviso cuando quedaron tareas sin hacer de días anteriores
export default function PendingBanner({ date }) {
  const pending = useLiveQuery(() => getPendingBefore(date), [date])

  if (!pending?.length) return null

  const n = pending.length

  return (
    <div className="card flex items-center justify-between gap-4 px-5 py-4">
      <p className="text-sm text-ink-soft">
        {n === 1 ? 'Quedó 1 tarea' : `Quedaron ${n} tareas`} de días anteriores.
      </p>
      <button
        onClick={() => moveTasks(pending.map((t) => t.id), date)}
        className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-sm text-on-accent"
      >
        Traer a hoy
      </button>
    </div>
  )
}
