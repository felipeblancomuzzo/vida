import { useEffect, useRef, useState } from 'react'
import SessionShell, { Chips } from './SessionShell'
import { DoneMessage, mmss, useElapsed } from './TimerSession'
import { BREATH_PATTERNS, BREATH_LABELS } from '../../content/meditations'
import { playSoftTone, vibrate } from '../../lib/sound'
import { saveSession } from '../../data/meditation'
import { speak, stopSpeaking, voiceSupported } from '../../lib/voice'

const LENGTHS = [1, 3, 5, 10]
const TONES = { in: 392, hold: 440, out: 330, holdOut: 294 }

export default function BreathSession({ onClose }) {
  const [patternId, setPatternId] = useState('calm')
  const [minutes, setMinutes] = useState(3)
  const [sound, setSound] = useState(voiceSupported() ? 'voice' : 'tone') // voice | tone | none
  const [stage, setStage] = useState('setup')
  const [doneMinutes, setDoneMinutes] = useState(0)
  const elapsed = useElapsed(stage === 'running')
  const pattern = BREATH_PATTERNS.find((p) => p.id === patternId)
  const total = minutes * 60

  // En qué paso del ciclo estamos y cuánto lleva
  const cycle = pattern.steps.reduce((a, [, s]) => a + s, 0)
  let t = elapsed % cycle
  let index = 0
  while (index < pattern.steps.length - 1 && t >= pattern.steps[index][1]) t -= pattern.steps[index++][1]
  const [phase, length] = pattern.steps[index]

  // Tamaño del círculo: crece al inhalar, se queda al sostener, baja al exhalar
  const scale = phase === 'in' ? 0.55 + 0.45 * (t / length) : phase === 'hold' ? 1 : phase === 'out' ? 1 - 0.45 * (t / length) : 0.55

  const lastStep = useRef(-1)
  useEffect(() => {
    if (stage !== 'running') return
    const step = Math.floor(elapsed / cycle) * pattern.steps.length + index
    if (step !== lastStep.current) {
      lastStep.current = step
      if (sound === 'tone') playSoftTone(TONES[phase])
      if (sound === 'voice' && step > 0) speak(BREATH_LABELS[phase], { rate: 0.85 })
      vibrate(20)
    }
  }, [elapsed, stage]) // eslint-disable-line react-hooks/exhaustive-deps

  async function finish(completed) {
    stopSpeaking()
    const mins = completed ? minutes : elapsed / 60
    setDoneMinutes(mins)
    if (mins >= 1) {
      await saveSession({ kind: 'breath', minutes: Math.round(mins) })
      setStage('done')
    } else onClose()
  }

  useEffect(() => {
    if (stage === 'running' && elapsed >= total) finish(true)
  }, [elapsed]) // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === 'done') {
    return (
      <SessionShell title="Respirar" onClose={onClose}>
        <DoneMessage minutes={doneMinutes} onClose={onClose} />
      </SessionShell>
    )
  }

  if (stage === 'setup') {
    return (
      <SessionShell title="Respirar" onClose={onClose}>
        <div className="flex flex-1 flex-col justify-center gap-8">
          <p className="font-display text-4xl leading-tight">Volvé a tu respiración.</p>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Ritmo</p>
            <Chips options={BREATH_PATTERNS.map((p) => [p.id, p.label])} value={patternId} onChange={setPatternId} />
            <p className="text-sm text-ink-soft">{pattern.detail}</p>
          </div>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Duración</p>
            <Chips options={LENGTHS.map((d) => [d, `${d} min`])} value={minutes} onChange={setMinutes} />
          </div>
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">Guía</p>
            <Chips
              options={[
                ...(voiceSupported() ? [['voice', 'Voz']] : []),
                ['tone', 'Tono'],
                ['none', 'Silencio'],
              ]}
              value={sound}
              onChange={setSound}
            />
          </div>
        </div>
        <button
          onClick={() => {
            // iPhone habilita la voz solo si se usa dentro de un toque
            if (sound === 'voice') speak(BREATH_LABELS[pattern.steps[0][0]], { rate: 0.85 })
            setStage('running')
          }}
          className="w-full rounded-full bg-accent py-3.5 text-on-accent">
          Comenzar
        </button>
      </SessionShell>
    )
  }

  return (
    <SessionShell title="Respirar" onClose={() => finish(false)}>
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative grid size-72 place-items-center">
          <div
            className="absolute inset-0 rounded-full border border-accent/40 bg-accent/15 blur-[1px]"
            style={{ transform: `scale(${scale})`, transition: 'transform 250ms linear' }}
          />
          <div
            className="absolute inset-8 rounded-full bg-accent/25 blur-2xl"
            style={{ transform: `scale(${scale})`, transition: 'transform 250ms linear' }}
          />
          <div className="relative text-center">
            <p className="font-display text-4xl">{BREATH_LABELS[phase]}</p>
            <p className="mt-2 font-impact text-4xl text-ink-soft">{Math.ceil(length - t)}</p>
          </div>
        </div>
        <p className="mt-10 text-sm tabular-nums text-ink-soft">{mmss(Math.max(0, total - elapsed))}</p>
      </div>
      <button onClick={() => finish(false)} className="w-full rounded-full border border-card-line py-3">
        Terminar
      </button>
    </SessionShell>
  )
}
