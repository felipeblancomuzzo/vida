import { Check, X } from 'lucide-react'
import { toggleTask, deleteTask } from '../data/tasks'

export default function TaskItem({ task }) {
  const done = Boolean(task.done)

  return (
    <li className="group flex items-center gap-3 py-3">
      <button
        onClick={() => toggleTask(task)}
        aria-label={done ? 'Marcar como pendiente' : 'Marcar como hecha'}
        className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors ${
          done ? 'border-accent bg-accent text-white' : 'border-ink-soft/50 hover:border-accent'
        }`}
      >
        {done && <Check size={14} strokeWidth={2.5} />}
      </button>

      <span className={`flex-1 transition-opacity ${done ? 'line-through opacity-45' : ''}`}>
        {task.title}
      </span>

      <button
        onClick={() => deleteTask(task.id)}
        aria-label="Borrar tarea"
        className="text-ink-soft opacity-40 transition-opacity hover:opacity-100 md:opacity-0 md:group-hover:opacity-100"
      >
        <X size={16} />
      </button>
    </li>
  )
}
