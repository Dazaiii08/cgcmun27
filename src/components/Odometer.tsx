'use client'
import { useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'

/** Odometer: each digit is a vertical strip of 0–9 that rolls to its target when scrolled into view. */
export default function Odometer({ value, suffix = '', prefix = '', className = '' }: { value: number; suffix?: string; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const digits = String(value).split('')
  return (
    <span ref={ref} className={`inline-flex items-baseline [font-variant-numeric:lining-nums_tabular-nums] [letter-spacing:-.03em] ${className}`} aria-label={`${prefix}${value}${suffix}`}>
      {prefix && <span aria-hidden>{prefix}</span>}
      {digits.map((d, i) => {
        const target = inView || reduce ? Number(d) : 0
        return (
          <span key={i} className="odo-col" aria-hidden>
            <span className="odo-strip" style={{ transform: `translateY(-${target * 1.2}em)`, transitionDelay: `${i * 140}ms` }}>
              {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
            </span>
          </span>
        )
      })}
      {suffix && <span aria-hidden>{suffix}</span>}
    </span>
  )
}
