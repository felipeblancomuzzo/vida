import Dexie from 'dexie'

export const db = new Dexie('vida')

db.version(1).stores({
  tasks: '++id, date, done',
  habits: '++id, archived',
  habitLogs: '++id, habitId, date, [habitId+date]',
  journal: '++id, &date',
})

// v2: tareas que se repiten (routines) y vínculo de cada tarea con su serie
db.version(2).stores({
  tasks: '++id, date, done, routineId, [routineId+routineDate]',
  routines: '++id',
})
