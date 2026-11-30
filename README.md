# The Shoki Store website

Showcase website for The Shoki Store, Rohtak: gift hampers, snacks, chocolates and imported products.
Enquiry-only. There is no cart, checkout or payments. Customers enquire on WhatsApp or visit the store.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Motion and Lucide. All free and open source.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Updating content (owner)

Two tools, no code:
- **Google Sheet** for quick changes: availability, price, "new" tag, hide an item.
- **/admin page** for adding or editing products and hampers (with photos), shop details, About text and Instagram posts.

Owner instructions: `docs/OWNER-GUIDE.md`. One-time developer setup (GitHub login, Vercel, Sheet): `docs/SETUP-CMS.md`.

Under the hood: content lives in `src/content/` (one JSON file per hamper and product). The file name is the item's slug.
Availability is a manual label (`in-stock`, `limited`, `ask`, `out-of-stock`); the site never shows live stock.
Prices are optional. Without one the card says "Price on WhatsApp".
Photos can also be added by hand: `public/images/products/<slug>.jpg` is matched to a product automatically.

Try the admin locally with no login: run `npx decap-server` and `npm run dev`, then open `/admin`.

## Before launch

See `LAUNCH-CHECKLIST.md`. Entries marked `placeholder` or `priceIsPlaceholder` are samples.

## Deploying (Vercel free tier)

1. Push the project to GitHub and import it in Vercel.
2. Add the environment variable `NEXT_PUBLIC_SITE_URL` with the live address (e.g. `https://yourdomain.com`).
   Links, the sitemap and search listings use it.
3. After launch: claim the Google Business Profile and submit `/sitemap.xml` in Google Search Console.

Next.js here is a newer version than most guides cover. Check `node_modules/next/dist/docs/` before changing framework-level code.
