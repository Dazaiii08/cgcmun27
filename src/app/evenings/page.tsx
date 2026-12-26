import type { Metadata } from 'next'
import { Mail, CalendarDays, Clock, Shirt } from 'lucide-react'
import PageHero from '@/components/PageHero'
import SmartImage from '@/components/SmartImage'
import TiltCard from '@/components/TiltCard'
import Button from '@/components/Button'
import { MaskReveal, MaskText, Reveal } from '@/components/Reveal'
import { IMAGES, type ImageAsset } from '@/data/images'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Evenings: The Golden Rendezvous, Prom Night & Social Night',
  description: `The social evenings of ${SITE.name}: The Golden Rendezvous, The Prom Night and The Social Night, one night on 30 January 2027.`,
  openGraph: { images: [IMAGES.socials.goldenRendezvous.src] },
}

type Evening = { id: string; name: string; tagline?: string; blurb: string; image: ImageAsset; time?: string }

/** EDIT HERE. Only the first evening shows a start time; the night begins at 17:15. */
const NIGHT = { date: '30 January 2027', start: '17:15', dress: 'Western formals' }

const EVENINGS: Evening[] = [
  { id: 'golden-rendezvous', name: 'The Golden Rendezvous', tagline: 'The social evening of CGC MUN’27', blurb: 'The night opens here. Leave the committee rooms behind and meet your fellow delegates in a different setting.', image: IMAGES.socials.goldenRendezvous, time: `Begins ${NIGHT.start}` },
  { id: 'prom-night', name: 'The Prom Night', blurb: 'Dress up, step into the spotlight and share a dance with the people you debated alongside.', image: IMAGES.socials.promNight },
  { id: 'social-night', name: 'The Social Night', blurb: 'The lights go up, the music takes over and the night is yours to enjoy.', image: IMAGES.socials.socialNight },
]

export default function Evenings() {
  return (
    <>
      <PageHero eyebrow="Evenings" title="When the debate ends, the night begins." lead={`One night, three evenings: The Golden Rendezvous, The Prom Night and The Social Night of ${SITE.short}.`} />

      {/* Night at a glance */}
      <section className="section !pb-6">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto grid max-w-4xl divide-y divide-gold/30 rounded-2xl border border-gold/40 bg-ivory/70 text-center shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                [CalendarDays, 'Date', NIGHT.date],
                [Clock, 'Starts', NIGHT.start],
                [Shirt, 'Dress code', NIGHT.dress],
              ].map(([Icon, k, v]) => {
                const I = Icon as typeof Clock
                return (
                  <div key={k as string} className="px-6 py-6">
                    <I size={20} aria-hidden className="mx-auto text-terracotta" />
                    <p className="mt-2 text-[.7rem] font-bold uppercase tracking-[.2em] text-terracotta">{k as string}</p>
                    <p className="mt-1 font-serif text-2xl text-wine">{v as string}</p>
                  </div>
                )
              })}
            </div>
          </Reveal>

          {/* How the night flows (order only, no times) */}
          <Reveal delay={0.1}>
            <ol className="mx-auto mt-10 flex max-w-4xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-0">
              {EVENINGS.map((e, i) => (
                <li key={e.id} className="flex flex-1 items-center sm:justify-center">
                  <a href={`#${e.id}`} className="group flex flex-1 items-center gap-3 rounded-full px-4 py-2 transition hover:bg-burgundy/5 sm:flex-none">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-burgundy font-serif text-sm text-gold">{i + 1}</span>
                    <span className="font-serif text-lg text-wine group-hover:text-terracotta">{e.name}</span>
                  </a>
                  {i < EVENINGS.length - 1 && <span aria-hidden className="mx-2 hidden h-px w-8 bg-gold/60 sm:block" />}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section paper-dark on-dark torn-top torn-bottom overflow-hidden">
        <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.10]" />
        <div className="container-x relative space-y-24 lg:space-y-32">
          {EVENINGS.map((e, i) => (
            <article key={e.id} id={e.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <MaskReveal from={i % 2 ? 'left' : 'bottom'} className={i % 2 ? 'lg:order-2' : ''}>
                <div className="relative mx-auto w-full max-w-sm">
                  <div aria-hidden className="absolute -inset-6 rounded-[36px] bg-coral/25 blur-3xl" />
                  <TiltCard className="rounded-2xl">
                    <div className="relative overflow-hidden rounded-2xl ring-1 ring-gold/40 shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
                      <SmartImage asset={e.image} sizes="(min-width:1024px) 400px, 85vw" />
                    </div>
                  </TiltCard>
                </div>
              </MaskReveal>

              <div className={i % 2 ? 'lg:order-1' : ''}>
                <Reveal><p className="eyebrow">Evening 0{i + 1}</p></Reveal>
                <MaskText as="h2" text={e.name} className="mt-3 text-[clamp(2.2rem,5vw,4rem)] text-ivory" />
                {e.tagline && <Reveal delay={0.1}><p className="mt-3 font-serif text-xl italic text-parchment">{e.tagline}</p></Reveal>}
                <Reveal delay={0.15}><p className="mt-5 max-w-md text-parchment/90">{e.blurb}</p></Reveal>

                <Reveal delay={0.2}>
                  <dl className="mt-8 max-w-md divide-y divide-gold/20 border-y border-gold/25 text-sm">
                    {[
                      ['Date', NIGHT.date],
                      ...(e.time ? [['Time', e.time]] : []),
                      ['Dress code', NIGHT.dress],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="text-[.7rem] font-bold uppercase tracking-[.2em] text-gold">{k}</dt>
                        <dd className="text-ivory">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>

                <Reveal delay={0.3}>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href="/register" variant="gold">Register as delegate</Button>
                    <Button href={`mailto:${SITE.contact.email}?subject=${encodeURIComponent(`Enquiry: ${e.name}`)}`} variant="ghost" external><Mail size={16} aria-hidden /> Ask about it</Button>
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section !pt-16">
        <div className="container-x text-center">
          <Reveal><p className="eyebrow">Questions?</p><p className="mx-auto mt-3 max-w-xl font-serif text-2xl text-wine [overflow-wrap:anywhere]">Write to us at {SITE.contact.email} or call {SITE.contact.phones.join(' / ')}.</p></Reveal>
        </div>
      </section>
    </>
  )
}