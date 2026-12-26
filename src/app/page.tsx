import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import HomeHero from '@/components/HomeHero'
import BeforeAfter from '@/components/BeforeAfter'
import ExplodedView from '@/components/ExplodedView'
import SpotlightReveal from '@/components/SpotlightReveal'
import HoldSeal from '@/components/HoldSeal'
import Odometer from '@/components/Odometer'
import RubberCarousel from '@/components/RubberCarousel'
import CommitteeCard from '@/components/CommitteeCard'
import SmartImage from '@/components/SmartImage'
import Button from '@/components/Button'
import { Divider } from '@/components/Ornaments'
import { MaskReveal, MaskText, Reveal } from '@/components/Reveal'
import { COMMITTEES } from '@/data/committees'
import { IMAGES, ebPoster } from '@/data/images'
import { SITE } from '@/data/site'
import { SPONSOR_CATEGORIES } from '@/data/sponsors'
import SponsorMarquee from '@/components/SponsorMarquee'
import CashSpotlight from '@/components/CashSpotlight'

export default function Home() {
  const confirmedSponsors = SPONSOR_CATEGORIES.flatMap((c) => c.sponsors)
  return (
    <>
      <HomeHero />
      <CashSpotlight />
      {/* A — Introduction */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <Reveal><p className="eyebrow">The conference</p></Reveal>
            <MaskText text="Where Intellectuals Meet." className="mt-3 text-[clamp(2.2rem,5vw,4rem)]" />
          </div>
          <Reveal delay={0.15}>
            <p className="text-lg text-brown">
              CGC International MUN is a Model United Nations conference hosted at {SITE.venueShort}. The {SITE.edition}, on {SITE.dates}, brings together approximately {SITE.expectedDelegates} delegates from India and abroad to debate, negotiate and build consensus on questions that matter.
            </p>
            <p className="mt-4 text-lg text-brown">Its theme is global diplomacy: dialogue, international collaboration and the value of diverse perspectives.</p>
            <Link href="/about" className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold uppercase tracking-[.18em] text-burgundy underline-offset-8 hover:underline">About the conference <ArrowRight size={16} aria-hidden /></Link>
          </Reveal>
        </div>
      </section>

      {/* Before / After */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <Reveal className="mb-8 max-w-2xl"><p className="eyebrow">Two sides of the session</p><h2 className="mt-3 text-[clamp(1.8rem,4vw,3rem)]">Where Intellectuals Meet. Drag to see both.</h2></Reveal>
          <MaskReveal><BeforeAfter /></MaskReveal>
        </div>
      </section>

      {/* B — The 10th Edition */}
      <section className="section paper-dark on-dark torn-top torn-bottom overflow-hidden">
        <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.12]" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal><p className="eyebrow">The 10th Edition</p></Reveal>
            <MaskText text="A Decade of Dialogue." className="mt-3 text-[clamp(2.4rem,6vw,5rem)] text-ivory" />
            <Reveal delay={0.2}><p className="mt-6 max-w-lg text-lg text-parchment/90">CGC International MUN reaches its tenth edition in 2027. This milestone is the heart of the conference&rsquo;s identity this year, carried through every committee, poster and session.</p></Reveal>
            <Reveal delay={0.3}><div className="mt-8 w-[min(100%,380px)] rounded-xl bg-wine-deep/70 p-4 ring-1 ring-gold/25"><SmartImage asset={IMAGES.branding.logoLight} fit="contain" sizes="380px" /></div></Reveal>
          </div>
          <Reveal delay={0.2}><HoldSeal /></Reveal>
        </div>
      </section>

      {/* C — Highlights */}
      <section className="section">
        <div className="container-x">
          <Divider label="Conference highlights" />
          <dl className="mt-14 grid gap-12 text-center sm:grid-cols-3">
            {[
              { v: 10, s: 'th', l: 'Edition' },
              { v: 500, s: '', p: '~', l: 'Expected delegates' },
              { v: 2, s: '', l: 'Conference days' },
            ].map((s) => (
              <div key={s.l}>
                <dd className="font-serif text-[clamp(4rem,11vw,7.5rem)] font-semibold leading-none text-burgundy"><Odometer value={s.v} suffix={s.s} prefix={s.p} /></dd>
                <dt className="mt-3 text-xs font-semibold uppercase tracking-[.24em] text-terracotta">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Exploded view */}
      <section className="section paper overflow-hidden">
        <div className="container-x">
          <Reveal className="mb-10 max-w-2xl"><p className="eyebrow">Anatomy of the identity</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Pull the Tenth Edition apart.</h2></Reveal>
          <ExplodedView />
        </div>
      </section>

      {/* D — Featured committees */}
      <section className="section overflow-hidden">
        <div className="container-x">
                    <RubberCarousel
            header={<><Reveal><p className="eyebrow">Committees</p></Reveal><MaskText text="Seven Rooms. Seven Debates." className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]" /></>}
            action={<Button href="/committees" variant="ghost">All committees</Button>}
          >
            {COMMITTEES.map((c) => <div key={c.slug} className="w-[min(78vw,320px)] shrink-0"><CommitteeCard c={c} /></div>)}
          </RubberCarousel>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[.2em] text-brown/70">Drag to browse →</p>
        </div>
      </section>


      {/* E — Experience (spotlight) */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mb-8 max-w-2xl"><p className="eyebrow">The conference experience</p><h2 className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]">Look closer. Diplomacy is in the details.</h2></Reveal>
          <Reveal><SpotlightReveal /></Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Debate', 'Stand behind a position and defend it in the room.'],
              ['Negotiate', 'Trade ideas, find common ground, draft resolutions.'],
              ['Collaborate', 'Work with delegates from different backgrounds.'],
              ['Network', 'Meet people who share your interest in the world.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}><h3 className="text-2xl text-burgundy">{t}</h3><p className="mt-2 text-brown">{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F — Secretariat intro */}
      <section className="section paper overflow-hidden">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[.75fr_1.5fr]">
          <div>
            <Reveal><p className="eyebrow">The team</p></Reveal>
            <MaskText text="The people in the chair." className="mt-3 text-[clamp(2rem,4.6vw,3.6rem)]" />
            <Reveal delay={0.2}><p className="mt-5 max-w-md text-lg text-brown">Each committee is led by its own Executive Board. Meet the boards for UNGA, UNHRC, AIPPM, UNCSW, PRAYAAS and the International Press.</p></Reveal>
            <Reveal delay={0.3}><div className="mt-8"><Button href="/secretariat">Meet the team</Button></div></Reveal>
          </div>
          <MaskReveal from="left">
            <div className="grid grid-cols-3 gap-2 sm:gap-5 max-sm:-mx-3">
                            {[
                ebPoster('aippm-rahul-puri', 'Rahul Puri', 'Moderator'),
                ebPoster('prayaas-zareen-naushad', 'Zareen Naushad', 'Deputy Moderator'),
                ebPoster('unga-akshat-awasthi', 'Akshat Mohan Awasthi', 'Chairperson'),
              ].map((a, i) => (
                <div key={a.src} className={i === 1 ? 'mt-8' : ''}><SmartImage asset={a} className="rounded-xl shadow-[0_20px_40px_-24px_rgba(84,39,45,.7)]" sizes="(min-width:1024px) 20vw, 30vw" /></div>
              ))}
            </div>
          </MaskReveal>
        </div>
      </section>

            {/* G — Sponsors */}
      <section className="section overflow-hidden">
        <div className="container-x text-center">
          <Divider label="The Partnership Archive" />
        </div>
        {confirmedSponsors.length ? (
          <div className="mt-10"><SponsorMarquee sponsors={confirmedSponsors} /></div>
        ) : (
          <div className="container-x text-center"><Reveal><p className="mx-auto mt-10 max-w-xl font-serif text-2xl italic text-wine">Our partners will be announced here.</p></Reveal></div>
        )}
        <div className="container-x mt-8 text-center"><Button href="/sponsors" variant="ghost">Partner with us</Button></div>
      </section>

      {/* H — Registration CTA */}
      <section className="section paper-dark on-dark torn-top overflow-hidden text-center">
        <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.14]" />
        <div className="container-x relative">
          <Reveal><p className="eyebrow">Take your seat</p></Reveal>
          <MaskText text="The world is in session. Join it." className="mx-auto mt-3 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] text-ivory" />
          <Reveal delay={0.2}><p className="mt-5 text-lg text-parchment/90">{SITE.dates} · {SITE.venue}</p></Reveal>
          <Reveal delay={0.3}><div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"><Button href="/register" variant="gold">Register as delegate</Button><Button href={`mailto:${SITE.contact.email}`} variant="ghost" external><Mail size={16} aria-hidden /> Contact us</Button></div></Reveal>
        </div>
      </section>
    </>
  )
}
