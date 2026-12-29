import { useEffect, useState } from 'react'
import { Moon, Plane, Sun } from 'lucide-react'

const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })

export default function Header({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <Plane className="size-4 text-safety" />
          <time>{clock.format(now)}</time>
          <span className="text-mute">IST · UTC+5:30</span>
        </div>
        <div className="order-last flex w-full items-center gap-2 font-mono text-[10px] tracking-wider md:order-none md:w-auto">
          <span className="size-2 shrink-0 animate-pulse rounded-full bg-safety" />
          AVAILABLE FOR SDE-1 / BACKEND ROLES
        </div>
        <div className="flex gap-2">
          <button className="btn !px-2.5" onClick={onToggle} aria-label={dark ? 'Switch to Light Cardstock' : 'Switch to Dark First-Class Lounge'} title={dark ? 'Light Cardstock' : 'Dark First-Class Lounge'}>
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          
        </div>
      </div>
    </header>
  )
}
