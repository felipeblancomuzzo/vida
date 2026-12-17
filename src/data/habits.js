import { db } from './db'

// Hábitos: kind 'build' (algo que querés construir) o 'avoid' (algo que querés dejar).
// habitLogs guarda un registro por día: en 'build' = lo hiciste, en 'avoid' = recaíste.

export function addHabit({ title, kind = 'build', days, startDate, area = null }) {
  const clean = title.trim()
  if (!clean) return
  return db.habits.add({ title: clean, kind, days, startDate, area, archived: 0, createdAt: Date.now() })
}

export function updateHabit(id, changes) {
  return db.habits.update(id, changes)
}

export function archiveHabit(id) {
  return db.habits.update(id, { archived: 1 })
}

export function deleteHabit(id) {
  return db.transaction('rw', db.habits, db.habitLogs, async () => {
    await db.habitLogs.where('habitId').equals(id).delete()
    await db.habits.delete(id)
  })
}

export async function getHabits() {
  const habits = await db.habits.where('archived').equals(0).toArray()
  return habits.sort((a, b) => a.createdAt - b.createdAt)
}

// Fechas registradas de un hábito, como Set de "YYYY-MM-DD"
export async function getHabitDates(habitId) {
  const logs = await db.habitLogs.where('habitId').equals(habitId).toArray()
  return new Set(logs.map((l) => l.date))
}

// Todos los registros de un día, como Set de habitId
export async function getLoggedOn(date) {
  const logs = await db.habitLogs.where('date').equals(date).toArray()
  return new Set(logs.map((l) => l.habitId))
}

// Marca o desmarca un día (hecho en 'build', recaída en 'avoid')
export async function toggleHabitDay(habitId, date) {
  const existing = await db.habitLogs.where('[habitId+date]').equals([habitId, date]).first()
  if (existing) return db.habitLogs.delete(existing.id)
  return db.habitLogs.add({ habitId, date, createdAt: Date.now() })
}
