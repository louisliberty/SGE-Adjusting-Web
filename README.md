# SGE Adjusting website

Static website for SGE Adjusting, LLC, a boutique public adjuster in Los Angeles. Plain HTML, CSS and JavaScript, no build step, so it runs on any web host (HostGator, Netlify, etc.).

## Pages

| Page | URL | Primary keyword |
|---|---|---|
| Homepage | `/` | public adjuster los angeles |
| Claims hub (parent of the claim pages) | `/claims/` | none: helps visitors choose a claim type |
| Wildfire & total loss claims | `/claims/wildfire-total-loss/` | public adjuster wildfire |
| Smoke damage claims | `/claims/smoke-damage/` | smoke damage insurance claim |
| House fire claims | `/claims/house-fire/` | fire damage public adjuster |
| Water damage claims | `/claims/water-damage/` | water damage public adjuster |
| About Sheri | `/about/` | none: trust page |
| FAQ | `/faq/` | none: links out to the full pages |
| Client letters | `/client-letters/` | none: proof page |

More Phase 1 pages are planned in the keyword map (Pacific Palisades, Altadena & Pasadena, Ventura County, costs, "worth it", what a public adjuster does). Claim-type pages go in `/claims/` (for example `/claims/theft/`), and their card on the hub page should link to them. When a page goes live, add it to `sitemap.xml`, the `/sitemap/` page, the footer, and both menus on every page ("Claims we handle" dropdown and the mobile menu).

## Before going live

1. **Intake form**: open `assets/js/site.js` and fill in `SGE_CONFIG`:
   - `formEndpoint`: URL that receives each submission as JSON (Formspree, Basin, a Make/Zapier webhook, or a WordPress form plugin's endpoint). Until this is set, the form runs in prototype mode and sends nothing.
2. **Placeholders**: search the HTML for `[` and replace each. Left: the launch date and form service name on the privacy page, and two legal notes (house fire deadlines, smoke law).
3. **Email**: move from Gmail to a branded address with the license number in the signature.

4. **Search engines**: every page has `<meta name="robots" content="noindex">` so Google ignores the preview. Delete that line from every page at launch, or the site won't appear in search. New pages need it too until then.
5. **Form messages**: done. Everyone in the service area is told Sheri will call within 24 hours.
6. **Smoke law**: have Sheri confirm the AB 1795 section on the smoke page (effective January 1, 2027), the insurer deadlines on the house fire page, the depreciation calculator and its note on the house fire page, and the coverage wording on the water page.

7. **HostGator**: upload everything, including the hidden `.htaccess` file (www and HTTPS redirects, 404 page, caching). Test on the temporary address first, and make sure the SSL certificate is active before pointing the domain. Keep `noindex` on `404.html` for good.
8. **Business details for Google**: the homepage JSON-LD leaves out the street address and ZIP until they are known. Add `streetAddress` and `postalCode` back, plus verified profile links (`sameAs`).
9. **Link previews**: the share image is `assets/img/social-preview.jpg`. It uses the live domain, so it only appears once the site is on www.sgeadjusting.com.

10. **About page**: background and quote come from Sheri (December 2026).

11. **Privacy policy** (`/privacy/`): fill in the effective date, form service name and how long requests are kept, and have Sheri's attorney review it. It says the site has no cookies or trackers, so update it before adding Google Analytics, ads, a chat widget or an embedded calendar.

**When you edit `site.css` or `site.js`**, raise the `?v=` number after both file names on every page, including `404.html`. Otherwise returning visitors may see new pages with old styles.

## How the intake form works

Five steps: loss type, county, damage and loss size, claim status, contact details. Each submission includes every answer plus `in_service_area` (Los Angeles or Ventura County). The script doesn't rank leads: anything in it can be read by visitors, so Sheri decides which claims to take from the answers.

People outside the area are told to look for a local public adjuster. Everyone else is told Sheri will call within 24 hours and sees a "what to gather" checklist.

## Compliance notes

- Every page should show her name and license number. California Insurance Code §15032 asks for a name, address or license number, so the office address was left out of the footer. Emails need the license number too (§1725.5).
- Client letters are excerpts, always word for word from the original letters. Don't reword them or take anything out to match other site changes (William Grasska's mentions the FAIR Plan, and that stays). Mark skipped text with `…` or `[…]`. Every page that shows them has the line "Every claim is different. Past results don't guarantee an outcome." under them. Keep it there: the footer no longer repeats it.
- Have Sheri or her attorney review the wording still marked `[Sheri to confirm]`.
- These FAQ answers no longer carry a note on the page, but Sheri still needs to approve them before launch:
  - `claims/house-fire/index.html`: "Does insurance cover water damage from putting out the fire?"
  - `claims/smoke-damage/index.html`: "Is smoke damage covered by homeowners insurance?"
  - `claims/smoke-damage/index.html`: "Who pays for smoke testing?"
  - `claims/smoke-damage/index.html`: "Is it too late to get help with a Palisades or Eaton smoke claim?"
  - `claims/water-damage/index.html`: "Does homeowners insurance cover water damage?"
  - `claims/water-damage/index.html`: "Is mold covered?"
  - `claims/water-damage/index.html`: "Do I have to use the insurance company's contractor?"
  - `claims/wildfire-total-loss/index.html`: "How does a contents claim work after a total loss?"
  - `faq/index.html`: "Can I cancel the contract if I change my mind?"
