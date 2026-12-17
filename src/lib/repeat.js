// Días de la semana como los da Date.getDay(): 0 = domingo … 6 = sábado.
// Se muestran empezando por el lunes.
export const WEEK = [
  { day: 1, short: 'L' },
  { day: 2, short: 'M' },
  { day: 3, short: 'X' },
  { day: 4, short: 'J' },
  { day: 5, short: 'V' },
  { day: 6, short: 'S' },
  { day: 0, short: 'D' },
]

export const PRESETS = {
  none: [],
  daily: [0, 1, 2, 3, 4, 5, 6],
  weekdays: [1, 2, 3, 4, 5],
}

const NAMES = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']

export function presetOf(days) {
  const key = [...days].sort().join()
  if (!days.length) return 'none'
  if (key === PRESETS.daily.join()) return 'daily'
  if (key === PRESETS.weekdays.join()) return 'weekdays'
  return 'custom'
}

export function repeatLabel(days) {
  const preset = presetOf(days)
  if (preset === 'daily') return 'Todos los días'
  if (preset === 'weekdays') return 'Lunes a viernes'
  const ordered = WEEK.filter((w) => days.includes(w.day)).map((w) => NAMES[w.day])
  return ordered.length === 1 ? `Cada ${ordered[0]}` : ordered.join(', ')
}

export function weekdayOf(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d).getDay()
}
