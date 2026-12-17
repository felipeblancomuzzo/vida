import { db } from './db'

// Capa de datos de tareas: las pantallas usan estas funciones, nunca la base directo

export function addTask(title, date) {
  const clean = title.trim()
  if (!clean) return
  return db.tasks.add({ title: clean, date, done: 0, createdAt: Date.now() })
}

export function toggleTask(task) {
  return db.tasks.update(task.id, { done: task.done ? 0 : 1 })
}

export function deleteTask(id) {
  return db.tasks.delete(id)
}

export async function getTasksForDate(date) {
  const tasks = await db.tasks.where('date').equals(date).toArray()
  // Pendientes primero, después por orden de creación
  return tasks.sort((a, b) => a.done - b.done || a.createdAt - b.createdAt)
}
