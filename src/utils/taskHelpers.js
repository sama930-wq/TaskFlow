export function getTaskProgress(subtasks = []) {
  if (!subtasks.length) return 0
  return Math.round((subtasks.filter((item) => item.completed).length / subtasks.length) * 100)
}
export function isOverdue(dueDate, status) {
  if (!dueDate || status === 'Completed') return false
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const due = new Date(`${dueDate}T00:00:00`)
  return due < today
}

export function uid() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
const PRIORITIES = ['Low', 'Medium', 'High']
const STATUSES = ['Pending', 'In Progress', 'Completed']
export function normalizeTasks(list) {
  if (!Array.isArray(list)) return null
  return list.filter((item) => item && typeof item === 'object').map((item) => ({
    id: String(item.id ?? uid()),
    title: String(item.title ?? 'Untitled task'),
    description: String(item.description ?? ''),
    priority: PRIORITIES.includes(item.priority) ? item.priority : 'Medium',
    status: STATUSES.includes(item.status) ? item.status : 'Pending',
    dueDate: typeof item.dueDate === 'string' ? item.dueDate : '',
    category: String(item.category ?? 'Other'),
    important: Boolean(item.important),
    subtasks: Array.isArray(item.subtasks)
      ? item.subtasks.filter((sub) => sub && typeof sub === 'object').map((sub) => ({ id: String(sub.id ?? uid()), title: String(sub.title ?? ''), completed: Boolean(sub.completed) }))
      : [],
  }))
}

export const CATEGORIES = ['Work', 'Study', 'Personal', 'Other']
export function categoryLabel(t, category) {
  return t[String(category).toLowerCase()] ?? category
}

export function todayString() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
