import { SITE } from './site'
export type HubSection = { id: string; title: string; items: { q: string; a: string; pending?: boolean }[] }

const TBA = 'To be announced. This will be published here once officially confirmed by the Secretariat.'

export const HUB: HubSection[] = [
  { id: 'conference', title: 'Conference information', items: [
    { q: 'When and where is the conference?', a: `CGC International MUN 2027 (10th Edition) takes place on ${SITE.dates} at ${SITE.venue}.` },
    { q: 'How many delegates are expected?', a: 'Approximately 500 delegates, from India and abroad.' },
    { q: 'Which committees will run?', a: 'UNGA, UNHRC, AIPPM, UNCSW, PRAYAAS and the International Press. See the Committees page for each agenda.' },
  ]},
  { id: 'registration', title: 'Registration instructions', items: [
    { q: 'How do I register as a delegate?', a: 'Open the Register page, complete the short multi-step form (personal details, institution, committee preferences) and submit. You will see a confirmation only after your application has been saved.' },
    { q: 'What does registration cost?', a: SITE.registration.fee ?? TBA, pending: !SITE.registration.fee },
    { q: 'What is the registration deadline?', a: SITE.registration.deadline ?? TBA, pending: !SITE.registration.deadline },
  ]},
  { id: 'guidelines', title: 'Delegate guidelines', items: [
    { q: 'Dress code, conduct and rules of procedure', a: TBA, pending: true },
    { q: 'Position papers', a: TBA, pending: true },
  ]},
  { id: 'resources', title: 'Committee resources', items: [
    { q: 'Where can I find agendas?', a: 'Every committee’s agenda is published on its page under Committees.' },
    { q: 'Where are the background guides?', a: 'Background guides will be linked from each committee page once released.', pending: true },
  ]},
  { id: 'accommodation', title: 'Accommodation', items: [{ q: 'Is accommodation available?', a: TBA, pending: true }] },
  { id: 'travel', title: 'Travel', items: [
    { q: 'How do I reach the venue?', a: `The venue is ${SITE.venue}. Detailed travel guidance is to be announced.`, pending: true },
  ]},
  { id: 'support', title: 'Contact and support', items: [
    { q: 'Who do I contact?', a: `Email ${SITE.contact.email}, call ${SITE.contact.phones.join(' or ')}, or message @${SITE.contact.instagram} on Instagram.` },
  ]},
]
