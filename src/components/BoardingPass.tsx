
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion'
import { Copy, Download, GripHorizontal, Image, Mail, Printer, RotateCcw, Scissors, Send, Stamp } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { profile } from '../data/portfolio'
import { downloadPng, resumeLinkProps, toast } from '../lib'
import Barcode from './Barcode'

const Field = ({ label, value, accent }: { label: string; value: string; accent?: boolean }) => (
  <div>
    <div className="label">{label}</div>
    <div className={`font-mono text-sm font-bold ${accent ? 'text-safety' : ''}`}>{value}</div>
  </div>
)

function FlightArc() {
  const still = useReducedMotion()
  const path = 'M6 54 Q100 -14 194 54'

  return (
    <svg viewBox="0 0 200 64" className="h-16 w-full min-w-0 flex-1" aria-hidden="true">
      <motion.path
        d={path}
        fill="none"
        className="stroke-safety"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6 }}
      />
      <circle cx="6" cy="54" r="4" className="fill-ink" />
      <circle cx="194" cy="54" r="4" className="fill-safety" />
      <path
        d="M9 0 L-6 -6 L-3 0 L-6 6 Z"
        className="fill-ink"
        transform={still ? 'translate(100 20)' : undefined}
      >
        {!still && (
          <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path={path} />
        )}
      </path>
    </svg>
  )
}

export default function BoardingPass() {
  const [stamped, setStamped] = useState(false)
  const [torn, setTorn] = useState(false)
  const [printing, setPrinting] = useState(0)
  const [message, setMessage] = useState('')
  const ticket = useRef<HTMLDivElement>(null)
  const drag = useDragControls()
  const horizontal = () => window.matchMedia('(min-width: 768px)').matches

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast('EMAIL COPIED')
    } catch {
      toast('COPY BLOCKED. SELECT THE ADDRESS INSTEAD')
    }
  }

  return (
    <section aria-label="Boarding pass">
      <div ref={ticket} className="grid md:grid-cols-[3fr_1fr]">

        {/* Main ticket */}
        <div className="relative min-w-0 border border-line bg-card">
          <div className="flex flex-wrap justify-between gap-1 bg-[#18181B] px-5 py-3 font-mono text-[11px] font-bold tracking-widest text-[#F9F8F4]">
            <span>KARTIK AIRWAYS // BACKEND SYSTEMS DIVISION</span>
            <span className="text-[#818CF8]">BOARDING PASS</span>
          </div>

          <div className="space-y-6 p-5 sm:p-7">
            <div>
              <div className="label">Passenger</div>
              <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
                KARTIK KASAUDHAN
              </h1>
              <p className="mt-1 text-sm text-mute">
                {profile.title} · Java, Spring Boot, REST APIs and security
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <div>
                <div className="label">From</div>
                <div className="font-mono text-3xl font-bold sm:text-5xl">
                  {profile.cityCode}
                </div>
                <div className="text-xs text-mute">Gonda, UP</div>
              </div>

              <FlightArc />

              <div className="text-right">
                <div className="label">To</div>
                <div className="font-mono text-3xl font-bold text-safety sm:text-5xl">
                  SDE-1
                </div>
                <div className="text-xs text-mute">
                  Java Backend /<br />Distributed Systems
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-dashed border-line pt-4 sm:grid-cols-4">
              <Field label="Flight No." value="KK-84" />
              <Field label="Gate" value="SPRING-BOOT" />
              <Field label="Seat" value="08A" />
              <Field label="Boarding" value="IMMEDIATE" accent />
            </div>

            <div className="flex min-h-20 flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2" data-noexport>
                <button
                  className="btn"
                  onClick={() => setStamped((s) => !s)}
                  aria-pressed={stamped}
                >
                  <Stamp className="size-4" />
                  {stamped ? 'Remove stamp' : 'Approve / Stamp pass'}
                </button>

                {/* Save PNG */}
                <button
                  className="btn download-button"
                  onClick={async () => {
                    const el = ticket.current!
                    const hidden = el.querySelectorAll<HTMLElement>('[data-noexport]')
                    hidden.forEach((n) => (n.style.visibility = 'hidden'))

                    try {
                      await downloadPng(el, 'Kartik_Kasaudhan_Boarding_Pass.png')
                    } finally {
                      hidden.forEach((n) => (n.style.visibility = ''))
                    }
                  }}
                >
                  <Image className="size-4" />
                  Save PNG
                </button>
              </div>

              <AnimatePresence>
                {stamped && (
                  <motion.div
                    className="pointer-events-none ml-auto border-4 border-double border-red-600 px-4 py-2 text-center font-mono font-black text-red-600"
                    initial={{ scale: 3, opacity: 0, rotate: -30 }}
                    animate={{ scale: 1, opacity: 1, rotate: -9 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                  >
                    <div className="text-lg leading-tight">VERIFIED ENGINEER</div>
                    <div className="text-[10px] tracking-[.3em]">PRIORITY BOARDING</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <span className="notch -bottom-3 -left-3 md:-top-3 md:bottom-auto md:left-auto md:-right-3" />
          <span className="notch -right-3 -bottom-3" />
        </div>

        {/* Stub */}
        <div className="relative min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            {!torn ? (
              <motion.div
                key="stub"
                className="flex h-full flex-col items-center gap-4 border border-t-2 border-dashed border-line bg-card p-5 md:border-t md:border-l-2"
                drag={horizontal() ? 'x' : 'y'}
                dragControls={drag}
                dragListener={false}
                dragSnapToOrigin
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, i) => {
                  if ((horizontal() ? i.offset.x : i.offset.y) > 70) setTorn(true)
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={horizontal()
                  ? { x: 90, y: 50, rotate: 12, opacity: 0 }
                  : { y: 90, rotate: 6, opacity: 0 }}
              >
                <div
                  data-noexport
                  className="label flex cursor-grab touch-none items-center gap-2 select-none"
                  onPointerDown={(e) => drag.start(e)}
                >
                  <GripHorizontal className="size-4" />
                  Drag to tear
                </div>

                <div className="flex w-full items-center justify-center gap-3">
                  <div className="flex w-10 shrink-0 items-center justify-center self-stretch [container-type:size]">
                    <Barcode value="KK2026-08A" className="h-10 w-[100cqh] shrink-0 rotate-90" />
                  </div>

                  <div className="w-44 min-w-0 bg-white p-2">
                    <QRCodeSVG
                      value="https://raw.githubusercontent.com/KartikGupta31/resume/main/resume.pdf"
                      size={160} className="h-auto w-full"
                      title="Resume PDF"
                    />
                  </div>
                </div>

                <div className="label">Scan for Resume</div>

                <div className="mt-auto flex w-full flex-col gap-2" data-noexport>
                  {/* Download Resume */}
                  <a
                    className="btn btn-primary download-button"
                    {...resumeLinkProps}
                    onClick={() => {
                      resumeLinkProps.onClick()
                      setPrinting((n) => n + 1)
                    }}
                  >
                    <Download className="size-4" />
                    Download resume
                  </a>

                  <div className="relative h-5 overflow-hidden" aria-hidden="true">
                    {printing > 0 && (
                      <motion.div
                        key={printing}
                        className="label flex items-center justify-center gap-1"
                        initial={{ y: -20 }}
                        animate={{ y: [-20, -12, -12, -5, -5, 0] }}
                        transition={{ duration: 0.8 }}
                      >
                        <Printer className="size-3" />
                        Ticket printed
                      </motion.div>
                    )}
                  </div>

                  <button className="btn" onClick={() => setTorn(true)}>
                    <Scissors className="size-4" />
                    Tear stub to connect
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="connect"
                className="flex h-full flex-col gap-3 border border-line bg-card p-5"
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="label">Connect with Kartik</div>

                <button className="btn btn-primary" onClick={copyEmail}>
                  <Copy className="size-4" />
                  Copy email
                </button>

                <a
                  className="font-mono text-xs break-all underline"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email}
                </a>

                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>

                {profile.github && (
                  <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                )}

                <details className="border border-line p-2">
                  <summary className="label flex cursor-pointer items-center gap-2">
                    <Mail className="size-3" />
                    Direct message
                  </summary>

                  <form
                    className="mt-2 flex flex-col gap-2"
                    onSubmit={(e) => {
                      e.preventDefault()
                      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Opportunity for Kartik')}&body=${encodeURIComponent(message)}`
                    }}
                  >
                    <textarea
                      required
                      aria-label="Message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message"
                      className="w-full border border-line bg-canvas p-2 text-sm"
                    />

                    <button className="btn">
                      <Send className="size-3" />
                      Open in email app
                    </button>
                  </form>
                </details>

                <button
                  className="label mt-auto flex cursor-pointer items-center gap-1"
                  onClick={() => setTorn(false)}
                >
                  <RotateCcw className="size-3" />
                  Reattach stub
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-black">
        <span className="bg-[#1B2B80] px-1 py-0.5 font-mono font-bold tracking-wide text-white">
          {profile.summary}
        </span>
      </p>
    </section>
  )
}
