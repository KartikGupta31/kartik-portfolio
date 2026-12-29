export default function SectionTitle({ kicker, children }: { kicker: string; children: string }) {
  return (
    <div className="mb-5">
      <div className="label !text-ink">{kicker}</div>
      <h2 className="text-2xl font-black tracking-tight">{children}</h2>
    </div>
  )
}
