'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Clock, MapPin } from 'lucide-react'
import { SCHEDULE } from '@/data/schedule'

export default function ScheduleView() {
  const [day, setDay] = useState(SCHEDULE[0].id)
  const d = SCHEDULE.find((x) => x.id === day)!
  return (
    <div>
      <div role="tablist" aria-label="Conference day" className="inline-flex rounded-full border border-burgundy/25 p-1">
        {SCHEDULE.map((s) => (
          <button key={s.id} role="tab" aria-selected={day === s.id} aria-controls={`panel-${s.id}`} onClick={() => setDay(s.id)} className={`relative min-h-[52px] rounded-full px-6 text-left transition-colors duration-150 sm:px-8 ${day === s.id ? 'text-ivory' : 'text-wine'}`}>
            {day === s.id && <motion.span layoutId="day-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
            <span className="relative block text-[.65rem] font-bold uppercase tracking-[.22em] opacity-80">{s.label}</span>
            <span className="relative block font-serif text-lg">{s.date.replace(' 2027', '')}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={d.id} id={`panel-${d.id}`} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="mt-10">
          <h2 className="text-3xl">{d.label} — {d.date}</h2>
          {d.events.length ? (
            <ol className="relative mt-8 space-y-8 border-l-2 border-burgundy/30 pl-8">
              {d.events.map((e) => (
                <li key={e.name + e.start} className="relative">
                  <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-2 border-burgundy bg-ivory" aria-hidden />
                  <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.16em] text-terracotta"><Clock size={15} aria-hidden />{e.start}{e.end ? ` – ${e.end}` : ''}</p>
                  <h3 className="mt-1 text-2xl">{e.name}</h3>
                  {e.venue && <p className="mt-1 flex items-center gap-2 text-sm text-brown"><MapPin size={15} aria-hidden />{e.venue}</p>}
                  {e.description && <p className="mt-2 max-w-xl text-brown">{e.description}</p>}
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-burgundy/40 p-10 text-center">
              <p className="eyebrow">Detailed schedule coming soon</p>
              <p className="mx-auto mt-3 max-w-md font-serif text-2xl text-wine">The timetable for {d.date} will be published here once it is confirmed.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
