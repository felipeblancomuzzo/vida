import { useLiveQuery } from 'dexie-react-hooks'
import { Coffee } from 'lucide-react'
import { getSetting, setSetting } from '../../data/settings'
import { WEEK } from '../../lib/repeat'
import { todayKey } from '../../lib/dates'

const NAMES = { 1: 'Lunes', 2: 'Martes', 3: 'Miércoles', 4: 'Jueves', 5: 'Viernes', 6: 'Sábado', 0: 'Domingo' }

// Ajustes de "Tu ritmo": día de pausa y fecha de nacimiento (para Recordá que es finito)
export default function RhythmSettings() {
  const pauseDay = useLiveQuery(() => getSetting('pauseDay'), [])
  const birth = useLiveQuery(() => getSetting('birthDate'), [])
  if (pauseDay === undefined || birth === undefined) return null

  return (
    <div className="card space-y-4 p-6">
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-accent">
        <Coffee size={13} /> Tu ritmo
      </p>

      <div className="space-y-2">
        <p className="text-sm">Día de pausa</p>
        <p className="text-xs text-ink-soft">Ese día Hoy no muestra tareas: solo tu semana, gratitud y descanso.</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => setSetting('pauseDay', null)}
            className={`rounded-full border px-3 py-1 text-xs ${pauseDay === null ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'}`}
          >
            Ninguno
          </button>
          {WEEK.map(({ day }) => (
            <button
              key={day}
              onClick={() => setSetting('pauseDay', day)}
              className={`rounded-full border px-3 py-1 text-xs ${
                pauseDay !== null && Number(pauseDay) === day ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
              }`}
            >
              {NAMES[day]}
            </button>
          ))}
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm">Fecha de nacimiento</span>
        <span className="block text-xs text-ink-soft">Para dibujar tu vida en semanas en el Diario. Queda solo en este dispositivo.</span>
        <input
          type="date"
          value={birth ?? ''}
          max={todayKey()}
          onChange={(e) => setSetting('birthDate', e.target.value || null)}
          className="w-full rounded-full border border-card-line bg-card px-4 py-2 outline-none [color-scheme:light_dark]"
        />
      </label>
    </div>
  )
}
