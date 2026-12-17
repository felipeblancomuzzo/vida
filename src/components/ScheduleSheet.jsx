import { useState } from 'react'
import Sheet from './Sheet'
import TimeFields from './TimeFields'
import { scheduleTask } from '../data/tasks'

// Poner, cambiar o quitar la hora de una tarea
export default function ScheduleSheet({ task, onClose }) {
  const [time, setTime] = useState(task.time ?? null)
  const [duration, setDuration] = useState(task.duration ?? 30)

  async function save() {
    await scheduleTask(task.id, time, duration)
    onClose()
  }

  async function clear() {
    await scheduleTask(task.id, null, null)
    onClose()
  }

  return (
    <Sheet title="Horario" onClose={onClose}>
      <p className="mt-1 text-sm text-ink-soft truncate">{task.title}</p>

      <div className="mt-5">
        <TimeFields time={time} duration={duration} onTime={setTime} onDuration={setDuration} />
      </div>

      <div className="mt-6 flex items-center justify-between">
        {task.time ? (
          <button type="button" onClick={clear} className="text-sm text-ink-soft underline underline-offset-4">
            Quitar hora
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={save}
          disabled={!time}
          className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent transition-opacity disabled:opacity-30"
        >
          Guardar
        </button>
      </div>
    </Sheet>
  )
}
