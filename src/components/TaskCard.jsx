import { categoryLabel, getTaskProgress, isOverdue } from '../utils/taskHelpers'

function TaskCard({ task, t, onEdit, onDelete, onUpdate, onToggleSubtask, compact = false }) {
  const progress = getTaskProgress(task.subtasks)
  return (
    <article data-task-id={task.id} className={`task-card ${compact ? 'compact' : ''} ${task.status === 'Completed' ? 'is-complete' : ''}`}>
      <div className="task-card-top"><div className="top-left"><button type="button" className={`task-check ${task.status === 'Completed' ? 'checked' : ''}`} aria-pressed={task.status === 'Completed'} aria-label={task.status === 'Completed' ? t.markIncomplete : t.markComplete} title={task.status === 'Completed' ? t.markIncomplete : t.markComplete} onClick={() => onUpdate(task.id, { status: task.status === 'Completed' ? 'Pending' : 'Completed' })}>✓</button><span className={`priority priority-${task.priority.toLowerCase()}`}>{t[task.priority.toLowerCase()]}</span></div><button className="more-button" onClick={() => onEdit(task)} aria-label={t.edit}>···</button></div>
      <button className="task-title-button" onClick={() => onEdit(task)}>{task.title}</button>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-meta"><span className="category-chip">{categoryLabel(t, task.category)}</span><span className={isOverdue(task.dueDate, task.status) ? 'due-date overdue' : 'due-date'}>◷ {task.dueDate || t.noDate}</span></div>
      {task.subtasks?.length > 0 && <div className="subtask-progress"><div className="progress-copy"><span>{t.subtasks}</span><span>{progress}%</span></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div>{!compact && <div className="subtask-checks">{task.subtasks.map((subtask) => <label key={subtask.id} className="subtask-row"><input type="checkbox" checked={subtask.completed} onChange={() => onToggleSubtask(task.id, subtask.id)} /><span className={subtask.completed ? 'is-done' : ''}>{subtask.title}</span></label>)}</div>}</div>}
      <div className="task-card-bottom"><select aria-label={t.status} value={task.status} onChange={(event) => onUpdate(task.id, { status: event.target.value })}><option value="Pending">{t.pending}</option><option value="In Progress">{t.inProgress}</option><option value="Completed">{t.completed}</option></select><div className="task-actions"><button onClick={() => onUpdate(task.id, { important: !task.important })} className={task.important ? 'star-button starred' : 'star-button'} aria-label={t.important}>{task.important ? '★' : '☆'}</button><button onClick={() => onEdit(task)} aria-label={t.edit}>✎</button><button onClick={() => onDelete(task.id)} aria-label={t.delete}>⌫</button></div></div>
    </article>
  )
}
export default TaskCard
