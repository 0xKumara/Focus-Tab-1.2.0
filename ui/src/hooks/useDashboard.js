import { useCallback, useEffect, useRef, useState } from 'react'
import { readAll, save, subscribe } from '../lib/storage'
import { localDay, readGoal } from '../lib/model'

export default function useDashboard(today) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const version = useRef(0)

  const refresh = useCallback(async () => {
    const request = ++version.current
    try {
      const state = await readAll()
      if (request !== version.current) return
      setData(state)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }, [])

  const update = useCallback(async changes => {
    try {
      await save(changes)
      await refresh()
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [refresh])

  useEffect(() => {
    let stop
    try {
      stop = subscribe(refresh)
      refresh()
    } catch (err) {
      setError(err.message)
    }
    return () => { version.current++; stop?.() }
  }, [refresh])

  // Migrate legacy strings once. An old goal should never appear on a new day.
  useEffect(() => {
    if (!data?.dailyGoal) return
    const saved = data.dailyGoal
    const goal = readGoal(saved, today)
    if (goal !== saved && today === localDay(new Date())) {
      update({ dailyGoal: goal, session: null })
    }
  }, [data, today, update])

  return { data, error, update, refresh }
}
