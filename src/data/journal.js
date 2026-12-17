import { db } from './db'

// Diario: una entrada por día.
// { date, intention, good, bad, improve, mood (1 a 5), updatedAt }

export function getEntry(date) {
  return db.journal.where('date').equals(date).first()
}

// Crea o actualiza la entrada del día con los campos que cambiaron
export function saveEntry(date, changes) {
  return db.transaction('rw', db.journal, async () => {
    const existing = await db.journal.where('date').equals(date).first()
    const data = { ...changes, updatedAt: Date.now() }
    if (existing) await db.journal.update(existing.id, data)
    else await db.journal.add({ date, ...data })
  })
}

// Entradas de un mes ("YYYY-MM"), con algo escrito
export function getEntriesInMonth(month) {
  return db.journal
    .where('date')
    .between(`${month}-01`, `${month}-31`, true, true)
    .filter(hasContent)
    .toArray()
}

export async function searchEntries(query) {
  const q = normalize(query.trim())
  if (q.length < 2) return []
  const entries = await db.journal
    .filter((e) => [e.intention, e.good, e.bad, e.improve].some((t) => t && normalize(t).includes(q)))
    .toArray()
  return entries.sort((a, b) => b.date.localeCompare(a.date))
}

export function hasContent(e) {
  return Boolean(e && (e.intention || e.good || e.bad || e.improve || e.mood))
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

// Tu yo dentro de 10 años: un texto que se edita cuando quieras
export async function getFutureSelf() {
  const row = await db.settings.get('futureSelf')
  return row?.value ?? ''
}

export function saveFutureSelf(value) {
  return db.settings.put({ key: 'futureSelf', value: value.trim(), updatedAt: Date.now() })
}
