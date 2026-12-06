import TaskCard from '../components/TaskCard'
import AnimatedNumber from '../components/AnimatedNumber'
import { isOverdue, todayString } from '../utils/taskHelpers'

function Dashboard({ userName, language, onAdd, tasks, t, onEdit, onDelete, onUpdate, onToggleSubtask, onViewAll }) {
  const completed = tasks.filter((task) => task.status === 'Completed').length
  const inProgress = tasks.filter((task) => task.status === 'In Progress').length
  const pending = tasks.filter((task) => task.status === 'Pending').length
  const stats = [{ label: t.totalTasks, value: tasks.length, icon: '▤', tone: 'violet' }, { label: t.completed, value: completed, icon: '✓', tone: 'green' }, { label: t.inProgress, value: inProgress, icon: '◷', tone: 'blue' }, { label: t.pending, value: pending, icon: '○', tone: 'orange' }]
  const recent = tasks
  const hour = new Date().getHours()
  const greeting = hour < 12 ? t.goodMorning : hour < 18 ? t.goodAfternoon : t.goodEvening
  const name = (userName || t.profileName).trim()
  const today = todayString()
  const dueTodayCount = tasks.filter((task) => task.dueDate === today && task.status !== 'Completed').length
  const overdueCount = tasks.filter((task) => isOverdue(task.dueDate, task.status)).length
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0
  const dateLabel = new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  return (
    <div className="dashboard-grid">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-date">{dateLabel}</span>
          <h2>{language === 'ar' ? `${greeting} يا ${name}` : `${greeting}, ${name}`} <span className="wave" aria-hidden="true">👋</span></h2>
          <p>{t.welcomeTagline}</p>
          <div className="welcome-chips"><span><b>{dueTodayCount}</b> {t.dueToday}</span><span className={overdueCount ? 'has-overdue' : ''}><b>{overdueCount}</b> {t.overdue}</span><span><b>{percent}%</b> {t.completeLabel}</span></div>
        </div>
        <button className="welcome-button" onClick={onAdd}><span>＋</span>{t.quickAdd}</button>
        <i className="welcome-orb orb-a" /><i className="welcome-orb orb-b" />
      </section>
      <section className="stats-grid">{stats.map((stat) => <div className="stat-card" key={stat.label}><div className={`stat-icon ${stat.tone}`}>{stat.icon}</div><div><span>{stat.label}</span><strong><AnimatedNumber value={stat.value} /></strong></div><span className="stat-trend">↗</span></div>)}</section>
      <section className="dashboard-main-card"><div className="section-heading"><div><h2>{t.recentTasks}</h2><p>{t.recentSubtitle}</p></div><button className="text-button" onClick={onViewAll}>{t.viewAll} ↗</button></div>{recent.length ? <div className="recent-task-list">{recent.map((task) => <TaskCard key={task.id} task={task} t={t} compact onEdit={onEdit} onDelete={onDelete} onUpdate={onUpdate} onToggleSubtask={onToggleSubtask} />)}</div> : <div className="empty-state"><span>✦</span><h3>{t.noTasks}</h3><p>{t.emptySubtitle}</p></div>}</section>
      <aside className="dashboard-side-card"><div className="section-heading"><div><h2>{t.progress}</h2><p>{t.progressSubtitle}</p></div></div><div className="progress-summary"><div className="progress-ring" style={{ '--progress': `${percent}%` }}><div><strong>{percent}%</strong><span>{t.done}</span></div></div><div className="legend"><span><i className="legend-dot green-dot" />{t.completed}<b>{completed}</b></span><span><i className="legend-dot blue-dot" />{t.inProgress}<b>{inProgress}</b></span><span><i className="legend-dot orange-dot" />{t.pending}<b>{pending}</b></span></div></div><div className="tip-card"><span>✧</span><div><strong>{t.smallSteps}</strong><p>{t.smallStepsText}</p></div></div></aside>
    </div>
  )
}
export default Dashboard
