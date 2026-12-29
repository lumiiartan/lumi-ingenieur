# lumi — new version

A complete, independent redesign of the LUMI website. The original site in `src/` and `public/` is unchanged; this folder has its own routes, components, styles and image files. Both versions can run side by side.

| | Original | New version |
|---|---|---|
| Local | `npm run dev` | `npm run dev:new` → http://127.0.0.1:43149 |
| GitHub Pages | `/lumi-ingenieur/` | `/lumi-ingenieur/new-version/` |

The app uses the repository's `node_modules`; no extra install is needed.

## Design basis

Everything follows the brand guidelines v1.0 (`src/lumi_Brand_Identity`):

- Inter with the optical size axis (Inter Display at headline sizes), sentence case, tabular figures for coordinates and measured values.
- White as the main ground, Deep Blue for chapters, Signal only as "the one point": the full stop of the hero headline, the logo quadrant, icon points and focus outlines.
- Deep Blue buttons with square corners. 12-column grid with 64 px margins, 4 columns on phones, spacing in multiples of 8.
- Original logo SVGs and the 20 brand icons, the cropped symbol once per page (closing call to action), the contour pattern as an animated canvas, and the quadrant window for photographs.

## Content

`lib/content/` holds verbatim copies of the original texts (services, projects, cities, reviews, company data). `lib/catalog.ts` adds structure only: service groups, project phases, typical occasions, deliverables and audiences, all taken from the original descriptions. No services, clients, certifications or figures were added.

## Pages

Home, Leistungen (+ 8 service pages), Projekte (+ 9 project pages, new), Über uns, Einsatzgebiet (+ 9 city pages), Kontakt, Impressum, Datenschutz, `/blog` (forwards to Leistungen as before), 404. All original URLs exist in the new version.

## Before going live

1. **WhatsApp**: links use the office mobile number. If that number is not on WhatsApp, set `whatsappEnabled = false` in `lib/contact.ts`.
2. **Form**: the site is static, so the quote form prepares an e-mail in the visitor's mail program. To send directly, set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service that accepts JSON.
3. **Search engines**: the preview sets `noindex` and a disallowing `robots.txt`, so it does not compete with the live site. Build with `NEXT_PUBLIC_INDEXABLE=true` when it replaces the original.
4. **Datenschutz**: two paragraphs were added for the e-mail form flow and WhatsApp. Please have them checked.

## Images

`scripts/optimize-images.mjs` writes WebP variants (480–1600 px) of the office photos and brand renders to `public/img`. Run it from the repository root after adding photos: `node new-version/scripts/optimize-images.mjs`.
