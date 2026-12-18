import { db } from './db'

// Ajustes simples guardados en la tabla settings: { key, value }

export async function getSetting(key, fallback = null) {
  return (await db.settings.get(key))?.value ?? fallback
}

export function setSetting(key, value) {
  if (value === null || value === undefined || value === '') return db.settings.delete(key)
  return db.settings.put({ key, value })
}
