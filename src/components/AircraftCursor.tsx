
import { useEffect, useState } from 'react'

export default function AircraftCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [angle, setAngle] = useState(0)

  useEffect(() => {
    let previousX = 0
    let previousY = 0
    let firstMove = true

    const move = (e: MouseEvent) => {
      const dx = e.clientX - previousX
      const dy = e.clientY - previousY

      if (!firstMove && Math.abs(dx) + Math.abs(dy) > 1) {
        // Rotate the upward-facing airplane toward mouse movement.
        const rotation = Math.atan2(dy, dx) * (180 / Math.PI) + 90
        setAngle(rotation)
      }

      previousX = e.clientX
      previousY = e.clientY
      firstMove = false

      setPosition({ x: e.clientX, y: e.clientY })
      setVisible(true)

      const target = e.target as HTMLElement
      setHovering(
        !!target.closest(
          'a, button, input, textarea, select, [role="button"]'
        )
      )
    }

    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  useEffect(() => {
    const style = document.createElement('style')

    style.innerHTML = `
      @media (pointer: fine) {
        body, body * {
          cursor: none !important;
        }
      }
    `

    document.head.appendChild(style)

    return () => style.remove()
  }, [])

  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: coarse)').matches
  ) {
    return null
  }

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[99999]"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        className={`relative flex items-center justify-center transition-all duration-200 ${
          hovering ? 'scale-150' : 'scale-100'
        }`}
      >
        {/* Theme-aware hover circle */}
        <div
          className={`absolute rounded-full border border-[var(--accent)] transition-all duration-300 ${
            hovering ? 'size-9 opacity-100' : 'size-5 opacity-0'
          }`}
        />

        {/* Theme-aware rotating airplane */}
        <svg
          viewBox="0 0 24 24"
          className="relative size-6 fill-[var(--accent)] drop-shadow-sm"
          style={{
            transform: `rotate(${angle}deg)`,
            transition: 'transform 120ms linear',
          }}
        >
          <path d="M21.5 12.5c0-.8-.7-1.4-1.5-1.5L14 10V3.5a2 2 0 0 0-4 0V10l-6 1c-.8.1-1.5.7-1.5 1.5s.7 1.4 1.5 1.5l6 1v5.5l-2 1.5V23l4-1 4 1v-1.5L14 20.5V15l6-1c.8-.1 1.5-.7 1.5-1.5Z" />
        </svg>
      </div>
    </div>
  )
}
