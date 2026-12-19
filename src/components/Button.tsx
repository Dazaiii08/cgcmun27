'use client'
import Link from 'next/link'
import { useRef, useState, useEffect, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

type Variant = 'primary' | 'ghost' | 'gold'

/** CTA with subtle magnetic pull (fine pointers only, disabled for reduced motion). */
export default function Button({
  href, children, variant = 'primary', magnetic = true, className = '', onClick, external,
}: { href: string; children: ReactNode; variant?: Variant; magnetic?: boolean; className?: string; onClick?: () => void; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => { setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches) }, [])
  const on = magnetic && fine && !reduce

  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || !on) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22
    const y = (e.clientY - (r.top + r.height / 2)) * 0.3
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  const cls = `btn btn-${variant} ${className}`
  const common = { ref, className: cls, onPointerMove: move, onPointerLeave: leave, onClick, style: { transition: 'transform .35s cubic-bezier(.22,1,.36,1), background-color .18s, color .18s, border-color .18s' } as React.CSSProperties }
  const isMail = /^(mailto|tel):/.test(href)
  return external
    ? <a href={href} {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })} {...common}>{children}</a>
    : <Link href={href} {...common}>{children}</Link>
}
