import type { Metadata } from 'next'
import { Trophy, Medal } from 'lucide-react'
import PageHero from '@/components/PageHero'
import SmartImage from '@/components/SmartImage'
import Button from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { IMAGES } from '@/data/images'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Cash Awards',
  description: 'CGC International MUN 2027 awards: North India’s biggest cash rewards: ₹12,000 for Best Delegate, 60+ total awards, for committee delegates and the International Press.',
}

type Row = { label: string; cash?: string; icons?: { kind: 'trophy' | 'medal'; n: number } }

const COMMITTEE_AWARDS: Row[] = [
  { label: 'Best Delegate', cash: '₹12,000' },
  { label: 'High Commendation I', cash: '₹8,000' },
  { label: 'High Commendation II', cash: '₹5,000' },
  { label: 'Special Mention', icons: { kind: 'trophy', n: 4 } },
  { label: 'Honorable Mention', icons: { kind: 'medal', n: 5 } },
]
const PRESS_AWARDS: Row[] = [
  { label: 'Best Reporter', cash: '₹8,000' },
  { label: 'Best Photographer', cash: '₹8,000' },
  { label: 'High Commendation', icons: { kind: 'trophy', n: 4 } },
  { label: 'Special Mention', icons: { kind: 'trophy', n: 4 } },
]

function Icons({ kind, n }: { kind: 'trophy' | 'medal'; n: number }) {
  const I = kind === 'trophy' ? Trophy : Medal
  return (
    <span className="flex items-center gap-1.5 text-gold" aria-label={`${n} ${kind === 'trophy' ? 'trophies' : 'medals'}`}>
      {Array.from({ length: n }, (_, i) => <I key={i} size={22} aria-hidden />)}
      <span className="ml-1 text-sm font-bold text-parchment/80">×{n}</span>
    </span>
  )
}

function AwardTable({ eyebrow, title, rows, note }: { eyebrow: string; title: string; rows: Row[]; note?: string }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-gold/35 bg-wine-deep/70 p-6 shadow-[0_50px_90px_-40px_rgba(0,0,0,.85)] sm:p-9">
      <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-coral/20 blur-3xl" />
      <p className="eyebrow relative">{eyebrow}</p>
      <h2 className="relative mt-2 text-3xl text-ivory sm:text-4xl">{title}</h2>
      <ul className="relative mt-6 divide-y divide-gold/25 border-y border-gold/25">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between gap-4 py-4">
            <span className="text-sm font-bold uppercase tracking-[.14em] text-ivory sm:text-base">{r.label}</span>
            {r.cash ? <span className="font-serif text-2xl font-semibold text-gold sm:text-3xl">{r.cash}</span> : r.icons ? <Icons {...r.icons} /> : null}
          </li>
        ))}
      </ul>
      {note && <p className="relative mt-5 text-sm text-parchment/75">{note}</p>}
    </div>
  )
}

export default function CashAwards() {
  return (
    <>
      <PageHero dark eyebrow="Cash awards" title="North India’s biggest cash rewards." />

      {/* Intro + headline numbers */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <p className="mx-auto max-w-3xl text-center font-serif text-[clamp(1.4rem,2.8vw,2.1rem)] italic leading-snug text-wine">
              Every debate is an opportunity to lead, every resolution a chance to inspire, and every diplomatic exchange a step towards excellence.
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-brown">
              As CGC International MUN enters its 10th Edition, we bring you exciting cash prizes and prestigious accolades, recognising outstanding diplomacy, strategic thinking, and exceptional leadership.
            </p>
          </Reveal>
          <dl className="mx-auto mt-14 grid max-w-4xl gap-8 text-center sm:grid-cols-3">
            {[
              ['₹12,000', 'Best Delegate prize'],
              ['60+', 'Total awards'],
              ['10+', 'Committee awards'],
            ].map(([v, l], i) => (
              <Reveal key={l} delay={i * 0.08}>
                <dd className="whitespace-nowrap font-serif text-[clamp(2.4rem,5.2vw,3.8rem)] font-semibold leading-none text-burgundy">{v}</dd>
                <dt className="mt-2 text-xs font-bold uppercase tracking-[.22em] text-terracotta">{l}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Award tables */}
      <section className="section paper-dark on-dark torn-top torn-bottom overflow-hidden !pt-10">
        <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.10]" />
        <div className="container-x relative">
          <Reveal><p className="text-center font-serif text-2xl italic text-parchment">Two sets of awards. One stage.</p></Reveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
            <Reveal><AwardTable eyebrow="UNGA · UNHRC · UNCSW · AIPPM" title="UN & Indian Committees" rows={COMMITTEE_AWARDS} /></Reveal>
            <Reveal delay={0.1}><AwardTable eyebrow="For the press corps" title="International Press" rows={PRESS_AWARDS} /></Reveal>
          </div>
        </div>
      </section>

      {/* Banner + Best Delegation */}
      <section className="section">
        <div className="container-x">
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,.55fr)_1fr] md:gap-14">
            <Reveal><a href={IMAGES.awards.delegation.src} target="_blank" rel="noopener noreferrer" aria-label="Open the Best Delegation Award poster" className="mx-auto block max-w-sm overflow-hidden rounded-xl border border-burgundy/20 shadow-[0_40px_70px_-35px_rgba(84,39,45,.8)]"><SmartImage asset={IMAGES.awards.delegation} sizes="(min-width:768px) 30vw, 80vw" /></a></Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">And one more</p>
              <h2 className="mt-3 text-[clamp(2rem,4.6vw,3.4rem)]">Best Delegation Award</h2>
              <p className="mt-3 font-serif text-2xl italic text-wine">Trophy + Certificate</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Posters */}
      <section className="section !pt-0">
        <div className="container-x">
          <Reveal><p className="eyebrow">The official posters</p></Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[IMAGES.awards.committees, IMAGES.awards.press].map((a, i) => (
              <Reveal key={a.src} delay={i * 0.08}>
                <a href={a.src} target="_blank" rel="noopener noreferrer" aria-label={`Open: ${a.alt}`} className="group block overflow-hidden rounded-xl border border-burgundy/20 shadow-[0_30px_60px_-35px_rgba(84,39,45,.7)]">
                  <SmartImage asset={a} sizes="(min-width:640px) 45vw, 94vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section paper-dark on-dark torn-top overflow-hidden text-center">
        <div className="container-x relative">
          <Reveal>
            <p className="mx-auto max-w-2xl font-serif text-[clamp(1.5rem,3.4vw,2.4rem)] italic leading-snug text-parchment">The stage is set, the competition awaits, and the opportunity is yours to make your mark!</p>
            <p className="mt-6 text-sm font-bold uppercase tracking-[.26em] text-gold">{SITE.datesUpper}</p>
            <div className="mt-8"><Button href="/register" variant="gold">Register now</Button></div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
