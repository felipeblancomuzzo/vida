import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import TreeOfLife from '../components/tree/TreeOfLife'
import AreaSheet from '../components/tree/AreaSheet'
import OmerCard from '../components/tree/OmerCard'
import { getWeekLight } from '../data/tree'
import { AREAS } from '../content/sefirot'

export default function TreePage() {
  const light = useLiveQuery(getWeekLight, []) ?? {}
  const [selected, setSelected] = useState(null)

  const lit = AREAS.filter((a) => light[a.id]).length
  const dark = AREAS.filter((a) => !light[a.id])

  return (
    <section className="space-y-5">
      <header className="pt-4 pb-2">
        <h1 className="font-display text-5xl leading-[0.95]">Tu Árbol</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Lo que cuidaste en los últimos 7 días. Cada área se ilumina con lo que hacés por ella.
        </p>
      </header>

      <div className="card px-3 pt-6 pb-4">
        <TreeOfLife light={light} onSelect={setSelected} />
        <p className="mt-2 px-3 text-center text-sm text-ink-soft">
          {lit === 0
            ? 'Tu árbol está esperando. Asigná un área a tus tareas y hábitos, meditá o cerrá el día.'
            : lit === AREAS.length
              ? 'Todo tu árbol tiene luz esta semana.'
              : `${lit} de 10 áreas con luz. ${dark.length <= 3 ? `Faltan: ${dark.map((a) => a.name).join(', ')}.` : ''}`}
        </p>
        <p className="mt-3 text-center text-[11px] italic text-ink-soft/80">
          Inspirado en el Árbol de la Vida de la cábala. Tocá un área para verla.
        </p>
      </div>

      <OmerCard />

      {selected && <AreaSheet areaId={selected} count={light[selected]} onClose={() => setSelected(null)} />}
    </section>
  )
}
