import { db } from './db'
import { todayKey } from '../lib/dates'

// Bloques de foco (pomodoro). Se guardan en sessions con kind 'focus', separados de la meditación.

export function saveFocus({ minutes, taskId = null, intention = '' }) {
  return db.sessions.add({ date: todayKey(), kind: 'focus', minutes, taskId, intention, createdAt: Date.now() })
}

export async function getFocusToday() {
  const rows = await db.sessions.where('date').equals(todayKey()).filter((s) => s.kind === 'focus').toArray()
  return { minutes: rows.reduce((a, s) => a + (s.minutes ?? 0), 0), blocks: rows.length }
}

export async function getFocusForTask(taskId) {
  if (!taskId) return 0
  const rows = await db.sessions.where('kind').equals('focus').filter((s) => s.taskId === taskId).toArray()
  return rows.reduce((a, s) => a + (s.minutes ?? 0), 0)
}
