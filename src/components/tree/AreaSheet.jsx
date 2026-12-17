import { useLiveQuery } from 'dexie-react-hooks'
import { Repeat, Circle } from 'lucide-react'
import Sheet from '../Sheet'
import { AREA_BY_ID } from '../../content/sefirot'
import { getAreaItems } from '../../data/tree'
import { keyToDate, todayKey } from '../../lib/dates'
import { repeatLabel } from '../../lib/repeat'

const when = (date) => {
  if (!date) return 'Sin fecha'
  if (date === todayKey()) return 'Hoy'
  return keyToDate(date).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric' })
}

// Detalle de un área: qué significa, cuánta luz tuvo esta semana y qué tenés asignado
export default function AreaSheet({ areaId, count, onClose }) {
  const area = AREA_BY_ID[areaId]
  const items = useLiveQuery(() => getAreaItems(areaId), [areaId])

  return (
    <Sheet title={area.name} onClose={onClose}>
      <p className="mt-1 text-xs italic text-ink-soft">
        Inspirado en {area.sefira} ({area.meaning})
      </p>
      <p className="mt-4 text-sm">{area.text}</p>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="font-impact text-5xl">{count ?? 0}</span>
        <span className="text-sm text-ink-soft">
          {count === 1 ? 'acción esta semana' : 'acciones esta semana'}
        </span>
      </div>

      <p className="mt-5 border-t border-card-line pt-4 font-display text-xl leading-snug">{area.prompt}</p>

      {items && (items.habits.length > 0 || items.tasks.length > 0) ? (
        <ul className="mt-5 space-y-2">
          {items.habits.map((h) => (
            <li key={`h${h.id}`} className="flex items-center gap-3 text-sm">
              <Repeat size={14} className="text-accent" />
              <span className="flex-1">{h.title}</span>
              <span className="text-xs text-ink-soft">{repeatLabel(h.days)}</span>
            </li>
          ))}
          {items.tasks.map((t) => (
            <li key={`t${t.id}`} className="flex items-center gap-3 text-sm">
              <Circle size={14} className="text-ink-soft" />
              <span className="flex-1">{t.title}</span>
              <span className="text-xs text-ink-soft first-letter:uppercase">{when(t.date)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-sm text-ink-soft">
          Todavía no tenés nada en esta área. Cuando crees una tarea o un hábito, elegí “{area.name}” en Área de Tu
          Árbol.
        </p>
      )}
    </Sheet>
  )
}
