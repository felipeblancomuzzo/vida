import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Circle, Wind, Orbit, Mic, Trash2, Check } from 'lucide-react'
import TimerSession from '../components/meditation/TimerSession'
import BreathSession from '../components/meditation/BreathSession'
import ViewFromAbove from '../components/meditation/ViewFromAbove'
import VoiceSession from '../components/meditation/VoiceSession'
import { PRACTICES } from '../content/meditations'
import {
  getMeditationStats,
  getMeditationHabit,
  enableMeditationHabit,
  getVoiceSessions,
  deleteSession,
} from '../data/meditation'
import { keyToDate } from '../lib/dates'

const ICONS = { silence: Circle, breath: Wind, view: Orbit, voice: Mic }
const SESSIONS = { silence: TimerSession, breath: BreathSession, view: ViewFromAbove, voice: VoiceSession }

export default function MeditatePage() {
  const [open, setOpen] = useState(null)
  const stats = useLiveQuery(getMeditationStats, [])
  const habit = useLiveQuery(async () => (await getMeditationHabit()) ?? null, [])
  const voices = useLiveQuery(getVoiceSessions, []) ?? []
  const Session = open ? SESSIONS[open] : null

  return (
    <section className="space-y-5">
      <header className="pt-4 pb-2">
        <h1 className="font-display text-5xl leading-[0.95]">Meditar</h1>
        <p className="mt-3 text-sm text-ink-soft">Unos minutos de calma hoy son años de calma después.</p>
      </header>

      {stats && (
        <div className="grid grid-cols-3 gap-2">
          <Stat value={stats.today} label="min hoy" />
          <Stat value={stats.week} label="min en 7 días" />
          <Stat value={stats.streak} label={stats.streak === 1 ? 'día seguido' : 'días seguidos'} />
        </div>
      )}

      {PRACTICES.map((p) => {
        const Icon = ICONS[p.id]
        return (
          <button key={p.id} onClick={() => setOpen(p.id)} className="card flex w-full items-start gap-4 p-5 text-left">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-card-line text-accent">
              <Icon size={20} strokeWidth={1.5} />
            </span>
            <span className="flex-1">
              <span className="block font-display text-xl">{p.title}</span>
              <span className="mt-1 block text-sm text-ink-soft">{p.text}</span>
              <span className="mt-2 block text-[11px] italic text-ink-soft/80">{p.inspired}</span>
            </span>
          </button>
        )
      })}

      {habit === null && (
        <button onClick={enableMeditationHabit} className="card flex w-full items-center gap-3 px-5 py-4 text-left">
          <Check size={18} className="text-accent" />
          <span className="flex-1 text-sm">Contar Meditar como hábito: se tilda solo cuando terminás una sesión.</span>
        </button>
      )}

      {voices.length > 0 && (
        <div className="card p-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Lo que dijiste</p>
          <ul className="mt-3 divide-y divide-card-line">
            {voices.slice(0, 10).map((v) => (
              <VoiceItem key={v.id} session={v} />
            ))}
          </ul>
        </div>
      )}

      {Session && <Session onClose={() => setOpen(null)} />}
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div className="card px-3 py-3 text-center">
      <p className="font-display text-3xl leading-none">{value}</p>
      <p className="mt-1.5 text-[11px] text-ink-soft">{label}</p>
    </div>
  )
}

function VoiceItem({ session }) {
  const [url] = useState(() => (session.audio ? URL.createObjectURL(session.audio) : null))
  const [confirm, setConfirm] = useState(false)
  const date = keyToDate(session.date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <li className="py-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-ink-soft first-letter:uppercase">{date}</p>
        <button
          onClick={() => (confirm ? deleteSession(session.id) : setConfirm(true))}
          aria-label="Borrar"
          className={`flex items-center gap-1 text-xs ${confirm ? 'text-accent' : 'text-ink-soft/70'}`}
        >
          <Trash2 size={13} /> {confirm && '¿Seguro?'}
        </button>
      </div>
      {session.text && <p className="mt-1 line-clamp-3 whitespace-pre-line text-sm">{session.text}</p>}
      {url && <audio controls src={url} className="mt-2 h-9 w-full" />}
    </li>
  )
}
