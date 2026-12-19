/** Verified event facts + editable switches. Edit here; every page reads from this file. */
export const SITE = {
  name: 'CGC International MUN 2027',
  short: 'CGC MUN 2027',
  edition: '10th Edition',
  tagline: 'Where Intellectuals Meet',
  dates: '30–31 January 2027',
  datesUpper: '30–31 JANUARY 2027',
  startISO: '2027-01-30',
  venue: 'CGC Landran, Punjab, India',
  venueShort: 'CGC Landran, Punjab',
  expectedDelegates: 500,
  days: 2,
  editionNumber: 10,
  // Contact details printed on the official posters
  contact: {
    phones: ['78074 77374', '98778 01020'],
    email: 'cgcinternationalmun2027@gmail.com',
    instagram: 'cgcmun27',
    instagramUrl: 'https://www.instagram.com/cgcmun27',
  },
  // Registration — flip these once officially confirmed
  registration: {
    open: true,
    fee: null as string | null, // e.g. 'INR 1,500' — null shows "To be announced"
    deadline: null as string | null, // e.g. '10 January 2027'
    note: null as string | null,
  },
}

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/committees', label: 'Committees' },
  { href: '/evenings', label: 'Evenings' },
  { href: '/secretariat', label: 'Secretariat' },
  { href: '/sponsors', label: 'Partners' },
  { href: '/delegate-hub', label: 'Delegate Hub' },
]
