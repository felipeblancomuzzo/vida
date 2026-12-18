import { useEffect } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { Settings } from 'lucide-react'
import { getLastBackup } from '../data/backup'
import TaskList from '../components/TaskList'
import Inbox from '../components/Inbox'
import { ensureRoutineInstances, getRoutines } from '../data/routines'
import PendingBanner from '../components/PendingBanner'
import Timeline from '../components/Timeline'
import TodayHabits from '../components/TodayHabits'
import { OmerToday } from '../components/tree/OmerCard'
import MorningCard, { ClosingInvite } from '../components/MorningCard'
import { todayKey, keyToDate } from '../lib/dates'
import PauseDayCards from '../components/week/PauseDay'
import { FocusCard } from '../components/focus/FocusHost'
import { isPauseDay } from '../data/weekly'

const greetings = {
  morning: 'Buen día',
  day: 'Buenas tardes',
  evening: 'Buenas tardes',
  night: 'Buenas noches',
}

export default function TodayPage({ phase }) {
  const now = new Date()
  const today = todayKey(now)

  // Cada vez que cambian las rutinas (o el día), crea las repeticiones que tocan hoy
  const routinesVersion = useLiveQuery(getRoutines, [])
  useEffect(() => {
    ensureRoutineInstances(today)
  }, [today, routinesVersion])
  // Punto en Ajustes si pasaron más de 14 días sin guardar una copia
  const lastBackup = useLiveQuery(getLastBackup, [])
  const backupDue = lastBackup !== undefined && (!lastBackup || Date.now() - new Date(lastBackup) > 14 * 86_400_000)
  const pause = useLiveQuery(() => isPauseDay(today), [today])
  const label = keyToDate(today).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <section className="space-y-5">
      <header className="pt-4 pb-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft first-letter:uppercase">{label}</p>
          <Link to="/ajustes" aria-label="Ajustes" className="relative p-1 text-ink-soft">
            <Settings size={18} strokeWidth={1.5} />
            {backupDue && <span className="absolute right-0 top-0 size-2 rounded-full bg-accent" />}
          </Link>
        </div>
        <h1 className="font-display text-5xl leading-[0.95] mt-2">{pause ? 'Día de pausa' : greetings[phase]}.</h1>
      </header>

      <ClosingInvite date={today} phase={phase} />
      <MorningCard date={today} phase={phase} />
      <OmerToday />

      {pause ? (
        <>
          <TodayHabits date={today} />
          <PauseDayCards>
            <Timeline date={today} />
            <TaskList date={today} />
          </PauseDayCards>
        </>
      ) : (
        <>
          <PendingBanner date={today} />
          <Timeline date={today} />
          <TodayHabits date={today} />
          <TaskList date={today} />
          <FocusCard />
          <Inbox />
        </>
      )}
    </section>
  )
}
