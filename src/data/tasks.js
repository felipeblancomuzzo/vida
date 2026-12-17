import { db } from './db'

// Capa de datos de tareas: las pantallas usan estas funciones, nunca la base directo.
// date = null significa "Sin fecha" (bandeja de entrada).

export function addTask(title, date, { time = null, duration = null, area = null } = {}) {
  const clean = title.trim()
  if (!clean) return
  return db.tasks.add({ title: clean, date, time, duration, area, done: 0, createdAt: Date.now() })
}

// Hora "HH:MM" y duración en minutos; null en ambos quita la hora
export function scheduleTask(id, time, duration) {
  return db.tasks.update(id, { time, duration: time ? duration : null })
}

// Área de Tu Árbol (o null)
export function setTaskArea(id, area) {
  return db.tasks.update(id, { area })
}

export function toggleTask(task) {
  return db.tasks.update(task.id, { done: task.done ? 0 : 1 })
}

export function renameTask(id, title) {
  const clean = title.trim()
  if (!clean) return
  return db.tasks.update(id, { title: clean })
}

export function moveTask(id, date) {
  return db.tasks.update(id, { date })
}

export function moveTasks(ids, date) {
  return db.tasks.where('id').anyOf(ids).modify({ date })
}

// Una repetición borrada se marca como salteada, así la serie no la vuelve a crear ese día
export function deleteTask(task) {
  if (task.routineId) return db.tasks.update(task.id, { skipped: 1 })
  return db.tasks.delete(task.id)
}

const visible = (t) => !t.skipped

export async function getTasksForDate(date) {
  const tasks = await db.tasks.where('date').equals(date).filter(visible).toArray()
  // Pendientes primero, después por orden de creación
  return tasks.sort((a, b) => a.done - b.done || a.createdAt - b.createdAt)
}

// Tareas sueltas sin hacer de días anteriores (las que se repiten no se arrastran)
export function getPendingBefore(date) {
  return db.tasks
    .where('date')
    .below(date)
    .filter((t) => visible(t) && !t.done && !t.routineId)
    .toArray()
}

// Bandeja de entrada: tareas sin fecha, más nuevas primero
export async function getInbox() {
  const tasks = await db.tasks.filter((t) => t.date == null && visible(t)).toArray()
  return tasks.sort((a, b) => b.createdAt - a.createdAt)
}
