import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Button from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { SPONSOR_CATEGORIES } from '@/data/sponsors'
import { SITE } from '@/data/site'
import PdfActions from '@/components/PdfActions'
export const metadata: Metadata = { title: 'Sponsors & Partners', description: `Partner with ${SITE.name}, the 10th Edition of CGC International MUN.` }

export default function Sponsors() {
  const shown = SPONSOR_CATEGORIES.filter((c) => c.sponsors.length)
  const subject = encodeURIComponent('Sponsorship enquiry — CGC International MUN 2027')
  return (
    <>
      <PageHero eyebrow="Partners" title="Stand with the session." lead="A legacy built together. Celebrating the distinguished partners who have been part of our journey through the years." />
      <section className="section !pt-12">
        <div className="container-x">
          {shown.length ? shown.map((cat) => (
            <div key={cat.id} className="mb-16">
              <h2 className="text-3xl">{cat.title}</h2>
              <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {cat.sponsors.map((s, i) => (
                  <li key={s.name}><Reveal delay={i * 0.06}>
                    {(() => { const inner = <div className="relative aspect-[3/2] rounded-xl border border-burgundy/20 bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-26px_rgba(84,39,45,.6)]"><img src={s.logo} alt={s.name} loading="lazy" className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] object-contain" /></div>
                      return s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>{inner}</a> : inner })()}
                  </Reveal></li>
                ))}
              </ul>
            </div>
          )) : (
            <Reveal><div className="rounded-2xl border border-dashed border-burgundy/40 p-10 text-center"><p className="eyebrow">To be announced</p><p className="mx-auto mt-3 max-w-lg font-serif text-2xl text-wine">No partners have been confirmed yet. Confirmed partners will appear here.</p></div></Reveal>
          )}
          <Reveal>
            <div className="paper-dark on-dark mt-6 rounded-3xl p-8 text-center sm:p-14">
              <p className="eyebrow">Sponsorship enquiries</p>
              <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] text-ivory">Interested in partnering with the 10th Edition?</h2>
              <p className="mx-auto mt-4 max-w-xl text-parchment/90">Write to the organising team and we will get back to you.</p>
<PdfActions file="/downloads/sp.pdf" name="Sponsorship Proposal" variant="gold" className="mt-8 justify-center" />
<p className="mt-10 text-xs font-bold uppercase tracking-[.22em] text-gold">Or reach us directly</p>
<div className="mt-4 flex justify-center"><Button href={`mailto:${SITE.contact.partnerEmail}?subject=${subject}`} variant="ghost" external className="!max-w-full !normal-case !tracking-normal break-all"><Mail size={16} className="shrink-0" aria-hidden /> {SITE.contact.partnerEmail}</Button></div>
<p className="mt-6 text-sm text-parchment/85">Business Development managers</p>
<div className="mt-3 flex flex-wrap justify-center gap-3">
  {[['+91 98772 50149', '+919877250149'], ['+91 70099 11708', '+917009911708']].map(([label, tel]) => (
    <Button key={tel} href={`tel:${tel}`} variant="ghost" external className="!normal-case !tracking-normal"><Phone size={16} className="shrink-0" aria-hidden /> {label}</Button>
  ))}
</div>            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
