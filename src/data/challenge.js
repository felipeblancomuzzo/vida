import { db } from './db'
import { todayKey, addDays } from '../lib/dates'

// Desafío de 49 días. La fecha de inicio vive en settings; cada día tiene { day, date, done, note }.

export async function getChallenge() {
  const start = (await db.settings.get('challengeStart'))?.value ?? null
  if (!start) return null
  const today = todayKey()
  const [y1, m1, d1] = start.split('-').map(Number)
  const [y2, m2, d2] = today.split('-').map(Number)
  const day = Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86_400_000) + 1
  const logs = await db.challenge.toArray()
  const byDay = new Map(logs.map((l) => [l.day, l]))
  return { start, day: Math.min(day, 50), finished: day > 49, byDay, done: logs.filter((l) => l.done).length }
}

export async function startChallenge() {
  await db.challenge.clear()
  await db.settings.put({ key: 'challengeStart', value: todayKey() })
}

export async function stopChallenge() {
  await db.challenge.clear()
  await db.settings.delete('challengeStart')
}

export async function setChallengeDay(day, changes) {
  const existing = await db.challenge.get(day)
  const start = (await db.settings.get('challengeStart'))?.value
  await db.challenge.put({ day, date: start ? addDays(start, day - 1) : todayKey(), done: 0, note: '', ...existing, ...changes })
}
