import { WEEK, PRESETS, presetOf } from '../lib/repeat'

const OPTIONS = [
  ['none', 'No se repite'],
  ['daily', 'Todos los días'],
  ['weekdays', 'Lun a vie'],
  ['custom', 'Elegir días'],
]

// Elegir cada cuánto se repite una tarea. days = [] significa que no se repite.
export default function RepeatFields({ days, onChange, startDay, label = 'Repetir', allowNone = true }) {
  const preset = presetOf(days)
  const options = allowNone ? OPTIONS : OPTIONS.filter(([value]) => value !== 'none')

  function choose(option) {
    if (option === 'custom') onChange(days.length && preset === 'custom' ? days : [startDay])
    else onChange(PRESETS[option])
  }

  function toggleDay(day) {
    const next = days.includes(day) ? days.filter((d) => d !== day) : [...days, day]
    onChange(next.length ? next : [day])
  }

  return (
    <div className="space-y-3">
      <span className="text-sm text-ink-soft">{label}</span>

      <div className="flex flex-wrap gap-2">
        {options.map(([value, text]) => (
          <button
            key={value}
            type="button"
            onClick={() => choose(value)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              preset === value ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
            }`}
          >
            {text}
          </button>
        ))}
      </div>

      {preset === 'custom' && (
        <div className="flex justify-between">
          {WEEK.map(({ day, short }) => (
            <button
              key={day}
              type="button"
              onClick={() => toggleDay(day)}
              aria-pressed={days.includes(day)}
              className={`grid size-9 place-items-center rounded-full border text-xs transition-colors ${
                days.includes(day) ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
              }`}
            >
              {short}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
