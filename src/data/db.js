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

// v3: ajustes y textos personales (por ejemplo, "tu yo en 10 años")
db.version(3).stores({
  settings: '&key',
})

// v4: sesiones de meditación (silencio, respiración, mirar desde lejos, hablar en voz alta)
db.version(4).stores({
  sessions: '++id, date, kind',
})

// v5: desafío de 49 días (un registro por día del desafío)
db.version(5).stores({
  challenge: '&day',
})

// v6: revisión semanal (una por semana, clave = lunes de esa semana)
db.version(6).stores({
  reviews: '&week',
})
