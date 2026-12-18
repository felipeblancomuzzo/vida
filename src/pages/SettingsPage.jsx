import { useEffect, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { ArrowLeft, Download, Upload, ShieldCheck, Smartphone } from 'lucide-react'
import RhythmSettings from '../components/week/RhythmSettings'
import { exportData, importData, getLastBackup, getCounts, isPersisted, requestPersistence } from '../data/backup'

const fmt = (iso) =>
  new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

export default function SettingsPage() {
  const lastBackup = useLiveQuery(getLastBackup, [])
  const counts = useLiveQuery(getCounts, [])
  const [persisted, setPersisted] = useState(null)
  const [message, setMessage] = useState(null)
  const [pending, setPending] = useState(null)
  const fileRef = useRef(null)

  useEffect(() => {
    isPersisted().then(setPersisted)
  }, [])

  const daysSince = lastBackup ? Math.floor((Date.now() - new Date(lastBackup)) / 86_400_000) : null
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone

  async function handleImport() {
    try {
      const result = await importData(pending)
      setMessage(`Listo: se restauraron ${result.counts.tasks} tareas, ${result.counts.habits} hábitos y ${result.counts.journal} días de diario.`)
    } catch (e) {
      setMessage(e.message)
    }
    setPending(null)
    fileRef.current.value = ''
  }

  return (
    <section className="space-y-5">
      <header className="pt-2 pb-2">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-ink-soft">
          <ArrowLeft size={16} /> Hoy
        </Link>
        <h1 className="mt-4 font-display text-5xl leading-[0.95]">Ajustes</h1>
      </header>

      <div className="card space-y-4 p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">Tus datos</p>
        <p className="text-sm text-ink-soft">
          Todo vive en este dispositivo, sin cuentas ni servidores. Guardá una copia de vez en cuando por si cambiás de
          celular o se borra el navegador.
        </p>
        {counts && (
          <p className="text-sm">
            {counts.tasks} tareas · {counts.habits} hábitos · {counts.journal} días de diario
          </p>
        )}
        <p className="text-sm text-ink-soft">
          {lastBackup
            ? `Última copia: ${fmt(lastBackup)}${daysSince >= 7 ? ` (hace ${daysSince} días)` : ''}`
            : 'Todavía no guardaste ninguna copia.'}
        </p>

        <div className="flex flex-wrap gap-2">
          <button onClick={exportData} className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-on-accent">
            <Download size={15} /> Guardar copia
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 rounded-full border border-card-line px-4 py-2 text-sm"
          >
            <Upload size={15} /> Restaurar copia
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => e.target.files[0] && setPending(e.target.files[0])}
          />
        </div>

        {pending && (
          <div className="rounded-2xl border border-accent/60 bg-accent/10 p-4 text-sm">
            <p>Restaurar <b>{pending.name}</b> reemplaza todo lo que hay ahora en este dispositivo.</p>
            <div className="mt-3 flex gap-2">
              <button onClick={handleImport} className="rounded-full bg-accent px-4 py-1.5 text-on-accent">
                Reemplazar
              </button>
              <button onClick={() => setPending(null)} className="rounded-full border border-card-line px-4 py-1.5">
                Cancelar
              </button>
            </div>
          </div>
        )}

        {message && <p className="text-sm">{message}</p>}
      </div>

      <RhythmSettings />

      <div className="card space-y-3 p-6">
        <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-accent">
          <ShieldCheck size={13} /> Almacenamiento
        </p>
        {persisted ? (
          <p className="text-sm text-ink-soft">Protegido: el navegador no va a borrar tus datos por falta de espacio.</p>
        ) : (
          <>
            <p className="text-sm text-ink-soft">
              Pedile al navegador que no borre tus datos. En iPhone esto funciona mejor con la app instalada.
            </p>
            <button
              onClick={() => requestPersistence().then(setPersisted)}
              className="rounded-full border border-card-line px-4 py-2 text-sm"
            >
              Proteger mis datos
            </button>
          </>
        )}
      </div>

      {!standalone && (
        <div className="card space-y-3 p-6">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-accent">
            <Smartphone size={13} /> Instalar en el celular
          </p>
          <p className="text-sm text-ink-soft">
            <b>iPhone:</b> abrí Vida en Safari, tocá Compartir y elegí “Agregar a inicio”.
          </p>
          <p className="text-sm text-ink-soft">
            <b>Android:</b> abrí Vida en Chrome, tocá el menú ⋮ y elegí “Instalar app”.
          </p>
        </div>
      )}
    </section>
  )
}
