import { db } from './db'
import { todayKey, addDays } from '../lib/dates'
import { omerDay } from '../content/omer'

// Cuánta luz tiene cada área en los últimos 7 días.
// Suman: tareas hechas y hábitos cumplidos con esa área, meditación (Equilibrio),
// cierre del día (Gratitud), intención (Propósito) y el desafío de 49 días (la cualidad del día).
export async function getWeekLight() {
  const today = todayKey()
  const from = addDays(today, -6)
  const count = {}
  const add = (area, n = 1) => {
    if (area) count[area] = (count[area] ?? 0) + n
  }

  const tasks = await db.tasks.where('date').between(from, today, true, true).filter((t) => t.done && !t.skipped).toArray()
  tasks.forEach((t) => add(t.area))

  const habits = new Map((await db.habits.toArray()).map((h) => [h.id, h]))
  const logs = await db.habitLogs.where('date').between(from, today, true, true).toArray()
  logs.forEach((l) => {
    const h = habits.get(l.habitId)
    if (h && h.kind !== 'avoid') add(h.area ?? (h.source === 'meditation' ? 'tiferet' : null))
  })

  const sessions = await db.sessions.where('date').between(from, today, true, true).toArray()
  const taskAreas = new Map((await db.tasks.toArray()).map((t) => [t.id, t.area]))
  sessions.forEach((s) => {
    // Meditar ilumina Equilibrio; un foco ilumina el área de su tarea (o Trabajo y logros)
    if (s.kind === 'focus') add(taskAreas.get(s.taskId) ?? 'netzaj')
    else add('tiferet')
  })

  const journal = await db.journal.where('date').between(from, today, true, true).toArray()
  journal.forEach((e) => {
    if (e.good || e.bad || e.improve) add('hod')
    if (e.intention) add('keter')
  })

  const challenge = await db.challenge.where('day').above(0).toArray()
  challenge.filter((c) => c.done && c.date >= from && c.date <= today).forEach((c) => add(omerDay(c.day).quality.id))

  return count
}

// Lo que tenés asignado a un área: hábitos activos y tareas pendientes desde hoy
export async function getAreaItems(area) {
  const today = todayKey()
  const habits = await db.habits.filter((h) => h.area === area && !h.archived).toArray()
  const tasks = await db.tasks
    .filter((t) => t.area === area && !t.done && !t.skipped && (t.date == null || t.date >= today))
    .toArray()
  return { habits, tasks: tasks.sort((a, b) => (a.date ?? '9').localeCompare(b.date ?? '9')) }
}
