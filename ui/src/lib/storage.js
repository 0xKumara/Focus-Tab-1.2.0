// Never silently switch an extension page to the preview database.
const extension = globalThis.location?.protocol === 'chrome-extension:'
const keys = ['dailyGoal', 'preferences', 'tasks', 'links', 'session']
const prefix = 'focus-preview:'

function chromeArea() {
  if (!globalThis.chrome?.storage?.local) {
    throw new Error('Check the storage permission, then reload Focus Tab at chrome://extensions.')
  }
  return chrome.storage.local
}

export async function readAll() {
  if (extension) return chromeArea().get(keys)
  const result = {}
  for (const key of keys) {
    const value = localStorage.getItem(prefix + key)
    if (value !== null) result[key] = JSON.parse(value)
  }
  return result
}

export async function save(changes) {
  if (extension) {
    const area = chromeArea()
    const remove = Object.keys(changes).filter(key => changes[key] === null)
    const values = Object.fromEntries(Object.entries(changes).filter(([, v]) => v !== null))
    if (Object.keys(values).length) await area.set(values)
    if (remove.length) await area.remove(remove)
    return
  }
  for (const [key, value] of Object.entries(changes)) {
    if (value === null) localStorage.removeItem(prefix + key)
    else localStorage.setItem(prefix + key, JSON.stringify(value))
  }
}

export function subscribe(refresh) {
  if (extension) {
    chromeArea()
    const listener = (changes, area) => {
      if (area === 'local' && keys.some(key => key in changes)) refresh()
    }
    chrome.storage.onChanged.addListener(listener)
    return () => chrome.storage.onChanged.removeListener(listener)
  }
  const listener = event => {
    if (!event.key || event.key.startsWith(prefix)) refresh()
  }
  window.addEventListener('storage', listener)
  return () => window.removeEventListener('storage', listener)
}
