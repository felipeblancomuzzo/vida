import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Plus } from 'lucide-react'
import { addTask, getTasksForDate } from '../data/tasks'
import TaskItem from './TaskItem'

export default function TaskList({ date }) {
  const [title, setTitle] = useState('')
  const all = useLiveQuery(() => getTasksForDate(date), [date])
  const tasks = all?.filter((t) => !t.time)
  const hasTimed = all?.some((t) => t.time)

  const pending = tasks?.filter((t) => !t.done).length ?? 0

  async function handleSubmit(e) {
    e.preventDefault()
    await addTask(title, date)
    setTitle('')
  }

  return (
    <div className="card p-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl">{hasTimed ? 'Sin hora' : 'Tareas'}</h2>
        {tasks?.length > 0 && (
          <span className="text-xs text-ink-soft">
            {pending === 0 ? 'Todo hecho' : `${pending} pendiente${pending > 1 ? 's' : ''}`}
          </span>
        )}
      </div>

      {tasks?.length > 0 && (
        <ul className="mt-2 divide-y divide-card-line">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2 rounded-full border border-card-line bg-card px-4 py-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="¿Qué vas a hacer hoy?"
          className="flex-1 bg-transparent text-base outline-none placeholder:text-ink-soft/70"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          aria-label="Agregar tarea"
          className="grid size-8 place-items-center rounded-full bg-accent text-on-accent transition-opacity disabled:opacity-30"
        >
          <Plus size={16} />
        </button>
      </form>
    </div>
  )
}
