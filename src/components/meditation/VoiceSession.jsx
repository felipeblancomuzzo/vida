import { useEffect, useRef, useState } from 'react'
import { Mic, Square } from 'lucide-react'
import SessionShell from './SessionShell'
import AutoTextarea from '../AutoTextarea'
import { mmss } from './TimerSession'
import { VOICE_PROMPTS } from '../../content/meditations'
import { saveSession } from '../../data/meditation'

// Hablar en voz alta: escribir o grabar sin filtro. Todo queda solo en este dispositivo.
export default function VoiceSession({ onClose }) {
  const [prompt] = useState(() => VOICE_PROMPTS[Math.floor(Math.random() * VOICE_PROMPTS.length)])
  const [text, setText] = useState('')
  const [recording, setRecording] = useState(false)
  const [audio, setAudio] = useState(null)
  const [seconds, setSeconds] = useState(0)
  const [error, setError] = useState(null)
  const startedAt = useRef(Date.now())
  const recorder = useRef(null)
  const audioUrl = useRef(null)

  useEffect(() => {
    if (!recording) return
    const begin = Date.now()
    const id = setInterval(() => setSeconds((Date.now() - begin) / 1000), 250)
    return () => clearInterval(id)
  }, [recording])

  useEffect(
    () => () => {
      recorder.current?.stream?.getTracks().forEach((t) => t.stop())
      if (audioUrl.current) URL.revokeObjectURL(audioUrl.current)
    },
    [],
  )

  async function toggleRecording() {
    if (recording) {
      recorder.current.stop()
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const rec = new MediaRecorder(stream)
      const chunks = []
      rec.ondataavailable = (e) => chunks.push(e.data)
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' })
        if (audioUrl.current) URL.revokeObjectURL(audioUrl.current)
        audioUrl.current = URL.createObjectURL(blob)
        setAudio(blob)
        setRecording(false)
      }
      recorder.current = rec
      rec.start()
      setSeconds(0)
      setRecording(true)
      setError(null)
    } catch {
      setError('No pude usar el micrófono. Revisá el permiso en los ajustes del navegador.')
    }
  }

  async function save() {
    const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000))
    await saveSession({ kind: 'voice', minutes, text: text.trim(), audio })
    onClose()
  }

  return (
    <SessionShell title="Hablar en voz alta" onClose={onClose}>
      <div className="flex-1 overflow-y-auto pt-8">
        <p className="font-display text-3xl leading-tight">{prompt}</p>
        <p className="mt-3 text-sm text-ink-soft">Sin filtro y sin juzgarte. Nadie más lo va a leer ni escuchar.</p>

        <div className="mt-6 rounded-3xl border border-card-line bg-card p-5">
          <AutoTextarea
            value={text}
            onChange={setText}
            placeholder="Escribí lo que te salga…"
            className="min-h-40 text-lg leading-relaxed"
          />
        </div>

        <div className="mt-5 flex items-center gap-4">
          <button
            onClick={toggleRecording}
            aria-label={recording ? 'Detener grabación' : 'Grabar'}
            className={`grid size-14 place-items-center rounded-full ${
              recording ? 'bg-accent text-on-accent animate-pulse' : 'border border-card-line text-ink'
            }`}
          >
            {recording ? <Square size={18} /> : <Mic size={20} />}
          </button>
          <div className="text-sm text-ink-soft">
            {recording ? `Grabando… ${mmss(seconds)}` : audio ? 'Grabación lista' : 'O decilo en voz alta'}
          </div>
        </div>
        {audio && !recording && <audio controls src={audioUrl.current} className="mt-4 w-full" />}
        {error && <p className="mt-3 text-sm text-accent">{error}</p>}
      </div>

      <button
        onClick={save}
        disabled={recording || (!text.trim() && !audio)}
        className="mt-4 w-full rounded-full bg-accent py-3.5 text-on-accent transition-opacity disabled:opacity-30"
      >
        Guardar
      </button>
    </SessionShell>
  )
}
