'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

/** Horizontal drag carousel with elastic resistance past either edge. Vertical page scroll is untouched. */
export default function RubberCarousel({ children, className = '' }: { children: ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null); const inner = useRef<HTMLDivElement>(null)
  const [limit, setLimit] = useState(0); const moved = useRef(false)
  useEffect(() => {
    const m = () => setLimit(Math.max(0, (inner.current?.scrollWidth ?? 0) - (outer.current?.clientWidth ?? 0)))
    m(); const ro = new ResizeObserver(m); if (inner.current) ro.observe(inner.current); if (outer.current) ro.observe(outer.current)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={outer} className={`overflow-hidden ${className}`} onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation() } }}>
      <motion.div ref={inner} className="flex w-max cursor-grab gap-5 active:cursor-grabbing" drag="x" dragConstraints={{ left: -limit, right: 0 }} dragElastic={0.18}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 28 }} onDragStart={() => { moved.current = true }} onDragEnd={() => setTimeout(() => { moved.current = false }, 60)}>
        {children}
      </motion.div>
    </div>
  )
}
