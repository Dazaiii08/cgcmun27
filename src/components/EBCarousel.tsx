'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SmartImage from './SmartImage'
import type { EBMember } from '@/data/committees'

/** Swipe / scroll-snap row of Executive Board posters with prev/next buttons. */
export default function EBCarousel({ members }: { members: EBMember[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [pos, setPos] = useState({ atStart: true, atEnd: false, index: 0 })

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const first = el.firstElementChild as HTMLElement | null
    const step = first ? first.offsetWidth + 24 : el.clientWidth
    setPos({
      atStart: el.scrollLeft <= 4,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      index: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 ? members.length - 1 : Math.round(el.scrollLeft / step),
    })
  }, [members.length])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const first = el.firstElementChild as HTMLElement | null
    const step = first ? first.offsetWidth + 24 : el.clientWidth * 0.8
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' })
  }

  const btn = 'grid h-12 w-12 place-items-center rounded-full border border-burgundy/30 bg-ivory text-burgundy shadow-sm transition hover:border-burgundy hover:bg-burgundy hover:text-ivory disabled:pointer-events-none disabled:opacity-30'

  return (
    <div className="mt-8">
      <ul
        ref={track}
        onScroll={measure}
        aria-label="Executive Board posters"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 gap-6 overflow-x-auto scroll-smooth px-4 pb-6 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {members.map((m) => (
          <li key={m.name} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
            <a href={m.poster.src} target="_blank" rel="noopener noreferrer" aria-label={`${m.name}, ${m.role}: open poster full size`} className="block rounded-xl">
              <SmartImage asset={m.poster} className="rounded-xl shadow-[0_30px_60px_-34px_rgba(84,39,45,.7)]" sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 82vw" />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex items-center justify-between gap-4">
        <div className="flex gap-3">
          <button type="button" onClick={() => go(-1)} disabled={pos.atStart} aria-label="Previous poster" className={btn}><ArrowLeft size={20} aria-hidden /></button>
          <button type="button" onClick={() => go(1)} disabled={pos.atEnd} aria-label="Next poster" className={btn}><ArrowRight size={20} aria-hidden /></button>
        </div>
      </div>
    </div>
  )
}
