import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { TOAST_EVENT } from './lib'
import Header from './components/Header'
import BoardingPass from './components/BoardingPass'
import DepartureBoard from './components/DepartureBoard'
import FlightLog from './components/FlightLog'
import LuggageTags from './components/LuggageTags'
import GuestPass from './components/GuestPass'
import Footer from './components/Footer'
import ResumeModal from './components/ResumeModal'
import AircraftCursor from './components/AircraftCursor'

const savedTheme = () => {
  try {
    return localStorage.getItem('theme') === 'dark'
  } catch {
    return false
  }
}

export default function App() {
  const [dark, setDark] = useState(savedTheme)
  const [preview, setPreview] = useState(false)
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      /* storage blocked */
    }
  }, [dark])

  useEffect(() => {
    const on = (e: Event) =>
      setMsg({ text: (e as CustomEvent<string>).detail, id: Date.now() })

    window.addEventListener(TOAST_EVENT, on)
    return () => window.removeEventListener(TOAST_EVENT, on)
  }, [])

  useEffect(() => {
    if (!msg) return
    const id = setTimeout(() => setMsg(null), 2500)
    return () => clearTimeout(id)
  }, [msg])

  return (
    <MotionConfig reducedMotion="user">
      <Header dark={dark} onToggle={() => setDark(!dark)} />

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10">
        <BoardingPass />
        <DepartureBoard />
        <FlightLog />
        <LuggageTags />
        <GuestPass />
      </main>

      <Footer onPreview={() => setPreview(true)} />
      <ResumeModal open={preview} onClose={() => setPreview(false)} />

      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center"
      >
        <AnimatePresence mode="wait">
          {msg && (
            <motion.div
              key={msg.id}
              className="border border-safety bg-[#18181B] px-4 py-3 font-mono text-xs font-bold text-white"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {msg.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom Airline Aircraft Cursor */}
      <AircraftCursor />
    </MotionConfig>
  )
}
