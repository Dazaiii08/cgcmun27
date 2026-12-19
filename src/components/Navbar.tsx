'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import SmartImage from './SmartImage'
import Button from './Button'
import { IMAGES } from '@/data/images'
import { NAV, SITE } from '@/data/site'

const isActive = (path: string, href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'))

/**
 * Liquid-glass navigation.
 * - A floating, pill-shaped bar: real backdrop blur + saturation, so the page glows through it.
 * - Glass details: bright top edge, soft inner shadow, a diagonal sheen, and a light that follows the cursor (mouse only).
 * - Starts very clear; gains a little tint after scrolling so text stays readable over any section.
 * - The mobile drawer is a separate glass sheet (kept outside the blurred bar on purpose: a blurred parent would trap it).
 */
export default function Navbar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => { document.body.classList.toggle('lock', open); return () => document.body.classList.remove('lock') }, [open])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])

  // Cursor light: only for a real mouse, never touch.
  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        onPointerMove={track}
        className={`group relative z-50 mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-full border pl-4 pr-2 backdrop-blur-xl backdrop-saturate-[1.7] transition-[background-color,border-color,box-shadow] duration-300 sm:pl-6 ${
          scrolled || open
            ? 'border-white/60 bg-ivory/55 shadow-[inset_0_1.5px_0_rgba(255,255,255,.85),inset_0_-1px_0_rgba(116,44,48,.14),inset_0_0_22px_rgba(255,255,255,.22),0_18px_44px_-18px_rgba(84,39,45,.5)]'
            : 'border-white/45 bg-white/20 shadow-[inset_0_1.5px_0_rgba(255,255,255,.8),inset_0_-1px_0_rgba(116,44,48,.10),inset_0_0_22px_rgba(255,255,255,.18),0_12px_36px_-18px_rgba(84,39,45,.35)]'
        }`}
      >
        {/* Glass layers (decorative) */}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-80"
          style={{ background: 'linear-gradient(115deg, rgba(255,255,255,.55) 0%, rgba(255,255,255,.10) 24%, rgba(255,255,255,0) 52%, rgba(255,255,255,.22) 100%)' }} />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: 'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.6), rgba(255,236,200,.18) 45%, transparent 70%)' }} />

        <Link href="/" aria-label={`${SITE.name} — home`} className="relative z-10 block w-[112px] shrink-0 sm:w-[132px]">
          <SmartImage asset={IMAGES.branding.logoDark} sizes="140px" priority fit="contain" />
        </Link>

        <nav aria-label="Primary" className="relative z-10 hidden lg:block">
          <ul className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
            {NAV.map((n) => {
              const active = isActive(path, n.href)
              const showPill = hover ? hover === n.href : active
              return (
                <li key={n.href} className="relative" onMouseEnter={() => setHover(n.href)}>
                  <Link href={n.href} aria-current={active ? 'page' : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[.78rem] font-semibold uppercase tracking-[.14em] transition-colors duration-150 ${showPill ? 'text-ivory' : 'text-wine'}`}>
                    {n.label}
                  </Link>
                  {showPill && (
                    <motion.span layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-burgundy/95 shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_8px_18px_-8px_rgba(84,39,45,.7)]"
                      transition={{ type: 'spring', stiffness: 520, damping: 40 }} />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-2">
          <div className="hidden sm:block"><Button href="/register" className="!min-h-[42px] !px-5">Register</Button></div>
          <button type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/55 bg-white/30 text-wine shadow-[inset_0_1px_0_rgba(255,255,255,.8)] transition-transform active:scale-90 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" key="drawer"
            className="fixed inset-x-3 bottom-3 z-40 overflow-y-auto rounded-[28px] border border-white/60 bg-ivory/80 shadow-[inset_0_1.5px_0_rgba(255,255,255,.9),0_30px_60px_-24px_rgba(46,18,22,.6)] backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
            style={{ top: 'calc(var(--nav-h) + 4px)' }}
            initial={{ opacity: 0, y: -14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}>
            <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 py-4">
              <ul className="flex-1">
                {NAV.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.3 }}>
                    <Link href={n.href} aria-current={isActive(path, n.href) ? 'page' : undefined}
                      className={`flex min-h-[56px] items-center justify-between border-b border-burgundy/15 font-serif text-2xl ${isActive(path, n.href) ? 'text-terracotta' : 'text-wine'}`}>
                      {n.label}<span className="text-gold-deep text-base" aria-hidden>→</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 space-y-3 pb-3">
                <Button href="/register" className="w-full" magnetic={false}>Register as delegate</Button>
                <p className="text-center text-sm text-brown">{SITE.datesUpper} · {SITE.venueShort}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}