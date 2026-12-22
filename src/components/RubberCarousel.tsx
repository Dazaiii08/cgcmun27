'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/**
 * Horizontal drag carousel with elastic resistance past either edge, plus prev/next buttons.
 * `header` is shown on the left of the top row; `action` (e.g. an "All committees" button)
 * and the arrow buttons sit on the right, so nothing is added below the carousel.
 */
export default function RubberCarousel({ children, className = '', header, action }: { children: ReactNode; className?: string; header?: ReactNode; action?: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null); const inner = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [limit, setLimit] = useState(0); const moved = useRef(false)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const m = () => setLimit(Math.max(0, (inner.current?.scrollWidth ?? 0) - (outer.current?.clientWidth ?? 0)))
    m(); const ro = new ResizeObserver(m); if (inner.current) ro.observe(inner.current); if (outer.current) ro.observe(outer.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const sync = () => setEdge({ start: x.get() >= -4, end: x.get() <= -limit + 4 })
    sync()
    return x.on('change', sync)
  }, [x, limit])

  const go = (dir: 1 | -1) => {
    const first = inner.current?.firstElementChild as HTMLElement | null
    const step = first ? first.offsetWidth + 20 : 300
    const target = Math.max(-limit, Math.min(0, x.get() - dir * step))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) x.set(target); else animate(x, target, { type: 'spring', stiffness: 220, damping: 30 })
  }

  const btn = 'grid h-11 w-11 place-items-center rounded-full border border-burgundy/30 bg-ivory text-burgundy shadow-sm transition hover:border-burgundy hover:bg-burgundy hover:text-ivory disabled:pointer-events-none disabled:opacity-30'

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>{header}</div>
        <div className="flex items-center gap-3">
          {action}
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous" className={btn}><ArrowLeft size={18} aria-hidden /></button>
          <button type="button" onClick={() => go(1)} disabled={edge.end || limit === 0} aria-label="Next" className={btn}><ArrowRight size={18} aria-hidden /></button>
        </div>
      </div>
      <div ref={outer} className={`overflow-hidden ${className}`} onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation() } }}>
        <motion.div ref={inner} style={{ x }} className="flex w-max cursor-grab gap-5 active:cursor-grabbing" drag="x" dragConstraints={{ left: -limit, right: 0 }} dragElastic={0.18}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 28 }} onDragStart={() => { moved.current = true }} onDragEnd={() => setTimeout(() => { moved.current = false }, 60)}>
          {children}
        </motion.div>
      </div>
    </>
  )
}
