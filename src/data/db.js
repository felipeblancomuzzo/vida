import Dexie from 'dexie'

export const db = new Dexie('vida')

db.version(1).stores({
  tasks: '++id, date, done',
  habits: '++id, archived',
  habitLogs: '++id, habitId, date, [habitId+date]',
  journal: '++id, &date',
})
