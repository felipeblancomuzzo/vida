import { useEffect, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { loadSpanishVoices, speak, savedVoiceName, saveVoiceName, voiceSupported } from '../../lib/voice'

// Elegir y probar la voz guía. Devuelve la voz elegida con onChange.
export default function VoicePicker({ enabled, onEnabled, onVoice }) {
  const [voices, setVoices] = useState([])
  const [name, setName] = useState(null)

  useEffect(() => {
    loadSpanishVoices().then((list) => {
      setVoices(list)
      const saved = list.find((v) => v.name === savedVoiceName()) ?? list[0] ?? null
      setName(saved?.name ?? null)
      onVoice(saved)
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!voiceSupported()) return null

  function choose(n) {
    const v = voices.find((x) => x.name === n) ?? null
    setName(n)
    saveVoiceName(n)
    onVoice(v)
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {[
          [true, 'Con voz guía'],
          [false, 'Solo texto'],
        ].map(([v, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => onEnabled(v)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              enabled === v ? 'border-accent bg-accent text-on-accent' : 'border-card-line text-ink-soft'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {enabled && voices.length > 0 && (
        <div className="flex items-center gap-2">
          <select
            value={name ?? ''}
            onChange={(e) => choose(e.target.value)}
            className="min-w-0 flex-1 rounded-full border border-card-line bg-card px-4 py-2 text-ink outline-none"
          >
            {voices.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name.replace(/\s*\(.*\)/, '')} · {v.lang}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => speak('Respirá hondo. Estoy acá para acompañarte.', { voice: voices.find((v) => v.name === name) })}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-card-line px-4 py-2 text-sm"
          >
            <Volume2 size={15} /> Probar
          </button>
        </div>
      )}

      {enabled && (
        <p className="text-xs text-ink-soft">
          La voz es la del celular. En iPhone suena mucho mejor si bajás una voz “Mejorada” en español desde Ajustes →
          Accesibilidad → Contenido leído → Voces. Revisá que el modo silencio esté desactivado.
        </p>
      )}
    </div>
  )
}
