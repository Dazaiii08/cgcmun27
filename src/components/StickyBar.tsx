'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { SITE } from '@/data/site'

/** Compact sticky registration bar — mobile & tablet only, hidden on the register page itself. */
export default function StickyBar() {
  const path = usePathname()
  if (path === '/register') return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-burgundy/20 bg-ivory/95 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-18px_rgba(84,39,45,.5)] sm:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <p className="text-[.7rem] font-semibold uppercase leading-tight tracking-[.14em] text-wine">{SITE.datesUpper}<br /><span className="text-terracotta">{SITE.venueShort}</span></p>
        <Link href="/register" className="btn btn-primary !min-h-[46px] !px-5">Register <ArrowRight size={16} aria-hidden /></Link>
      </div>
    </div>
  )
}
