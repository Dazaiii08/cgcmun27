import { Trophy, Crown } from 'lucide-react'
import Odometer from './Odometer'
import Button from './Button'
import { MaskText, Reveal } from './Reveal'
import { IMAGES } from '@/data/images'

const SPARKS = [
  [14, 78, 2.2, 9], [31, 84, 1.3, 10], [53, 88, 0.7, 9.5],
  [70, 80, 5, 7], [86, 90, 3.7, 8], [93, 60, 0.4, 9],
]
const CHIPS = [
  ['₹8,000', 'High Commendation I'],
  ['₹5,000', 'High Commendation II'],
  ['₹8,000', 'Best Reporter'],
  ['₹8,000', 'Best Photographer'],
]
const TICKER = ['Best Delegate ₹12,000', 'High Commendation I ₹8,000', 'High Commendation II ₹5,000', 'Best Reporter ₹8,000', 'Best Photographer ₹8,000', '60+ awards in total']

/** Home page cash-awards spotlight: the Best Delegate prize, sized to fit one screen. Pure CSS motion, off for reduced-motion. */
export default function CashSpotlight() {
  return (
    <section className="section paper-dark on-dark torn-top torn-bottom relative flex min-h-[100svh] flex-col justify-center overflow-hidden !py-14 sm:!py-16">
      <style>{`
        @keyframes cs-glow { 0%,100% { opacity:.55; transform:translate(-50%,-50%) scale(1) } 50% { opacity:1; transform:translate(-50%,-50%) scale(1.14) } }
        @keyframes cs-rise { 0% { transform:translateY(0) scale(.6); opacity:0 } 15% { opacity:.95 } 100% { transform:translateY(-220px) scale(1.1); opacity:0 } }
        @keyframes cs-beam { 0%,100% { opacity:.18 } 50% { opacity:.42 } }
        @keyframes cs-ring { 0% { transform:translate(-50%,-50%) scale(.7); opacity:.7 } 100% { transform:translate(-50%,-50%) scale(1.6); opacity:0 } }
        @keyframes cs-marquee { to { transform:translateX(-50%) } }
        @keyframes cs-ping { 0% { transform:scale(1); opacity:.8 } 100% { transform:scale(2.4); opacity:0 } }
        .cs-glow { animation: cs-glow 4.5s ease-in-out infinite }
        .cs-spark { animation: cs-rise var(--d) ease-in infinite; animation-delay: var(--delay) }
        .cs-beam { animation: cs-beam 5s ease-in-out infinite }
        .cs-ring { animation: cs-ring 3.6s ease-out infinite }
        .cs-marquee { animation: cs-marquee 38s linear infinite }
        .cs-ping { animation: cs-ping 1.8s ease-out infinite }
        @media (prefers-reduced-motion: reduce) { .cs-glow, .cs-spark, .cs-beam, .cs-ring, .cs-marquee, .cs-ping { animation: none } .cs-spark, .cs-ring { display:none } }
      `}</style>
      <img src={IMAGES.textures.worldMap} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.08]" />

      {/* Stage spotlights from above */}
      
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow inline-flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-gold/70" />Cash awards<span aria-hidden className="h-px w-8 bg-gold/70" /></p>
        </Reveal>
        <MaskText text="North India’s biggest cash rewards." className="mx-auto mt-2 max-w-5xl text-[clamp(2.1rem,min(6.4vw,7.6svh),4.8rem)] font-semibold leading-[1.02] text-ivory" />

        {/* The number */}
        <div className="relative mx-auto mt-[clamp(.5rem,2svh,1.5rem)] flex max-w-3xl flex-col items-center py-[clamp(.5rem,1.8svh,1.25rem)]">
          <span aria-hidden className="cs-glow pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[600px] max-w-[130%] rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(198,166,107,.28), rgba(215,124,96,.1) 55%, transparent 75%)'}} />
          <Trophy aria-hidden strokeWidth={1.2} className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 text-gold/[.08] sm:h-[300px] sm:w-[300px]" />
          {SPARKS.map(([x, y, delay, d], i) => (
            <span key={i} aria-hidden className="cs-spark pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-gold" style={{ left: `${x}%`, top: `${y}%`, ['--delay' as string]: `${delay}s`, ['--d' as string]: `${d}s`, boxShadow: '0 0 12px 3px rgba(198,166,107,.85)' }} />
          ))}

          <Reveal className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-gradient-to-b from-gold/25 to-wine-deep/80 px-5 py-1.5 text-xs font-bold uppercase tracking-[.3em] text-gold"><Crown size={14} aria-hidden />Best Delegate</p>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="relative mt-2">
              <Odometer value={12} prefix="₹" suffix=",000" className="font-serif text-[clamp(3.6rem,min(14vw,16svh),8.5rem)] font-semibold leading-[1.05] text-gold [text-shadow:0_0_24px_rgba(198,166,107,.3),0_5px_0_rgba(84,39,45,.65)]" />
            </div>
          </Reveal>
          <Reveal delay={0.2} className="relative"><p className="mt-1 font-serif text-lg italic text-parchment sm:text-xl">for the Best Delegate</p><p className="mt-1 text-xs font-bold uppercase tracking-[.26em] text-parchment/75">UNGA · UNHRC · UNCSW · AIPPM</p></Reveal>
        </div>

        {/* The rest of the podium */}
        <dl className="mx-auto mt-3 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CHIPS.map(([v, l], i) => (
            <Reveal key={l} delay={0.1 + i * 0.07}>
              <div className="group relative overflow-hidden rounded-2xl border border-gold/45 bg-gradient-to-b from-gold/[.16] to-wine-deep/70 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_14px_30px_-16px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_20px_40px_-14px_rgba(198,166,107,.55)] sm:px-4 sm:py-3">
                <span aria-hidden className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition duration-700 group-hover:translate-x-[300%] group-hover:opacity-100" />
                <dd className="relative font-serif text-xl font-semibold text-gold sm:text-2xl">{v}</dd>
                <dt className="relative mt-0.5 text-[.6rem] font-bold uppercase tracking-[.14em] text-ivory sm:text-[.68rem]">{l}</dt>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={0.35}>
          <div className="mt-[clamp(.75rem,2.2svh,1.5rem)] flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[.24em] text-parchment/85">
              <span className="relative grid h-2.5 w-2.5 place-items-center"><span aria-hidden className="cs-ping absolute inset-0 rounded-full bg-gold" /><span className="h-2 w-2 rounded-full bg-gold" /></span>
              60+ awards in total
            </p>
            <Button href="/cash-awards" variant="gold">See all awards</Button>
          </div>
        </Reveal>
      </div>

      {/* Scrolling prize ticker */}
      <div aria-hidden className="relative mt-[clamp(.75rem,2.4svh,1.5rem)] overflow-hidden border-y border-gold/30 bg-wine-deep/50 py-2 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="cs-marquee flex w-max gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-[.7rem] font-bold uppercase tracking-[.26em] text-gold/90">{t}<span className="text-gold-deep">◆</span></span>
          ))}
        </div>
      </div>
    </section>
  )
}