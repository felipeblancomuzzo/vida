import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Plus } from 'lucide-react'
import HabitCard from '../components/HabitCard'
import HabitSheet from '../components/HabitSheet'
import { getHabits } from '../data/habits'
import { toDateKey } from '../lib/dates'

export default function HabitsPage() {
  const habits = useLiveQuery(getHabits, [])
  const [open, setOpen] = useState(null) // null = cerrado, 'new' o un hábito
  const today = toDateKey()

  const build = habits?.filter((h) => h.kind !== 'avoid') ?? []
  const avoid = habits?.filter((h) => h.kind === 'avoid') ?? []

  return (
    <section className="space-y-5">
      <header className="pt-4 pb-2">
        <h1 className="font-display text-5xl leading-[0.95]">Hábitos</h1>
        <p className="mt-3 text-sm text-ink-soft">Lo que hacés todos los días es quien vas a ser en 10 años.</p>
      </header>

      {habits && !habits.length && (
        <div className="card p-6 text-center">
          <p className="font-display text-xl">Todavía no hay hábitos</p>
          <p className="mt-2 text-sm text-ink-soft">Empezá por uno solo. Chico, pero de todos los días.</p>
        </div>
      )}

      {build.map((h) => (
        <HabitCard key={h.id} habit={h} today={today} onOpen={() => setOpen(h)} />
      ))}

      {avoid.length > 0 && (
        <>
          <h2 className="px-1 pt-2 text-[11px] uppercase tracking-[0.2em] text-accent">Lo que estás dejando</h2>
          {avoid.map((h) => (
            <HabitCard key={h.id} habit={h} today={today} onOpen={() => setOpen(h)} />
          ))}
        </>
      )}

      <button
        onClick={() => setOpen('new')}
        className="card flex w-full items-center justify-center gap-2 py-4 text-sm text-ink-soft"
      >
        <Plus size={16} /> Nuevo hábito
      </button>

      {open && <HabitSheet habit={open === 'new' ? null : open} onClose={() => setOpen(null)} />}
    </section>
  )
}
