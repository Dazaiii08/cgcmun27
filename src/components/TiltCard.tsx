'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/** Velocity tilt: the card leans in the direction the pointer is travelling, scaled by speed. Fine pointers only. */
export default function TiltCard({ children, className = '', max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => { setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches) }, [])
  const ref = useRef<HTMLDivElement>(null)
  const last = useRef({ x: 0, y: 0, t: 0 }); const idle = useRef<ReturnType<typeof setTimeout> | null>(null)
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const on = fine && !reduce
  const clamp = (v: number) => Math.max(-max, Math.min(max, v))

  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`)
    if (!on) return
    const now = performance.now(); const dt = Math.max(16, now - last.current.t)
    const vx = (e.clientX - last.current.x) / dt, vy = (e.clientY - last.current.y) / dt
    if (last.current.t) { ry.set(clamp(vx * 5)); rx.set(clamp(-vy * 5)) }
    last.current = { x: e.clientX, y: e.clientY, t: now }
    if (idle.current) clearTimeout(idle.current); idle.current = setTimeout(() => { rx.set(0); ry.set(0) }, 90)
  }
  const leave = () => { rx.set(0); ry.set(0); last.current.t = 0 }
  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`group relative h-full ${className}`} style={{ rotateX: on ? rx : 0, rotateY: on ? ry : 0, transformStyle: 'preserve-3d' }}>
        {children}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: 'radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(255,226,170,.22), transparent 60%)' }} />
      </motion.div>
    </div>
  )
}
