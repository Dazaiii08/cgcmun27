'use client'
import { motion, useReducedMotion } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

/** Fade + rise on viewport entry. */
export function Reveal({ children, delay = 0, y = 24, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

/** Masked line reveal for headings: each word slides up out of an overflow mask. Text stays real text for accessibility. */
export function MaskText({ text, as = 'h2', className = '', delay = 0 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  const Tag = as as ElementType
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.12em] -mb-[.12em]">
          <motion.span className="inline-block" initial={reduce ? false : { y: '110%' }} whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.85, delay: delay + i * 0.05, ease: EASE }}>
            {w}{i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Image/artwork reveal: clip-path mask wipes open as the element scrolls into view. */
export function MaskReveal({ children, className = '', from = 'bottom' }: { children: ReactNode; className?: string; from?: 'bottom' | 'left' }) {
  const reduce = useReducedMotion()
  const start = from === 'bottom' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)'
  return (
    <motion.div className={className} initial={reduce ? false : { clipPath: start }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}>
      {children}
    </motion.div>
  )
}
