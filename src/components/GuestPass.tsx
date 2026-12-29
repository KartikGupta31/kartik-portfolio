import { useRef, useState } from 'react'
import { Image } from 'lucide-react'
import { downloadPng } from '../lib'
import Barcode from './Barcode'
import SectionTitle from './SectionTitle'

export default function GuestPass() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const pass = useRef<HTMLDivElement>(null)
  const input = 'w-full border border-line bg-card p-3 text-sm'
  return (
    <section>
      <SectionTitle kicker="Visitor services">Print your guest pass</SectionTitle>
      <div className="grid gap-5 md:grid-cols-[1fr_2fr]">
        <form className="flex flex-col gap-3" onSubmit={(e) => {
          e.preventDefault()
          void downloadPng(pass.current!, 'Guest_Boarding_Pass.png')
        }}>
          <label className="label">Your name<input className={input} maxLength={28} value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="label">Company<input className={input} maxLength={28} value={company} onChange={(e) => setCompany(e.target.value)} /></label>
          <button className="btn btn-primary"><Image className="size-4" /> Download PNG pass</button>
        </form>
        <div className="min-w-0">
          <div ref={pass} className="border border-line bg-card">
            <div className="bg-[#18181B] px-4 py-2 font-mono text-[11px] font-bold tracking-widest text-[#F9F8F4]">KARTIK AIRWAYS // GUEST PASS</div>
            <div className="space-y-4 p-5">
              <div>
                <div className="label">Guest passenger</div>
                <div className="text-2xl font-black break-words uppercase">{name || 'Your name'}</div>
                <div className="text-sm break-words text-mute">{company || 'Your company'}</div>
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-sm font-bold">
                <div><div className="label">Flight</div>KK-84</div>
                <div><div className="label">Seat</div>GUEST</div>
                <div><div className="label">To meet</div>KARTIK</div>
              </div>
              <Barcode value={`GUEST-${name || 'VISITOR'}`} className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
