import type { Sponsor } from '@/data/sponsors'

/**
 * Endless, seamless row of partner logos. Pauses on hover. Edges fade out.
 * Works with any number of logos (short lists are repeated to fill the width).
 * With "reduce motion" turned on, it stops and becomes a normal wrapped grid.
 */
export default function SponsorMarquee({ sponsors, secondsPerLogo = 4 }: { sponsors: Sponsor[]; secondsPerLogo?: number }) {
  if (!sponsors.length) return null
  const reps = Math.max(1, Math.ceil(8 / sponsors.length))
  const base = Array.from({ length: reps }, () => sponsors).flat()
  const duration = `${base.length * secondsPerLogo}s`

  const Tile = ({ s }: { s: Sponsor }) => {
    const inner = (
      <span className="relative block h-24 w-44 shrink-0 rounded-xl border border-burgundy/15 bg-white px-5 py-3 shadow-[0_14px_30px_-24px_rgba(84,39,45,.6)] sm:h-28 sm:w-52">
        <img src={s.logo} alt={s.name} className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] object-contain" />
      </span>
    )
    return s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>{inner}</a> : inner
  }

  return (
    <div className="sponsor-marquee relative mx-auto max-w-[100vw] overflow-hidden py-4" role="region" aria-label="Our partners">
      <style>{`
        .sponsor-marquee { -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
        .sponsor-track { display: flex; width: max-content; animation: sponsor-scroll ${duration} linear infinite; }
        .sponsor-marquee:hover .sponsor-track, .sponsor-marquee:focus-within .sponsor-track { animation-play-state: paused; }
        @keyframes sponsor-scroll { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .sponsor-track { animation: none; width: auto; flex-wrap: wrap; justify-content: center; }
          .sponsor-track [data-dup] { display: none; }
          .sponsor-marquee { -webkit-mask-image: none; mask-image: none; }
        }
      `}</style>
      <div className="sponsor-track">
        <ul className="flex shrink-0 items-center gap-5 pr-5">{base.map((s, i) => <li key={i}><Tile s={s} /></li>)}</ul>
        <ul data-dup aria-hidden className="flex shrink-0 items-center gap-5 pr-5">{base.map((s, i) => <li key={i}><span className="contents" {...{ inert: true }}><Tile s={s} /></span></li>)}</ul>
      </div>
    </div>
  )
}
