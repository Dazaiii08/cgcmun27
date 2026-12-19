/**
 * CENTRAL IMAGE MANIFEST
 * ----------------------
 * Every image on the website is referenced from THIS file only.
 * To swap an image: replace the file in public/images/ keeping the same filename
 * (or change the path below). See IMAGE-GUIDE.md.
 *
 * `label` is what appears in the branded placeholder if a file is missing.
 */
export type ImageAsset = {
  src: string
  alt: string
  width: number
  height: number
  label: string
}

const img = (src: string, alt: string, width: number, height: number, label: string): ImageAsset => ({
  src, alt, width, height, label,
})

export const IMAGES = {
  branding: {
    logoDark: img('/images/branding/cgc-mun-logo.png', 'CGC International MUN, 10th Edition — Where Intellectuals Meet', 1309, 475, 'CGC International MUN logo'),
    logoLight: img('/images/branding/cgc-mun-logo-light.png', 'CGC International MUN, 10th Edition — Where Intellectuals Meet', 1943, 703, 'CGC International MUN logo (light)'),
  },
  textures: {
    parchment: '/images/textures/parchment.jpg',
    antique: '/images/textures/antique-texture.jpg',
    grain: '/images/textures/paper-grain.png',
    worldMap: '/images/textures/world-map.svg',
  },
  committees: {
    unga: img('/images/committees/unga.jpg', 'UNGA committee poster', 1016, 1350, 'UNGA'),
    unhrc: img('/images/committees/unhrc.jpg', 'UNHRC committee poster', 1016, 1350, 'UNHRC'),
    aippm: img('/images/committees/aippm.jpg', 'AIPPM committee poster', 1016, 1350, 'AIPPM'),
    'international-press': img('/images/committees/international-press.jpg', 'International Press committee poster', 1016, 1350, 'International Press'),
    uncsw: img('/images/committees/uncsw.jpg', 'UNCSW committee poster', 1016, 1350, 'UNCSW'),
    prayaas: img('/images/committees/prayaas.jpg', 'PRAYAAS committee poster', 1016, 1350, 'PRAYAAS'),
  },
  executiveBoard: {
    unga: img('/images/executive-board/unga-eb.jpg', 'UNGA Executive Board poster', 1080, 1350, 'UNGA Executive Board'),
    unhrc: img('/images/executive-board/unhrc-eb.jpg', 'UNHRC Executive Board poster', 1080, 1350, 'UNHRC Executive Board'),
    aippm: img('/images/executive-board/aippm-eb.jpg', 'AIPPM Executive Board poster', 1080, 1350, 'AIPPM Executive Board'),
    'international-press': img('/images/executive-board/international-press-eb.jpg', 'International Press Executive Board poster', 1080, 1350, 'IP Executive Board'),
    uncsw: img('/images/executive-board/uncsw-eb.jpg', 'UNCSW Executive Board poster', 1080, 1350, 'UNCSW Executive Board'),
    prayaas: img('/images/executive-board/prayaas-eb.jpg', 'PRAYAAS Executive Board poster', 1080, 1350, 'PRAYAAS Executive Board'),
  },
  /** Social evening posters (30 January 2027). */
  socials: {
    goldenRendezvous: img('/images/socials/golden-rendezvous.jpg', 'The Golden Rendezvous, the social evening of CGC MUN’27: poster', 1016, 1350, 'The Golden Rendezvous'),
    promNight: img('/images/socials/prom-night.jpg', 'The Prom Night: poster', 1016, 1350, 'The Prom Night'),
    socialNight: img('/images/socials/social-night.jpg', 'The Social Night: poster', 1016, 1350, 'The Social Night'),
  },
  /** Secretariat portraits — add files here when confirmed (see IMAGE-GUIDE.md). */
  secretariat: {
    secretaryGeneral: img('/images/executive-board/secretary-general.jpg', 'Secretary-General', 800, 1000, 'Secretary-General'),
    deputySecretaryGeneral: img('/images/executive-board/deputy-secretary-general.jpg', 'Deputy Secretary-General', 800, 1000, 'Deputy Secretary-General'),
  },
  /** Optional gallery — leave empty until authentic photographs are supplied. */
  gallery: [] as ImageAsset[],
}

export type CommitteeSlug = keyof typeof IMAGES.committees
