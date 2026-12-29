import { Eye } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Footer({ onPreview }: { onPreview: () => void }) {
  const iconClass =
    'size-5 fill-current transition-transform duration-300 group-hover:scale-110'

  const tooltipClass =
    'pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black px-2 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100'

  const linkClass =
    'group relative flex size-10 items-center justify-center border border-line text-current transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:text-white'

  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between">

        <div className="space-y-1 font-mono text-xs">
          <div className="font-bold">
            {profile.name.toUpperCase()}
          </div>
          <div className="text-mute">
            {profile.city}
          </div>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          {/* GitHub */}
          <a href={profile.github} target="_blank" rel="noreferrer"
            aria-label="GitHub" className={linkClass}>
            <svg viewBox="0 0 24 24" className={`${iconClass} social-icon`}>
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.69 2.27 3.28 1.72.1-.72.4-1.21.72-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            <span className={tooltipClass}>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a href={profile.linkedin} target="_blank" rel="noreferrer"
            aria-label="LinkedIn" className={linkClass}>
            <svg viewBox="0 0 24 24" className="size-5 fill-current social-icon">
              <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.96V9h2.97v9.5ZM6.45 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19.04 18.5h-2.97v-4.62c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.7H9.77V9h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.02 0 3.56 1.99 3.56 4.58v5.16Z" />
            </svg>
            <span className={tooltipClass}>LinkedIn</span>
          </a>

          {/* Email */}
          <a href={`mailto:${profile.email}`}
            aria-label="Email" className={linkClass}>
            <svg
              viewBox="0 0 24 24"
              className="size-5 fill-none stroke-current social-icon"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span className={tooltipClass}>Email</span>
          </a>


          {/* LeetCode */}
          <a
            href={profile.leetcode}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            title="LeetCode"
            className={linkClass}
          >
            <img
              src="https://cdn.simpleicons.org/leetcode/18181B"
              alt="LeetCode"
              className="size-5 social-icon"
            />
            <span className={tooltipClass}>LeetCode</span>
          </a>



          {/* Preview Resume */}
          <button className="btn" onClick={onPreview}>
            <Eye className="size-4" />
            Preview Resume
          </button>

        </div>
      </div>
    </footer>
  )
}
