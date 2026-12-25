import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import SmartImage from '@/components/SmartImage'
import TiltCard from '@/components/TiltCard'
import { Reveal } from '@/components/Reveal'
import { COMMITTEES } from '@/data/committees'
import { IMAGES } from '@/data/images'
import { SECRETARIAT } from '@/data/secretariat'
export const metadata: Metadata = { title: 'Secretariat & Executive Boards', description: 'The Secretariat and the Executive Boards of every committee at CGC International MUN 2027.' }

export default function Secretariat() {
  return (
    <>
      <PageHero eyebrow="The team" title="Secretariat & Executive Boards." lead="The people who organise the conference and chair its committees." />

      <section className="section !pb-8">
        <div className="container-x">
          <h2 className="text-[clamp(1.8rem,4vw,3rem)]">Secretariat</h2>
          {SECRETARIAT.length ? (
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SECRETARIAT.map((m) => (
                <li key={m.name}><TiltCard className="rounded-2xl"><div className="overflow-hidden rounded-2xl border border-burgundy/20">
                  <SmartImage asset={m.image ?? { src: '/images/missing.jpg', alt: m.name, width: 800, height: 1000, label: m.name }} sizes="300px" />
                  <div className="p-4"><h3 className="text-xl">{m.name}</h3><p className="text-sm font-semibold uppercase tracking-[.12em] text-terracotta">{m.designation}</p></div>
                </div></TiltCard></li>
              ))}
            </ul>
          ) : (
            <Reveal><div className="mt-6 rounded-2xl border border-dashed border-burgundy/40 p-8 text-center"><p className="eyebrow">To be announced</p><p className="mx-auto mt-2 max-w-lg text-brown">The Secretariat will be introduced here once the organising team is confirmed.</p></div></Reveal>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-[clamp(1.8rem,4vw,3rem)]">Executive Boards</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {COMMITTEES.filter((c) => c.eb.length > 0).map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.08}>
                <TiltCard className="rounded-2xl">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-burgundy/20 bg-ivory">
                    <Link href={`/committees/${c.slug}`} aria-label={`${c.abbr} committee page`}><SmartImage asset={IMAGES.executiveBoard[c.slug as keyof typeof IMAGES.executiveBoard]} sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 90vw" /></Link>
                    <div className="p-5">
                      <h3 className="text-2xl">{c.abbr} <span className="text-base font-sans font-semibold uppercase tracking-[.12em] text-terracotta">Executive Board</span></h3>
                      <ul className="mt-3 divide-y divide-burgundy/10 text-sm">
                        {c.eb.map((m) => <li key={m.name} className="flex justify-between gap-3 py-2"><span className="font-semibold">{m.name}</span><span className="text-right text-brown">{m.role}</span></li>)}
                      </ul>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
