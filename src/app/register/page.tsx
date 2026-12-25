import type { Metadata } from 'next'
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Wallet } from 'lucide-react'
import PageHero from '@/components/PageHero'
import SmartImage from '@/components/SmartImage'
import TiltCard from '@/components/TiltCard'
import Button from '@/components/Button'
import { MaskReveal, Reveal } from '@/components/Reveal'
import { COMMITTEES } from '@/data/committees'
import { IMAGES } from '@/data/images'
import { SITE } from '@/data/site'

export const metadata: Metadata = { title: 'Register as Delegate', description: `Register as a delegate for ${SITE.name}, ${SITE.dates}, ${SITE.venue}.` }

/** EDIT HERE. Swap a link if a form changes. */
const FORMS = {
  committees: 'https://docs.google.com/forms/d/e/1FAIpQLSfyeiNiw_tjSM6EIDrAeGcDWnwbjx1bjOESH_BCGiTR31bTUQ/viewform',
  press: 'https://docs.google.com/forms/d/e/1FAIpQLSe7y_s4G-NsbLvFM6H0Gh-F1XkCys9NwCDdm7kMGgwWvxrfYQ/viewform',
}

const STEPS = [
  ['01', 'Choose your room', 'A committee, or the International Press.'],
  ['02', 'Fill in the form', 'It opens in a new tab and takes a few minutes.'],
  ['03', 'Pay the registration fee', `Delegate Affairs will confirm your registration after the payment is received.`],
  ['04', 'Attend the conference', `The 10th Edition of CGC International MUN is on ${SITE.dates}.`],
]

export default function Register() {
  const r = SITE.registration
  const rooms = COMMITTEES.filter((c) => c.slug !== 'international-press' && c.slug !== 'secretary-general')
  return (
    <>
      <PageHero dark eyebrow="Registration" title="Take your seat." />

      <section className="section paper-dark on-dark torn-top torn-bottom overflow-hidden !pt-10">
        <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.10]" />
        <div className="container-x relative">
          <Reveal><p className="mx-auto max-w-xl text-center font-serif text-2xl italic text-parchment">Two doors in. Pick yours.</p><p className="mt-3 text-center text-sm font-bold uppercase tracking-[.2em] text-gold">{SITE.edition} · {SITE.dates} · {SITE.venueShort}</p></Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Committees */}
            <MaskReveal from="bottom">
              <TiltCard className="rounded-3xl" max={3}>
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-gold/35 bg-wine-deep/70 p-6 shadow-[0_50px_90px_-40px_rgba(0,0,0,.85)] sm:p-9">
                  <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-coral/25 blur-3xl" />
                  <p className="eyebrow relative">For delegates</p>
                  <h2 className="relative mt-2 text-4xl text-ivory sm:text-5xl">Committees</h2>
                  <div className="relative mx-auto mt-8 h-[270px] w-full max-w-sm sm:h-[290px]">
                    {(['unga', 'unhrc', 'aippm'] as const).map((k, i) => (
                      <div key={k} className="absolute top-0 w-[46%] origin-bottom shadow-[0_30px_50px_-20px_rgba(0,0,0,.8)] ring-1 ring-gold/40"
                        style={{ left: `${[2, 27, 52][i]}%`, transform: `rotate(${[-9, 0, 9][i]}deg) translateY(${i === 1 ? 0 : 14}px)`, zIndex: i === 1 ? 2 : 1 }}>
                        <SmartImage asset={IMAGES.committees[k]} className="rounded-md" sizes="(min-width:1024px) 160px, 40vw" />
                      </div>
                    ))}
                  </div>
                  <ul className="relative mt-4 flex flex-wrap justify-center gap-2">
                    {rooms.map((c) => <li key={c.slug} className="rounded-full border border-gold/40 px-3 py-1 text-xs font-bold uppercase tracking-[.16em] text-parchment">{c.abbr}</li>)}
                  </ul>
                  <div className="relative mt-auto pt-8">
                    <Button href={FORMS.committees} external variant="gold" className="w-full !max-w-full justify-center">Register for a committee <ArrowUpRight size={18} aria-hidden /></Button>
                  </div>
                </div>
              </TiltCard>
            </MaskReveal>

            {/* International Press */}
            <MaskReveal from="left">
              <TiltCard className="rounded-3xl" max={3}>
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-gold/35 bg-wine-deep/70 p-6 shadow-[0_50px_90px_-40px_rgba(0,0,0,.85)] sm:p-9">
                  <div aria-hidden className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
                  <p className="eyebrow relative">For the press corps</p>
                  <h2 className="relative mt-2 text-4xl text-ivory sm:text-5xl">International Press</h2>
                  <div className="relative mx-auto mt-8 h-[270px] w-full max-w-sm sm:h-[290px]">
                    <div className="absolute top-0 w-[52%] shadow-[0_30px_50px_-20px_rgba(0,0,0,.8)] ring-1 ring-gold/40" style={{ left: '24%', transform: 'rotate(-3deg)' }}>
                      <SmartImage asset={IMAGES.committees['international-press']} className="rounded-md" sizes="(min-width:1024px) 200px, 50vw" />
                    </div>
                  </div>
                  <p className="relative mt-4 text-center text-parchment/90">Photographers and reporters who cover the conference.</p>
                  <div className="relative mt-auto pt-8">
                    <Button href={FORMS.press} external variant="ghost" className="w-full !max-w-full justify-center">Register for International Press <ArrowUpRight size={18} aria-hidden /></Button>
                  </div>
                </div>
              </TiltCard>
            </MaskReveal>
          </div>

          {/* How it works */}
          <ol className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([n, t, d], i) => (
              <li key={n}>
                <Reveal delay={i * 0.1}>
                  <p className="font-serif text-5xl text-gold/80">{n}</p>
                  <p className="mt-1 text-lg font-semibold text-ivory">{t}</p>
                  <p className="mt-1 text-sm text-parchment/80">{d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Details */}
      <section className="section !pt-16">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto grid max-w-5xl divide-y divide-burgundy/15 rounded-2xl border border-burgundy/20 bg-ivory/70 text-center sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="px-5 py-6"><Wallet size={20} className="mx-auto text-terracotta" aria-hidden /><p className="eyebrow mt-2">Fee</p><p className="mt-1 font-serif text-base leading-snug text-wine">{r.fee ? r.fee.split(' · ').map((f) => <span key={f} className="block">{f}</span>) : 'To be announced'}</p></div>
              <div className="px-5 py-6"><Clock size={20} className="mx-auto text-terracotta" aria-hidden /><p className="eyebrow mt-2">Deadline</p><p className="mt-1 font-serif text-xl text-wine">{r.deadline ?? 'To be announced'}</p></div>
              <div className="px-5 py-6"><MapPin size={20} className="mx-auto text-terracotta" aria-hidden /><p className="eyebrow mt-2">Venue</p><p className="mt-1 font-serif text-xl text-wine">{SITE.venueShort}</p></div>
              <div className="px-5 py-6"><Phone size={20} className="mx-auto text-terracotta" aria-hidden /><p className="eyebrow mt-2">Questions</p><p className="mt-1 text-sm text-wine">{SITE.contact.phones.join(' · ')}</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 text-center text-brown [overflow-wrap:anywhere]"><Mail size={16} className="shrink-0 text-terracotta" aria-hidden />{SITE.contact.email}</p>
            {r.note && <p className="mx-auto mt-3 max-w-xl text-center text-sm text-brown">{r.note}</p>}
          </Reveal>
        </div>
      </section>
    </>
  )
}