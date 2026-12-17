import { useState } from 'react'
import { Check, X, ArrowRight, Clock, Repeat } from 'lucide-react'
import { toggleTask, deleteTask, renameTask, moveTask } from '../data/tasks'
import { addDays } from '../lib/dates'
import TaskSheet from './TaskSheet'

export default function TaskItem({ task }) {
  const done = Boolean(task.done)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const [scheduling, setScheduling] = useState(false)

  function startEditing() {
    setDraft(task.title)
    setEditing(true)
  }

  async function save() {
    if (draft.trim() && draft.trim() !== task.title) await renameTask(task.id, draft)
    setEditing(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter') save()
    if (e.key === 'Escape') setEditing(false)
  }

  return (
    <li className="group flex items-center gap-3 py-3">
      <button
        onClick={() => toggleTask(task)}
        aria-label={done ? 'Marcar como pendiente' : 'Marcar como hecha'}
        className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors ${
          done ? 'border-accent bg-accent text-on-accent' : 'border-ink-soft/50 hover:border-accent'
        }`}
      >
        {done && <Check size={14} strokeWidth={2.5} />}
      </button>

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={handleKey}
          className="flex-1 bg-transparent outline-none border-b border-accent/60 pb-0.5"
        />
      ) : (
        <button
          onClick={startEditing}
          className={`flex-1 text-left transition-opacity ${done ? 'line-through opacity-45' : ''}`}
        >
          {task.title}
          {task.routineId && <Repeat size={12} className="ml-1.5 inline text-ink-soft" aria-label="Se repite" />}
        </button>
      )}

      {!done && !editing && (
        <button
          onClick={() => setScheduling(true)}
          aria-label="Hora y repetición"
          title="Hora y repetición"
          className="text-ink-soft opacity-40 transition-opacity hover:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <Clock size={16} />
        </button>
      )}

      {!done && !editing && (
        <button
          onClick={() => moveTask(task.id, addDays(task.date, 1))}
          aria-label="Pasar a mañana"
          title="Pasar a mañana"
          className="text-ink-soft opacity-40 transition-opacity hover:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <ArrowRight size={16} />
        </button>
      )}

      {!editing && (
        <button
          onClick={() => deleteTask(task)}
          aria-label="Borrar tarea"
          title="Borrar"
          className="text-ink-soft opacity-40 transition-opacity hover:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <X size={16} />
        </button>
      )}

      {scheduling && <TaskSheet task={task} onClose={() => setScheduling(false)} />}
    </li>
  )
}
