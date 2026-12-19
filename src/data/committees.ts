import type { CommitteeSlug } from './images'

export type EBMember = { name: string; role: string }
export type Committee = {
  slug: CommitteeSlug
  abbr: string
  name: string
  /** Agenda exactly as printed on the official poster. */
  agenda: string
  agendaLabel: string
  blurb: string
  tag: string
  eb: EBMember[]
  /** Add background guide URL (e.g. '/downloads/unga-guide.pdf') when available. */
  backgroundGuide: string | null
}

// All names, titles and agendas below are transcribed from the official CGC MUN 2027 posters.
export const COMMITTEES: Committee[] = [
  {
    slug: 'unga', abbr: 'UNGA', name: 'United Nations General Assembly', tag: 'International',
    agendaLabel: 'Agenda',
    agenda: 'Reforming the UNSC Veto and Membership Structure to Ensure Equitable Representation and Effective Collective Security',
    blurb: 'Delegates deliberate on reform of the Security Council’s veto and membership structure.',
    eb: [
      { name: 'Akshat Mohan Awasthi', role: 'Chairperson' },
      { name: 'Vardhan Kohli', role: 'Vice Chairperson' },
      { name: 'Ishita Huria', role: 'Substantive Director' },
      { name: 'Aarna', role: 'Rapporteur' },
    ], backgroundGuide: null,
  },
  {
    slug: 'unhrc', abbr: 'UNHRC', name: 'United Nations Human Rights Council', tag: 'International',
    agendaLabel: 'Agenda',
    agenda: 'Addressing the Rise of Xenophobia and Islamophobia while Protecting Cultural Identity and Social Cohesion in Host Societies',
    blurb: 'A human-rights debate on xenophobia, Islamophobia and social cohesion in host societies.',
    eb: [
      { name: 'Imran Ahmed Ali', role: 'President' },
      { name: 'Krishna Thakur', role: 'Vice President' },
      { name: 'Kanish Kanwar', role: 'Director' },
      { name: 'Suhirdveer Kaur', role: 'Director' },
    ], backgroundGuide: null,
  },
  {
    slug: 'aippm', abbr: 'AIPPM', name: 'All India Political Parties Meet', tag: 'National',
    agendaLabel: 'Agenda',
    agenda: 'Deliberation on Educational Reforms, Gender and Sexual Rights, and Social Media Regulations in the context of Generation Z',
    blurb: 'A national political forum on education, gender and sexual rights, and social media regulation.',
    eb: [
      { name: 'Rahul Puri', role: 'Moderator' },
      { name: 'Ritwik Mehta', role: 'Deputy Moderator' },
      { name: 'Arzoo Sahni', role: 'Director' },
      { name: 'Kashish Nanda', role: 'Director' },
    ], backgroundGuide: null,
  },
  {
    slug: 'uncsw', abbr: 'UNCSW', name: 'United Nations Commission on the Status of Women', tag: 'International',
    agendaLabel: 'Agenda',
    agenda: 'Addressing Gender-Based Discrimination and the Impact of Religious Restrictions on Women’s Fundamental Rights',
    blurb: 'Delegates address gender-based discrimination and religious restrictions on women’s rights.',
    eb: [
      { name: 'Aniket Basu', role: 'Chairperson' },
      { name: 'Maheen Faisal', role: 'Co-Chairperson' },
      { name: 'Kamakshi Goyal', role: 'Director' },
      { name: 'Yashika Sharma', role: 'Director' },
    ], backgroundGuide: null,
  },
  {
    slug: 'prayaas', abbr: 'PRAYAAS', name: 'Committee for Specially Abled Students', tag: 'National',
    agendaLabel: 'Agenda',
    agenda: 'Viksit Bharat 2047: Building an Inclusive and Accessible Nation – Mainstreaming Specially-Abled Students in India’s Journey Towards a Developed Nation',
    blurb: 'A committee on mainstreaming specially-abled students in India’s journey to 2047.',
    eb: [
      { name: 'Daksh Malhotra', role: 'Moderator' },
      { name: 'Piyush Sharma', role: 'Moderator' },
      { name: 'Zareen Naushad', role: 'Deputy Moderator' },
      { name: 'Nikhil Nair', role: 'Deputy Moderator' },
    ], backgroundGuide: null,
  },
  {
    slug: 'international-press', abbr: 'IP', name: 'International Press', tag: 'Media',
    agendaLabel: 'Open roles',
    agenda: 'Photographer · Reporter',
    blurb: 'The conference’s press corps: photographers and reporters covering the sessions.',
    eb: [
      { name: 'Sriyansh Mohanty', role: 'Editor-in-Chief' },
      { name: 'Vihan Saraswat', role: 'Head of Photography' },
      { name: 'Puneet Thakral', role: 'Head of Videography' },
      { name: 'Varinda Khanna', role: 'Editor' },
    ], backgroundGuide: null,
  },
]

export const getCommittee = (slug: string) => COMMITTEES.find((c) => c.slug === slug)
