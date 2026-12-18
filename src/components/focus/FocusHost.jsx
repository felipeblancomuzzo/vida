import { useLiveQuery } from 'dexie-react-hooks'
import { Timer } from 'lucide-react'
import FocusSession from './FocusSession'
import { useFocusState, openFocus, closeFocus } from '../../lib/focusStore'
import { getFocusToday } from '../../data/focus'

// Dibuja la sesión de foco cuando alguien la abre (va una sola vez en App)
export default function FocusHost() {
  const { open, taskId } = useFocusState()
  if (!open) return null
  return <FocusSession key={taskId ?? 'none'} taskId={taskId} onClose={closeFocus} />
}

// Tarjeta para Hoy: minutos de foco del día y botón para empezar
export function FocusCard() {
  const today = useLiveQuery(getFocusToday, [])
  return (
    <button onClick={() => openFocus()} className="card flex w-full items-center gap-4 px-5 py-4 text-left">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-card-line text-accent">
        <Timer size={20} strokeWidth={1.5} />
      </span>
      <span className="flex-1">
        <span className="block font-display text-xl">Foco</span>
        <span className="block text-sm text-ink-soft">Bloques de 25 a 90 min, una cosa a la vez.</span>
      </span>
      {today?.minutes > 0 && (
        <span className="text-right">
          <span className="block font-impact text-2xl">{today.minutes}</span>
          <span className="block text-[11px] text-ink-soft">min hoy</span>
        </span>
      )}
    </button>
  )
}
