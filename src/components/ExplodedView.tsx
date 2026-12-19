'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Laurel } from './Ornaments'

/**
 * EXPLODED VIEW — a decorative composition inspired by the branding (NOT the official logo).
 * Six layers separate along an axis as you scroll (or press the button), and each can be inspected.
 */
const LAYERS = [
  { id: 'sheet', name: 'Parchment sheet', note: 'The antique paper the whole identity sits on — drawn from the warm parchment of the official posters.' },
  { id: 'contour', name: 'Terrain contours', note: 'Topographic lines echoing the pattern behind the Executive Board portraits.' },
  { id: 'globe', name: 'Meridians', note: 'A graticule globe — the international frame in which every delegate speaks.' },
  { id: 'laurel', name: 'Laurel wreath', note: 'The classical symbol of diplomacy, found on every committee emblem.' },
  { id: 'seal', name: 'Tenth-edition seal', note: 'The milestone, marked with the Roman numeral X.' },
  { id: 'ribbon', name: 'Date ribbon', note: 'Two days. One session. 30–31 January 2027.' },
]

function LayerArt({ id }: { id: string }) {
  switch (id) {
    case 'sheet':
      return <div className="h-full w-full rounded-[18px] border-2 border-burgundy/70 paper shadow-[0_0_0_6px_rgba(245,239,227,.6)]" />
    case 'contour':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" stroke="#6B4A3A" strokeWidth="1.1" opacity=".55" aria-hidden>
          {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={100 + Math.sin(i) * 5} cy={100 + Math.cos(i * 1.3) * 4} rx={10 + i * 9} ry={7 + i * 8} transform={`rotate(${i * 9} 100 100)`} />)}
        </svg>
      )
    case 'globe':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" stroke="#8F7238" strokeWidth="1.4" aria-hidden>
          <circle cx="100" cy="100" r="70" />
          <ellipse cx="100" cy="100" rx="70" ry="26" /><ellipse cx="100" cy="100" rx="70" ry="50" />
          <ellipse cx="100" cy="100" rx="26" ry="70" /><ellipse cx="100" cy="100" rx="50" ry="70" /><path d="M100 30v140M30 100h140" />
        </svg>
      )
    case 'laurel':
      return (
        <div className="flex h-full w-full items-center justify-center text-burgundy">
          <Laurel className="h-[78%] w-auto" /><Laurel className="h-[78%] w-auto" flip />
        </div>
      )
    case 'seal':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
          <defs><path id="ring" d="M100 100m-62 0a62 62 0 1 1 124 0a62 62 0 1 1 -124 0" /></defs>
          <circle cx="100" cy="100" r="46" fill="#742C30" stroke="#C6A66B" strokeWidth="3" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#C6A66B" strokeWidth=".8" />
          <text x="100" y="118" textAnchor="middle" fontFamily="Playfair Display Variable, Georgia, serif" fontSize="52" fontWeight="600" fill="#E8DDC4">X</text>
          <text fontSize="9.5" letterSpacing="3.2" fill="#54272D" fontWeight="700" fontFamily="DM Sans Variable, sans-serif"><textPath href="#ring" startOffset="2%">A DECADE OF DIALOGUE · TENTH EDITION · A DECADE OF DIALOGUE ·</textPath></text>
        </svg>
      )
    default:
      return (
        <div className="flex h-full w-full items-center justify-center">
          <div className="rotate-[-8deg] bg-terracotta px-5 py-2 text-center shadow-lg">
            <span className="block font-serif text-lg font-semibold tracking-wider text-ivory">30–31 JAN</span>
            <span className="block text-[.55rem] font-semibold tracking-[.3em] text-parchment">2027</span>
          </div>
        </div>
      )
  }
}

function Layer({ i, p, id, dim, gap }: { i: number; p: MotionValue<number>; id: string; dim: boolean; gap: number }) {
  const transform = useTransform(p, (v) => `translateZ(${v * gap * i}px)`)
  return (
    <motion.div className="absolute inset-0 transition-[opacity,filter] duration-300" style={{ transform, transformStyle: 'preserve-3d', opacity: dim ? 0.18 : 1, filter: dim ? 'saturate(.4)' : 'none' }} aria-hidden>
      <LayerArt id={id} />
    </motion.div>
  )
}

export default function ExplodedView() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'center 35%'] })
  const [override, setOverride] = useState<0 | 1 | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const [gap, setGap] = useState(70)
  const target = useMotionValue(0)
  const p = useSpring(target, { stiffness: 80, damping: 22, mass: 0.9 })

  useMotionValueEvent(scrollYProgress, 'change', (v) => { if (override === null && !reduce) target.set(Math.min(1, Math.max(0, v))) })
  useEffect(() => { target.set(override ?? (reduce ? 0 : scrollYProgress.get())) }, [override, reduce, target, scrollYProgress])
  useEffect(() => { const f = () => setGap(window.innerWidth < 640 ? 50 : 84); f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])

  const info = LAYERS.find((l) => l.id === active)
  const exploded = override === 1

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
      <div className="relative mx-auto h-[440px] w-full max-w-[640px] sm:h-[600px]" style={{ perspective: '1600px' }}>
        <div className="absolute left-1/2 top-1/2 h-[270px] w-[270px] sm:h-[390px] sm:w-[390px]" style={{ transformStyle: 'preserve-3d', transform: 'translate(-50%,-50%) rotateX(58deg) rotateZ(-34deg)' }}>
          {LAYERS.map((l, i) => <Layer key={l.id} i={i} id={l.id} p={p} gap={gap} dim={!!active && active !== l.id} />)}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Inspect the identity</p>
        <ul className="space-y-1" aria-label="Layers of the composition">
          {[...LAYERS].reverse().map((l) => (
            <li key={l.id}>
              <button type="button" aria-pressed={active === l.id}
                onClick={() => { setActive(active === l.id ? null : l.id); if (override === null) setOverride(1) }}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(l.id) }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(null) }}
                onFocus={() => setActive(l.id)} onBlur={() => setActive(null)}
                className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 text-left text-sm font-semibold uppercase tracking-[.12em] transition-colors duration-150 active:scale-[.99] ${active === l.id ? 'border-burgundy bg-burgundy text-ivory' : 'border-burgundy/25 text-wine hover:border-burgundy/60'}`}>
                <span className="font-serif text-base text-gold-deep" aria-hidden>{String(LAYERS.indexOf(l) + 1).padStart(2, '0')}</span>{l.name}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 min-h-[4.5rem] text-brown" aria-live="polite">{info ? info.note : 'Scroll to pull the composition apart, then choose a layer to look at it on its own.'}</p>
        <button type="button" className="btn btn-ghost mt-3" onClick={() => setOverride(exploded ? 0 : 1)} aria-pressed={exploded}>{exploded ? 'Reassemble' : 'Explode'}</button>
        {override !== null && <button type="button" className="ml-3 text-xs font-semibold uppercase tracking-[.16em] text-terracotta underline underline-offset-4" onClick={() => setOverride(null)}>Back to scroll</button>}
      </div>
    </div>
  )
}
