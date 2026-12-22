import { ClockFace } from './Clock'
import { RotateCcw } from 'lucide-react'

export const clockDefaults = { clockStyle: 'digital', hour12: false, seconds: false }

export default function ClockOptions({ now, form, patch }) {
  return (
    <div className="clock-options">
      <div className="clock-preview" data-theme={form.theme}>
        <ClockFace now={now} preferences={form}/>
      </div>
      <fieldset>
        <legend>Clock style</legend>
        <div className="choices">
          {['Digital','Flip','Analog'].map(label => (
            <label key={label}>
              <input type="radio" name="style" checked={form.clockStyle === label.toLowerCase()}
                onChange={() => patch({ clockStyle: label.toLowerCase() })}/>
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Time format</legend>
        <div className="choices">
          {[true, false].map(hour12 => (
            <label key={String(hour12)}>
              <input type="radio" name="format" checked={form.hour12 === hour12}
                onChange={() => patch({ hour12 })}/>
              <span>{hour12 ? '12 hour' : '24 hour'}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="row seconds-row">Show seconds
        <input type="checkbox" checked={form.seconds} onChange={e => patch({ seconds: e.target.checked })}/>
      </label>
      <button type="button" className="restore" onClick={() => patch(clockDefaults)}>
        <RotateCcw />Reset clock
      </button>
    </div>
  )
}
