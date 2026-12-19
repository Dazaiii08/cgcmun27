'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Laurel } from './Ornaments'
import Button from './Button'
import { COMMITTEES } from '@/data/committees'
import { SITE } from '@/data/site'

const EASE = [0.22, 1, 0.36, 1] as const

/** Gold sparks that fly out along curved paths from the broken seal. */
function Burst() {
  const sparks = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 + (i % 2) * 0.15
    const d = 110 + (i % 3) * 45
    return { x: Math.cos(a) * d, y: Math.sin(a) * d, size: 4 + (i % 3) * 2, delay: (i % 4) * 0.02 }
  })
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-0 w-0">
      <motion.span className="absolute -left-20 -top-20 h-40 w-40 rounded-full border-2 border-gold"
        initial={{ scale: 0.5, opacity: 0.9 }} animate={{ scale: 3.2, opacity: 0 }} transition={{ duration: 0.9, ease: EASE }} />
      <motion.span className="absolute -left-14 -top-14 h-28 w-28 rounded-full bg-gold/40 blur-2xl"
        initial={{ scale: 0.6, opacity: 1 }} animate={{ scale: 3, opacity: 0 }} transition={{ duration: 0.8, ease: EASE }} />
      {sparks.map((s, i) => (
        <motion.span key={i} className="absolute rounded-full bg-gold" style={{ width: s.size, height: s.size, marginLeft: -s.size / 2, marginTop: -s.size / 2 }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: s.x, y: [0, s.y * 0.55 - 26, s.y + 18], opacity: [1, 1, 0], scale: [1, 1.2, 0.3] }}
          transition={{ duration: 1.1, delay: s.delay, ease: 'easeOut' }} />
      ))}
    </div>
  )
}

/**
 * Hold-to-confirm: press and hold (pointer or Space/Enter) to break the seal.
 * Reward: a gold burst, then a commemorative card built only from confirmed facts.
 */
export default function HoldSeal({ holdMs = 1100 }: { holdMs?: number }) {
  const [progress, setProgress] = useState(0); const [done, setDone] = useState(false)
  const raf = useRef(0); const start = useRef(0); const reduce = useReducedMotion()
  const stop = useCallback(() => { cancelAnimationFrame(raf.current); start.current = 0; setProgress((p) => (p >= 1 ? p : 0)) }, [])
  const tick = useCallback((t: number) => {
    if (!start.current) start.current = t
    const p = Math.min(1, (t - start.current) / (reduce ? 400 : holdMs)); setProgress(p)
    if (p >= 1) { setDone(true); return }
    raf.current = requestAnimationFrame(tick)
  }, [holdMs, reduce])
  const begin = useCallback(() => { if (done) return; cancelAnimationFrame(raf.current); start.current = 0; raf.current = requestAnimationFrame(tick) }, [done, tick])
  const reseal = () => { start.current = 0; setProgress(0); setDone(false) }
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const C = 2 * Math.PI * 54

  return (
    <div className="relative flex min-h-[440px] flex-col items-center justify-center gap-5 text-center">
      {done && !reduce && <Burst />}
      <AnimatePresence mode="wait" initial={false}>
        {!done ? (
          <motion.div key="seal" className="flex flex-col items-center gap-5" exit={{ scale: 1.3, opacity: 0, filter: 'blur(6px)' }} transition={{ duration: 0.35, ease: EASE }}>
            <button type="button" aria-label="Press and hold to break the seal"
              className="relative grid h-40 w-40 touch-none select-none place-items-center rounded-full text-ivory outline-offset-4 active:scale-[.97]"
              style={{ transform: progress ? `translate(${Math.sin(progress * 60) * progress * 2}px, ${Math.cos(progress * 47) * progress * 2}px)` : undefined }}
              onPointerDown={begin} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
              onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); begin() } }} onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') stop() }}>
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(198,166,107,.3)" strokeWidth="4" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="#C6A66B" strokeWidth="4" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
              </svg>
              <span className="grid h-[118px] w-[118px] place-items-center rounded-full bg-burgundy shadow-[inset_0_0_0_3px_rgba(198,166,107,.6)]"
                style={{ transform: `scale(${1 - progress * 0.06})`, boxShadow: `inset 0 0 0 3px rgba(198,166,107,.6), 0 0 ${progress * 46}px rgba(198,166,107,${progress * 0.6})` }}>
                <span className="font-serif text-5xl font-semibold text-parchment">X</span>
              </span>
            </button>
            <p className="text-[.7rem] font-semibold uppercase tracking-[.26em] text-gold">Press and hold to break the seal</p>
          </motion.div>
        ) : (
          <motion.div key="reveal" role="status" className="w-full max-w-md" initial={{ opacity: 0, scale: 0.92, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, delay: reduce ? 0 : 0.25, ease: EASE }}>
            <div className="relative rounded-[28px] border border-gold/45 bg-wine-deep/55 px-6 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_30px_70px_-30px_rgba(0,0,0,.7)] backdrop-blur-sm sm:px-9">
              <div aria-hidden className="pointer-events-none absolute inset-2 rounded-[22px] border border-gold/20" />

              {/* Laurel wreath around the milestone */}
              <div className="relative mx-auto flex h-32 items-center justify-center">
                <Laurel className="h-full w-auto text-gold" />
                <motion.p className="mx-3 font-serif text-[5.5rem] font-semibold leading-none text-ivory" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: reduce ? 0 : 0.45, ease: EASE }}>
                  10<sup className="ml-0.5 align-super text-2xl text-gold">th</sup>
                </motion.p>
                <Laurel className="h-full w-auto text-gold" flip />
              </div>

              <motion.h3 className="mx-auto mt-4 max-w-[17ch] font-serif text-[1.75rem] leading-tight text-ivory" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: reduce ? 0 : 0.7, ease: EASE }}>Ten editions. One conversation that keeps growing.</motion.h3>

              <motion.div className="mt-5 flex items-center justify-center gap-3 text-[.68rem] font-semibold uppercase tracking-[.22em] text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: reduce ? 0 : 1 }}>
                <span aria-hidden className="h-px w-8 bg-gold/60" />{SITE.datesUpper}<span aria-hidden className="h-px w-8 bg-gold/60" />
              </motion.div>
              <motion.p className="mt-1 text-[.68rem] font-semibold uppercase tracking-[.22em] text-parchment/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: reduce ? 0 : 1.05 }}>{SITE.venueShort}</motion.p>

              <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Committees">
                {COMMITTEES.map((c, i) => (
                  <motion.li key={c.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduce ? 0 : 1.15 + i * 0.06, ease: EASE }}
                    className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[.65rem] font-bold uppercase tracking-[.16em] text-parchment">{c.abbr}</motion.li>
                ))}
              </ul>

              <motion.div className="mt-7" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reduce ? 0 : 1.55, ease: EASE }}>
                <Button href="/register" variant="gold">Take your seat</Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}