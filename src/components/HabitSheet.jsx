import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Flame, Trophy, Percent, Archive, Trash2 } from 'lucide-react'
import Sheet from './Sheet'
import RepeatFields from './RepeatFields'
import AreaPicker from './AreaPicker'
import YearHeatmap from './YearHeatmap'
import { addHabit, updateHabit, archiveHabit, deleteHabit, getHabitDates, toggleHabitDay } from '../data/habits'
import { currentStreak, bestStreak, rate30, cleanDays } from '../lib/habitStats'
import { streakMessage, cleanMessage } from '../content/habitMessages'
import { PRESETS, weekdayOf } from '../lib/repeat'
import { todayKey } from '../lib/dates'

// Crear un hábito (habit = null) o ver su progreso y editarlo
export default function HabitSheet({ habit, onClose }) {
  const today = todayKey()
  const creating = !habit
  const [title, setTitle] = useState(habit?.title ?? '')
  const [kind, setKind] = useState(habit?.kind ?? 'build')
  const [days, setDays] = useState(habit?.days ?? PRESETS.daily)
  const [area, setArea] = useState(habit?.area ?? null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const logged = useLiveQuery(() => (habit ? getHabitDates(habit.id) : new Set()), [habit?.id])

  async function save(e) {
    e.preventDefault()
    if (!title.trim()) return
    const finalDays = kind === 'avoid' ? PRESETS.daily : days
    if (creating) await addHabit({ title, kind, days: finalDays, startDate: today, area })
    else await updateHabit(habit.id, { title: title.trim(), days: finalDays, area })
    onClose()
  }

  const avoid = kind === 'avoid'

  return (
    <Sheet as="form" title={creating ? 'Nuevo hábito' : habit.title} onClose={onClose} onSubmit={save}>
      <div>
        {!creating && logged && (
          <Progress habit={habit} logged={logged} today={today} />
        )}

        <div className={creating ? 'mt-4 space-y-4' : 'mt-6 space-y-4 border-t border-card-line pt-4'}>
          {!creating && <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Editar</p>}
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus={creating}
            placeholder={avoid ? '¿Qué querés dejar?' : '¿Qué querés construir?'}
            className="w-full bg-transparent text-lg outline-none placeholder:text-ink-soft/70"
          />

          {creating && (
            <div className="flex gap-2">
              {[
                ['build', 'Construir'],
                ['avoid', 'Dejar'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setKind(value)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    kind === value ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {!avoid && (
            <RepeatFields days={days} onChange={setDays} startDay={weekdayOf(today)} label="Qué días" allowNone={false} />
          )}

          {!avoid && <AreaPicker value={area} onChange={setArea} />}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        {!creating ? (
          <div className="flex gap-4 text-ink-soft">
            <button type="button" onClick={() => archiveHabit(habit.id).then(onClose)} className="flex items-center gap-1.5 text-sm">
              <Archive size={15} /> Archivar
            </button>
            <button
              type="button"
              onClick={() => (confirmDelete ? deleteHabit(habit.id).then(onClose) : setConfirmDelete(true))}
              className={`flex items-center gap-1.5 text-sm ${confirmDelete ? 'text-accent' : ''}`}
            >
              <Trash2 size={15} /> {confirmDelete ? '¿Seguro?' : 'Borrar'}
            </button>
          </div>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent transition-opacity disabled:opacity-30"
        >
          {creating ? 'Crear' : 'Guardar'}
        </button>
      </div>
    </Sheet>
  )
}

function Progress({ habit, logged, today }) {
  if (habit.kind === 'avoid') {
    const clean = cleanDays(habit, logged, today)
    const relapsedToday = logged.has(today)
    return (
      <div className="mt-4 space-y-4">
        <div>
          <p className="font-impact text-6xl">{clean}</p>
          <p className="mt-1 text-sm text-ink-soft">{clean === 1 ? 'día libre' : 'días libre'}</p>
        </div>
        <p className="text-sm">{cleanMessage(clean)}</p>
        <YearHeatmap habit={habit} logged={logged} today={today} />
        <button
          type="button"
          onClick={() => toggleHabitDay(habit.id, today)}
          className="text-sm text-ink-soft underline underline-offset-4"
        >
          {relapsedToday ? 'Deshacer: no recaí hoy' : 'Recaí hoy'}
        </button>
      </div>
    )
  }

  const streak = currentStreak(habit, logged, today)
  const best = bestStreak(habit, logged, today)
  const rate = rate30(habit, logged, today)

  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <Stat icon={Flame} value={streak} label="racha" />
        <Stat icon={Trophy} value={best} label="mejor" />
        <Stat icon={Percent} value={rate ?? '–'} label="30 días" />
      </div>
      <p className="text-sm">{streakMessage(streak)}</p>
      <YearHeatmap habit={habit} logged={logged} today={today} />
    </div>
  )
}

function Stat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-2xl border border-card-line bg-card px-3 py-2.5">
      <Icon size={14} className="text-accent" />
      <p className="mt-1.5 font-impact text-3xl">{value}</p>
      <p className="mt-1 text-[11px] text-ink-soft">{label}</p>
    </div>
  )
}
