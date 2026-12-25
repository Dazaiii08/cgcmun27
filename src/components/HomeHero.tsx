'use client'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SmartImage from './SmartImage'
import Button from './Button'
import { Laurel } from './Ornaments'
import { MaskText, Reveal } from './Reveal'
import { IMAGES } from '@/data/images'
import { SITE } from '@/data/site'

/** Floats a decorative element along a gentle curved path (movement in arcs). */
function ArcFloat({ children, className, dur = 18, r = 16, phase = 0 }: { children: React.ReactNode; className: string; dur?: number; r?: number; phase?: number }) {
  const reduce = useReducedMotion()
  const pts = [0, 0.25, 0.5, 0.75, 1]
  const x = pts.map((t) => Math.sin((t + phase) * Math.PI * 2) * r)
  const y = pts.map((t) => (1 - Math.cos((t + phase) * Math.PI * 2)) * r * 0.5)
  return <motion.div aria-hidden className={className} animate={reduce ? undefined : { x, y }} transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}>{children}</motion.div>
}

/** A poster "pinned" to the hero, tilted like a sheet of paper. Desktop only. */
function Poster({ asset, className, rotate }: { asset: (typeof IMAGES.committees)['unga']; className: string; rotate: number }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute hidden lg:block ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      <div className="w-[min(15vw,230px)] rounded-md bg-ivory p-1.5 shadow-[0_34px_60px_-28px_rgba(84,39,45,.75),0_0_0_1px_rgba(116,44,48,.12)]">
        <SmartImage asset={asset} sizes="230px" className="rounded-[3px]" />
      </div>
    </div>
  )
}

const FACTS = [
  { k: '10th', v: 'Edition' },
  { k: '~500', v: 'Delegates expected' },
  { k: '2', v: 'Days in session' },
]

/**
 * Hero: fits a single screen (no scrolling to meet the logo, headline and buttons).
 * - Starts behind the glass navbar (negative top margin cancels the page's nav padding).
 * - Everything is sized from the viewport HEIGHT as well as the width, so short laptop screens still fit.
 */
export default function HomeHero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  // 0 at the top of the page, 1 once the hero has scrolled fully out of view.
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(p, [0, 1], [1, reduce ? 1 : 0.85])
  const radius = useTransform(p, [0, 1], [0, reduce ? 0 : 56])
  const contentY = useTransform(p, [0, 1], [0, reduce ? 0 : -70])
  const contentOpacity = useTransform(p, [0, 0.75], [1, reduce ? 1 : 0])
  const leftX = useTransform(p, [0, 1], [0, reduce ? 0 : -140])
  const rightX = useTransform(p, [0, 1], [0, reduce ? 0 : 140])
  return (
    <motion.section ref={ref} style={{ scale, borderRadius: radius, transformOrigin: '50% 100%' }} className="paper torn-bottom relative -mt-[var(--nav-h)] flex min-h-[100svh] flex-col justify-center overflow-hidden pb-24 pt-[calc(var(--nav-h)+.75rem)] sm:pb-20">
      {/* Atmosphere */}
      <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-[48%] w-[1500px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.15]" />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 55% at 50% 42%, rgba(255,250,238,.75), rgba(255,250,238,0) 70%)' }} />

      {/* Inset gold frame with corner diamonds */}
      <div aria-hidden className="pointer-events-none absolute inset-x-4 bottom-8 top-[calc(var(--nav-h)+.5rem)] hidden rounded-[28px] border border-gold-deep/35 md:block">
        {['left-0 top-0', 'right-0 top-0', 'left-0 bottom-0', 'right-0 bottom-0'].map((p) => (
          <span key={p} className={`absolute ${p} h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold-deep/70 ${p.includes('right') ? 'translate-x-1/2' : ''} ${p.includes('bottom') ? 'translate-y-1/2' : ''}`} />
        ))}
      </div>
      {/* Pinned images (left and right) */}
      <motion.div aria-hidden style={{ x: leftX }} className="pointer-events-none absolute inset-0 hidden lg:block"><ArcFloat className="absolute left-[3.5%] top-[16%]" r={10} dur={20}><Poster asset={IMAGES.promo.heroLeft} className="relative" rotate={-7} /></ArcFloat></motion.div>
      <motion.div aria-hidden style={{ x: rightX }} className="pointer-events-none absolute inset-0 hidden lg:block"><ArcFloat className="absolute right-[3.5%] top-[17%]" r={10} dur={24} phase={0.5}><Poster asset={IMAGES.promo.heroRight} className="relative" rotate={6} /></ArcFloat></motion.div>
      {/* Laurels on tablets, where images don't fit */}
      <ArcFloat className="pointer-events-none absolute -left-4 top-[26%] hidden h-52 text-burgundy/20 md:block lg:hidden" r={14}><Laurel className="h-full w-auto" /></ArcFloat>
      <ArcFloat className="pointer-events-none absolute -right-4 top-[26%] hidden h-52 text-burgundy/20 md:block lg:hidden" r={14} phase={0.5} dur={22}><Laurel className="h-full w-auto" flip /></ArcFloat>
      {/* Content */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-x relative flex flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, scale: 0.94, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: 'min(78vw, 500px, 100svh)' }}>
          <SmartImage asset={IMAGES.branding.logoDark} priority fit="contain" sizes="(min-width:640px) 500px, 78vw" />
        </motion.div>

        <Reveal delay={0.3}>
          <div className="mt-[clamp(.75rem,2.4svh,1.5rem)] flex items-center gap-3">
            <span aria-hidden className="hidden h-px w-10 bg-gold-deep/60 sm:block" />
            <p className="eyebrow">{SITE.edition} · {SITE.dates}</p>
            <span aria-hidden className="hidden h-px w-10 bg-gold-deep/60 sm:block" />
          </div>
        </Reveal>

        <MaskText as="h1" text="North India's Finest MUN." delay={0.35}
          className="mt-[clamp(.5rem,1.6svh,1rem)] max-w-[15ch] text-[clamp(2.3rem,min(8.2vw,9.5svh),6.4rem)] font-semibold uppercase leading-[.94] text-burgundy sm:max-w-none" />

        <Reveal delay={0.8}><p className="mt-[clamp(.6rem,2svh,1.25rem)] font-serif text-[clamp(1.05rem,min(2.4vw,3.2svh),1.7rem)] italic text-wine">A Decade of Dialogue. A future shaped together.</p></Reveal>

        <Reveal delay={0.95}>
          <p className="mt-[clamp(.75rem,2.4svh,1.5rem)] flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[.8rem] font-semibold uppercase tracking-[.2em] text-wine sm:text-sm">
            <span className="hidden sm:inline">{SITE.datesUpper}</span><span className="hidden text-gold-deep sm:inline" aria-hidden>◆</span><span>CGC LANDRAN, PUNJAB</span>
          </p>
        </Reveal>

        <Reveal delay={1.05}>
          <div className="mt-[clamp(1rem,3svh,2rem)] flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Button href="/about">Explore the conference</Button>
            <Button href="/register" variant="ghost" className="max-sm:!hidden">Register as delegate</Button>
          </div>
        </Reveal>
      </motion.div>

      {/* Verified facts strip + scroll cue */}
      <Reveal delay={1.3} className="absolute inset-x-0 bottom-9 hidden md:block">
        <div className="container-x flex items-center justify-center gap-10 text-wine">
          {FACTS.map((f, i) => (
            <div key={f.v} className="flex items-baseline gap-2">
              {i > 0 && <span aria-hidden className="mr-8 text-gold-deep">◆</span>}
              <span className="font-serif text-2xl font-semibold text-burgundy">{f.k}</span>
              <span className="text-[.7rem] font-semibold uppercase tracking-[.2em]">{f.v}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </motion.section>
  )
}
