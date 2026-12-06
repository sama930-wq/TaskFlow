import { useMemo, useState } from 'react'

function Calendar({ tasks, t, onEdit, language }) {
  const [monthOffset, setMonthOffset] = useState(0)
  const [selectedDate, setSelectedDate] = useState('')
  const date = useMemo(() => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + monthOffset); return d }, [monthOffset])
  const year = date.getFullYear()
  const month = date.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)]
  const selectedTasks = tasks.filter((task) => task.dueDate === selectedDate)
  const locale = language === 'ar' ? 'ar-EG' : 'en-US'
  const monthName = date.toLocaleDateString(locale, { month: 'long', year: 'numeric' })
  const weekdays = language === 'ar' ? ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return <div className="calendar-layout"><section className="calendar-card"><div className="calendar-top"><div><h2>{monthName}</h2><p>{t.calendarSubtitle}</p></div><div className="calendar-controls"><button onClick={() => setMonthOffset((v) => v - 1)}>‹</button><button onClick={() => setMonthOffset(0)}>{t.today}</button><button onClick={() => setMonthOffset((v) => v + 1)}>›</button></div></div><div className="calendar-grid">{weekdays.map((day) => <div className="calendar-weekday" key={day}>{day}</div>)}{cells.map((day, index) => { const key = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : `blank-${index}`; const dayTasks = day ? tasks.filter((task) => task.dueDate === key) : []; return <button key={key} disabled={!day} className={`calendar-day ${selectedDate === key ? 'selected' : ''} ${dayTasks.length ? 'has-tasks' : ''}`} onClick={() => setSelectedDate(key)}><span>{day || ''}</span>{dayTasks.slice(0, 2).map((task) => <i key={task.id}>{task.title}</i>)}</button> })}</div></section><aside className="calendar-agenda"><h2>{selectedDate || t.selectDate}</h2><p>{t.agendaSubtitle}</p>{selectedTasks.length ? selectedTasks.map((task) => <button className="agenda-task" key={task.id} onClick={() => onEdit(task)}><strong>{task.title}</strong><span>{task.priority} · {task.status}</span></button>) : <div className="agenda-empty">{t.noTasksDate}</div>}</aside></div>
}
export default Calendar
