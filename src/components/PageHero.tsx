import { MaskText, Reveal } from './Reveal'

/** Consistent header for inner pages. */
export default function PageHero({ eyebrow, title, lead, dark = false, children }: { eyebrow: string; title: string; lead?: string; dark?: boolean; children?: React.ReactNode }) {  return (
    <section className={`relative overflow-hidden ${dark ? 'paper-dark on-dark' : 'paper'} pb-16 pt-16 sm:pb-20 sm:pt-24`}>
      <img src="/images/textures/world-map.svg" alt="" aria-hidden className={`pointer-events-none absolute -right-24 top-1/2 w-[900px] max-w-none -translate-y-1/2 ${dark ? 'opacity-25' : 'opacity-[.16]'}`} />
      <div className="container-x relative">
        <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
        <MaskText as="h1" text={title} className="mt-3 max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)]" delay={0.05} />
        {lead && <Reveal delay={0.25}><p className="mt-6 max-w-2xl text-lg text-brown">{lead}</p></Reveal>}
        {children && <Reveal delay={0.35}><div className="mt-8">{children}</div></Reveal>}
      </div>
    </section>
  )
}
