import { useState } from 'react'
import { Check, Pencil, Trash2, Plus, Target } from 'lucide-react'

export default function Tasks({ tasks, goal, update, today, close }) {
  const [text, setText] = useState('')
  const [editId, setEditId] = useState(null)
  const save = tasks => update({ tasks })
  function cancel() { setText(''); setEditId(null) }

  async function submit(event) {
    event.preventDefault()
    const clean = text.trim()
    if (!clean) return
    const list = editId
      ? tasks.map(t => t.id === editId ? { ...t, text: clean } : t)
      : [...tasks, { text: clean, id: crypto.randomUUID(), done: false }]
    if (await save(list)) cancel()
  }

  async function promote(task) {
    if (goal && !window.confirm('Replace your daily goal with a copy of this task?')) return
    if (await update({ dailyGoal: { text: task.text, date: today }, session: null })) close()
  }

  return <>
    <p>{tasks.filter(t => t.done).length} of {tasks.length} complete</p>
    <form onSubmit={submit}>
      <div className="entry">
        <input aria-label="Task" placeholder="Add a task" value={text} required maxLength={100}
          onChange={e => setText(e.target.value)}/>
        <button className="primary round" disabled={!text.trim()} aria-label={editId ? 'Save task' : 'Add task'}>
          {editId ? <Check /> : <Plus />}
        </button>
      </div>
      {editId && <button type="button" className="plain" onClick={cancel}>Cancel</button>}
    </form>
    <ul>
      {tasks.map(task => <li key={task.id}>
        <label>
          <input type="checkbox" checked={task.done}
            onChange={() => save(tasks.map(t => t === task ? { ...t, done: !t.done } : t))}/>
          <span>{task.text}</span>
        </label>
        <button className="plain" title="Copy to daily focus" aria-label="Copy to daily focus" onClick={() => promote(task)}><Target /></button>
        <button className="plain" aria-label="Edit task" onClick={() => { setText(task.text); setEditId(task.id) }}><Pencil /></button>
        <button className="plain danger" aria-label="Delete task" onClick={async () => {
          if (await save(tasks.filter(t => t !== task)) && task.id === editId) cancel()
        }}><Trash2 /></button>
      </li>)}
    </ul>
    {tasks.some(t => t.done) && <button onClick={() => {
      cancel()
      save(tasks.filter(t => !t.done))
    }}>Clear completed</button>}
  </>
}
