import { useState } from 'react'
import { Trash2 } from 'lucide-react'

export default function Links({ links, update }) {
  const [error, setError] = useState('')
  async function add(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const label = values.get('label').trim()
    const url = new URL(values.get('url'))
    if (!label || !['https:', 'http:'].includes(url.protocol)) {
      setError('Enter a name and an http or https address.')
      return
    }
    if (await update({ links: [...links, { label, url: url.href }] })) {
      form.reset()
      setError('')
    }
  }
  return <>
    <ul>
      {links.map(({ label }, index) => <li key={index}>
        <span>{label}</span>
        <button className="plain danger" aria-label={'Remove ' + label}
          onClick={() => update({ links: links.filter((_, i) => i !== index) })}><Trash2 /></button>
      </li>)}
    </ul>
    {links.length < 5 ? <form onSubmit={add} className="settings">
      <label>Name<input required name="label" maxLength={16} placeholder="GitHub"/></label>
      <label>Web address<input required type="url" name="url" placeholder="https://github.com"/></label>
      {error && <p role="alert">{error}</p>}
      <button className="primary">Add link</button>
    </form> : <p>Remove a shortcut to add another one.</p>}
  </>
}
