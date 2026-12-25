import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/playfair-display'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/dm-sans'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StickyBar from '@/components/StickyBar'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: `${SITE.name} — ${SITE.edition}`, template: `%s · ${SITE.short}` },
  description: `${SITE.name}, the ${SITE.edition} of CGC International MUN. ${SITE.dates}, ${SITE.venue}. A Decade of Dialogue. A future shaped together.`,
  openGraph: {
    title: `${SITE.name} — ${SITE.edition}`,
    description: `${SITE.dates} · ${SITE.venue}. The world is in session.`,
    type: 'website',
    images: [{ url: '/images/committees/unga.jpg', width: 1016, height: 1350 }],
  },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#742C30', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-3 focus:left-3 focus:bg-burgundy focus:text-ivory focus:px-4 focus:py-2 focus:rounded">Skip to content</a>
        <Navbar />
        <main id="main" style={{ paddingTop: 'var(--nav-h)' }}>{children}</main>
        <Footer />
        <StickyBar />
      </body>
    </html>
  )
}
