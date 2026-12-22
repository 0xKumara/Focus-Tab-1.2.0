import { useState } from 'react'
import { SlidersHorizontal, ListChecks, Plus, Clock3 } from 'lucide-react'
import useClock from './hooks/useClock'
import useDashboard from './hooks/useDashboard'
import { localDay, readGoal } from './lib/model'
import Clock from './components/Clock'
import Greeting from './components/Greeting'
import DailyFocus from './components/DailyFocus'
import Drawer from './components/Drawer'
import Settings from './components/Settings'
import Tasks from './components/Tasks'
import Timer from './components/Timer'
import Links from './components/Links'

import { clockDefaults } from './components/ClockOptions'

const defaults = {
  ...clockDefaults,
  name: '', theme: 'mint', minutes: 25, rest: 5, shortcuts: true
}
const initialLinks = [
  { label: 'GitHub', url: 'https://github.com/' },
  { label: 'Figma', url: 'https://www.figma.com/' },
  { label: 'LeetCode', url: 'https://leetcode.com/' }
]

export default function App() {
  const now = useClock()
  const today = localDay(now)
  const { data, error, update, refresh } = useDashboard(today)
  const [panel, setPanel] = useState(null)
  const close = () => setPanel(null)
  const openClock = () => setPanel('Clock')
  const preferences = { ...defaults, ...data?.preferences }
  const goal = readGoal(data?.dailyGoal, today)
  const tasks = data?.tasks ?? []
  const links = data?.links ?? initialLinks
  const session = goal && data?.session

  return (
    <div className="app" data-theme={preferences.theme}>
      <header>
        <div className="brand">
          <div className="logo"><img alt="" src={import.meta.env.BASE_URL + 'logo.webp'}/></div>
          Focus Tab
        </div>
        {data && <div className="controls">
          <button aria-label="Clock" aria-haspopup="dialog" onClick={openClock}><Clock3/><span>Clock</span></button>
          <button aria-label="Settings" aria-haspopup="dialog" onClick={() => setPanel('Settings')}><SlidersHorizontal/><span>Settings</span></button>
        </div>}
      </header>
      <main>
        {error && <p role="alert">{error} <button onClick={refresh}>Retry</button></p>}
        {!data ? !error && <p>Loading…</p> : session ?
          <Timer {...{ session, now, preferences, goal, update }}/> :
          <>
            <Clock now={now} preferences={preferences} open={openClock}/>
            <Greeting username={preferences.name} hour={now.getHours()}/>
            <DailyFocus key={today} goal={goal} today={today} update={update} minutes={preferences.minutes}/>
          </>
        }
      </main>
      <footer>
        {data && !session && <>
          {preferences.shortcuts && <nav aria-label="Quick links">
            {links.map(({ label, url }, index) =>
              <a href={url} key={index}><b>{label[0].toUpperCase()}</b>{label}</a>)}
            <button className="plain" aria-label="Manage links" onClick={() => setPanel('Quick links')}><Plus/></button>
          </nav>}
          <button className="tasks" onClick={() => setPanel('Tasks')}>
            <ListChecks />Tasks <strong>{tasks.filter(t => t.done).length}/{tasks.length}</strong>
          </button>
        </>}
      </footer>
      {panel && <Drawer title={panel} close={close} error={error}>
        {panel === 'Tasks' && <Tasks {...{ tasks, goal, today, update, close }}/>}
        {(panel === 'Clock' || panel === 'Settings') &&
          <Settings key={panel} clockOnly={panel === 'Clock'} {...{ preferences, update, close, now }}/>}
        {panel === 'Quick links' && <Links {...{ links, update }}/>}
      </Drawer>}
    </div>
  )
}
