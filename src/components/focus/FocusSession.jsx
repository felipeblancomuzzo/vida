import { useEffect, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check } from 'lucide-react'
import SessionShell, { Chips } from '../meditation/SessionShell'
import { Ring, mmss, useElapsed } from '../meditation/TimerSession'
import AutoTextarea from '../AutoTextarea'
import { getTasksForDate, toggleTask } from '../../data/tasks'
import { saveFocus } from '../../data/focus'
import { playBell, playSoftTone, startAmbient, vibrate, AMBIENTS } from '../../lib/sound'
import { todayKey } from '../../lib/dates'

const WORK = [25, 50, 90]
const BREAK = [5, 10, 15]

// Pomodoro: bloques de foco con descansos, vinculados a una tarea y a una intención
export default function FocusSession({ taskId: initialTask = null, onClose }) {
  const tasks = useLiveQuery(() => getTasksForDate(todayKey()), []) ?? []
  const pending = tasks.filter((t) => !t.done)
  const [taskId, setTaskId] = useState(initialTask)
  const [intention, setIntention] = useState('')
  const [work, setWork] = useState(25)
  const [rest, setRest] = useState(5)
  const [ambient, setAmbient] = useState('none')
  const [stage, setStage] = useState('setup') // setup | work | break | between | done
  const [block, setBlock] = useState(1)
  const [total, setTotal] = useState(0)
  const ambientRef = useRef(null)
  const task = tasks.find((t) => t.id === taskId)

  useEffect(() => () => ambientRef.current?.stop(), [])

  function startWork() {
    playBell({ volume: 0.25 })
    if (!ambientRef.current) ambientRef.current = startAmbient(ambient, 0.8)
    setStage('work')
  }

  async function workDone(minutes, completed) {
    if (minutes >= 1) {
      await saveFocus({ minutes: Math.round(minutes), taskId, intention: intention.trim() })
      setTotal((t) => t + Math.round(minutes))
    }
    if (completed) {
      playBell({ pitch: 262 })
      vibrate(200)
      setStage('break')
    } else finish()
  }

  function breakDone() {
    playSoftTone(440)
    vibrate(120)
    setStage('between')
  }

  function finish() {
    ambientRef.current?.stop()
    ambientRef.current = null
    setStage('done')
  }

  if (stage === 'setup') {
    return (
      <SessionShell title="Foco" onClose={onClose}>
        <div className="flex flex-1 flex-col gap-7 pt-6">
          <p className="font-display text-4xl leading-tight">Una cosa a la vez.</p>

          <div className="space-y-3">
            <p className="text-sm text-ink-soft">¿En qué te vas a enfocar?</p>
            <div className="flex flex-wrap gap-2">
              <TaskChip active={taskId === null} onClick={() => setTaskId(null)} label="Sin tarea" />
              {pending.map((t) => (
                <TaskChip key={t.id} active={taskId === t.id} onClick={() => setTaskId(t.id)} label={t.title} />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-ink-soft">Intención</p>
            <div className="rounded-2xl border border-card-line bg-card px-4 py-3">
              <AutoTextarea
                value={intention}
                onChange={setIntention}
                placeholder="¿Para qué lo hacés? ¿Qué haría tu yo de dentro de 10 años?"
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Foco</p>
            <Chips options={WORK.map((m) => [m, `${m} min`])} value={work} onChange={setWork} />
          </div>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Descanso</p>
            <Chips options={BREAK.map((m) => [m, `${m} min`])} value={rest} onChange={setRest} />
          </div>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Sonido de fondo</p>
            <Chips options={AMBIENTS.map((a) => [a.id, a.label])} value={ambient} onChange={setAmbient} />
          </div>
        </div>
        <button onClick={startWork} className="mt-6 w-full rounded-full bg-accent py-3.5 text-on-accent">
          Empezar
        </button>
      </SessionShell>
    )
  }

  if (stage === 'done') {
    return (
      <SessionShell title="Foco" onClose={onClose}>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="font-impact text-6xl">{total}</p>
          <p className="mt-2 text-ink-soft">{total === 1 ? 'minuto de foco' : 'minutos de foco'}</p>
          <p className="mt-6 max-w-xs">Una cosa a la vez, bien hecha. Así se construye tu yo de dentro de 10 años.</p>
          {task && !task.done && (
            <button
              onClick={() => toggleTask(task).then(onClose)}
              className="mt-8 flex items-center gap-2 rounded-full border border-card-line px-5 py-2.5 text-sm"
            >
              <Check size={16} /> Marcar “{task.title}” como hecha
            </button>
          )}
          <button onClick={onClose} className="mt-4 rounded-full bg-accent px-6 py-2.5 text-on-accent">
            Volver
          </button>
        </div>
      </SessionShell>
    )
  }

  if (stage === 'between') {
    return (
      <SessionShell title="Foco" onClose={finish}>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="font-display text-4xl">Descanso terminado.</p>
          <p className="mt-3 text-ink-soft">Llevás {total} min de foco. ¿Otro bloque?</p>
        </div>
        <div className="flex gap-3">
          <button onClick={finish} className="flex-1 rounded-full border border-card-line py-3">
            Terminar
          </button>
          <button
            onClick={() => {
              setBlock((b) => b + 1)
              startWork()
            }}
            className="flex-1 rounded-full bg-accent py-3 text-on-accent"
          >
            Otro bloque
          </button>
        </div>
      </SessionShell>
    )
  }

  const isWork = stage === 'work'
  return (
    <Countdown
      key={`${stage}-${block}`}
      seconds={(isWork ? work : rest) * 60}
      label={isWork ? `Bloque ${block}` : 'Descanso'}
      subtitle={isWork ? task?.title ?? intention.trim() : 'Levantate, estirate, tomá agua.'}
      onComplete={(elapsedMin) => (isWork ? workDone(elapsedMin, true) : breakDone())}
      onStop={(elapsedMin) => (isWork ? workDone(elapsedMin, false) : breakDone())}
      stopLabel={isWork ? 'Terminar' : 'Saltar descanso'}
    />
  )
}

function Countdown({ seconds, label, subtitle, onComplete, onStop, stopLabel }) {
  const [paused, setPaused] = useState(false)
  const elapsed = useElapsed(!paused)
  const done = useRef(false)

  useEffect(() => {
    if (!done.current && elapsed >= seconds) {
      done.current = true
      onComplete(seconds / 60)
    }
  }, [elapsed]) // eslint-disable-line react-hooks/exhaustive-deps

  const stop = () => {
    if (done.current) return
    done.current = true
    onStop(elapsed / 60)
  }

  return (
    <SessionShell title="Foco" onClose={stop}>
      <div className="flex flex-1 flex-col items-center justify-center">
        <Ring progress={Math.min(1, elapsed / seconds)}>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">{label}</p>
          <p className="mt-2 font-impact text-7xl">{mmss(Math.max(0, seconds - elapsed))}</p>
          <p className="mt-2 text-sm text-ink-soft">{paused ? 'En pausa' : ' '}</p>
        </Ring>
        {subtitle && <p className="mt-8 max-w-xs text-center font-display text-xl leading-snug">{subtitle}</p>}
      </div>
      <div className="flex gap-3">
        <button onClick={() => setPaused((p) => !p)} className="flex-1 rounded-full border border-card-line py-3">
          {paused ? 'Seguir' : 'Pausar'}
        </button>
        <button onClick={stop} className="flex-1 rounded-full bg-accent py-3 text-on-accent">
          {stopLabel}
        </button>
      </div>
    </SessionShell>
  )
}

function TaskChip({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`max-w-full truncate rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
      }`}
    >
      {label}
    </button>
  )
}
