import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Download } from 'lucide-react'
import SmartImage from '@/components/SmartImage'
import EBCarousel from '@/components/EBCarousel'
import Button from '@/components/Button'
import { MaskText, Reveal } from '@/components/Reveal'
import { COMMITTEES, getCommittee } from '@/data/committees'
import { IMAGES } from '@/data/images'

export const dynamicParams = false
export function generateStaticParams() { return COMMITTEES.map((c) => ({ slug: c.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCommittee((await params).slug); if (!c) return {}
  return { title: `${c.abbr} — ${c.name}`, description: `${c.name} at CGC International MUN 2027. ${c.agendaLabel}: ${c.agenda}`, openGraph: { images: [IMAGES.committees[c.slug].src] } }
}

export default async function CommitteePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCommittee((await params).slug); if (!c) notFound()
  const i = COMMITTEES.findIndex((x) => x.slug === c.slug)
  const prev = COMMITTEES[(i + COMMITTEES.length - 1) % COMMITTEES.length], next = COMMITTEES[(i + 1) % COMMITTEES.length]
  return (
    <>
      <section className="paper pb-20 pt-8 sm:pt-12">
        <div className="container-x">
          <Link href="/committees" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold uppercase tracking-[.16em] text-burgundy hover:underline"><ArrowLeft size={16} aria-hidden /> All committees</Link>
          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,.85fr)_1fr] lg:gap-16">
            <Reveal><div className="mx-auto max-w-md lg:sticky lg:top-28"><SmartImage asset={IMAGES.committees[c.slug]} priority className="rounded-xl shadow-[0_40px_70px_-35px_rgba(84,39,45,.8)]" sizes="(min-width:1024px) 40vw, 90vw" /></div></Reveal>
            <div>
              <p className="eyebrow">{c.tag} committee</p>
              <MaskText as="h1" text={c.abbr} className="mt-2 text-[clamp(3.5rem,10vw,7rem)] text-burgundy" />
              <p className="mt-1 text-sm font-bold uppercase tracking-[.18em] text-terracotta">{c.name}</p>
              <Reveal delay={0.1}><p className="mt-6 text-lg text-brown">{c.blurb}</p></Reveal>

              <Reveal delay={0.15}>
                <div className="mt-8 border-l-2 border-burgundy pl-5"><p className="eyebrow">{c.agendaLabel}</p><p className="mt-2 font-serif text-2xl leading-snug text-wine">{c.agenda}</p></div>
              </Reveal>

              {c.howToJoin && (
                <Reveal delay={0.18}><div className="mt-8 rounded-2xl border border-gold-deep/40 bg-gold/10 p-5"><p className="eyebrow">How to take part</p><p className="mt-2 text-brown">{c.howToJoin}</p></div></Reveal>
              )}

              {c.eb.length > 0 && (
              <Reveal delay={0.2}>
                <h2 className="mt-12 text-3xl">Executive Board</h2>
                <ul className="mt-4 divide-y divide-burgundy/15 border-y border-burgundy/15">
                  {c.eb.map((m) => <li key={m.name} className="flex items-baseline justify-between gap-4 py-3"><span className="font-serif text-xl">{m.name}</span><span className="text-sm font-semibold uppercase tracking-[.12em] text-terracotta">{m.role}</span></li>)}
                </ul>
              </Reveal>
              )}

              <Reveal delay={0.25}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {c.backgroundGuide
                    ? <Button href={c.backgroundGuide} external><Download size={16} aria-hidden /> Background guide</Button>
                    : c.howToJoin ? null : <p className="rounded-full border border-dashed border-burgundy/40 px-5 py-3 text-sm text-brown">Background guide: to be announced</p>}
                  <Button href="/register" variant="ghost">{c.howToJoin ? 'Register for a committee' : `Register for ${c.abbr}`}</Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          {c.eb.length > 0 && <><h2 className="text-3xl">Meet the Executive Board</h2>
          <EBCarousel members={c.eb} /></>}
          <nav aria-label="Other committees" className="mt-16 grid gap-4 sm:grid-cols-2">
            <Link href={`/committees/${prev.slug}`} className="group flex min-h-[72px] items-center gap-4 rounded-xl border border-burgundy/20 p-5 transition-colors hover:border-burgundy"><ArrowLeft aria-hidden className="transition-transform group-hover:-translate-x-1" /><span><span className="eyebrow block">Previous</span><span className="font-serif text-xl">{prev.abbr}</span></span></Link>
            <Link href={`/committees/${next.slug}`} className="group flex min-h-[72px] items-center justify-end gap-4 rounded-xl border border-burgundy/20 p-5 text-right transition-colors hover:border-burgundy"><span><span className="eyebrow block">Next</span><span className="font-serif text-xl">{next.abbr}</span></span><ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" /></Link>
          </nav>
        </div>
      </section>
    </>
  )
}
