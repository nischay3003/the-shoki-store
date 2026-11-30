# Launch checklist

Things that are placeholders or unconfirmed. Clear every line before going live.

## Blockers
- [ ] Hamper prices in `src/data/hampers.json` are TEMPORARY (`"priceIsPlaceholder": true`). Replace with real prices and remove the flag.
- [ ] Hamper contents lists (`contents`) are empty for every hamper.
- [ ] Hamper collections (mood / occasion) only set for Chai Pe Lambi Charcha. Assign the rest.
- [ ] Instagram: add 6 post images and links in `src/data/instagram.ts`.
- [ ] Store photographs (Visit Us, About).
- [ ] Product photos for "New on the shelf" / Store pages.
- [ ] Real production domain (needed for absolute share links and sitemap).

## Confirmed
- WhatsApp number: 919817326281
- Phone for calls: 9817326281 (temporary; replace with the business number, Admin → Shop details)
- Address: The Shoki Store, Sonipat Stand Chowk, near Shree Krishna Honda, Rohtak 124001
- Hours: open daily, 8 am to 11 pm
- Shop coordinates (map embed + business JSON-LD): 28.8963227, 76.5950356, from the Maps place link
- Google Maps link: https://maps.app.goo.gl/9bWj5wsMabQbPMvn9
- Fifth hamper name: Shaan o Shaukhat 2.0

## Stage 4 / SEO
- [ ] `src/data/products.json` holds SAMPLE products (`"placeholder": true`, no photos, no prices). They are noindex and left out of the sitemap. Replace with real products.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel (canonicals, sitemap, JSON-LD and share images all use it).
- [ ] Claim and complete the Google Business Profile (name, address, hours, photos, category "Gift shop"). This matters most for "near me" and map searches.
- [ ] Add the site to Google Search Console and submit `/sitemap.xml`.
- [ ] Country-of-origin data for imported products, then enable Discover by country.
- [ ] Discover mood/occasion pages with no items are noindex until hampers or products are assigned to them.

## Stage 5
- [ ] Milka chocolates (`src/data/products.json`): price 230 is confirmed, but the five flavours (Alpine Milk, Oreo, Hazelnut, Daim, Strawberry) were chosen from well-known Milka flavours, not from stock. Confirm the real flavours, pack size and photos. No country of origin is set.
- [ ] About page copy (`src/data/about.ts`) is a DRAFT. It says hampers are made to feel like a present and can be customised; confirm the customisation policy.
- [ ] Hampers page headline says "wrapped by hand". Confirm.

## Stage 6 (done)
- Lighthouse (mobile, production build): accessibility 100, best practices 100, SEO 100, performance 90-97, layout shift 0 on all audited pages.
- Re-run Lighthouse on the live URL after deploying. Real hosting and a CDN usually score higher than local.
- Still to do by the owner: see the blockers above (prices, contents, photos, products, Instagram posts, domain).

## Branded products (added 2026-11-24)
- [ ] 19 Haldiram's / Lay's / Britannia / cold-drink entries were added by name only (`"placeholder": true`, no price, no photo). Delete any you do not stock, and add the real variants you do.
- [ ] Prices: take them from the pack MRP or your own shelf price. Do not copy Blinkit or other apps' prices.
- [ ] Photos: take your own, or ask your distributor for the brand's official product images. Do not copy images from Blinkit or other retailers.
- [ ] Remove `"placeholder": true` once a product is real and checked, so it appears in search results.

## Content tools (added 2026-11-24)
- [ ] Follow `docs/SETUP-CMS.md`: GitHub repo, OAuth app, Vercel env vars (`GITHUB_OAUTH_CLIENT_ID`, `GITHUB_OAUTH_CLIENT_SECRET`, `SHEET_CSV_URL`), deploy hook, Apps Script triggers.
- [ ] Set `GITHUB_REPO` in `public/admin/config.js`.
- [ ] Give the owner GitHub write access and Editor access to the Sheet, and walk them through `docs/OWNER-GUIDE.md`.
- [ ] Test once on the live site: log in at `/admin`, change one price, see it go live; edit the Sheet, see it go live.

## Brand (2026-11-29)
- Real bow, wordmark and badge extracted from `public/assets/brand` into `public/images/brand`; tab icons in `src/app/icon.png`.
- [ ] If a vector (SVG) logo exists, swap it in for sharper results.

## Hamper builder (2026-11-30, replaced the scroll story)
- [x] Real Snacks Attack photos in use (originals in `public/images/hamper-builder`, web copies in `web/`).
- [ ] Confirm you have the right to use every product photo (see note: some look like brand/retailer catalogue images).
- [ ] Try it on a real phone.
