import { useEffect } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import TaskList from '../components/TaskList'
import Inbox from '../components/Inbox'
import { ensureRoutineInstances, getRoutines } from '../data/routines'
import PendingBanner from '../components/PendingBanner'
import Timeline from '../components/Timeline'
import TodayHabits from '../components/TodayHabits'
import MorningCard, { ClosingInvite } from '../components/MorningCard'
import { toDateKey } from '../lib/dates'

const greetings = {
  morning: 'Buen día',
  day: 'Buenas tardes',
  evening: 'Buenas tardes',
  night: 'Buenas noches',
}

export default function TodayPage({ phase }) {
  const now = new Date()
  const today = toDateKey(now)

  // Cada vez que cambian las rutinas (o el día), crea las repeticiones que tocan hoy
  const routinesVersion = useLiveQuery(getRoutines, [])
  useEffect(() => {
    ensureRoutineInstances(today)
  }, [today, routinesVersion])
  const label = now.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <section className="space-y-5">
      <header className="pt-4 pb-6">
        <p className="text-sm text-ink-soft first-letter:uppercase">{label}</p>
        <h1 className="font-display text-5xl leading-[0.95] mt-2">{greetings[phase]}.</h1>
      </header>

      <ClosingInvite date={today} phase={phase} />
      <MorningCard date={today} />

      <PendingBanner date={today} />
      <Timeline date={today} />
      <TodayHabits date={today} />
      <TaskList date={today} />
      <Inbox />
    </section>
  )
}
