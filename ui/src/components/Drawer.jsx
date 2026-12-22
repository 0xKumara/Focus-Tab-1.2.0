import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Drawer({ title, close, children, error }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} onCancel={close} aria-labelledby="drawer-title"
      onClick={e => { if (e.target === ref.current) close() }}>
      <div className="sheet">
        <div className="row">
          <h2 id="drawer-title">{title}</h2>
          <button className="round" onClick={close} aria-label="Close"><X /></button>
        </div>
        {error && <p role="alert">{error}</p>}
        {children}
      </div>
    </dialog>
  )
}
