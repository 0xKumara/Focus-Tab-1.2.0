import { Pause, Play, RotateCcw } from 'lucide-react'
import { formatTimer, newSession, remaining, togglePause } from '../lib/model'

export default function Timer({ now, session, goal, update, preferences }) {
  const seconds = remaining(session, now.getTime())
  const paused = session.paused != null
  const working = session.phase === 'focus'
  const next = working ? 'break' : 'focus'
  const minutes = working ? preferences.rest : preferences.minutes
  const saveSession = value => update({ session: value })
  return (
    <section className="timer">
      <p className="eyebrow">{paused ? 'Paused' : working ? 'Focus session' : 'Break'}</p>
      <h2>{working ? goal.text : 'Take a breather.'}</h2>
      <h1>{formatTimer(seconds)}</h1>
      <progress aria-label="Session progress" max={session.duration} value={session.duration - seconds}/>
      <div className="actions">
        {seconds > 0 ? <>
          <button className="primary" onClick={() => saveSession(togglePause(session, Date.now()))}>
            {paused ? <Play /> : <Pause />}{paused ? 'Resume' : 'Pause'}
          </button>
          <button onClick={() => saveSession(newSession(session.duration / 60, session.phase, Date.now()))}>
            <RotateCcw />Reset
          </button>
        </> : <button className="primary" onClick={() => saveSession(newSession(minutes, next, Date.now()))}>
          Start {next} · {minutes} min
        </button>}
        <button onClick={() => saveSession(null)}>End session</button>
      </div>
    </section>
  )
}
