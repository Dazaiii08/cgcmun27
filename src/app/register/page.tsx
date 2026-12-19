import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import RegisterForm from '@/components/RegisterForm'
import { SITE } from '@/data/site'
export const metadata: Metadata = { title: 'Register as Delegate', description: `Register as a delegate for ${SITE.name}, ${SITE.dates}, ${SITE.venue}.` }

export default function Register() {
  const r = SITE.registration
  return (
    <>
      <PageHero eyebrow="Registration" title="Take your seat." lead={`${SITE.edition} · ${SITE.dates} · ${SITE.venueShort}`} />
      <section className="section !pt-12">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_320px]">
          <RegisterForm />
          <aside className="h-fit rounded-2xl border border-burgundy/20 p-6 lg:sticky lg:top-28">
            <h2 className="text-2xl">Registration details</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div><dt className="eyebrow">Fee</dt><dd className="mt-1">{r.fee ?? 'To be announced'}</dd></div>
              <div><dt className="eyebrow">Deadline</dt><dd className="mt-1">{r.deadline ?? 'To be announced'}</dd></div>
              <div><dt className="eyebrow">Questions</dt><dd className="mt-1 break-words">{SITE.contact.email}<br />{SITE.contact.phones.join(' · ')}</dd></div>
            </dl>
            {r.note && <p className="mt-4 text-sm text-brown">{r.note}</p>}
          </aside>
        </div>
      </section>
    </>
  )
}
