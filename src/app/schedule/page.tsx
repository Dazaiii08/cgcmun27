import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import ScheduleView from '@/components/ScheduleView'
import { SITE } from '@/data/site'
export const metadata: Metadata = { title: 'Schedule', description: `Two-day conference schedule for ${SITE.name}: ${SITE.dates}.` }
export default function Schedule() {
  return (
    <>
      <PageHero eyebrow="Schedule" title="Two days in session." lead={`${SITE.dates} at ${SITE.venue}.`} />
      <section className="section !pt-12"><div className="container-x"><ScheduleView /></div></section>
    </>
  )
}
