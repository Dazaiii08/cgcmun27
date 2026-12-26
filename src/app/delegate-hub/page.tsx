import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import { AccordionItem } from '@/components/Accordion'
import { Reveal } from '@/components/Reveal'
import { HUB } from '@/data/hub'
import ItineraryTable from '@/components/ItineraryTable'
import PdfActions from '@/components/PdfActions'
export const metadata: Metadata = { title: 'Delegate Hub', description: 'Delegate guidelines, registration instructions, committee resources, travel and support for CGC International MUN 2027.' }

export default function DelegateHub() {
  return (
    <>
<PageHero eyebrow="Delegate Hub" title="Everything a delegate needs." lead="Your guide to navigating CGC International MUN 2027 starts here. For any queries, clarifications, or additional information, our organising team is available through the email address and contact numbers listed below.">
  <PdfActions file="/downloads/ii.pdf" name="Institutional Invite" />
</PageHero>
      <section className="section !pt-12">
        <div className="container-x grid gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="Hub sections" className="hidden lg:block"><ul className="sticky top-28 space-y-1">{HUB.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block rounded-lg px-3 py-2 text-sm font-semibold uppercase tracking-[.1em] text-wine hover:bg-burgundy/10">{s.title}</a></li>)}</ul></nav>
          <div className="space-y-14">
            {HUB.map((s) => (
<Reveal key={s.id}><section id={s.id} className="scroll-mt-28"><h2 className="text-3xl">{s.title}</h2>{s.id === 'itinerary' && <ItineraryTable />}{s.items.length > 0 && <div className="mt-3 border-t border-burgundy/20">{s.items.map((it) => <AccordionItem key={it.q} {...it} />)}</div>}</section></Reveal>))}
          </div>
        </div>
      </section>
    </>
  )
}
