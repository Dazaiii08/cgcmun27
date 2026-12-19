# Image Guide (for complete beginners)

All pictures live in **`public/images/`**. The website finds them through ONE file: **`src/data/images.ts`**.
You almost never need to touch any other file.

**Want to see every image at a glance?** Open `public/image-inventory.html` in your browser (double-click it, or visit `/image-inventory.html` while the site runs).

## Where each image goes

| Folder | What goes in it | Recommended size | Format |
|---|---|---|---|
| `branding/` | `cgc-mun-logo.png` (dark text, for light backgrounds), `cgc-mun-logo-light.png` (white text, for dark backgrounds) | ~1500 px wide, transparent background | PNG |
| `committees/` | One poster per committee: `unga.jpg`, `unhrc.jpg`, `aippm.jpg`, `uncsw.jpg`, `prayaas.jpg`, `international-press.jpg` | 1016 × 1350 px (4:5 portrait) | JPG |
| `executive-board/` | Executive Board posters: `unga-eb.jpg`, `unhrc-eb.jpg`, ... and Secretariat portraits `secretary-general.jpg`, `deputy-secretary-general.jpg` | Posters 1080 × 1350 px; portraits 800 × 1000 px | JPG |
| `sponsors/` | Partner logos, e.g. `partner-logo-01.png` | ~600 px wide, transparent background | PNG or SVG |
| `textures/` | Paper textures and the world map (decorative, already provided) | leave as is | JPG / PNG / SVG |
| `gallery/` | Real photos from past editions (only when you have them) | ~1600 px wide | JPG |

Keep each file under about 500 KB. Free tools: squoosh.app (shrink photos), remove.bg (transparent logos).

## 1. Replace an image
1. Make your new image the same type (JPG/PNG).
2. Rename it to the **exact same filename** as the old one.
3. Drop it into the same folder, replacing the old file. Done. The whole site updates.

## 2. If an image is missing
Nothing breaks. The site shows a branded parchment placeholder with the right shape and the words "Image coming soon".

## 3. Add a new committee
1. Put the poster in `public/images/committees/` (e.g. `unsc.jpg`) and the EB poster in `public/images/executive-board/` (e.g. `unsc-eb.jpg`).
2. In `src/data/images.ts`, add one line inside `committees` and one inside `executiveBoard`, copying the line above it and changing the name and file path.
3. In `src/data/committees.ts`, copy one committee block, change the `slug` (must match the name you used in step 2), name, agenda and EB names.
The committee page, cards and menus appear automatically.

## 4. Add a sponsor logo
1. Put the logo in `public/images/sponsors/` (e.g. `acme.png`).
2. Open `src/data/sponsors.ts`. Under the right category, change `sponsors: []` to
   `sponsors: [{ name: 'Acme Ltd', logo: '/images/sponsors/acme.png', url: 'https://acme.com' }]`
3. Categories with no sponsors stay hidden. Only add confirmed partners.

## 5. Add an EB or Secretariat photo
- **Committee EB poster:** replace the file in `executive-board/` (see "Replace an image").
- **Secretariat member:** save the portrait as `public/images/executive-board/secretary-general.jpg` (or any name), then in `src/data/secretariat.ts` add
  `{ name: 'Full Name', designation: 'Official title', image: IMAGES.secretariat.secretaryGeneral }`.
  Add more portraits by copying a line in the `secretariat` section of `src/data/images.ts`.

## 6. Other things you can edit without coding skills
- Fees, deadline, "registration open": `src/data/site.ts` (`registration`)
- Schedule: `src/data/schedule.ts` (add events under each day)
- Delegate Hub answers: `src/data/hub.ts`
- Background guide: set `backgroundGuide: '/downloads/unga.pdf'` in `src/data/committees.ts` and put the PDF in `public/downloads/`
