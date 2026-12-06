import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Calendar from './pages/Calendar'
import Settings from './pages/Settings'
import TaskForm from './components/TaskForm'
import { loadTasks, saveTasks } from './utils/storage'
import { uid, prefersReducedMotion } from './utils/taskHelpers'
import { DEFAULT_ACCENT, isValidAccent } from './utils/themes'
import { translations } from './data/translations'

const initialTasks = [
  { id: 't1', title: 'Plan the product roadmap', description: 'Outline the main milestones for the next release.', priority: 'High', status: 'In Progress', dueDate: '2026-12-09', category: 'Work', important: true, subtasks: [{ id: 's1', title: 'Collect team feedback', completed: true }, { id: 's2', title: 'Define milestones', completed: false }] },
  { id: 't2', title: 'Review research materials', description: 'Read and organize the references for the project.', priority: 'Medium', status: 'Pending', dueDate: '2026-12-11', category: 'Study', important: false, subtasks: [{ id: 's3', title: 'Sort the references', completed: false }] },
  { id: 't3', title: 'Prepare weekly presentation', description: 'Create a short update for the weekly meeting.', priority: 'Low', status: 'Completed', dueDate: '2026-12-04', category: 'Work', important: false, subtasks: [] },
]

function App() {
  const [tasks, setTasks] = useState(() => loadTasks() ?? initialTasks)
  const [page, setPage] = useState('overview')
  const [view, setView] = useState('list')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [language, setLanguage] = useState(() => localStorage.getItem('taskflow-language') || 'en')
  const [dark, setDark] = useState(() => localStorage.getItem('taskflow-theme') === 'dark')
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [toast, setToast] = useState('')
  const [lastDeleted, setLastDeleted] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('taskflow-sidebar') === 'collapsed')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [accent, setAccent] = useState(() => { const saved = localStorage.getItem('taskflow-accent'); return isValidAccent(saved) ? saved : DEFAULT_ACCENT })
  const [userName, setUserName] = useState(() => localStorage.getItem('taskflow-username') || '')
  const t = translations[language]
  const isRTL = language === 'ar'

  useEffect(() => { saveTasks(tasks) }, [tasks])
  useEffect(() => { localStorage.setItem('taskflow-theme', dark ? 'dark' : 'light') }, [dark])
  useEffect(() => { localStorage.setItem('taskflow-language', language) }, [language])
  useEffect(() => { localStorage.setItem('taskflow-username', userName) }, [userName])
  useEffect(() => { localStorage.setItem('taskflow-accent', accent) }, [accent])
  useEffect(() => { localStorage.setItem('taskflow-sidebar', collapsed ? 'collapsed' : 'expanded') }, [collapsed])
  useEffect(() => {
    if (!mobileNavOpen) return undefined
    const onKey = (event) => { if (event.key === 'Escape') setMobileNavOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileNavOpen])
  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => { setToast(''); setLastDeleted(null) }, lastDeleted ? 6000 : 2600)
    return () => window.clearTimeout(timer)
  }, [toast, lastDeleted])

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const matchesQuery = `${task.title} ${task.description} ${task.category}`.toLowerCase().includes(query.toLowerCase())
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter
    const now = new Date()
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    const matchesPage = page === 'completed'
      ? task.status === 'Completed'
      : page === 'important'
        ? task.important
        : page === 'today'
          ? task.dueDate === today && task.status !== 'Completed'
          : page === 'upcoming'
            ? Boolean(task.dueDate) && task.dueDate > today && task.status !== 'Completed'
            : true
    return matchesQuery && matchesStatus && matchesPriority && matchesCategory && matchesPage
  }), [tasks, query, statusFilter, priorityFilter, categoryFilter, page])

  function saveTask(taskData) {
    if (editingTask) {
      setTasks((current) => current.map((task) => task.id === editingTask.id ? { ...task, ...taskData } : task))
      setToast(t.taskUpdated)
    } else {
      setTasks((current) => [{ ...taskData, id: uid(), important: false }, ...current])
      setToast(t.taskAdded)
    }
    setEditingTask(null)
    setFormOpen(false)
  }

  function editTask(task) { setEditingTask(task); setFormOpen(true) }
  function deleteTask(id) {
    if (window.confirm(t.deleteConfirm)) {
      const index = tasks.findIndex((task) => task.id === id)
      if (index === -1) return
      const elements = document.querySelectorAll(`[data-task-id="${id}"]`)
      if (elements.length && elements[0].classList.contains('leaving')) return
      const finish = () => {
        setLastDeleted({ task: tasks[index], index })
        setTasks((current) => current.filter((task) => task.id !== id))
        setToast(t.taskDeleted)
      }
      if (elements.length && !prefersReducedMotion()) {
        elements.forEach((element) => element.classList.add('leaving'))
        window.setTimeout(finish, 240)
      } else finish()
    }
  }
  function toggleSidebar() {
    if (window.matchMedia('(max-width: 760px)').matches) setMobileNavOpen((open) => !open)
    else setCollapsed((value) => !value)
  }
  function undoDelete() {
    if (!lastDeleted) return
    const { task, index } = lastDeleted
    setTasks((current) => { const next = [...current]; next.splice(Math.min(index, next.length), 0, task); return next })
    setLastDeleted(null)
    setToast(t.taskRestored)
  }
  function updateTask(id, updates) { setTasks((current) => current.map((task) => task.id === id ? { ...task, ...updates } : task)) }
  function toggleSubtask(taskId, subtaskId) {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, subtasks: task.subtasks.map((subtask) => subtask.id === subtaskId ? { ...subtask, completed: !subtask.completed } : subtask) } : task))
  }

  const pageTitle = ({ overview: t.overview, tasks: t.myTasks, today: t.today, upcoming: t.upcoming, completed: t.completed, important: t.important, calendar: t.calendar, settings: t.settings })[page]

  return (
    <div className={`app-shell ${dark ? 'dark' : ''} ${collapsed ? 'collapsed' : ''} ${mobileNavOpen ? 'nav-open' : ''}`} data-accent={accent} dir={isRTL ? 'rtl' : 'ltr'}>
      <Sidebar page={page} setPage={(next) => { setPage(next); setMobileNavOpen(false) }} t={t} userName={userName} open={mobileNavOpen} collapsed={collapsed} onToggleCollapse={toggleSidebar} onClose={() => setMobileNavOpen(false)} language={language} setLanguage={setLanguage} dark={dark} setDark={setDark} accent={accent} setAccent={setAccent} onAdd={() => { setMobileNavOpen(false); setEditingTask(null); setFormOpen(true) }} />
      <div className="sidebar-backdrop" onClick={() => setMobileNavOpen(false)} aria-hidden="true" />
      <div className="main-area">
        <Header
          query={query}
          setQuery={(value) => { setQuery(value); if (value.trim()) setPage('tasks') }}
          language={language}
          setLanguage={setLanguage}
          dark={dark}
          setDark={setDark}
          tasks={tasks}
          t={t}
          userName={userName}
          onToggleSidebar={toggleSidebar}
          sidebarOpen={mobileNavOpen || !collapsed}
          onNotificationTask={editTask}
          onOpenSettings={() => setPage('settings')}
        />
        <main className="page-content">
          <div className="page-view" key={page}>
          <div className="page-heading">
            <div><span className="eyebrow">{t.workspace}</span><h1>{pageTitle}</h1><p>{t.pageSubtitle}</p></div>
            {page !== 'settings' && <button className="primary-button" onClick={() => { setEditingTask(null); setFormOpen(true) }}><span>＋</span>{t.addTask}</button>}
          </div>
          {page === 'overview' && <Dashboard userName={userName} language={language} onAdd={() => { setEditingTask(null); setFormOpen(true) }} tasks={tasks} t={t} onEdit={editTask} onDelete={deleteTask} onUpdate={updateTask} onToggleSubtask={toggleSubtask} onViewAll={() => setPage('tasks')} />}
          {['tasks', 'today', 'upcoming', 'completed', 'important'].includes(page) && <Tasks tasks={filteredTasks} view={view} setView={setView} t={t} query={query} setQuery={setQuery} statusFilter={statusFilter} setStatusFilter={setStatusFilter} priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter} categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} onEdit={editTask} onDelete={deleteTask} onUpdate={updateTask} onToggleSubtask={toggleSubtask} />}
          {page === 'calendar' && <Calendar tasks={tasks} t={t} onEdit={editTask} language={language} />}
          {page === 'settings' && <Settings accent={accent} setAccent={setAccent} userName={userName} setUserName={setUserName} t={t} language={language} setLanguage={setLanguage} dark={dark} setDark={setDark} tasks={tasks} setTasks={setTasks} />}
          </div>
        </main>
      </div>
      {formOpen && <TaskForm task={editingTask} t={t} onClose={() => { setFormOpen(false); setEditingTask(null) }} onSave={saveTask} />}
      {toast && <div className="toast" role="status"><span>✓ {toast}</span>{lastDeleted && <button type="button" className="toast-action" onClick={undoDelete}>{t.undo}</button>}</div>}
    </div>
  )
}

export default App
