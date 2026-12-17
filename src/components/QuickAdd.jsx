import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { addTask } from '../data/tasks'
import { addRoutine } from '../data/routines'
import { todayKey, addDays } from '../lib/dates'
import { weekdayOf } from '../lib/repeat'
import Sheet from './Sheet'
import TimeFields from './TimeFields'
import RepeatFields from './RepeatFields'
import AreaPicker from './AreaPicker'

const WHEN = [
  ['today', 'Hoy'],
  ['tomorrow', 'Mañana'],
  ['inbox', 'Sin fecha'],
]

// Botón flotante + hoja inferior para anotar algo en segundos, desde cualquier pantalla
export default function QuickAdd() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [when, setWhen] = useState('today')
  const [time, setTime] = useState(null)
  const [duration, setDuration] = useState(30)
  const [days, setDays] = useState([])
  const [area, setArea] = useState(null)
  const [saved, setSaved] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  const today = todayKey()
  const date = when === 'today' ? today : when === 'tomorrow' ? addDays(today, 1) : null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    const schedule = { time: date ? time : null, duration: date && time ? duration : null, area }

    if (date && days.length) await addRoutine({ title, days, startDate: date, ...schedule })
    else await addTask(title, date, schedule)

    setTitle('')
    setTime(null)
    setDays([])
    setArea(null)
    setSaved(true)
    setTimeout(() => setSaved(false), 1200)
    inputRef.current?.focus()
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Anotar rápido"
        className="hide-on-keyboard fixed bottom-[calc(7rem+env(safe-area-inset-bottom))] right-5 z-20 grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/20 transition-transform active:scale-95 md:right-[calc(50%-14rem)]"
      >
        <Plus size={24} />
      </button>

      {open && (
        <Sheet as="form" title="Anotar" onClose={() => setOpen(false)} onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="¿Qué tenés en mente?"
            className="mt-4 w-full bg-transparent text-lg outline-none placeholder:text-ink-soft/70"
          />

          <div className="mt-4 flex gap-2">
            {WHEN.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setWhen(value)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  when === value ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {date && (
            <div className="mt-4 space-y-4 border-t border-card-line pt-4">
              <TimeFields time={time} duration={duration} onTime={setTime} onDuration={setDuration} />
              <RepeatFields days={days} onChange={setDays} startDay={weekdayOf(date)} />
            </div>
          )}

          <div className="mt-4 border-t border-card-line pt-4">
            <AreaPicker value={area} onChange={setArea} />
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              disabled={!title.trim()}
              className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent transition-opacity disabled:opacity-30"
            >
              {saved ? 'Anotado' : 'Agregar'}
            </button>
          </div>
        </Sheet>
      )}
    </>
  )
}
