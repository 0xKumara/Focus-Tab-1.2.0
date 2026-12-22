import test from 'node:test'
import assert from 'node:assert/strict'
import { readGoal, localDay, greeting, newSession, remaining, togglePause, formatTimer } from '../src/lib/model.js'
globalThis.location = { protocol: 'chrome-extension:' }
const { save, subscribe, readAll } = await import('../src/lib/storage.js')

test('the local calendar changes at midnight', () => {
  assert.equal(localDay(new Date(2026,11,31,23,59)), '2026-12-31')
  assert.equal(localDay(new Date(2027,0,1,0,0)), '2027-01-01')
})
test('old goal format and expiry', () => {
  const date = '2026-12-20'
  assert.deepEqual(readGoal('Learn React', date), { text: 'Learn React', date })
  assert.equal(readGoal({ text: 'Read', date }, '2026-12-21'), null)
})
test('greeting boundaries', () => {
  assert.deepEqual([4,5,12,17,21].map(greeting), ['Good night','Good morning','Good afternoon','Good evening','Good night'])
})
test('timer pauses across a long period of inactivity and stops at zero', () => {
  const session = newSession(25, 'focus', 0)
  const paused = togglePause(session, 5000)
  assert.equal(formatTimer(remaining(paused, 99000)), '24:55')
  const resumed = togglePause(paused, 99000)
  assert.equal(remaining(resumed,100000),1494)
  assert.equal(remaining(resumed,2000000),0)
})
test('Chrome adapter saves, reads, watches and deletes the dailyGoal key', async () => {
  const values = {}
  let listener
  globalThis.chrome = { storage: {
    local: {
      get: async keys => Object.fromEntries(keys.filter(k => k in values).map(k => [k, values[k]])),
      set: async data => Object.assign(values, data),
      remove: async keys => keys.forEach(k => delete values[k])
    },
    onChanged: {
      addListener: f => { listener = f },
      removeListener: f => { if (listener === f) listener = null }
    }
  }}
  let calls = 0
  const stop = subscribe(() => calls++)
  await save({ dailyGoal: 'Review pointers' })
  assert.equal((await readAll()).dailyGoal, 'Review pointers')
  listener({ dailyGoal: {} }, 'local')
  listener({ dailyGoal: {} }, 'sync')
  assert.equal(calls, 1)
  await save({ dailyGoal: null })
  assert.equal((await readAll()).dailyGoal, undefined)
  stop()
  assert.equal(listener, null)
})
