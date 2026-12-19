'use client'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { IMAGES } from '@/data/images'
import { COMMITTEES } from '@/data/committees'
import { SITE } from '@/data/site'

/** The hidden "engraving": rendered twice — once dim (always visible) and once bright (revealed by the light). */
function Engraving() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="absolute left-1/2 top-1/2 w-[130%] max-w-none -translate-x-1/2 -translate-y-1/2 md:w-[100%]" draggable={false} />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="font-serif text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-[.9] tracking-tight text-gold">X</p>
        <p className="mt-2 font-serif text-[clamp(1.1rem,3vw,2rem)] italic text-parchment">Where Intellectuals Meet</p>
        <p className="mt-6 text-[.7rem] font-semibold uppercase tracking-[.32em] text-gold">{SITE.datesUpper} · {SITE.venueShort}</p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[.7rem] font-semibold uppercase tracking-[.22em] text-parchment/90">
          {COMMITTEES.map((c) => <li key={c.slug}>{c.abbr}</li>)}
        </ul>
      </div>
    </div>
  )
}

/**
 * SPOTLIGHT REVEAL
 * A soft light follows the cursor / finger and uncovers an engraved world map and the conference's hidden details.
 * - Touch: vertical scrolling still works (touch-action: pan-y); horizontal drags move the light; it also drifts on its own.
 * - Reduced motion: the light rests in the centre with a wide radius and never drifts.
 */
export default function SpotlightReveal() {
  const stage = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = stage.current; if (!el) return
    let w = el.clientWidth, h = el.clientHeight
    const cur = { x: w / 2, y: h / 2 }, tgt = { x: w / 2, y: h / 2 }
    let lastInput = -1e9, raf = 0, visible = true
    const radius = () => (w < 640 ? 150 : 250)
    const apply = () => {
      el.style.setProperty('--x', cur.x + 'px'); el.style.setProperty('--y', cur.y + 'px'); el.style.setProperty('--r', (reduce ? Math.max(w, h) * 0.55 : radius()) + 'px')
    }
    const ro = new ResizeObserver(() => { w = el.clientWidth; h = el.clientHeight; apply() }); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 }); io.observe(el)
    const set = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(); tgt.x = e.clientX - r.left; tgt.y = e.clientY - r.top; lastInput = performance.now()
    }
    el.addEventListener('pointermove', set); el.addEventListener('pointerdown', set)
    apply()
    if (reduce) return () => { ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', set); el.removeEventListener('pointerdown', set) }
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      if (t - lastInput > 2200) { // idle: drift along a gentle arc
        const k = t / 2600
        tgt.x = w * (0.5 + 0.34 * Math.sin(k)); tgt.y = h * (0.5 + 0.28 * Math.sin(k * 1.6 + 1))
      }
      cur.x += (tgt.x - cur.x) * 0.11; cur.y += (tgt.y - cur.y) * 0.11
      apply()
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', set); el.removeEventListener('pointerdown', set) }
  }, [reduce])

  const mask = 'radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, rgba(0,0,0,.85) 32%, rgba(0,0,0,.25) 68%, transparent 100%)'
  return (
    <div ref={stage} className="on-dark relative h-[68vh] min-h-[440px] w-full select-none overflow-hidden rounded-[28px] bg-wine-deep ring-1 ring-gold/30 [touch-action:pan-y]"
      style={{ ['--x' as string]: '50%', ['--y' as string]: '50%', ['--r' as string]: '250px', backgroundImage: 'url(/images/textures/paper-grain.png)', backgroundSize: '300px' }} role="group"
      aria-label="Interactive engraving. Move your cursor or finger to light it. Contents: a world map, the tenth edition, the conference dates and venue, and the six committees.">
      <div className="absolute inset-0 opacity-[.14]" aria-hidden><Engraving /></div>
      <div className="absolute inset-0" aria-hidden style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <Engraving />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle var(--r) at var(--x) var(--y), rgba(255,214,140,.14), transparent 70%)', mixBlendMode: 'screen' }} />
      </div>
      <p className="pointer-events-none absolute bottom-4 left-0 right-0 text-center text-[.65rem] font-semibold uppercase tracking-[.3em] text-gold/80" aria-hidden>Move the light</p>
    </div>
  )
}
