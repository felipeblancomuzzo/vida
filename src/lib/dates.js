// Fecha local en formato YYYY-MM-DD (sin problemas de zona horaria)
export function toDateKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Suma días a una fecha YYYY-MM-DD y devuelve otra en el mismo formato
export function addDays(dateKey, days) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return toDateKey(new Date(y, m - 1, d + days))
}

export function dayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0)
  return Math.floor((date - start) / 86_400_000)
}

// "HH:MM" <-> minutos desde medianoche
export function timeToMinutes(time) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function minutesToTime(total) {
  const t = ((total % 1440) + 1440) % 1440
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
}

export function formatDuration(min) {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h} h ${m}` : `${h} h`
}

// El día de Vida termina a las 5:00, igual que la noche: lo que hacés entre las 00:00
// y las 5:00 cuenta para el día anterior (cierre del día, tareas, hábitos y rachas).
export const DAY_START_HOUR = 5

export function todayKey(now = new Date()) {
  return toDateKey(new Date(now.getTime() - DAY_START_HOUR * 3_600_000))
}

// Convierte "YYYY-MM-DD" en un Date a las 12:00 de ese día (para mostrarlo con formato)
export function keyToDate(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d, 12)
}

// Minutos desde la medianoche del día de Vida: después de las 00:00 sigue contando (24:30 = 1470)
export function minutesIntoDay(now = new Date()) {
  const m = now.getHours() * 60 + now.getMinutes()
  return now.getHours() < DAY_START_HOUR ? m + 1440 : m
}
