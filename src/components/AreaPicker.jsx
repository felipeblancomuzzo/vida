import { AREAS } from '../content/sefirot'

// Elegir a qué área de Tu Árbol pertenece una tarea o un hábito (opcional)
export default function AreaPicker({ value, onChange }) {
  return (
    <div className="space-y-2">
      <span className="text-sm text-ink-soft">Área de Tu Árbol</span>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {AREAS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onChange(value === a.id ? null : a.id)}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs transition-colors ${
              value === a.id ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
            }`}
          >
            {a.name}
          </button>
        ))}
      </div>
    </div>
  )
}
