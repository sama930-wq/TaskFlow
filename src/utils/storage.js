import { normalizeTasks } from './taskHelpers'
const STORAGE_KEY = 'taskflow-tasks-v1'
export function loadTasks() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value ? normalizeTasks(JSON.parse(value)) : null
  } catch {
    return null
  }
}
export function saveTasks(tasks) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)) } catch (error) { console.error('Could not save tasks:', error) }
}
