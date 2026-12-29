import { PlaneLanding, PlaneTakeoff } from 'lucide-react'
import { flightLog, profile } from '../data/portfolio'
import SectionTitle from './SectionTitle'

export default function FlightLog() {
  return (
    <section>
      <SectionTitle kicker="Transit history">Flight Log</SectionTitle>
      <ol className="border border-line bg-card">
        {flightLog.map((f) => (
          <li key={f.code} className="grid gap-1 border-b border-line p-4 last:border-b-0 sm:grid-cols-[6rem_1fr_auto] sm:gap-4">
            <span className="font-mono text-xs font-bold text-safety">{f.code}</span>
            <div>
              <div className="font-bold">{f.title}</div>
              <div className="text-sm text-mute">{f.place}  {f.detail}</div>
            </div>
            <div className="font-mono text-[11px] sm:text-right">
              <div>{f.period || f.kind.toUpperCase()}</div>
              <div className="flex items-center gap-1 text-mute sm:justify-end">
                {f.status === 'LANDED' ? <PlaneLanding className="size-3" /> : <PlaneTakeoff className="size-3" />} {f.status}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-3 font-mono text-[11px] text-mute">CREW SKILLS: {profile.softSkills.join(' · ')}</p>
    </section>
  )
}
