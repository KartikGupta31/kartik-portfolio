import { useState } from 'react'
import { motion } from 'framer-motion'
import { tags } from '../data/portfolio'
import SectionTitle from './SectionTitle'

export default function LuggageTags() {
  const [active, setActive] = useState<string | null>(null)
  return (
    <section>
      <SectionTitle kicker="Tech stack · hover or tap a tag">Baggage Claim</SectionTitle>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
        {tags.map((t, i) => {
          const on = active === t.code
          return (
            <li key={t.code} className="min-w-0">
              <svg viewBox="0 0 40 18" className="mx-auto -mb-2 h-4 w-10 stroke-mute" fill="none" aria-hidden="true"><path d="M20 18 C2 10 8 0 20 2 S38 10 20 18" /></svg>
              <motion.button
                className="relative flex h-32 w-full cursor-pointer flex-col items-center border border-line bg-card px-2 pt-6 pb-2 text-center"
                style={{ borderRadius: '18px 18px 4px 4px' }}
                whileHover={{ rotate: i % 2 ? 4 : -4, y: -3 }}
                animate={{ rotate: on ? -3 : 0 }}
                onHoverStart={() => setActive(t.code)}
                onHoverEnd={() => setActive(null)}
                onFocus={() => setActive(t.code)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(t.code)}
                aria-label={`${t.name}. ${t.category}. ${t.context}`}
              >
                <span className="absolute top-1.5 size-3 rounded-full border border-line bg-canvas" />
                {on ? (
                  <span className="my-auto">
                    <span className="block font-mono text-[10px] font-bold text-safety uppercase">{t.category}</span>
                    <span className="mt-1 block text-[11px] leading-snug">{t.context}</span>
                  </span>
                ) : (
                  <>
                    <span className="font-mono text-3xl font-black">{t.code}</span>
                    <span className="mt-auto text-xs leading-tight text-mute">{t.name}</span>
                  </>
                )}
              </motion.button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
