import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Timer } from 'lucide-react'
import { getFocusForTask } from '../data/focus'
import { openFocus } from '../lib/focusStore'
import Sheet from './Sheet'
import TimeFields from './TimeFields'
import RepeatFields from './RepeatFields'
import AreaPicker from './AreaPicker'
import { scheduleTask, setTaskArea } from '../data/tasks'
import { getRoutine, makeRoutineFromTask, updateRoutine, stopRoutine } from '../data/routines'
import { weekdayOf, repeatLabel } from '../lib/repeat'

// Detalles de una tarea: hora, duración, repetición y área de Tu Árbol
export default function TaskSheet({ task, onClose }) {
  const [time, setTime] = useState(task.time ?? null)
  const [duration, setDuration] = useState(task.duration ?? 30)
  const [days, setDays] = useState([])
  const [routine, setRoutine] = useState(null)
  const [area, setArea] = useState(task.area ?? null)
  const focusMinutes = useLiveQuery(() => getFocusForTask(task.id), [task.id])

  useEffect(() => {
    if (!task.routineId) return
    getRoutine(task.routineId).then((r) => {
      if (!r) return
      setRoutine(r)
      setDays(r.days)
    })
  }, [task.routineId])

  async function save() {
    await scheduleTask(task.id, time, duration)
    await setTaskArea(task.id, area)
    const schedule = { time, duration: time ? duration : null, area }

    if (routine && days.length) await updateRoutine(routine.id, { days, ...schedule })
    else if (routine && !days.length) await stopRoutine(routine.id)
    else if (!routine && days.length && task.date) await makeRoutineFromTask({ ...task, ...schedule }, days)

    onClose()
  }

  return (
    <Sheet title="Detalles" onClose={onClose}>
      <p className="mt-1 truncate text-sm text-ink-soft">
        {task.title}
        {routine && <span> · {repeatLabel(routine.days)}</span>}
      </p>

      {!task.done && (
        <button
          type="button"
          onClick={() => {
            onClose()
            openFocus(task.id)
          }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-card-line py-2.5 text-sm"
        >
          <Timer size={16} className="text-accent" /> Enfocarme en esta tarea
          {focusMinutes > 0 && <span className="text-ink-soft">· {focusMinutes} min hasta ahora</span>}
        </button>
      )}

      <div className="mt-5">
        <TimeFields time={time} duration={duration} onTime={setTime} onDuration={setDuration} />
      </div>

      <div className="mt-5 border-t border-card-line pt-4">
        <AreaPicker value={area} onChange={setArea} />
      </div>

      {task.date && (
        <div className="mt-5 border-t border-card-line pt-4">
          <RepeatFields days={days} onChange={setDays} startDay={weekdayOf(task.date)} />
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        {task.time ? (
          <button
            type="button"
            onClick={() => setTime(null)}
            className="text-sm text-ink-soft underline underline-offset-4"
          >
            Quitar hora
          </button>
        ) : (
          <span />
        )}
        <button type="button" onClick={save} className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent">
          Guardar
        </button>
      </div>
    </Sheet>
  )
}
