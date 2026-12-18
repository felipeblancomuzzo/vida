import { db } from './db'
import { todayKey, addDays } from '../lib/dates'

// Sesiones: { date, kind: 'silence' | 'breath' | 'view' | 'voice', minutes, text?, audio?, createdAt }

export async function saveSession({ kind, minutes, text = '', audio = null }) {
  const date = todayKey()
  const id = await db.sessions.add({ date, kind, minutes, text, audio, createdAt: Date.now() })
  await logMeditationHabit(date)
  return id
}

export function deleteSession(id) {
  return db.sessions.delete(id)
}

export async function getVoiceSessions() {
  const rows = await db.sessions.where('kind').equals('voice').toArray()
  return rows.sort((a, b) => b.createdAt - a.createdAt)
}

// Minutos de hoy, de los últimos 7 días y días seguidos meditando
export async function getMeditationStats() {
  const today = todayKey()
  const weekStart = addDays(today, -6)
  // El foco (pomodoro) se guarda en la misma tabla pero no cuenta como meditación
  const rows = await db.sessions.where('date').aboveOrEqual(addDays(today, -400)).filter((r) => r.kind !== 'focus').toArray()
  const byDate = new Map()
  for (const r of rows) byDate.set(r.date, (byDate.get(r.date) ?? 0) + (r.minutes ?? 0))

  const sum = (from) => rows.filter((r) => r.date >= from).reduce((a, r) => a + (r.minutes ?? 0), 0)

  let streak = 0
  let d = byDate.has(today) ? today : addDays(today, -1)
  while (byDate.has(d)) {
    streak++
    d = addDays(d, -1)
  }

  return { today: Math.round(sum(today)), week: Math.round(sum(weekStart)), streak }
}

// Hábito automático "Meditar": se tilda solo cuando terminás una sesión
export async function getMeditationHabit() {
  return db.habits.filter((h) => h.source === 'meditation' && !h.archived).first()
}

export async function enableMeditationHabit() {
  const existing = await getMeditationHabit()
  if (existing) return existing.id
  return db.habits.add({
    title: 'Meditar',
    kind: 'build',
    days: [0, 1, 2, 3, 4, 5, 6],
    startDate: todayKey(),
    archived: 0,
    source: 'meditation',
    createdAt: Date.now(),
  })
}

async function logMeditationHabit(date) {
  const habit = await getMeditationHabit()
  if (!habit) return
  const done = await db.habitLogs.where('[habitId+date]').equals([habit.id, date]).count()
  if (!done) await db.habitLogs.add({ habitId: habit.id, date, createdAt: Date.now() })
}
