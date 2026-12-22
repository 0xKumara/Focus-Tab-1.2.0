import { clockParts, handAngles } from '../lib/clock'
import './Clock.css'

const marks = Array.from({ length: 60 }, (_, i) => (
  <line key={i} x1="0" y1="-89" x2="0" y2={i % 5 ? -86 : -80}
    stroke={i % 5 ? 'var(--edge)' : 'currentColor'} strokeWidth={i % 5 ? 1.6 : 3}
    transform={`rotate(${i * 6})`} />
))

function Analog({ now, seconds }) {
  const angle = handAngles(now, seconds)
  return (
    <svg className="dial" viewBox="-102 -102 204 204" aria-hidden="true" strokeLinecap="round">
      <circle r="99" stroke="var(--edge)" fill="var(--surface)" />
      {marks}
      <g fill="currentColor" textAnchor="middle" fontSize="15" fontWeight="640">
        <text y="-59">12</text><text x="65" y="5">3</text>
        <text y="71">6</text><text x="-65" y="5">9</text>
      </g>
      <g stroke="currentColor">
        <line y2="-46" strokeWidth="7" transform={`rotate(${angle.hour})`} />
        <line y2="-73" strokeWidth="4.5" transform={`rotate(${angle.minute})`} />
      </g>
      {seconds && <line y1="16" y2="-79" stroke="var(--track)" strokeWidth="2"
        transform={`rotate(${angle.second})`} />}
      <circle r="5.5" fill="var(--track)" />
      <circle r="2" fill="var(--surface)" />
    </svg>
  )
}

export function ClockFace({ now, preferences }) {
  const { clockStyle, seconds } = preferences
  const { digits, period, label } = clockParts(now, preferences)
  return (
    <span className={`face ${clockStyle} ${seconds ? 'with-seconds' : ''}`} aria-label={label} role="img">
      {clockStyle === 'analog' && <Analog now={now} seconds={seconds}/>}
      <span className="readout" aria-hidden="true">
        {clockStyle === 'flip' ? digits.map((value, index) =>
          <span className="tile" key={index}><span key={value}>{value}</span></span>
        ) : digits.join(':')}
        {period && <span className="period">{period}</span>}
      </span>
    </span>
  )
}

export default function Clock({ now, preferences, open }) {
  const date = now.toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
  return (
    <>
      <p className="eyebrow">{date}</p>
      <h1 className="time-heading">
        <button className="clock-button" title="Change clock style" onClick={open}
          aria-label={clockParts(now, preferences).label + '. Change clock style'} aria-haspopup="dialog">
          <ClockFace now={now} preferences={preferences}/>
        </button>
      </h1>
    </>
  )
}
