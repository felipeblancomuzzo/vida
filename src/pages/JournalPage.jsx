import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Search } from 'lucide-react'
import FutureSelfCard from '../components/FutureSelf'
import JournalForm from '../components/JournalForm'
import MonthCalendar from '../components/MonthCalendar'
import Sheet from '../components/Sheet'
import WeekSummary from '../components/week/WeekSummary'
import WeekReview from '../components/week/WeekReview'
import LifeWeeks from '../components/week/LifeWeeks'
import { CalendarRange } from 'lucide-react'
import { getEntriesInMonth, searchEntries, getFutureSelf } from '../data/journal'
import { CLOSING_QUESTION } from '../content/journalPrompts'
import { todayKey } from '../lib/dates'

const longDate = (date) => {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })
}

export default function JournalPage() {
  const today = todayKey()
  const [month, setMonth] = useState(today.slice(0, 7))
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [weekOpen, setWeekOpen] = useState(false)

  const entries = useLiveQuery(() => getEntriesInMonth(month), [month]) ?? []
  const results = useLiveQuery(() => searchEntries(query), [query]) ?? []
  const futureSelf = useLiveQuery(getFutureSelf, [])
  const searching = query.trim().length >= 2

  return (
    <section className="space-y-5">
      <header className="pt-4 pb-2">
        <h1 className="font-display text-5xl leading-[0.95]">Diario</h1>
        <p className="mt-3 text-sm text-ink-soft">Mirar el día con calma es la mitad de mejorarlo.</p>
      </header>

      <FutureSelfCard />

      <div className="card p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Cierre del día</p>
        <p className="mt-3 font-display text-xl leading-snug">{CLOSING_QUESTION}</p>
        {futureSelf && (
          <p className="mt-2 line-clamp-2 text-sm italic text-ink-soft">“{futureSelf}”</p>
        )}
        <div className="mt-5">
          <JournalForm date={today} />
        </div>
        <p className="mt-3 text-[11px] text-ink-soft">Se guarda solo.</p>
      </div>

      <button onClick={() => setWeekOpen(true)} className="card flex w-full items-center gap-3 px-5 py-4 text-left">
        <CalendarRange size={18} className="text-accent" />
        <span className="flex-1 text-sm">Tu semana: resumen y revisión</span>
      </button>

      <div className="card p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Historial</p>

        <label className="mt-4 flex items-center gap-2 rounded-full border border-card-line bg-card px-4 py-2">
          <Search size={15} className="text-ink-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar en el diario"
            className="flex-1 bg-transparent text-base outline-none placeholder:text-ink-soft/70"
          />
        </label>

        <div className="mt-5">
          {searching ? (
            results.length ? (
              <ul className="divide-y divide-card-line">
                {results.map((e) => (
                  <li key={e.date}>
                    <button onClick={() => setSelected(e.date)} className="w-full py-3 text-left">
                      <p className="text-xs text-ink-soft first-letter:uppercase">{longDate(e.date)}</p>
                      <p className="mt-1 line-clamp-2 text-sm">
                        {[e.intention, e.good, e.bad, e.improve].filter(Boolean).join(' · ')}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-soft">No encontré nada con “{query.trim()}”.</p>
            )
          ) : (
            <MonthCalendar month={month} onMonth={setMonth} entries={entries} today={today} onSelect={setSelected} />
          )}
        </div>
      </div>

      <LifeWeeks />

      {weekOpen && (
        <Sheet title="Tu semana" onClose={() => setWeekOpen(false)}>
          <div className="mt-4 space-y-8">
            <WeekSummary />
            <WeekReview />
          </div>
        </Sheet>
      )}

      {selected && (
        <Sheet title={longDate(selected)} onClose={() => setSelected(null)}>
          <div className="mt-4">
            <JournalForm date={selected} withIntention />
          </div>
        </Sheet>
      )}
    </section>
  )
}
