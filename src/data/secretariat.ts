import type { ImageAsset } from './images'
export type SecretariatMember = { name: string; designation: string; image?: ImageAsset; bio?: string }
/**
 * Secretariat members have not been confirmed yet, so none are listed.
 * To add one:
 *   { name: 'Full Name', designation: 'Official designation', image: IMAGES.secretariat.secretaryGeneral }
 * (see IMAGE-GUIDE.md for where to put the portrait)
 */
export const SECRETARIAT: SecretariatMember[] = []
