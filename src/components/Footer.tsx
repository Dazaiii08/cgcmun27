import Link from 'next/link'
import { Mail, Phone, MapPin, CalendarDays } from 'lucide-react'

function Instagram({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
  )
}
function Facebook({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
  )
}
import SmartImage from './SmartImage'
import { IMAGES } from '@/data/images'
import { NAV, SITE } from '@/data/site'

export default function Footer() {
  return (
    <footer className="paper-dark on-dark relative pb-28 pt-16 lg:pb-12">
      <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <div className="w-[260px] max-w-full rounded-lg bg-wine-deep/60 p-3 ring-1 ring-gold/20">
            <SmartImage asset={IMAGES.branding.logoLight} sizes="260px" fit="contain" />
          </div>
          <p className="mt-6 max-w-sm font-serif text-2xl italic text-parchment">A Decade of Dialogue. A future shaped together.</p>
          <p className="mt-4 flex items-start gap-2 text-sm text-parchment/80"><CalendarDays size={16} className="mt-1 shrink-0 text-gold" aria-hidden />{SITE.dates}</p>
          <p className="mt-1 flex items-start gap-2 text-sm text-parchment/80"><MapPin size={16} className="mt-1 shrink-0 text-gold" aria-hidden />{SITE.venue}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow !font-sans mb-4">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
            {[...NAV.filter((n) => n.href !== '/'), { href: '/secretariat', label: 'Secretariat' }, { href: '/register', label: 'Register' }].map((n) => (
              <li key={n.href}><Link className="inline-block min-h-[40px] py-2 text-parchment/90 underline-offset-4 hover:text-gold hover:underline" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !font-sans mb-4">Contact</h2>
          <ul className="space-y-1 text-parchment/90">
            <li><a className="flex min-h-[40px] items-center gap-3 py-1 hover:text-gold" href={`mailto:${SITE.contact.email}`}><Mail size={18} className="text-gold" aria-hidden /><span className="break-all">{SITE.contact.email}</span></a></li>
            {SITE.contact.phones.map((p) => (
              <li key={p}><a className="flex min-h-[40px] items-center gap-3 py-1 hover:text-gold" href={`tel:+91${p.replace(/\s/g, '')}`}><Phone size={18} className="text-gold" aria-hidden />{p}</a></li>
            ))}
            <li><a className="flex min-h-[40px] items-center gap-3 py-1 hover:text-gold" href={SITE.contact.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={18} className="text-gold" aria-hidden />@{SITE.contact.instagram}</a></li>
            <li><a className="flex min-h-[40px] items-center gap-3 py-1 hover:text-gold" href={SITE.contact.facebookUrl} target="_blank" rel="noopener noreferrer"><Facebook size={18} className="text-gold" aria-hidden />@cgcmun</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 border-t border-gold/20 pt-6 text-xs tracking-wide text-parchment/60">
        © 2027 {SITE.name} · {SITE.edition} · {SITE.tagline}
      </div>
    </footer>
  )
}
