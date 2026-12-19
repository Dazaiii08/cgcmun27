'use client'
import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export function AccordionItem({ q, a, pending }: { q: string; a: string; pending?: boolean }) {
  const [open, setOpen] = useState(false); const id = useId()
  return (
    <div className="border-b border-burgundy/20">
      <h3 className="!font-sans !text-base !font-semibold !tracking-normal">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="flex min-h-[60px] w-full items-center justify-between gap-4 py-3 text-left active:opacity-80">
          <span className="text-wine">{q}{pending && <span className="ml-3 rounded-full bg-gold/30 px-2 py-0.5 align-middle text-[.6rem] font-bold uppercase tracking-[.14em] text-gold-deep">TBA</span>}</span>
          <Plus size={20} className={`shrink-0 text-terracotta transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${open ? 'rotate-45' : ''}`} aria-hidden />
        </button>
      </h3>
      <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.65,0,.35,1)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden"><p className="pb-5 pr-8 text-brown">{a}</p></div>
      </div>
    </div>
  )
}
