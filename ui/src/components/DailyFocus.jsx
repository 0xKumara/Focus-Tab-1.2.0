import { useState } from 'react'
import { Check, Pencil, Play, Trash2, ArrowRight } from 'lucide-react'
import { newSession } from '../lib/model'

export default function DailyFocus({ goal, today, update, minutes }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  function cancel() {
    setDraft('')
    setEditing(false)
  }

  async function submit(event) {
    event.preventDefault()
    if (!draft.trim()) return
    const saved = await update({
      dailyGoal: { text: draft.trim(), date: today, done: false },
      session: null
    })
    if (saved) cancel()
  }

  async function remove() {
    if (window.confirm('Delete your daily goal?')) {
      if (await update({ dailyGoal: null, session: null })) cancel()
    }
  }

  if (!goal || editing) {
    return (
      <form onSubmit={submit} className="goal-form">
        <label htmlFor="goal">{goal ? 'Edit your focus' : 'What’s your main focus for today?'}</label>
        <div className="entry">
          <input id="goal" value={draft} maxLength={100} required autoFocus={editing}
            placeholder="Enter one goal" onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Escape' && goal) cancel() }} />
          <button className="primary" disabled={!draft.trim()}>Save <ArrowRight /></button>
        </div>
        {goal && <button type="button" className="plain" onClick={cancel}>Cancel</button>}
      </form>
    )
  }

  return (
    <section className="goal">
      <p className="eyebrow">{goal.done ? 'Goal complete' : 'Daily focus'}</p>
      <h3>{goal.text}</h3>
      <div className="actions">
        {goal.done
          ? <button className="primary" onClick={() => { setDraft(''); setEditing(true) }}>Set another goal</button>
          : <button className="primary" onClick={() => update({ session: newSession(minutes, 'focus', Date.now()) })}>
              <Play />Start focus · {minutes} min
            </button>}
        <button onClick={() => { setDraft(goal.text); setEditing(true) }}><Pencil />Edit</button>
        <button className="round" aria-label={goal.done ? 'Reopen goal' : 'Complete goal'}
          title={goal.done ? 'Reopen goal' : 'Complete goal'}
          onClick={() => update({ dailyGoal: { ...goal, done: !goal.done } })}><Check /></button>
        <button className="round danger" title="Delete goal" aria-label="Delete goal" onClick={remove}><Trash2 /></button>
      </div>
    </section>
  )
}
