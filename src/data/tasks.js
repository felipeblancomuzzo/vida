import { db } from './db'

// Capa de datos de tareas: las pantallas usan estas funciones, nunca la base directo

export function addTask(title, date, { time = null, duration = null } = {}) {
  const clean = title.trim()
  if (!clean) return
  return db.tasks.add({ title: clean, date, time, duration, done: 0, createdAt: Date.now() })
}

// Hora "HH:MM" y duración en minutos; null en ambos quita la hora
export function scheduleTask(id, time, duration) {
  return db.tasks.update(id, { time, duration: time ? duration : null })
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

export function deleteTask(id) {
  return db.tasks.delete(id)
}

export async function getTasksForDate(date) {
  const tasks = await db.tasks.where('date').equals(date).toArray()
  // Pendientes primero, después por orden de creación
  return tasks.sort((a, b) => a.done - b.done || a.createdAt - b.createdAt)
}

// Tareas sin hacer de días anteriores a la fecha dada
export function getPendingBefore(date) {
  return db.tasks
    .where('date')
    .below(date)
    .filter((t) => !t.done)
    .toArray()
}
