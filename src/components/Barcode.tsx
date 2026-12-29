export default function Barcode({ value, className = '' }: { value: string; className?: string }) {
  // Decorative bars derived from the text; not a scannable symbology.
  let x = 0
  const bars = [...value.repeat(2)].flatMap((c, i) => {
    const n = c.charCodeAt(0) + i
    const w = 1 + (n % 3)
    const bar = <rect key={i} x={x} width={w} height="40" />
    x += w + 1 + ((n >> 2) % 2)
    return bar
  })
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className={`fill-ink ${className}`} aria-hidden="true">{bars}</svg>
  )
}
