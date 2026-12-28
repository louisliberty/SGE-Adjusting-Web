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
| FAIR Plan claims | `/claims/california-fair-plan/` | california fair plan claims |
| About Sheri | `/about/` | none: trust page |
| FAQ | `/faq/` | none: links out to the full pages |
| Client letters | `/client-letters/` | none: proof page |

More Phase 1 pages are planned in the keyword map (Pacific Palisades, Altadena & Pasadena, Ventura County, costs, "worth it", what a public adjuster does). Claim-type pages go in `/claims/` (for example `/claims/theft/`), and their card on the hub page should link to them. When a page goes live, add it to `sitemap.xml`, the `/sitemap/` page, the footer, and both menus on every page ("Claims we handle" dropdown and the mobile menu).

## Before going live

1. **Intake form**: open `assets/js/site.js` and fill in `SGE_CONFIG`:
   - `formEndpoint`: URL that receives each submission as JSON (Formspree, Basin, a Make/Zapier webhook, or a WordPress form plugin's endpoint). Until this is set, the form runs in prototype mode and sends nothing.
   - `bookingUrl`: Sheri's online calendar link. Strong-fit leads see a "Pick a time" button after submitting.
   - `minLossForPriority`: loss size that counts as a strong fit (default $100,000).
2. **Placeholders**: search the HTML for `[` and replace each: license number, years in claims, fee structure, response times, and Sheri's photo.
3. **Email**: move from Gmail to a branded address with the license number in the signature.

4. **Search engines**: every page has `<meta name="robots" content="noindex">` so Google ignores the preview. Delete that line from every page at launch, or the site won't appear in search. New pages need it too until then.
5. **Form messages**: `assets/js/site.js` has placeholders too: `[one business day]`, `[two business days]` and `[booking link to add]`.
6. **Smoke law**: have Sheri confirm the AB 1795 section on the smoke page (effective January 1, 2027), the insurer deadlines on the house fire page, the depreciation calculator and its note on the house fire page, and the coverage wording on the FAIR Plan and water pages. Recheck the FAIR Plan phone numbers and $3 million limit at launch and once a year.

7. **HostGator**: upload everything, including the hidden `.htaccess` file (www and HTTPS redirects, 404 page, caching). Test on the temporary address first, and make sure the SSL certificate is active before pointing the domain. Keep `noindex` on `404.html` for good.
8. **Business details for Google**: the homepage JSON-LD leaves out the street address and ZIP until they are known. Add `streetAddress` and `postalCode` back, plus her license number and verified profile links (`sameAs`).
9. **Link previews**: the share image is `assets/img/social-preview.jpg`. It uses the live domain, so it only appears once the site is on www.sgeadjusting.com.

10. **About page**: have Sheri approve her background story (teaching, fashion design, own business, inventory specialist, SGE opened in 2019). It came from public profiles, and the page no longer carries a reminder.

11. **Privacy policy** (`/privacy/`): fill in the effective date, form service name and how long requests are kept, and have Sheri's attorney review it. It says the site has no cookies or trackers, so update it before adding Google Analytics, ads, a chat widget or an embedded calendar.

**When you edit `site.css` or `site.js`**, raise the `?v=` number after both file names on every page, including `404.html`. Otherwise returning visitors may see new pages with old styles.

## How the intake form qualifies leads

Five steps: loss type → county → damage and loss size → claim status → contact details. Each submission is tagged `lead_tier`:

- `fit`: wildfire or fire/smoke loss in LA or Ventura County that's a total loss, unlivable, or over the priority amount. Sees the booking button.
- `review`: in the service area but not a clear fit (water, theft, moderate damage, already settled).
- `small`: minor damage under $25,000. Gets a polite note and a checklist.
- `refer`: outside LA and Ventura counties. Gets a referral message.

Every visitor (except `refer`) also sees a "what to gather" checklist for their loss type. The same checklists can be used for the automatic reply email.

## Compliance notes

- Every page should show her name and license number. California Insurance Code §15032 asks for a name, address or license number, so the office address was left out of the footer. Emails need the license number too (§1725.5).
- Client letters are excerpts. Every page that shows them has the line "Every claim is different. Past results don't guarantee an outcome." under them. Keep it there: the footer no longer repeats it.
- Have Sheri or her attorney review the wording still marked `[Sheri to confirm]`.
- These FAQ answers no longer carry a note on the page, but Sheri still needs to approve them before launch:
  - `claims/california-fair-plan/index.html`: "Does the FAIR Plan pay for smoke damage?"
  - `claims/house-fire/index.html`: "Does insurance cover water damage from putting out the fire?"
  - `claims/house-fire/index.html`: "Is it too late if I've already accepted a payment?"
  - `claims/smoke-damage/index.html`: "Is smoke damage covered by homeowners insurance?"
  - `claims/smoke-damage/index.html`: "Who pays for smoke testing?"
  - `claims/smoke-damage/index.html`: "Is it too late to get help with a Palisades or Eaton smoke claim?"
  - `claims/water-damage/index.html`: "Does homeowners insurance cover water damage?"
  - `claims/water-damage/index.html`: "Is mold covered?"
  - `claims/water-damage/index.html`: "Do I have to use the insurance company's contractor?"
  - `claims/wildfire-total-loss/index.html`: "What does a public adjuster cost?" (Sheri to add her fee structure and confirm the wording against current California rules for claims after declared disasters.)
  - `claims/wildfire-total-loss/index.html`: "How does a contents claim work after a total loss?"
  - `claims/wildfire-total-loss/index.html`: "Can you help if my claim involves the California FAIR Plan?"
  - `claims/wildfire-total-loss/index.html`: "Can I hire a public adjuster if my claim is already open?"
  - `faq/index.html`: "How much do public adjusters charge in California?" (Sheri to add her fee structure here and confirm the wording against current California rules.)
  - `faq/index.html`: "Do I pay anything upfront?"
  - `faq/index.html`: "Can I cancel the contract if I change my mind?"
  - `faq/index.html`: "Is it too late if my claim is already open?"
  - `faq/index.html`: "What kinds of claims does SGE handle?" (Sheri to confirm whether she takes commercial claims.)
  - `index.html`: "How much do public adjusters charge in California?" (Sheri to add her fee structure here and confirm the wording against current California rules.)
  - `index.html`: "Is it too late if my claim is already open?"
