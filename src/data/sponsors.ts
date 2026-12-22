export type Sponsor = { name: string; logo: string; url?: string }
export type SponsorCategory = { id: string; title: string; sponsors: Sponsor[] }

/**
 * Add confirmed partners only. Put the logo in public/images/sponsors/ and list it here.
 * A category with no sponsors is hidden automatically.
 */
export const SPONSOR_CATEGORIES: SponsorCategory[] = [
  { id: 'title', title: 'Title Partner', sponsors: [] },
  { id: 'education', title: 'Education Partners', sponsors: [] },
  { id: 'media', title: 'Media Partners', sponsors: [] },
  { id: 'hospitality', title: 'Hospitality Partners', sponsors: [] },
  { id: 'food', title: 'Food & Beverage Partners', sponsors: [] },
  { id: 'other', title: 'Our Partners', sponsors: [
    { name: 'IDP', logo: '/images/sponsors/idp.png' },
    { name: 'vivo', logo: '/images/sponsors/vivo.png' },
    { name: 'AECC Global', logo: '/images/sponsors/aecc-global.png' },
    { name: 'Honda', logo: '/images/sponsors/honda.png' },
    { name: 'Red Bull', logo: '/images/sponsors/red-bull.png' },
    { name: 'Lakmé Salon', logo: '/images/sponsors/lakme-salon.png' },
    { name: 'Manya', logo: '/images/sponsors/manya.png' },
    { name: 'Super Donuts', logo: '/images/sponsors/super-donuts.png' },
    { name: 'Hale Clinics', logo: '/images/sponsors/hale-clinics.png' },
    { name: 'T.I.M.E.', logo: '/images/sponsors/time.png' },
    { name: 'Lyne', logo: '/images/sponsors/lyne.png' },
    { name: 'SIEC', logo: '/images/sponsors/siec.png' },
    { name: 'DCB Bank', logo: '/images/sponsors/dcb-bank.png' },
    { name: 'Theta Academy', logo: '/images/sponsors/theta-academy.png' },
    { name: 'Sabka Munafa', logo: '/images/sponsors/sabka-munafa.png' },
    { name: 'Edwise', logo: '/images/sponsors/edwise.png' },
    { name: 'Right Directions', logo: '/images/sponsors/right-directions.png' },
    { name: 'Big FM 92.7', logo: '/images/sponsors/big-fm.png' },
    { name: 'Trading Avenue', logo: '/images/sponsors/trading-avenue.png' },
    { name: 'Fateh', logo: '/images/sponsors/fateh.png' },
    { name: 'The Princeton Review', logo: '/images/sponsors/princeton-review.png' },
    { name: 'Swoopz', logo: '/images/sponsors/swoopz.png' },
    { name: 'Techcadd', logo: '/images/sponsors/techcadd.png' },
    { name: 'Gate Revolution', logo: '/images/sponsors/gate-revolution.png' },
    { name: 'Skkizzars', logo: '/images/sponsors/skkizzars.png' },
  ] },
]
