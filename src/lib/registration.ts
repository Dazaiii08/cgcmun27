import { COMMITTEES } from '@/data/committees'

export type RegistrationInput = {
  fullName: string; email: string; mobile: string; institution: string; city: string; country: string
  pref1: string; pref2: string; pref3: string; website?: string // `website` is a honeypot
}
export type Errors = Partial<Record<keyof RegistrationInput, string>>
export const COMMITTEE_OPTIONS = COMMITTEES.map((c) => ({ value: c.slug, label: `${c.abbr} — ${c.name}` }))

export const EMPTY: RegistrationInput = { fullName: '', email: '', mobile: '', institution: '', city: '', country: 'India', pref1: '', pref2: '', pref3: '' }

/** Shared by the form (inline validation) and the API (server-side validation). */
export function validate(v: RegistrationInput): Errors {
  const e: Errors = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (!/^\+?[0-9][0-9 ()-]{6,17}$/.test(v.mobile.trim()) || v.mobile.replace(/\D/g, '').length < 8) e.mobile = 'Enter a valid mobile number (digits, optional + country code).'
  if (v.institution.trim().length < 2) e.institution = 'Please enter your school, college or university.'
  if (v.city.trim().length < 2) e.city = 'Please enter your city.'
  if (v.country.trim().length < 2) e.country = 'Please enter your country.'
  const valid = new Set(COMMITTEES.map((c) => c.slug as string))
  if (!valid.has(v.pref1)) e.pref1 = 'Choose your first committee preference.'
  for (const k of ['pref2', 'pref3'] as const) if (v[k] && !valid.has(v[k])) e[k] = 'Choose a committee from the list.'
  if (v.pref2 && v.pref1 === v.pref2) e.pref2 = 'Pick a different committee from your first choice.'
  if (v.pref3 && (v.pref3 === v.pref1 || v.pref3 === v.pref2)) e.pref3 = 'Pick a different committee from your other choices.'
  return e
}
export const STEP_FIELDS: (keyof RegistrationInput)[][] = [['fullName', 'email', 'mobile'], ['institution', 'city', 'country'], ['pref1', 'pref2', 'pref3']]
