import { Reveal } from './Reveal'
import { ITINERARY } from '@/data/itinerary'

/** Two-day itinerary, built from data/itinerary.ts. */
export default function ItineraryTable() {
  return (
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {ITINERARY.map((d, i) => (
        <Reveal key={d.id} delay={i * 0.08}>
          <div className="h-full overflow-hidden rounded-2xl border border-burgundy/20 bg-ivory/70">
            <div className="paper-dark on-dark px-6 py-5">
              <p className="eyebrow">{d.label} · {d.date}</p>
              <p className="mt-1 font-serif text-xl text-ivory">Dress code: {d.dress}</p>
            </div>
            <ul className="divide-y divide-burgundy/15">
              {d.rows.map((r) => (
                <li key={r.e} className="flex items-baseline justify-between gap-4 px-6 py-3.5">
                  <span className="font-semibold text-wine">{r.e}</span>
                  <span className="shrink-0 text-right text-sm font-bold tracking-wide text-terracotta">{r.t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
