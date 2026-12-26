import { SITE } from './site'
import { ITINERARY_FAQ } from './itinerary'
export type HubSection = { id: string; title: string; items: { q: string; a: string; pending?: boolean }[] }


const TBA = 'To be announced. This will be published here once officially confirmed by the Secretariat.'
const SOON = 'Coming soon. This will be published here as soon as it is out.'

export const HUB: HubSection[] = [
  { id: 'conference', title: 'Conference information', items: [
    { q: 'When and where is the conference?', a: `CGC International MUN 2027 (10th Edition) takes place on ${SITE.dates} at ${SITE.venue}.` },
    { q: 'Which CGC is the venue: Landran or Jhanjheri?', a: 'The conference is held at CGC Landran, Punjab.' },
    { q: 'How many delegates are expected?', a: 'Approximately 500 delegates, from India and abroad.' },
    { q: 'Which committees will run?', a: 'UNGA, UNHRC, AIPPM, UNCSW, PRAYAAS and the International Press. See the Committees page for each agenda.' },
  ]},
  { id: 'itinerary', title: 'Conference itinerary', items: ITINERARY_FAQ },
  { id: 'registration', title: 'Registration instructions', items: [
    { q: 'How do I register as a delegate?', a: 'Open the Register page and choose Committees or International Press. Each button opens the registration form in a new tab. Fill it in and submit. Delegate Affairs will confirm your registration after the payment is received.' },
    { q: 'What does registration cost?', a: SITE.registration.fee ?? TBA, pending: !SITE.registration.fee },
    { q: 'What is the registration deadline?', a: SITE.registration.deadline ?? TBA, pending: !SITE.registration.deadline },
    { q: 'How will I know my registration is confirmed?', a: 'Delegate Affairs will confirm your registration after the payment is received.' },
    { q: 'Is a discount available?', a: 'Yes. If you bring 5 or more delegates with you, a discount is applied.' },
    { q: 'Is my committee and portfolio guaranteed with priority registration?', a: 'Your committee is guaranteed with priority registration. A portfolio is not guaranteed 100%, even with priority registration, because it depends on availability.' },
    { q: 'What is the Campus Ambassador programme?', a: 'Bring 5 or more delegates from your institution to receive a certificate, and 15 or more to receive a trophy.' },
  ]},
  { id: 'guidelines', title: 'Delegate guidelines', items: [
{ q: 'What is the dress code?', a: 'Day 1 (30 January), including Prom & Socials: Western formals. Day 2 (31 January): ethnic wear.' },    { q: 'Conduct and rules of procedure', a: TBA, pending: true },
    { q: 'Position papers', a: SOON, pending: true },
  ]},
  { id: 'resources', title: 'Committee resources', items: [
    { q: 'Where can I find agendas?', a: 'Every committee’s agenda is published on its page under Committees as well as .' },
    { q: 'Where are the background guides?', a: SOON, pending: true },
  ]},
  { id: 'accommodation', title: 'Accommodation and food', items: [
    { q: 'Is accommodation available?', a: 'Yes. Accommodation will be provided.' },
    { q: 'Will food be provided?', a: 'Yes. Food will be provided along with snacks.' },
  ]},
  { id: 'travel', title: 'Travel', items: [
    { q: 'Is transport provided?', a: 'Yes. Transport will be provided all around the Tricity.' },
    { q: 'How do I reach the venue?', a: `The venue is ${SITE.venue}. Detailed travel guidance is to be announced.`, pending: true },
  ]},
  { id: 'support', title: 'Contact and support', items: [
    { q: 'Who do I contact?', a: `Email ${SITE.contact.email}, call ${SITE.contact.phones.join(' or ')}, or message @${SITE.contact.instagram} on Instagram.` },
  ]},
]
