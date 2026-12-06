
import { useEffect, useState } from 'react'
import { uid, CATEGORIES, categoryLabel } from '../utils/taskHelpers'

function TaskForm({ task, t, onClose, onSave }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState(task?.priority ?? 'Medium')
  const [status, setStatus] = useState(task?.status ?? 'Pending')
  const [dateParts, setDateParts] = useState(
    task?.dueDate ? task.dueDate.split('-') : ['', '', '']
  )
  const [category, setCategory] = useState(task?.category ?? 'Work')
  const [subtasks, setSubtasks] = useState(task?.subtasks ?? [])
  const [subtaskTitle, setSubtaskTitle] = useState('')

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 16 }, (_, i) => currentYear - 5 + i)

  const daysInMonth = dateParts[0] && dateParts[1]
    ? new Date(Number(dateParts[0]), Number(dateParts[1]), 0).getDate()
    : 31

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function submit(event) {
    event.preventDefault()
    if (!title.trim()) return

    const [year, month, day] = dateParts
    const dueDate = year && month && day
      ? `${year}-${month}-${day}`
      : ''

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate,
      category,
      subtasks
    })
  }

  function addSubtask() {
    if (!subtaskTitle.trim()) return
    setSubtasks(current => [
      ...current,
      { id: uid(), title: subtaskTitle.trim(), completed: false }
    ])
    setSubtaskTitle('')
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <form className="task-modal" onSubmit={submit}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">{t.taskDetails}</span>
            <h2>{task ? t.editTask : t.newTask}</h2>
          </div>
          <button type="button" className="close-button" onClick={onClose}>×</button>
        </div>

        <label className="field-label">
          {t.title}
          <input
            autoFocus
            value={title}
            onChange={event => setTitle(event.target.value)}
            placeholder={t.taskTitlePlaceholder}
            required
          />
        </label>

        <label className="field-label">
          {t.description}
          <textarea
            value={description}
            onChange={event => setDescription(event.target.value)}
            placeholder={t.descriptionPlaceholder}
            rows="3"
          />
        </label>

        <div className="form-grid">
          <label className="field-label">
            {t.priority}
            <select value={priority} onChange={event => setPriority(event.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <label className="field-label">
            {t.status}
            <select value={status} onChange={event => setStatus(event.target.value)}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>

          <label className="field-label">
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span aria-hidden="true">📅</span>
              {t.dueDate}
            </span>

            <div style={{ display: 'flex', gap: '8px', direction: 'ltr' }}>
              <select
                aria-label="Day"
                value={dateParts[2] || ''}
                onChange={event => {
                  setDateParts(parts => [parts[0], parts[1], event.target.value])
                }}
              >
                <option value="">Day</option>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => (
                  <option key={day} value={String(day).padStart(2, '0')}>
                    {String(day).padStart(2, '0')}
                  </option>
                ))}
              </select>

              <select
                aria-label="Month"
                value={dateParts[1] || ''}
                onChange={event => {
                  const month = event.target.value
                  const maxDay = dateParts[0] && month
                    ? new Date(Number(dateParts[0]), Number(month), 0).getDate()
                    : 31

                  const day = Number(dateParts[2]) > maxDay
                    ? String(maxDay).padStart(2, '0')
                    : dateParts[2]

                  setDateParts(parts => [parts[0], month, day])
                }}
              >
                <option value="">Month</option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                  <option key={month} value={String(month).padStart(2, '0')}>
                    {String(month).padStart(2, '0')}
                  </option>
                ))}
              </select>

              <select
                aria-label="Year"
                value={dateParts[0] || ''}
                onChange={event => {
                  const year = event.target.value
                  const maxDay = year && dateParts[1]
                    ? new Date(Number(year), Number(dateParts[1]), 0).getDate()
                    : 31

                  const day = Number(dateParts[2]) > maxDay
                    ? String(maxDay).padStart(2, '0')
                    : dateParts[2]

                  setDateParts(parts => [year, parts[1], day])
                }}
              >
                <option value="">Year</option>
                {years.map(year => (
                  <option key={year} value={String(year)}>{year}</option>
                ))}
              </select>
            </div>
          </label>

          <label className="field-label">
            {t.category}
            <select value={category} onChange={event => setCategory(event.target.value)}>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{categoryLabel(t, c)}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="subtask-editor">
          <strong>{t.subtasks}</strong>

          <div className="subtask-add-row">
            <input
              value={subtaskTitle}
              onChange={event => setSubtaskTitle(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addSubtask()
                }
              }}
              placeholder={t.addSubtaskPlaceholder}
            />
            <button type="button" className="secondary-button" onClick={addSubtask}>
              {t.add}
            </button>
          </div>

          {subtasks.map(item => (
            <div className="subtask-edit-item" key={item.id}>
              <span>{item.title}</span>
              <button
                type="button"
                onClick={() => setSubtasks(current => current.filter(sub => sub.id !== item.id))}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            {t.cancel}
          </button>
          <button type="submit" className="primary-button">
            {task ? t.saveChanges : t.createTask}
          </button>
        </div>
      </form>
    </div>
  )
}

export default TaskForm
