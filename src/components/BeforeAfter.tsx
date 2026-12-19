'use client'
import { useCallback, useRef, useState } from 'react'
import SmartImage from './SmartImage'
import { IMAGES } from '@/data/images'
import { SITE } from '@/data/site'

/** BEFORE/AFTER — official poster artwork (left) ↔ the conference experience, a designed branded composition (right). No past-edition photos are implied. */
export default function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const [drag, setDrag] = useState(false)

  const update = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect(); if (!r) return
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)))
  }, [])

  return (
    <div ref={box} className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-[28px] bg-wine-deep ring-1 ring-burgundy/30 sm:aspect-[16/10]"
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(true); update(e.clientX) }}
      onPointerMove={(e) => drag && update(e.clientX)} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
      style={{ touchAction: 'pan-y', cursor: drag ? 'grabbing' : 'ew-resize' }}>
      {/* AFTER (right): the experience */}
      <div className="on-dark absolute inset-0 paper-dark">
        <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-50" draggable={false} />
        <div className="relative flex h-full flex-col items-end justify-center gap-2 pr-[7%] text-right sm:pr-[8%]">
          <p className="eyebrow">The conference experience</p>
          {['Debate', 'Negotiate', 'Collaborate', 'Network'].map((w) => (
            <p key={w} className="font-serif text-[clamp(1.9rem,6vw,4.4rem)] font-semibold leading-none text-ivory">{w}</p>
          ))}
          <p className="mt-3 text-[.7rem] font-semibold uppercase tracking-[.28em] text-gold">{SITE.datesUpper}</p>
        </div>
      </div>
      {/* BEFORE (left): the poster, revealed by clip */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <div className="absolute inset-0 bg-parchment" />
        <div className="absolute inset-y-0 left-0 w-full sm:left-[4%] sm:w-[46%]">
          <SmartImage asset={IMAGES.committees.unga} className="h-full" ratio="auto" imgClassName="object-top" sizes="(min-width:640px) 40vw, 100vw" />
        </div>
        <p className="absolute left-5 top-5 rounded-full bg-ivory/90 px-3 py-1 text-[.65rem] font-semibold uppercase tracking-[.22em] text-wine">The poster</p>
      </div>
      {/* Divider handle */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }}>
        <button type="button" role="slider" aria-label="Reveal the poster or the experience" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
          className="pointer-events-auto absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-burgundy text-ivory shadow-xl transition-transform active:scale-95"
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 5)); if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 5)) }}>
          <span aria-hidden className="text-lg">⟷</span>
        </button>
      </div>
    </div>
  )
}
