'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import SmartImage from './SmartImage'
import TiltCard from './TiltCard'
import { IMAGES } from '@/data/images'
import type { Committee } from '@/data/committees'

export default function CommitteeCard({ c, showAgenda = true, wide = false }: { c: Committee; showAgenda?: boolean; wide?: boolean }) {
  if (wide) {
    return (
      <TiltCard className="rounded-2xl" max={3}>
        <Link href={`/committees/${c.slug}`} aria-label={`${c.name} — view committee`} className="group/card grid h-full overflow-hidden rounded-2xl border border-burgundy/20 bg-ivory transition-[box-shadow,border-color] duration-300 hover:border-burgundy/50 hover:shadow-[0_40px_70px_-35px_rgba(84,39,45,.75)] sm:grid-cols-[minmax(0,240px)_1fr] lg:grid-cols-[minmax(0,340px)_1fr]">
          <div className="relative overflow-hidden bg-wine-deep">
            <SmartImage asset={IMAGES.committees[c.slug]} className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:scale-[1.04]" sizes="(min-width:1024px) 340px, (min-width:640px) 240px, 94vw" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <span className="w-fit rounded-full bg-burgundy px-3 py-1 text-[.62rem] font-bold uppercase tracking-[.2em] text-ivory">{c.tag} committee</span>
            <h3 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] leading-none text-burgundy">{c.abbr}</h3>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[.14em] text-terracotta">{c.name}</p>
            <p className="mt-4 max-w-2xl font-serif text-xl italic text-wine">{c.blurb}</p>
            {c.howToJoin && <p className="mt-4 max-w-2xl text-brown">{c.howToJoin}</p>}
            {showAgenda && <p className="mt-4 text-sm text-brown"><span className="font-bold uppercase tracking-[.16em] text-burgundy">{c.agendaLabel}:</span> {c.agenda}</p>}
            <span className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-burgundy">Explore committee <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" aria-hidden /></span>
          </div>
        </Link>
      </TiltCard>
    )
  }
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
