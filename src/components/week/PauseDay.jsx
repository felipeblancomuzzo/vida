import { useState } from 'react'
import WeekSummary from './WeekSummary'
import WeekReview from './WeekReview'

// Hoy en el Día de pausa: sin tareas, revisión de la semana y gratitud
export default function PauseDayCards({ children }) {
  const [showTasks, setShowTasks] = useState(false)

  return (
    <>
      <div className="card p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Día de pausa</p>
        <p className="mt-3 font-display text-2xl leading-snug">Hoy no hay pendientes. Mirá tu semana con calma.</p>
        <p className="mt-2 text-sm text-ink-soft">
          Descansá, agradecé y elegí con qué empezar la próxima. Tu yo de dentro de 10 años también necesita pausas.
        </p>
        <p className="mt-3 text-[11px] italic text-ink-soft/80">Inspirado en el Shabat: un día para frenar.</p>
      </div>

      <div className="card p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Tu semana</p>
        <div className="mt-4">
          <WeekSummary />
        </div>
      </div>

      <div className="card p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Revisión</p>
        <div className="mt-4">
          <WeekReview />
        </div>
      </div>

      {showTasks ? (
        children
      ) : (
        <button onClick={() => setShowTasks(true)} className="w-full py-2 text-center text-xs text-ink-soft underline underline-offset-4">
          Ver mis tareas igual
        </button>
      )}
    </>
  )
}
