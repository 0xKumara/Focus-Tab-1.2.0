// Use local calendar days. UTC can still be yesterday just after midnight in India.
export function localDay(now) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return [year, month, day].join('-')
}

export function greeting(hour) {
  if (hour < 5 || hour >= 21) return 'Good night'
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export function readGoal(saved, today) {
  if (typeof saved === 'string') return { text: saved, date: today }
  return saved?.date === today ? saved : null
}

export function newSession(minutes, phase, now) {
  const duration = minutes * 60
  return { duration, phase, end: now + duration * 1000 }
}

// A deadline keeps time accurate even if Chrome suspends the page.
export function remaining(session, now) {
  if (session.paused != null) return session.paused
  return Math.max(0, Math.ceil((session.end - now) / 1000))
}

export function togglePause(session, now) {
  if (session.paused == null) return { ...session, paused: remaining(session, now) }
  return { ...session, end: now + session.paused * 1000, paused: null }
}

export function formatTimer(seconds) {
  const minutes = Math.floor(seconds / 60)
  return [minutes, seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
}
