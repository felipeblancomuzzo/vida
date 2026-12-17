import { db } from './db'
import { weekdayOf } from '../lib/repeat'

// Una rutina es la "plantilla" de una tarea que se repite.
// Cada día que corresponde se crea una tarea común con routineId y routineDate.
// routineDate es el día original de esa repetición: aunque la muevas a mañana
// o la borres, la serie no la vuelve a crear ese día.

export function repeatsOn(routine, dateKey) {
  return dateKey >= routine.startDate && routine.days.includes(weekdayOf(dateKey))
}

export async function addRoutine({ title, time = null, duration = null, area = null, days, startDate }) {
  const clean = title.trim()
  if (!clean || !days.length) return
  const id = await db.routines.add({ title: clean, time, duration, area, days, startDate, createdAt: Date.now() })
  await ensureRoutineInstances(startDate)
  return id
}

// Convierte una tarea existente en el primer día de una serie
export async function makeRoutineFromTask(task, days) {
  const routineId = await db.routines.add({
    title: task.title,
    time: task.time ?? null,
    duration: task.duration ?? null,
    area: task.area ?? null,
    days,
    startDate: task.date,
    createdAt: Date.now(),
  })
  await db.tasks.update(task.id, { routineId, routineDate: task.date })
}

export async function updateRoutine(id, changes) {
  await db.routines.update(id, changes)
}

// Deja de repetir: borra la plantilla. Las tareas ya creadas quedan como tareas sueltas.
export async function stopRoutine(id) {
  await db.transaction('rw', db.routines, db.tasks, async () => {
    await db.routines.delete(id)
    await db.tasks.where('routineId').equals(id).modify({ routineId: null })
  })
}

export function getRoutines() {
  return db.routines.toArray()
}

export function getRoutine(id) {
  return db.routines.get(id)
}

// Crea las tareas del día para cada rutina que toca y todavía no existe.
// Va dentro de una transacción para no duplicar si se llama dos veces a la vez.
export function ensureRoutineInstances(dateKey) {
  return db.transaction('rw', db.routines, db.tasks, async () => {
    const routines = await db.routines.toArray()
    for (const r of routines) {
      if (!repeatsOn(r, dateKey)) continue
      const exists = await db.tasks.where('[routineId+routineDate]').equals([r.id, dateKey]).count()
      if (exists) continue
      await db.tasks.add({
        title: r.title,
        date: dateKey,
        time: r.time,
        duration: r.duration,
        area: r.area ?? null,
        done: 0,
        routineId: r.id,
        routineDate: dateKey,
        createdAt: Date.now(),
      })
    }
  })
}
