function SubtaskList({ subtasks = [], onToggle }) {
  return <div className="subtask-list">{subtasks.map((item) => <label key={item.id}><input type="checkbox" checked={item.completed} onChange={() => onToggle(item.id)} /><span>{item.title}</span></label>)}</div>
}
export default SubtaskList
