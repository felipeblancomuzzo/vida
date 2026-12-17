import { useEffect, useRef, useState } from 'react'
import SessionShell from './SessionShell'
import { DoneMessage, useElapsed } from './TimerSession'
import { VIEW_FROM_ABOVE } from '../../content/meditations'
import { playBell, startAmbient } from '../../lib/sound'
import { saveSession } from '../../data/meditation'
import VoicePicker from './VoicePicker'
import { speak, stopSpeaking, voiceSupported } from '../../lib/voice'

const STEP_SECONDS = 32

// Meditación guiada: una frase cada 32 segundos, leída por una voz calma, y círculos que se alejan
export default function ViewFromAbove({ onClose }) {
  const [stage, setStage] = useState('setup')
  const elapsed = useElapsed(stage === 'running')
  const ambientRef = useRef(null)
  const [voiceOn, setVoiceOn] = useState(voiceSupported())
  const [voice, setVoice] = useState(null)
  const step = Math.min(VIEW_FROM_ABOVE.length - 1, Math.floor(elapsed / STEP_SECONDS))
  const total = VIEW_FROM_ABOVE.length * STEP_SECONDS
  // Hasta la mitad se aleja; después vuelve
  const turn = VIEW_FROM_ABOVE.length - 3
  const distance = step <= turn ? step / turn : 1 - (step - turn) / 2

  function start() {
    playBell()
    ambientRef.current = startAmbient('wind', voiceOn ? 0.45 : 1)
    // La primera frase se dice dentro del toque en "Comenzar" (iPhone lo exige para habilitar la voz)
    if (voiceOn) speak(VIEW_FROM_ABOVE[0], { voice })
    setStage('running')
  }

  async function finish(completed) {
    ambientRef.current?.stop()
    stopSpeaking()
    const mins = completed ? total / 60 : elapsed / 60
    if (completed) playBell({ pitch: 196 })
    if (mins >= 1) {
      await saveSession({ kind: 'view', minutes: Math.round(mins) })
      setStage('done')
    } else onClose()
  }

  useEffect(() => {
    if (stage === 'running' && elapsed >= total) finish(true)
  }, [elapsed]) // eslint-disable-line react-hooks/exhaustive-deps

  // Cada frase nueva se lee en voz alta
  useEffect(() => {
    if (stage === 'running' && voiceOn && step > 0) speak(VIEW_FROM_ABOVE[step], { voice })
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(
    () => () => {
      ambientRef.current?.stop()
      stopSpeaking()
    },
    [],
  )

  if (stage === 'done') {
    return (
      <SessionShell title="Mirar desde lejos" onClose={onClose}>
        <DoneMessage minutes={total / 60} onClose={onClose} />
      </SessionShell>
    )
  }

  if (stage === 'setup') {
    return (
      <SessionShell title="Mirar desde lejos" onClose={onClose}>
        <div className="flex flex-1 flex-col justify-center gap-4">
          <p className="font-display text-4xl leading-tight">Alejate para ver mejor.</p>
          <p className="text-ink-soft">
            Unos {Math.round(total / 60)} minutos. Cerrá los ojos: una voz te va guiando y vos dejás que la imagen se
            arme sola.
          </p>
          <div className="mt-4">
            <VoicePicker enabled={voiceOn} onEnabled={setVoiceOn} onVoice={setVoice} />
          </div>
        </div>
        <button onClick={start} className="w-full rounded-full bg-accent py-3.5 text-on-accent">
          Comenzar
        </button>
      </SessionShell>
    )
  }

  return (
    <SessionShell title="Mirar desde lejos" onClose={() => finish(false)}>
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute rounded-full border border-ink/20"
            style={{
              width: `${(i + 1) * 70}px`,
              height: `${(i + 1) * 70}px`,
              transform: `scale(${1 + distance * (i + 1) * 0.9})`,
              opacity: 0.6 - distance * 0.15 * i,
              transition: 'transform 6s ease-in-out, opacity 6s ease-in-out',
            }}
          />
        ))}
        <span className="relative size-2 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
        <p key={step} className="relative mt-16 max-w-xs text-center font-display text-2xl leading-snug animate-[sheet-in_1.2s_ease-out]">
          {VIEW_FROM_ABOVE[step]}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-ink-soft">
          {step + 1} / {VIEW_FROM_ABOVE.length}
        </span>
        <button onClick={() => finish(false)} className="rounded-full border border-card-line px-5 py-2.5 text-sm">
          Terminar
        </button>
      </div>
    </SessionShell>
  )
}
