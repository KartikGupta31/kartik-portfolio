
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import SectionTitle from './SectionTitle'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function SplitFlap({ text, run }: { text: string; run: number }) {
  const [shown, setShown] = useState(text)
  const still = useReducedMotion()

  useEffect(() => {
    if (!run || still) return setShown(text)

    let tick = 0
    const id = setInterval(() => {
      tick++
      const done = Math.floor((tick / 14) * text.length)

      setShown(
        [...text]
          .map((c, i) =>
            i < done || !/[a-z0-9]/i.test(c)
              ? c
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join('')
      )

      if (done >= text.length) clearInterval(id)
    }, 45)

    return () => clearInterval(id)
  }, [run, text, still])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown.toUpperCase()}</span>
    </>
  )
}

function Row({
  p,
  open,
  onToggle,
}: {
  p: Project
  open: boolean
  onToggle: () => void
}) {
  const [run, setRun] = useState(0)
  const id = `manifest-${p.flight}`

  return (
    <li className="border-b border-line last:border-b-0">
      <button
        className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 p-4 text-left font-mono hover:bg-canvas sm:grid-cols-[5rem_1.4fr_1fr_9rem_1rem]"
        onClick={() => {
          setRun((n) => n + 1)
          onToggle()
        }}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="text-xs font-bold text-safety">
          <SplitFlap text={p.flight} run={run} />
        </span>

        <span className="col-span-3 row-start-2 text-sm font-bold text-ink sm:col-span-1 sm:row-start-auto">
          <SplitFlap text={p.title} run={run} />
        </span>

        <span className="col-span-3 text-[11px] text-mute sm:col-span-1">
          {p.stack.join(' · ')}
        </span>

        <span
          className={`col-start-2 row-start-1 justify-self-end text-[11px] font-bold sm:col-start-auto sm:row-start-auto sm:justify-self-start ${p.demo
              ? 'text-emerald-600'
              : 'text-safety'
            }`}
        >
          ● {p.demo ? 'ON TIME / LIVE' : 'VERIFIED BUILD'}
        </span>

        <ChevronDown
          className={`col-start-3 row-start-1 size-4 text-ink transition-transform sm:col-start-auto sm:row-start-auto ${open ? 'rotate-180' : ''
            }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="overflow-hidden bg-card"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
          >
            <div className="p-4 sm:pl-28">
              <div className="mb-2 font-mono text-[10px] tracking-[.2em] text-safety">
                FLIGHT MANIFEST
              </div>

              <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-ink">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {(p.repo || p.demo) && (
                <div className="mt-4 flex gap-4 font-mono text-xs text-safety">
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex gap-1 underline"
                    >
                      GitHub repo <ExternalLink className="size-3" />
                    </a>
                  )}

                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex gap-1 underline"
                    >
                      Live demo <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function DepartureBoard() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section>
      <SectionTitle kicker="Active systems">
        Deployments &amp; Systems
      </SectionTitle>

      <div className="border border-line bg-card">
        <div
          className="hidden grid-cols-[5rem_1.4fr_1fr_9rem_1rem] gap-x-4 px-4 pt-5 pb-3 font-mono text-[10px] tracking-[.2em] text-mute sm:grid"
          aria-hidden="true"
        >
          <span>FLT NO.</span>
          <span>DESTINATION / PROJECT</span>
          <span>STACK</span>
          <span>STATUS</span>
        </div>

        <ul>
          {projects.map((p) => (
            <Row
              key={p.flight}
              p={p}
              open={open === p.flight}
              onToggle={() =>
                setOpen(open === p.flight ? null : p.flight)
              }
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
