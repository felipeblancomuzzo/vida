import { db } from './db'

// Respaldo: todos tus datos en un archivo .json que podés guardar donde quieras

const TABLES = ['tasks', 'routines', 'habits', 'habitLogs', 'journal', 'settings', 'sessions', 'challenge', 'reviews']

export async function exportData() {
  const tables = {}
  for (const name of TABLES) tables[name] = await db.table(name).toArray()
  // Las grabaciones de voz no entran en el archivo (son pesadas); el resto de la sesión sí
  tables.sessions = tables.sessions.map(({ audio, ...rest }) => rest)
  const data = { app: 'vida', version: db.verno, exportedAt: new Date().toISOString(), tables }

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const date = new Date().toISOString().slice(0, 10)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `vida-respaldo-${date}.json`
  a.click()
  URL.revokeObjectURL(url)

  await db.settings.put({ key: 'lastBackup', value: data.exportedAt })
  return data
}

// Reemplaza todos los datos por los del archivo
export async function importData(file) {
  const data = JSON.parse(await file.text())
  if (data?.app !== 'vida' || !data.tables) throw new Error('Este archivo no es un respaldo de Vida.')

  await db.transaction('rw', TABLES.map((t) => db.table(t)), async () => {
    for (const name of TABLES) {
      await db.table(name).clear()
      if (data.tables[name]?.length) await db.table(name).bulkAdd(data.tables[name])
    }
  })

  // El archivo que acabás de restaurar cuenta como tu última copia
  if (data.exportedAt) await db.settings.put({ key: 'lastBackup', value: data.exportedAt })

  const counts = Object.fromEntries(TABLES.map((t) => [t, data.tables[t]?.length ?? 0]))
  return { exportedAt: data.exportedAt, counts }
}

export async function getLastBackup() {
  return (await db.settings.get('lastBackup'))?.value ?? null
}

export async function getCounts() {
  const [tasks, habits, journal] = await Promise.all([db.tasks.count(), db.habits.count(), db.journal.count()])
  return { tasks, habits, journal }
}

// Pide al navegador que no borre los datos aunque falte espacio
export async function requestPersistence() {
  if (!navigator.storage?.persist) return null
  if (await navigator.storage.persisted()) return true
  return navigator.storage.persist()
}

export async function isPersisted() {
  return navigator.storage?.persisted ? navigator.storage.persisted() : null
}
