export type ItineraryDay = { id: string; label: string; date: string; dress: string; rows: { t: string; e: string }[] }

/** Single source for the Delegate Hub itinerary table and its FAQs. Edit times here. */
export const ITINERARY: ItineraryDay[] = [
  { id: 'day1', label: 'Day 1', date: '30 January 2027', dress: 'Western formals', rows: [
    { t: '8:00 AM – 9:00 AM', e: 'Registration' },
    { t: '9:00 AM – 10:30 AM', e: 'Opening Ceremony' },
    { t: '10:30 AM – 1:00 PM', e: 'Committee Session 1' },
    { t: '1:00 PM – 1:45 PM', e: 'Lunch Break' },
    { t: '1:45 PM – 5:00 PM', e: 'Committee Session 2' },
    { t: '5:00 PM – 5:15 PM', e: 'Snack Break' },
    { t: '5:15 PM – 7:15 PM', e: 'Prom & Socials' },
    { t: '7:15 PM', e: 'Bus Departure' },
  ]},
  { id: 'day2', label: 'Day 2', date: '31 January 2027', dress: 'Ethnic wear', rows: [
    { t: '8:30 AM – 11:30 AM', e: 'Committee Session 3' },
    { t: '11:30 AM – 11:45 AM', e: 'Tea Break' },
    { t: '11:45 AM – 1:30 PM', e: 'Committee Session 4' },
    { t: '1:30 PM – 2:00 PM', e: 'Lunch Break' },
    { t: '2:00 PM – 4:30 PM', e: 'Committee Session 5' },
    { t: '4:30 PM – 5:45 PM', e: 'Closing Ceremony' },
    { t: '6:00 PM', e: 'Bus Departure' },
  ]},
]

const line = (d: ItineraryDay) => d.rows.map((r) => `${r.e}, ${r.t}`).join('; ')
const row = (d: ItineraryDay, name: string) => d.rows.find((r) => r.e === name)!.t.replace(' – ', ' to ')
const [D1, D2] = ITINERARY

export const ITINERARY_FAQ: { q: string; a: string }[] = []
