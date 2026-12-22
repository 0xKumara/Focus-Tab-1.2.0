// Return predictable digits, even at midnight (00:00 or 12:00 AM).
export function clockParts(now, { hour12, seconds }) {
  const h = now.getHours()
  const fields = [hour12 ? (h % 12 || 12) : h, now.getMinutes()]
  if (seconds) fields.push(now.getSeconds())
  const digits = fields.map(value => String(value).padStart(2, '0'))
  const period = hour12 ? (h < 12 ? 'AM' : 'PM') : ''
  const label = digits.join(':') + (period ? ' ' + period : '')
  return { digits, period, label }
}

export function handAngles(now, seconds) {
  const s = seconds ? now.getSeconds() : 0
  const m = now.getMinutes() + s / 60
  return { hour: (now.getHours() % 12 + m / 60) * 30, minute: m * 6, second: s * 6 }
}
