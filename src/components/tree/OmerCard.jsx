import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import AutoTextarea from '../AutoTextarea'
import { omerDay, QUALITIES } from '../../content/omer'
import { getChallenge, startChallenge, stopChallenge, setChallengeDay } from '../../data/challenge'
import { useAutosave } from '../../hooks/useAutosave'

// Tarjeta completa del desafío de 49 días (en Tu Árbol)
export default function OmerCard() {
  const challenge = useLiveQuery(async () => (await getChallenge()) ?? null, [])
  const [confirmStop, setConfirmStop] = useState(false)

  if (challenge === undefined) return null

  if (!challenge) {
    return (
      <div className="card p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">49 días</p>
        <p className="mt-3 font-display text-2xl leading-snug">Siete semanas, siete cualidades.</p>
        <p className="mt-3 text-sm text-ink-soft">
          Cada semana trabajás una cualidad (dar, disciplina, equilibrio, constancia, gratitud, vínculos y presencia) y
          cada día, una consigna chica para practicarla. 49 pasos para ser un poco más quien querés ser.
        </p>
        <p className="mt-3 text-[11px] italic text-ink-soft/80">Inspirado en la Cuenta del Omer de la cábala.</p>
        <button onClick={startChallenge} className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm text-on-accent">
          Empezar hoy
        </button>
      </div>
    )
  }

  if (challenge.finished) {
    return (
      <div className="card p-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">49 días</p>
        <p className="mt-4 font-impact text-5xl">Lo<br />lograste.</p>
        <p className="mt-4 text-sm text-ink-soft">
          Completaste {challenge.done} de 49 consignas. Tu yo de dentro de 10 años ya es un poco más real.
        </p>
        <OmerGrid challenge={challenge} />
        <button onClick={startChallenge} className="mt-6 rounded-full border border-card-line px-5 py-2.5 text-sm">
          Empezar de nuevo
        </button>
      </div>
    )
  }

  const info = omerDay(challenge.day)
  const log = challenge.byDay.get(challenge.day)

  return (
    <div className="card p-6">
      <div className="flex items-baseline justify-between">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">49 días</p>
        <p className="text-xs text-ink-soft">Semana {info.weekNumber} · {info.week.name}</p>
      </div>

      <div className="mt-4 flex items-end gap-3">
        <span className="font-impact text-6xl">{challenge.day}</span>
        <span className="pb-1 text-sm text-ink-soft">de 49</span>
      </div>

      <p className="mt-4 font-display text-2xl leading-snug first-letter:uppercase">{info.title}</p>
      <p className="mt-2">{info.prompt}</p>
      <p className="mt-2 text-[11px] italic text-ink-soft/80">{info.kabbalah}</p>

      <button
        onClick={() => setChallengeDay(challenge.day, { done: log?.done ? 0 : 1 })}
        className={`mt-5 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors ${
          log?.done ? 'bg-accent text-on-accent' : 'border border-card-line'
        }`}
      >
        <Check size={16} /> {log?.done ? 'Hecho' : 'Marcar como hecho'}
      </button>

      <NoteField key={challenge.day} day={challenge.day} initial={log?.note ?? ''} />

      <OmerGrid challenge={challenge} />

      <div className="mt-5 text-right">
        <button
          onClick={() => (confirmStop ? stopChallenge() : setConfirmStop(true))}
          className={`text-xs underline underline-offset-4 ${confirmStop ? 'text-accent' : 'text-ink-soft/70'}`}
        >
          {confirmStop ? '¿Seguro? Se borra el progreso' : 'Abandonar el desafío'}
        </button>
      </div>
    </div>
  )
}

function NoteField({ day, initial }) {
  const [note, setNote] = useState(initial)
  useAutosave(note, (v) => setChallengeDay(day, { note: v }))
  return (
    <div className="mt-4 rounded-2xl border border-card-line bg-card px-4 py-3">
      <AutoTextarea value={note} onChange={setNote} placeholder="¿Cómo te fue con la consigna?" className="text-base" />
    </div>
  )
}

// 7 × 7: una fila por semana, un punto por día
function OmerGrid({ challenge }) {
  return (
    <div className="mt-6 space-y-1.5">
      {QUALITIES.map((week, w) => (
        <div key={week.id} className="flex items-center gap-2">
          <span className="w-20 shrink-0 text-[10px] text-ink-soft">{week.name}</span>
          <div className="flex flex-1 justify-between">
            {QUALITIES.map((_, d) => {
              const day = w * 7 + d + 1
              const done = challenge.byDay.get(day)?.done
              const current = day === challenge.day && !challenge.finished
              const future = day > challenge.day
              return (
                <span
                  key={day}
                  className={`size-3.5 rounded-full ${
                    done ? 'bg-accent' : future ? 'bg-ink-soft/10' : 'border border-ink-soft/40'
                  } ${current ? 'ring-2 ring-accent/60 ring-offset-1 ring-offset-transparent' : ''}`}
                />
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

// Versión chica para Hoy
export function OmerToday() {
  const challenge = useLiveQuery(async () => (await getChallenge()) ?? null, [])
  if (!challenge || challenge.finished) return null
  const info = omerDay(challenge.day)
  const done = challenge.byDay.get(challenge.day)?.done

  return (
    <div className="card flex items-start gap-4 p-5">
      <Link to="/arbol" className="flex-1">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">49 días · día {challenge.day}</p>
        <p className="mt-2 font-display text-lg leading-snug first-letter:uppercase">{info.title}</p>
        <p className="mt-1 text-sm text-ink-soft">{info.prompt}</p>
      </Link>
      <button
        onClick={() => setChallengeDay(challenge.day, { done: done ? 0 : 1 })}
        aria-label={done ? 'Desmarcar' : 'Hecho'}
        className={`grid size-11 shrink-0 place-items-center rounded-full border transition-colors ${
          done ? 'border-accent bg-accent text-on-accent' : 'border-ink-soft/40'
        }`}
      >
        <Check size={18} strokeWidth={2.5} />
      </button>
    </div>
  )
}
