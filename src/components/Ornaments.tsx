/** Decorative SVG ornaments. Purely decorative (aria-hidden). */
export function Laurel({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const leaves = Array.from({ length: 9 })
  return (
    <svg viewBox="0 0 120 200" className={className} fill="currentColor" aria-hidden style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M92 194C40 170 14 120 20 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {leaves.map((_, i) => {
        const t = i / 8
        const x = 92 - (72 * Math.sin(t * 1.35) ) + 0
        const y = 190 - t * 168
        const a = -35 - t * 40
        return (<g key={i} transform={`translate(${x - 6 * t},${y}) rotate(${a})`}><path d="M0 0C14-9 30-6 38 0 30 8 14 10 0 0Z" /></g>)
      })}
      {leaves.map((_, i) => {
        const t = i / 8
        const x = 92 - (72 * Math.sin(t * 1.35)) + 0
        const y = 184 - t * 168
        const a = 215 + t * 10
        return (<g key={'b' + i} transform={`translate(${x + 2},${y}) rotate(${a}) scale(.8)`} opacity=".85"><path d="M0 0C14-9 30-6 38 0 30 8 14 10 0 0Z" /></g>)
      })}
    </svg>
  )
}

export function LaurelWreath({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-end justify-center ${className}`} aria-hidden>
      <Laurel className="h-full w-auto" />
      <Laurel className="h-full w-auto" flip />
    </div>
  )
}

export function Divider({ label }: { label?: string }) {
  return (
    <div className="rule-ornament" aria-hidden={!label}>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" /></svg>
      {label && <span className="eyebrow !text-current">{label}</span>}
      {label && <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" /></svg>}
    </div>
  )
}
