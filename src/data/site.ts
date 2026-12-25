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
    phones: ['70099 11708', '98778 01020'],
    email: 'cgcinternationalmun2027@gmail.com',
    instagram: 'cgcmun27',
    instagramUrl: 'https://www.instagram.com/cgcmun27',
    facebookUrl: 'https://www.facebook.com/cgcmun',
    partnerEmail: 'businessdevelopmentcgcmun27@gmail.com',
  },
  // Registration — flip these once officially confirmed
  registration: {
    open: true,
    fee: 'Delegates ₹2250 · CGC students ₹1950 · International Press ₹1950' as string | null,
    deadline: 'Follow our Instagram for updates' as string | null,
    note: null as string | null,
  },
}

export const registrationLinks = {
  committee: 'https://docs.google.com/forms/d/e/1FAIpQLSfyeiNiw_tjSM6EIDrAeGcDWnwbjx1bjOESH_BCGiTR31bTUQ/viewform',
  press: 'https://docs.google.com/forms/d/e/1FAIpQLSe7y_s4G-NsbLvFM6H0Gh-F1XkCys9NwCDdm7kMGgwWvxrfYQ/viewform',
}

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/committees', label: 'Committees' },
  { href: '/cash-awards', label: 'Cash Awards' },
  { href: '/evenings', label: 'Prom' },
  { href: '/sponsors', label: 'Partners' },
  { href: '/delegate-hub', label: 'Delegate Hub' },
]
