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
  { id: 'other', title: 'Other Official Partners', sponsors: [] },
]
