import { useLiveQuery } from 'dexie-react-hooks'
import { getWeekSummary } from '../../data/weekly'
import { AREA_BY_ID } from '../../content/sefirot'
import { MOODS } from '../../content/journalPrompts'
import { keyToDate } from '../../lib/dates'

const dayLetter = (d) => keyToDate(d).toLocaleDateString('es-AR', { weekday: 'narrow' }).toUpperCase()

// Números de la semana: tareas, hábitos, meditación, días cerrados, ánimo y áreas con más luz
export default function WeekSummary() {
  const s = useLiveQuery(() => getWeekSummary(), [])
  if (!s) return null

  const moodLabel = s.moodAverage ? MOODS[Math.round(s.moodAverage) - 1]?.label : null

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2">
        <Stat value={s.tasksDone} label={`tareas hechas${s.tasksTotal ? ` de ${s.tasksTotal}` : ''}`} />
        <Stat value={s.habitRate === null ? '–' : `${s.habitRate}%`} label="de tus hábitos" />
        <Stat value={s.meditationMinutes} label="min de meditación" />
        <Stat value={s.focusMinutes} label="min de foco" />
        <Stat value={`${s.closedDays}/${s.days}`} label="días cerrados" />
      </div>

      <div>
        <p className="text-sm text-ink-soft">
          Ánimo{moodLabel ? ` · en promedio, ${moodLabel.toLowerCase()}` : ''}
        </p>
        <div className="mt-3 flex h-24 justify-between gap-2">
          {s.moods.map(({ date, mood }) => (
            <div key={date} className="flex h-full flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full flex-1 items-end">
                <div
                  className={`w-full rounded-full ${mood ? 'bg-accent' : 'bg-ink-soft/15'}`}
                  style={{ height: mood ? `${(mood / 5) * 100}%` : 6, opacity: mood ? 0.4 + mood * 0.12 : 1 }}
                  title={mood ? MOODS[mood - 1].label : 'Sin registro'}
                />
              </div>
              <span className="text-[10px] text-ink-soft">{dayLetter(date)}</span>
            </div>
          ))}
        </div>
      </div>

      {s.topAreas.length > 0 && (
        <p className="text-sm">
          <span className="text-ink-soft">Lo que más cuidaste: </span>
          {s.topAreas.map((a) => AREA_BY_ID[a.id]?.name).join(', ')}.
        </p>
      )}
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-card-line bg-card px-4 py-3">
      <p className="font-impact text-3xl">{value}</p>
      <p className="mt-1.5 text-[11px] text-ink-soft">{label}</p>
    </div>
  )
}
