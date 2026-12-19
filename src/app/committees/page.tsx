import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import CommitteeDirectory from '@/components/CommitteeDirectory'
export const metadata: Metadata = { title: 'Committees', description: 'UNGA, UNHRC, AIPPM, UNCSW, PRAYAAS and the International Press at CGC International MUN 2027: agendas and Executive Boards.' }
export default function Committees() {
  return (
    <>
      <PageHero eyebrow="Committees" title="Choose your chamber." lead="Six committees, each with its own agenda and Executive Board. Select one to see its agenda and the people chairing it." />
      <section className="section !pt-12"><div className="container-x"><CommitteeDirectory /></div></section>
    </>
  )
}
