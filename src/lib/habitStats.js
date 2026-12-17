import { addDays } from './dates'
import { weekdayOf } from './repeat'

export function isScheduled(habit, date) {
  return date >= habit.startDate && habit.days.includes(weekdayOf(date))
}

// Racha actual: días programados seguidos cumplidos, contando hacia atrás.
// Si hoy toca y todavía no lo hiciste, no corta la racha: el día no terminó.
export function currentStreak(habit, done, today) {
  let streak = 0
  let d = today
  if (isScheduled(habit, d) && !done.has(d)) d = addDays(d, -1)
  for (let i = 0; i < 3660 && d >= habit.startDate; i++, d = addDays(d, -1)) {
    if (!isScheduled(habit, d)) continue
    if (!done.has(d)) break
    streak++
  }
  return streak
}

export function bestStreak(habit, done, today) {
  let best = 0
  let run = 0
  for (let d = habit.startDate, i = 0; d <= today && i < 3660; d = addDays(d, 1), i++) {
    if (!isScheduled(habit, d)) continue
    if (done.has(d)) best = Math.max(best, ++run)
    else if (d !== today) run = 0
  }
  return best
}

// Porcentaje cumplido en los últimos 30 días (sin contar hoy si todavía no lo hiciste)
export function rate30(habit, done, today) {
  let scheduled = 0
  let hits = 0
  for (let i = 0; i < 30; i++) {
    const d = addDays(today, -i)
    if (!isScheduled(habit, d)) continue
    if (d === today && !done.has(d)) continue
    scheduled++
    if (done.has(d)) hits++
  }
  return scheduled ? Math.round((hits / scheduled) * 100) : null
}

// Hábitos a evitar: días limpio desde la última recaída (o desde que empezaste)
export function cleanDays(habit, relapses, today) {
  const last = [...relapses].filter((d) => d <= today).sort().pop()
  const from = last ?? addDays(habit.startDate, -1)
  const [y1, m1, d1] = from.split('-').map(Number)
  const [y2, m2, d2] = today.split('-').map(Number)
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86_400_000)
}
