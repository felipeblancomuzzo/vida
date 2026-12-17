import { useEffect, useRef, useState } from 'react'
import SessionShell, { Chips } from './SessionShell'
import { playBell, startAmbient, AMBIENTS } from '../../lib/sound'
import { saveSession } from '../../data/meditation'

const DURATIONS = [3, 5, 10, 15, 20, 30]

export const mmss = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`

// Reloj que no se atrasa: mide el tiempo real transcurrido y permite pausar
export function useElapsed(running) {
  const [elapsed, setElapsed] = useState(0)
  const base = useRef(0)
  const startedAt = useRef(null)

  useEffect(() => {
    if (!running) {
      if (startedAt.current) base.current += (Date.now() - startedAt.current) / 1000
      startedAt.current = null
      return
    }
    startedAt.current = Date.now()
    const id = setInterval(() => setElapsed(base.current + (Date.now() - startedAt.current) / 1000), 250)
    return () => clearInterval(id)
  }, [running])

  return elapsed
}

export function Ring({ progress, children }) {
  const r = 120
  const c = 2 * Math.PI * r
  return (
    <div className="relative mx-auto grid size-72 place-items-center">
      <svg viewBox="0 0 260 260" className="absolute inset-0 -rotate-90">
        <circle cx="130" cy="130" r={r} fill="none" stroke="var(--card-line)" strokeWidth="2" />
        <circle
          cx="130"
          cy="130"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <div className="text-center">{children}</div>
    </div>
  )
}

export function DoneMessage({ minutes, onClose }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p className="font-display text-4xl">Bien hecho.</p>
      <p className="mt-3 text-ink-soft">{Math.max(1, Math.round(minutes))} min para vos. Tu yo de dentro de 10 años lo agradece.</p>
      <button onClick={onClose} className="mt-10 rounded-full bg-accent px-6 py-2.5 text-on-accent">
        Volver
      </button>
    </div>
  )
}

export default function TimerSession({ onClose }) {
  const [minutes, setMinutes] = useState(10)
  const [ambient, setAmbient] = useState('none')
  const [stage, setStage] = useState('setup') // setup | running | done
  const [doneMinutes, setDoneMinutes] = useState(0)
  const [paused, setPaused] = useState(false)
  const elapsed = useElapsed(stage === 'running' && !paused)
  const ambientRef = useRef(null)
  const total = minutes * 60

  function start() {
    playBell()
    ambientRef.current = startAmbient(ambient)
    setStage('running')
  }

  async function finish(completed) {
    ambientRef.current?.stop()
    if (completed) playBell({ pitch: 196 })
    const mins = completed ? minutes : elapsed / 60
    setDoneMinutes(mins)
    if (mins >= 1) await saveSession({ kind: 'silence', minutes: Math.round(mins) })
    if (completed || mins >= 1) setStage('done')
    else onClose()
  }

  useEffect(() => {
    if (stage === 'running' && elapsed >= total) finish(true)
  }, [elapsed]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => ambientRef.current?.stop(), [])

  if (stage === 'done') {
    return (
      <SessionShell title="Silencio" onClose={onClose}>
        <DoneMessage minutes={doneMinutes} onClose={onClose} />
      </SessionShell>
    )
  }

  if (stage === 'setup') {
    return (
      <SessionShell title="Silencio" onClose={onClose}>
        <div className="flex flex-1 flex-col justify-center gap-8">
          <p className="font-display text-4xl leading-tight">Un momento de quietud.</p>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Duración</p>
            <Chips options={DURATIONS.map((d) => [d, `${d} min`])} value={minutes} onChange={setMinutes} />
          </div>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Sonido de fondo</p>
            <Chips options={AMBIENTS.map((a) => [a.id, a.label])} value={ambient} onChange={setAmbient} />
          </div>
        </div>
        <button onClick={start} className="w-full rounded-full bg-accent py-3.5 text-on-accent">
          Comenzar
        </button>
      </SessionShell>
    )
  }

  return (
    <SessionShell title="Silencio" onClose={() => finish(false)}>
      <div className="flex flex-1 flex-col items-center justify-center">
        <Ring progress={Math.min(1, elapsed / total)}>
          <p className="font-display text-6xl tabular-nums">{mmss(Math.max(0, total - elapsed))}</p>
          <p className="mt-2 text-sm text-ink-soft">{paused ? 'En pausa' : 'Respirá'}</p>
        </Ring>
      </div>
      <div className="flex gap-3">
        <button onClick={() => setPaused((p) => !p)} className="flex-1 rounded-full border border-card-line py-3">
          {paused ? 'Seguir' : 'Pausar'}
        </button>
        <button onClick={() => finish(false)} className="flex-1 rounded-full bg-accent py-3 text-on-accent">
          Terminar
        </button>
      </div>
    </SessionShell>
  )
}
