import { useState } from 'react'
import ClockOptions from './ClockOptions'

export default function Settings({ preferences, update, close, now, clockOnly }) {
  // Only stage edited fields. Saving the clock preserves other tabs' settings.
  const [changes, patch] = useState({})
  const form = { ...preferences, ...changes }
  const change = fields => patch(previous => ({ ...previous, ...fields }))
  const set = (key, value) => change({ [key]: value })

  async function submit(e) {
    e.preventDefault()
    const saved = {
      ...form, name: form.name.trim(), minutes: Number(form.minutes), rest: Number(form.rest)
    }
    if (await update({ preferences: saved })) close()
  }

  return (
    <form className="settings" onSubmit={submit}>
      <ClockOptions now={now} form={form} patch={change}/>
      {!clockOnly && <>
        <label>Display name
          <input value={form.name} placeholder="Optional" maxLength={24} onChange={e => set('name', e.target.value)}/>
        </label>
        <div className="row">
          <label>Focus (min)
            <input type="number" min="1" max="180" required value={form.minutes} onChange={e => set('minutes', e.target.value)}/>
          </label>
          <label>Break (min)
            <input type="number" min="1" max="60" required value={form.rest} onChange={e => set('rest', e.target.value)}/>
          </label>
        </div>
        <label>Background
          <select value={form.theme} onChange={e => set('theme', e.target.value)}>
            <option value="mint">Mint</option><option value="paper">Paper</option><option value="night">Night</option>
          </select>
        </label>
        <label className="row">Show quick links
          <input type="checkbox" checked={form.shortcuts} onChange={e => set('shortcuts', e.target.checked)}/>
        </label>
      </>}
      <div className="settings-actions">
        <button type="button" onClick={close}>Cancel</button>
        <button className="primary">{clockOnly ? 'Save clock' : 'Save changes'}</button>
      </div>
    </form>
  )
}
