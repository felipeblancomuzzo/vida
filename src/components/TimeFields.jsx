export const DURATIONS = [15, 30, 45, 60, 90, 120]

const label = (min) => (min < 60 ? `${min}m` : `${min / 60}h`)

// Campo de hora + chips de duración, compartido por "Anotar" y "Horario"
export default function TimeFields({ time, duration, onTime, onDuration }) {
  return (
    <div className="space-y-3">
      <label className="flex items-center justify-between gap-3">
        <span className="text-sm text-ink-soft">Hora</span>
        <input
          type="time"
          value={time ?? ''}
          onChange={(e) => onTime(e.target.value || null)}
          className="rounded-full border border-card-line bg-card px-4 py-1.5 text-base outline-none [color-scheme:light_dark]"
        />
      </label>

      {time && (
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((min) => (
            <button
              key={min}
              type="button"
              onClick={() => onDuration(min)}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                duration === min ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
              }`}
            >
              {label(min)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
