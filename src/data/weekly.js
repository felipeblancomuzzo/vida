import { db } from './db'
import { addDays, todayKey } from '../lib/dates'
import { weekdayOf } from '../lib/repeat'
import { isScheduled } from '../lib/habitStats'
import { getWeekLight } from './tree'
import { getSetting } from './settings'

// Lunes de la semana de una fecha
export function weekStart(dateKey) {
  return addDays(dateKey, -((weekdayOf(dateKey) + 6) % 7))
}

export async function isPauseDay(dateKey = todayKey()) {
  const day = await getSetting('pauseDay')
  return day !== null && Number(day) === weekdayOf(dateKey)
}

// Resumen de la semana en curso (lunes → hoy)
export async function getWeekSummary(today = todayKey()) {
  const from = weekStart(today)
  const days = []
  for (let d = from; d <= today; d = addDays(d, 1)) days.push(d)

  const [tasks, habits, logs, sessions, journal, light] = await Promise.all([
    db.tasks.where('date').between(from, today, true, true).filter((t) => !t.skipped).toArray(),
    db.habits.filter((h) => !h.archived && h.kind !== 'avoid').toArray(),
    db.habitLogs.where('date').between(from, today, true, true).toArray(),
    db.sessions.where('date').between(from, today, true, true).toArray(),
    db.journal.where('date').between(from, today, true, true).toArray(),
    getWeekLight(),
  ])

  // Hábitos: días cumplidos sobre días que tocaban
  const logged = new Set(logs.map((l) => `${l.habitId}|${l.date}`))
  let scheduled = 0
  let hits = 0
  for (const h of habits) {
    for (const d of days) {
      if (!isScheduled(h, d)) continue
      if (d === today && !logged.has(`${h.id}|${d}`)) continue // hoy todavía no terminó
      scheduled++
      if (logged.has(`${h.id}|${d}`)) hits++
    }
  }

  const byDate = new Map(journal.map((e) => [e.date, e]))
  const moods = days.map((d) => ({ date: d, mood: byDate.get(d)?.mood ?? null }))
  const moodValues = moods.map((m) => m.mood).filter(Boolean)

  return {
    from,
    to: today,
    days: days.length,
    tasksDone: tasks.filter((t) => t.done).length,
    tasksTotal: tasks.length,
    habitRate: scheduled ? Math.round((hits / scheduled) * 100) : null,
    meditationMinutes: sessions.filter((s) => s.kind !== 'focus').reduce((a, s) => a + (s.minutes ?? 0), 0),
    focusMinutes: sessions.filter((s) => s.kind === 'focus').reduce((a, s) => a + (s.minutes ?? 0), 0),
    closedDays: journal.filter((e) => e.good || e.bad || e.improve).length,
    moods,
    moodAverage: moodValues.length ? moodValues.reduce((a, b) => a + b, 0) / moodValues.length : null,
    topAreas: Object.entries(light)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id, n]) => ({ id, n })),
  }
}

export function getReview(week) {
  return db.reviews.get(week)
}

export async function saveReview(week, changes) {
  const existing = await db.reviews.get(week)
  return db.reviews.put({ week, ...existing, ...changes, updatedAt: Date.now() })
}
