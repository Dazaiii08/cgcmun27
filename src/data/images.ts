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

/** Individual Executive Board member poster (public/images/executive-board/members/<file>.jpg). */
export const ebPoster = (file: string, name: string, role: string): ImageAsset =>
  img(`/images/executive-board/members/${file}.jpg`, `${name}, ${role}: Executive Board poster`, 1080, 1350, name)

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
    'secretary-general': img('/images/committees/secretary-general.jpg', 'Secretary General Committee poster', 1016, 1350, 'Secretary General Committee'),
  },
    awards: {
    committees: img('/images/awards/committee-awards.jpg', 'UN and Indian Committees awards', 1016, 1350, 'UN & Indian Committees awards'),
    press: img('/images/awards/international-press-awards.jpg', 'International Press awards', 1016, 1350, 'International Press awards'),
    delegation: img('/images/awards/best-delegation.jpg', 'Best Delegation Award: trophy and certificate', 1016, 1350, 'Best Delegation Award'),
  },
  executiveBoard: {
    unga: img('/images/executive-board/unga-eb.jpg', 'UNGA Executive Board poster', 1080, 1350, 'UNGA Executive Board'),
    unhrc: img('/images/executive-board/unhrc-eb.jpg', 'UNHRC Executive Board poster', 1080, 1350, 'UNHRC Executive Board'),
    aippm: img('/images/executive-board/aippm-eb.jpg', 'AIPPM Executive Board poster', 1080, 1350, 'AIPPM Executive Board'),
    'international-press': img('/images/executive-board/international-press-eb.jpg', 'International Press Executive Board poster', 1080, 1350, 'IP Executive Board'),
    uncsw: img('/images/executive-board/uncsw-eb.jpg', 'UNCSW Executive Board poster', 1080, 1350, 'UNCSW Executive Board'),
    prayaas: img('/images/executive-board/prayaas-eb.jpg', 'PRAYAAS Executive Board poster', 1080, 1350, 'PRAYAAS Executive Board'),
  },
  /** Main event poster, the home page slider photo and the two floating hero images. */
  promo: {
    eventPoster: img('/images/event-poster.jpg', 'CGC International MUN 10th Edition, 30-31 January 2027: committees, cash awards and registration fees', 1200, 1700, 'CGC MUN 2027 poster'),
    sliderPhoto: img('/images/gallery/slider-poster.JPG', 'The CGC International MUN 10th Edition logo printed on a card', 1536, 1024, 'CGC MUN card'),
    heroLeft: img('/images/gallery/hero-leftt.jpeg', 'CGC International MUN 10th Edition', 1080, 1350, 'Hero left'),
    heroRight: img('/images/gallery/hero-right.jpg', 'CGC International MUN 10th Edition', 1080, 1350, 'Hero right'),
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
  /** Previous-edition photographs (public/images/past-editions/). */
  gallery: [
    img('/images/past-editions/clr-01.jpg', 'Previous edition: A delegate listening during committee', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/bw-01.jpg', 'Previous edition: A delegate raising a hand to speak', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/clr-02.jpg', 'Previous edition: Delegates seated around the committee table', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/bw-02.jpg', 'Previous edition: Delegates working through papers during a session', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/clr-03.jpg', 'Previous edition: Position paper and country placard on a delegate desk', 1066, 1600, 'Previous edition'),
    img('/images/past-editions/bw-03.jpg', 'Previous edition: A delegate photographing the session', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/clr-04.jpg', 'Previous edition: Delegates exchanging a glance during debate', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/bw-04.jpg', 'Previous edition: The committee table set for session', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/clr-05.jpg', 'Previous edition: Delegates seated with country placards', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/bw-05.jpg', 'Previous edition: A delegate taking notes on a laptop', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/clr-06.jpg', 'Previous edition: A delegate at work during committee', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/bw-06.jpg', 'Previous edition: Delegates in conversation between sessions', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/bw-07.jpg', 'Previous edition: Placards raised during a vote in the hall', 1600, 1066, 'Previous edition'),
    img('/images/past-editions/clr-07.jpg', 'Previous edition: Conference placard and delegates in the hall', 1600, 1066, 'Previous edition'),
  ] as ImageAsset[],
}

export type CommitteeSlug = keyof typeof IMAGES.committees