'use client'
import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import CommitteeCard from './CommitteeCard'
import Toggle from './Toggle'
import { COMMITTEES } from '@/data/committees'

const FILTERS = ['All', 'International', 'National', 'Media', 'Special'] as const

export default function CommitteeDirectory() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [q, setQ] = useState(''); const [expanded, setExpanded] = useState(false); const [agendas, setAgendas] = useState(true)
  const input = useRef<HTMLInputElement>(null)
  const list = useMemo(() => COMMITTEES.filter((c) => (filter === 'All' || c.tag === filter) &&
    `${c.abbr} ${c.name} ${c.agenda}`.toLowerCase().includes(q.trim().toLowerCase())), [filter, q])

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter committees" className="flex flex-wrap gap-1 rounded-full border border-burgundy/20 p-1">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={`relative min-h-[44px] rounded-full px-5 text-xs font-bold uppercase tracking-[.16em] transition-colors duration-150 ${filter === f ? 'text-ivory' : 'text-wine hover:text-burgundy'}`}>
              {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Toggle checked={agendas} onChange={setAgendas} label="Show agendas" />
          <motion.div animate={{ width: expanded || q ? 'min(100%, 320px)' : 48 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="flex h-12 items-center overflow-hidden rounded-full border border-burgundy/30 bg-ivory">
            <button type="button" aria-label="Search committees" className="grid h-12 w-12 shrink-0 place-items-center text-burgundy" onClick={() => { setExpanded(true); input.current?.focus() }}><Search size={20} /></button>
            <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setExpanded(true)} onBlur={() => setExpanded(false)} placeholder="Search committees" aria-label="Search committees" className="h-full min-w-0 flex-1 bg-transparent pr-2 text-base outline-none placeholder:text-brown/60" />
            {q && <button type="button" aria-label="Clear search" className="grid h-12 w-12 shrink-0 place-items-center" onClick={() => { setQ(''); input.current?.focus() }}><X size={18} /></button>}
          </motion.div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">{list.length} committees shown</p>
      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.li key={c.slug} className={c.howToJoin ? 'sm:col-span-2 lg:col-span-3' : ''} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
              <CommitteeCard c={c} showAgenda={agendas} wide={!!c.howToJoin} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {!list.length && <p className="py-16 text-center text-brown">No committees match your search. <button className="font-semibold text-burgundy underline" onClick={() => { setQ(''); setFilter('All') }}>Reset</button></p>}
    </div>
  )
}
