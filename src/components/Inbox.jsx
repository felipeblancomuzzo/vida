import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Inbox as InboxIcon, X } from 'lucide-react'
import Sheet from './Sheet'
import { getInbox, moveTask, deleteTask } from '../data/tasks'
import { toDateKey, addDays } from '../lib/dates'

// Botón "Bandeja" + hoja con las tareas sin fecha, para decidir cuándo hacerlas
export default function Inbox() {
  const tasks = useLiveQuery(getInbox, [])
  const [open, setOpen] = useState(false)

  if (!tasks?.length) return null

  const today = toDateKey()

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="card flex w-full items-center gap-3 px-5 py-3.5 text-left"
      >
        <InboxIcon size={18} className="text-accent" />
        <span className="flex-1 text-sm">Bandeja de entrada</span>
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs text-on-accent">{tasks.length}</span>
      </button>

      {open && (
        <Sheet title="Bandeja" onClose={() => setOpen(false)}>
          <p className="mt-1 text-sm text-ink-soft">Lo que anotaste sin fecha. Decidí cuándo hacerlo.</p>

          <ul className="mt-3 max-h-[55vh] divide-y divide-card-line overflow-y-auto">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center gap-2 py-3">
                <span className="flex-1">{task.title}</span>
                <button
                  onClick={() => moveTask(task.id, today)}
                  className="rounded-full border border-card-line px-3 py-1 text-xs text-ink-soft hover:border-accent"
                >
                  Hoy
                </button>
                <button
                  onClick={() => moveTask(task.id, addDays(today, 1))}
                  className="rounded-full border border-card-line px-3 py-1 text-xs text-ink-soft hover:border-accent"
                >
                  Mañana
                </button>
                <button onClick={() => deleteTask(task)} aria-label="Borrar" className="p-1 text-ink-soft opacity-60">
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        </Sheet>
      )}
    </>
  )
}
