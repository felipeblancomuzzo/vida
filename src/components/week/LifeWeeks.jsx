import { useEffect, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { getSetting, setSetting } from '../../data/settings'
import { todayKey, keyToDate } from '../../lib/dates'

const YEARS = 90
const COLS = 52
const NEXT = 520 // tus próximos 10 años

function weeksBetween(fromKey, toKey) {
  return Math.floor((keyToDate(toKey) - keyToDate(fromKey)) / (7 * 86_400_000))
}

// "Recordá que es finito": tu vida en semanas. Las vividas, la actual y los próximos 10 años en color.
export default function LifeWeeks() {
  const birth = useLiveQuery(() => getSetting('birthDate'), [])
  const [draft, setDraft] = useState('')

  if (birth === undefined) return null

  return (
    <div className="card p-6">
      <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Recordá que es finito</p>

      {!birth ? (
        <>
          <p className="mt-3 text-sm text-ink-soft">
            Tu vida en semanas: cada punto es una. Para dibujarla necesito tu fecha de nacimiento. Queda solo en este
            dispositivo.
          </p>
          <div className="mt-4 flex gap-2">
            <input
              type="date"
              value={draft}
              max={todayKey()}
              onChange={(e) => setDraft(e.target.value)}
              className="min-w-0 flex-1 rounded-full border border-card-line bg-card px-4 py-2 outline-none [color-scheme:light_dark]"
            />
            <button
              onClick={() => draft && setSetting('birthDate', draft)}
              disabled={!draft}
              className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent disabled:opacity-30"
            >
              Ver
            </button>
          </div>
        </>
      ) : (
        <Grid birth={birth} />
      )}
    </div>
  )
}

function Grid({ birth }) {
  const canvas = useRef(null)
  const lived = Math.max(0, weeksBetween(birth, todayKey()))
  const total = YEARS * COLS
  const left = Math.max(0, total - lived)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const draw = () => {
      const width = el.clientWidth
      const cell = width / COLS
      const height = cell * YEARS + 8 * Math.floor(YEARS / 10)
      const dpr = window.devicePixelRatio || 1
      el.width = width * dpr
      el.height = height * dpr
      el.style.height = `${height}px`
      const ctx = el.getContext('2d')
      ctx.scale(dpr, dpr)
      const css = getComputedStyle(document.documentElement)
      const ink = css.getPropertyValue('--ink').trim()
      const accent = css.getPropertyValue('--accent').trim()
      const r = cell * 0.32

      for (let i = 0; i < total; i++) {
        const row = Math.floor(i / COLS)
        const col = i % COLS
        const x = col * cell + cell / 2
        const y = row * cell + cell / 2 + 8 * Math.floor(row / 10)
        ctx.beginPath()
        if (i === lived) {
          ctx.fillStyle = accent
          ctx.globalAlpha = 1
          ctx.arc(x, y, r * 1.6, 0, Math.PI * 2)
        } else if (i < lived) {
          ctx.fillStyle = ink
          ctx.globalAlpha = 0.55
          ctx.arc(x, y, r, 0, Math.PI * 2)
        } else if (i <= lived + NEXT) {
          ctx.fillStyle = accent
          ctx.globalAlpha = 0.55
          ctx.arc(x, y, r, 0, Math.PI * 2)
        } else {
          ctx.fillStyle = ink
          ctx.globalAlpha = 0.12
          ctx.arc(x, y, r, 0, Math.PI * 2)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }
    draw()
    window.addEventListener('resize', draw)
    const observer = new MutationObserver(draw) // vuelve a dibujar si cambia el cielo (colores)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-sky'] })
    return () => {
      window.removeEventListener('resize', draw)
      observer.disconnect()
    }
  }, [lived, total])

  return (
    <>
      <div className="mt-4 flex items-end gap-3">
        <span className="font-impact text-5xl">{lived.toLocaleString('es-AR')}</span>
        <span className="pb-1 text-sm text-ink-soft">semanas vividas</span>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        Si llegás a los 90, te quedan unas {left.toLocaleString('es-AR')}. Las próximas 520, en color, son tus próximos 10
        años: ahí vive tu yo del futuro. No es para asustarse: es para que cada semana valga.
      </p>
      <canvas ref={canvas} className="mt-5 w-full" aria-label="Tu vida en semanas" />
      <p className="mt-4 text-[11px] italic text-ink-soft/80">
        “La vida, si sabés usarla, es larga.” — Séneca. Inspirado en el memento mori estoico.
      </p>
    </>
  )
}
