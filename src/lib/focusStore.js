import { useSyncExternalStore } from 'react'

// Abrir el foco desde cualquier lugar (Hoy, Detalles de una tarea…) sin pasar props
let state = { open: false, taskId: null }
const listeners = new Set()
const emit = () => listeners.forEach((l) => l())

export function openFocus(taskId = null) {
  state = { open: true, taskId }
  emit()
}

export function closeFocus() {
  state = { open: false, taskId: null }
  emit()
}

export function useFocusState() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
  )
}
