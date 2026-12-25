import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import Image from 'next/image'
import SmartImage from '@/components/SmartImage'
import Button from '@/components/Button'
import { MaskReveal, Reveal } from '@/components/Reveal'
import { IMAGES } from '@/data/images'
import { SITE } from '@/data/site'
export const metadata: Metadata = { title: 'About the Conference', description: `About ${SITE.name}: vision, mission and what delegates can expect at the ${SITE.edition}.` }

const blocks = [
  { t: 'Vision', d: 'A conference where young people practise global diplomacy: where dialogue replaces assumption and diverse perspectives are heard in full.' },
  { t: 'Mission', d: 'To give delegates from India and abroad a serious, well-run forum to debate, negotiate and collaborate on international questions.' },
]
const expect = [
  ['Committees with real agendas', 'Seven committees, each with its own agenda, plus a special Secretary General Committee..'],
  ['Structured debate', 'Formal Model UN proceedings, guided by each committee’s chair.'],
  ['Two days, one community', `${SITE.dates} at ${SITE.venueShort}, with approximately ${SITE.expectedDelegates} delegates.`],
]
export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="A conference built on dialogue." lead={`CGC International MUN is a university-hosted Model United Nations conference. The ${SITE.edition} takes place on ${SITE.dates} at ${SITE.venue}.`} />
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <MaskReveal from="left"><div className="mx-auto max-w-md"><a href={IMAGES.promo.eventPoster.src} target="_blank" rel="noopener noreferrer" aria-label="Open the event poster full size" className="block"><SmartImage asset={IMAGES.promo.eventPoster} className="rounded-xl shadow-[0_30px_60px_-30px_rgba(84,39,45,.7)]" sizes="(min-width:768px) 448px, 90vw" /></a></div></MaskReveal>
          <div>
            <Reveal><p className="eyebrow">The 10th Edition</p><h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Ten editions. A Decade of Dialogue.</h2></Reveal>
            <Reveal delay={0.1}><p className="mt-5 text-lg text-brown">The tenth edition is a milestone for CGC International MUN. It is marked across the conference by dedicated 10th Edition branding and a theme of global diplomacy, dialogue, international collaboration and diverse perspectives.</p></Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {blocks.map((b, i) => <Reveal key={b.t} delay={0.15 + i * 0.1}><h3 className="text-2xl text-burgundy">{b.t}</h3><p className="mt-2 text-brown">{b.d}</p></Reveal>)}
            </div>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="container-x">
          <Reveal><p className="eyebrow">What delegates can expect</p></Reveal>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {expect.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><div className="border-t-2 border-burgundy pt-5"><span className="font-serif text-3xl text-gold-deep">0{i + 1}</span><h3 className="mt-2 text-2xl">{t}</h3><p className="mt-2 text-brown">{d}</p></div></Reveal>)}
          </div>
          {IMAGES.gallery.length > 0 && (
            <div className="mt-16">
              <Reveal><p className="eyebrow text-center">Previous editions</p></Reveal>
              <Reveal>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                  {IMAGES.gallery.map((g, i) => {
                    const wide = i === 0 || i === 11
                    return (
                      <a key={g.src} href={g.src} target="_blank" rel="noopener noreferrer" aria-label="Open photograph"
                        className={`group relative block overflow-hidden rounded-xl border border-burgundy/15 bg-parchment ${wide ? 'col-span-2 aspect-[2/1] md:aspect-auto' : 'aspect-[3/2]'}`}>
                        <Image src={g.src} alt={g.alt} fill sizes={wide ? '(min-width:768px) 50vw, 100vw' : '(min-width:768px) 25vw, 50vw'}
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </a>
                    )
                  })}
                </div>
              </Reveal>
            </div>
          )}
          <div className="mt-12 text-center"><Button href="/register">Register as delegate</Button></div>
        </div>
      </section>
    </>
  )
}
