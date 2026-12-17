// Sonidos generados en el momento con Web Audio: sin archivos, sin licencias y funcionan sin internet.

let ctx = null

export function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

// Campana tipo cuenco tibetano: varios parciales que se apagan lento
export function playBell({ volume = 0.35, pitch = 220 } = {}) {
  const ac = audio()
  const now = ac.currentTime
  const out = ac.createGain()
  out.gain.value = volume
  out.connect(ac.destination)

  const partials = [
    [1, 1, 7],
    [2.76, 0.45, 5],
    [5.4, 0.25, 3.5],
    [8.93, 0.12, 2.5],
  ]
  for (const [ratio, gain, decay] of partials) {
    const osc = ac.createOscillator()
    const g = ac.createGain()
    osc.type = 'sine'
    osc.frequency.value = pitch * ratio
    g.gain.setValueAtTime(0, now)
    g.gain.linearRampToValueAtTime(gain, now + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay)
    osc.connect(g).connect(out)
    osc.start(now)
    osc.stop(now + decay + 0.1)
  }
}

// Tono suave y corto para marcar los cambios de la respiración
export function playSoftTone(freq = 392) {
  const ac = audio()
  const now = ac.currentTime
  const osc = ac.createOscillator()
  const g = ac.createGain()
  osc.type = 'sine'
  osc.frequency.value = freq
  g.gain.setValueAtTime(0, now)
  g.gain.linearRampToValueAtTime(0.08, now + 0.05)
  g.gain.exponentialRampToValueAtTime(0.0001, now + 1.2)
  osc.connect(g).connect(ac.destination)
  osc.start(now)
  osc.stop(now + 1.3)
}

function noiseBuffer(ac, color) {
  const length = ac.sampleRate * 4
  const buffer = ac.createBuffer(1, length, ac.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    if (color === 'brown') {
      last = (last + 0.02 * white) / 1.02
      data[i] = last * 3.5
    } else {
      data[i] = white
    }
  }
  return buffer
}

export const AMBIENTS = [
  { id: 'none', label: 'Silencio' },
  { id: 'rain', label: 'Lluvia' },
  { id: 'sea', label: 'Mar' },
  { id: 'wind', label: 'Viento' },
]

// Sonido ambiente en loop. Devuelve stop() con un fundido de salida.
export function startAmbient(type, volume = 1) {
  if (type === 'none') return { stop() {} }
  const ac = audio()
  const now = ac.currentTime
  const master = ac.createGain()
  master.gain.setValueAtTime(0, now)
  master.gain.linearRampToValueAtTime((type === 'rain' ? 0.12 : 0.25) * volume, now + 3)
  master.connect(ac.destination)

  const src = ac.createBufferSource()
  src.buffer = noiseBuffer(ac, type === 'rain' ? 'white' : 'brown')
  src.loop = true
  const filter = ac.createBiquadFilter()
  const nodes = [src]

  if (type === 'rain') {
    filter.type = 'bandpass'
    filter.frequency.value = 1800
    filter.Q.value = 0.4
    src.connect(filter).connect(master)
  } else if (type === 'sea') {
    // Olas: un oscilador lento sube y baja el volumen
    filter.type = 'lowpass'
    filter.frequency.value = 700
    const swell = ac.createGain()
    swell.gain.value = 0.55
    const lfo = ac.createOscillator()
    const depth = ac.createGain()
    lfo.frequency.value = 0.09
    depth.gain.value = 0.45
    lfo.connect(depth).connect(swell.gain)
    lfo.start()
    nodes.push(lfo)
    src.connect(filter).connect(swell).connect(master)
  } else {
    // Viento: el filtro se mueve despacio
    filter.type = 'bandpass'
    filter.frequency.value = 500
    filter.Q.value = 0.8
    const lfo = ac.createOscillator()
    const depth = ac.createGain()
    lfo.frequency.value = 0.05
    depth.gain.value = 300
    lfo.connect(depth).connect(filter.frequency)
    lfo.start()
    nodes.push(lfo)
    src.connect(filter).connect(master)
  }
  src.start()

  return {
    stop() {
      const t = ac.currentTime
      master.gain.cancelScheduledValues(t)
      master.gain.setValueAtTime(master.gain.value, t)
      master.gain.linearRampToValueAtTime(0, t + 1.5)
      setTimeout(() => nodes.forEach((n) => n.stop()), 1600)
    },
  }
}

export function vibrate(ms = 30) {
  navigator.vibrate?.(ms)
}
