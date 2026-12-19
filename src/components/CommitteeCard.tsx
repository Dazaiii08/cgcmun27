'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import SmartImage from './SmartImage'
import TiltCard from './TiltCard'
import { IMAGES } from '@/data/images'
import type { Committee } from '@/data/committees'

export default function CommitteeCard({ c, showAgenda = true }: { c: Committee; showAgenda?: boolean }) {
  return (
    <TiltCard className="rounded-2xl">
      <Link href={`/committees/${c.slug}`} aria-label={`${c.name} — view committee`} className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-burgundy/20 bg-ivory transition-[box-shadow,border-color] duration-300 hover:border-burgundy/50 hover:shadow-[0_24px_50px_-28px_rgba(84,39,45,.65)]">
        <div className="relative overflow-hidden">
          <SmartImage asset={IMAGES.committees[c.slug]} className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:scale-[1.04]" sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 85vw" />
          <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[.62rem] font-bold uppercase tracking-[.2em] text-wine">{c.tag}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-2xl">{c.abbr}</h3>
          <p className="mt-0.5 text-sm font-semibold uppercase tracking-[.1em] text-terracotta">{c.name}</p>
          {showAgenda && <p className="mt-3 line-clamp-3 text-sm text-brown">{c.agenda}</p>}
          <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-[.18em] text-burgundy">Explore committee <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" aria-hidden /></span>
        </div>
      </Link>
    </TiltCard>
  )
}
