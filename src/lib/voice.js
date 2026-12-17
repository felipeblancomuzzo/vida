// Voz guía con la síntesis de voz del celular (Web Speech): sin archivos y sin internet.
// La calidad depende del teléfono: en iPhone conviene bajar una voz "Mejorada" o "Premium" en español.

const PREFERRED = ['es-AR', 'es-419', 'es-US', 'es-MX', 'es-ES']
const PREMIUM = /premium|enhanced|mejorada|natural|neural/i

export function voiceSupported() {
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

// Las voces cargan de forma asíncrona en algunos navegadores
export function loadSpanishVoices() {
  if (!voiceSupported()) return Promise.resolve([])
  const pick = () => window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('es'))
  const now = pick()
  if (now.length) return Promise.resolve(sortVoices(now))
  return new Promise((resolve) => {
    const done = () => resolve(sortVoices(pick()))
    window.speechSynthesis.addEventListener('voiceschanged', done, { once: true })
    setTimeout(done, 1500)
  })
}

function sortVoices(voices) {
  const score = (v) => (PREMIUM.test(v.name) ? 0 : 10) + (PREFERRED.indexOf(v.lang) + 1 || 9) + (v.localService ? 0 : 5)
  return [...voices].sort((a, b) => score(a) - score(b))
}

let current = null

// Voz calma: un poco más lenta y más grave de lo normal
export function speak(text, { voice = null, rate = 0.82, pitch = 0.92, onEnd } = {}) {
  if (!voiceSupported()) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  if (voice) {
    u.voice = voice
    u.lang = voice.lang
  } else u.lang = 'es-AR'
  u.rate = rate
  u.pitch = pitch
  u.volume = 1
  if (onEnd) u.onend = onEnd
  current = u
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if (voiceSupported()) window.speechSynthesis.cancel()
  current = null
}

// Recordar la voz elegida entre sesiones
const KEY = 'vida-voice'
export function savedVoiceName() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}
export function saveVoiceName(name) {
  try {
    localStorage.setItem(KEY, name)
  } catch {
    // sin almacenamiento: se usa la voz por defecto
  }
}
