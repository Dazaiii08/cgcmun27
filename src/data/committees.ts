import { ebPoster, type CommitteeSlug, type ImageAsset } from './images'

export type EBMember = { name: string; role: string; poster: ImageAsset }
const m = (file: string, name: string, role: string): EBMember => ({ name, role, poster: ebPoster(file, name, role) })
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
  howToJoin?: string
}

// All names, titles and agendas below are transcribed from the official CGC MUN 2027 posters.
export const COMMITTEES: Committee[] = [
  {
    slug: 'unga', abbr: 'UNGA', name: 'United Nations General Assembly', tag: 'International',
    agendaLabel: 'Agenda',
    agenda: 'Reforming the UNSC Veto and Membership Structure to Ensure Equitable Representation and Effective Collective Security',
    blurb: 'Delegates deliberate on reform of the Security Council’s veto and membership structure.',
    eb: [
      m('unga-akshat-awasthi', 'Akshat Mohan Awasthi', 'Chairperson'),
      m('unga-vardhan-kohli', 'Vardhan Kohli', 'Vice Chairperson'),
      m('unga-ishita-huria', 'Ishita Huria', 'Substantive Director'),
      m('unga-aarna', 'Aarna', 'Rapporteur'),
    ], backgroundGuide: null,
  },
  {
    slug: 'unhrc', abbr: 'UNHRC', name: 'United Nations Human Rights Council', tag: 'International',
    agendaLabel: 'Agenda',
    agenda: 'Addressing the Rise of Xenophobia and Islamophobia while Protecting Cultural Identity and Social Cohesion in Host Societies',
    blurb: 'A human-rights debate on xenophobia, Islamophobia and social cohesion in host societies.',
    eb: [
      m('unhrc-imran-ahmad-ali', 'Imran Ahmed Ali', 'President'),
      m('unhrc-krishna-thakur', 'Krishna Thakur', 'Vice President'),
      m('unhrc-kanish-kanwar', 'Kanish Kanwar', 'Director'),
      m('unhrc-suhirdveer-kaur', 'Suhirdveer Kaur', 'Director'),
    ], backgroundGuide: null,
  },
  {
    slug: 'aippm', abbr: 'AIPPM', name: 'All India Political Parties Meet', tag: 'National',
    agendaLabel: 'Agenda',
    agenda: 'Deliberation on Educational Reforms, Gender and Sexual Rights, and Social Media Regulations in the context of Generation Z',
    blurb: 'A national political forum on education, gender and sexual rights, and social media regulation.',
    eb: [
      m('aippm-rahul-puri', 'Rahul Puri', 'Moderator'),
      m('aippm-ritwik-mehta', 'Ritwik Mehta', 'Deputy Moderator'),
      m('aippm-arzoo-sahni', 'Arzoo Sahni', 'Director'),
      m('aippm-kashish-nanda', 'Kashish Nanda', 'Director'),
    ], backgroundGuide: null,
  },
  {
    slug: 'uncsw', abbr: 'UNCSW', name: 'United Nations Commission on the Status of Women', tag: 'International',
    agendaLabel: 'Agenda',
    agenda: 'Addressing Gender-Based Discrimination and the Impact of Religious Restrictions on Women’s Fundamental Rights',
    blurb: 'Delegates address gender-based discrimination and religious restrictions on women’s rights.',
    eb: [
      m('uncsw-aniket-basu', 'Aniket Basu', 'Chairperson'),
      m('uncsw-maaheen-faisal', 'Maaheen Faisal', 'Co-Chairperson'),
      m('uncsw-kamakshi-goyal', 'Kamakshi Goyal', 'Director'),
      m('uncsw-yashika-sharma', 'Yashika Sharma', 'Director'),
    ], backgroundGuide: null,
  },
  {
    slug: 'prayaas', abbr: 'PRAYAAS', name: 'Committee for Specially Abled Students', tag: 'National',
    agendaLabel: 'Agenda',
    agenda: 'Viksit Bharat 2047: Building an Inclusive and Accessible Nation – Mainstreaming Specially-Abled Students in India’s Journey Towards a Developed Nation',
    blurb: 'A committee on mainstreaming specially-abled students in India’s journey to 2047.',
    eb: [
      m('prayaas-daksh-malhotra', 'Daksh Malhotra', 'Moderator'),
      m('prayaas-piyush-sharma', 'Piyush Sharma', 'Moderator'),
      m('prayaas-zareen-naushad', 'Zareen Naushad', 'Deputy Moderator'),
      m('prayaas-nikhil-nair', 'Nikhil Nair', 'Deputy Moderator'),
    ], backgroundGuide: null,
  },
  {
    slug: 'international-press', abbr: 'IP', name: 'International Press', tag: 'Media',
    agendaLabel: 'Open roles',
    agenda: 'Photographer · Reporter',
    blurb: 'The conference’s press corps: photographers and reporters covering the sessions.',
    eb: [
      m('international-press-sriyansh-mohanty', 'Sriyansh Mohanty', 'Head of Journalism'),
      m('international-press-vihan-saraswat', 'Vihan Saraswat', 'Head of Photography'),
      m('international-press-puneet-thakral', 'Puneet Thakral', 'Head of Videography'),
      m('international-press-varinda-khanna', 'Varinda Khanna', 'Editor'),
    ], backgroundGuide: null,
  },
  {
    slug: 'secretary-general', abbr: 'SGC', name: 'Secretary General Committee', tag: 'Special',
    agendaLabel: 'Agenda',
        agenda: 'Classified, to be revealed on the day of conference.',
    blurb: 'A special committee of handpicked delegates with extensive MUN experience.',
    howToJoin: 'There is no separate registration for this committee. It is for delegates with extensive MUN experience. Participate in any of UNCSW, UNGA, AIPPM or UNHRC, and the organising team will handpick delegates for the Secretary General Committee based on their MUN experience.',
    eb: [], backgroundGuide: null,
  },
]

export const getCommittee = (slug: string) => COMMITTEES.find((c) => c.slug === slug)
