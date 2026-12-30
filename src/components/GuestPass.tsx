import { useEffect, useRef, useState } from 'react'
import { Image } from 'lucide-react'
import { toast } from '../lib'
import SectionTitle from './SectionTitle'

// The design is public/guest-pass.jpg. Only name, company and date are drawn on top.
// All numbers are positions on a 2576 x 1288 grid. CROP trims the empty border.
const CROP = { x: 30, y: 90, w: 2516, h: 1144 }
const FONT = '"Inter Variable", system-ui, sans-serif'

export default function GuestPass() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const [art, setArt] = useState<HTMLImageElement | null>(null)
  const input = 'w-full border border-line bg-card p-3 text-sm'
  // Today's date in India, taken from the web server's clock, not the visitor's device.
  const [today, setToday] = useState('')
  useEffect(() => {
    fetch(`/?t=${Date.now()}`, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        const sent = Date.parse(res.headers.get('date') ?? '')
        if (Number.isNaN(sent)) return
        const age = Number(res.headers.get('age') ?? 0) * 1000
        setToday(new Date(sent + age).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', day: '2-digit', month: '2-digit', year: 'numeric' }).replaceAll('/', '-'))
      })
      .catch(() => {}) // offline: leave the date blank rather than guess
  }, [])

  useEffect(() => {
    const img = new window.Image()
    img.onload = () => document.fonts.load(`800 72px ${FONT}`).finally(() => setArt(img))
    img.src = '/guest-pass.png'
  }, [])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx || !art) return
    const scale = art.naturalWidth / 2576
    el.width = Math.round(CROP.w * scale)
    el.height = Math.round(CROP.h * scale)
    ctx.scale(scale, scale)
    ctx.translate(-CROP.x, -CROP.y)
    ctx.drawImage(art, 0, 0, 2576, 1288)
    const write = (text: string, x: number, y: number, size: number, weight: number, color = '#1B1C20') => {
      ctx.font = `${weight} ${size}px ${FONT}`
      ctx.fillStyle = color
      ctx.fillText(text, x, y, 650) // long text is squeezed to fit
    }
    write((name || 'Your name').toUpperCase(), 148, 872, 72, 800)
    write(company || 'Your company', 148, 930, 43, 400, '#4A4A4E')
    write(today, 1250, 1030, 40, 700)
  }, [art, name, company, today])

  const download = () => {
    canvas.current!.toBlob((blob) => {
      if (!blob) return toast('PNG EXPORT FAILED. TRY ANOTHER BROWSER')
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = "Kartik's Guest.png"
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
      toast('PASS SAVED AS PNG')
    }, 'image/png')
  }

  return (
    <section>
      <div className="grid items-center gap-5 md:grid-cols-[1fr_2fr]">
        <div>
          <SectionTitle kicker="Visitor services">Print your guest pass</SectionTitle>
          <form className="flex flex-col gap-3" onSubmit={(e) => {
            e.preventDefault()
            download()
          }}>
            <label className="label">Your name<input className={input} maxLength={28} value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="label">Company<input className={input} maxLength={28} value={company} onChange={(e) => setCompany(e.target.value)} /></label>
            <button className="btn btn-primary" disabled={!art}><Image className="size-4" /> Download PNG pass</button>
          </form>
        </div>

        <canvas ref={canvas} width={CROP.w} height={CROP.h} className="block h-auto w-full" role="img"
          aria-label={`Guest pass for ${name || 'your name'}, ${company || 'your company'}`} />
      </div>
    </section>
  )
}
