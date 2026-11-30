# One-time setup for the content tools (developer)

Two systems feed the site. Everything is free.

```
Owner edits Google Sheet ──(Apps Script)──▶ Vercel deploy hook ──▶ rebuild ──┐
                                                                            ├──▶ live site
Owner edits /admin (Decap CMS) ──▶ commit to GitHub ──▶ Vercel auto-deploys ┘
```

- **/admin (Decap CMS)** writes JSON files in `src/content/` (one file per hamper/product, plus `site.json`, `about.json`, `instagram.json`) and uploads photos to `public/images/uploads/`.
- **Google Sheet** is read at build time by `scripts/sync-sheet.mjs` into `src/content/overrides.json` (availability, price, new, hide). A broken or unpublished sheet never fails the build; the previous overrides stay.

## 1. GitHub
1. Push this project to a (private) GitHub repo.
2. Add the owner as a collaborator with **Write** access. Whoever has write access can use `/admin`.
3. In `public/admin/config.js` set `GITHUB_REPO` to `username/repo-name` (and `GITHUB_BRANCH` if not `main`).

## 2. GitHub OAuth app (the admin login)
GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
- Homepage URL: `https://YOUR-DOMAIN`
- Authorization callback URL: `https://YOUR-DOMAIN/api/callback`

Copy the **Client ID** and generate a **Client secret**. (A separate OAuth app is needed for any other domain, e.g. a preview URL.)

## 3. Vercel (free tier)
Import the repo, then add environment variables:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR-DOMAIN` |
| `GITHUB_OAUTH_CLIENT_ID` | from step 2 |
| `GITHUB_OAUTH_CLIENT_SECRET` | from step 2 |
| `SHEET_CSV_URL` | from step 4 |

Also create a **Deploy Hook**: Project → Settings → Git → Deploy Hooks. Copy its URL for step 4.

## 4. Google Sheet
1. Create a Google Sheet with a tab named **Items**. Import `docs/sheet-template.csv` (`npm run sheet:template` regenerates it from the current content).
2. Extensions → Apps Script. Paste `docs/apps-script.gs`.
3. Project Settings → Script properties → add `VERCEL_DEPLOY_HOOK` = the hook URL from step 3.
4. Deploy → New deployment → **Web app**. Execute as **Me**, access **Anyone**. Copy the web app URL. That is `SHEET_CSV_URL`. It returns the sheet as live CSV, which avoids the delay of Google's "Publish to web".
5. Triggers (clock icon) → add two triggers:
   - `onSheetEdit`: From spreadsheet, **On edit**
   - `publishIfDirty`: Time-driven, **every minute**
6. Give the owner Editor access to the sheet.

> Only availability, prices and tags are in the sheet, all of which are public on the website anyway. The web app URL is unguessable but not secret; do not put private data in the sheet.

## Local use (no GitHub login needed)
```bash
npx decap-server        # in one terminal
npm run dev             # in another
# open http://localhost:3000/admin  → Login
```
On `localhost` the admin talks to your local files directly.

## Adding a category or mood
Keep these in step: `src/data/categories.ts` / `src/data/collections.ts` and the `CATEGORIES` / `MOODS_AND_OCCASIONS` lists at the top of `public/admin/config.js`.

## Look of the admin page
- `public/admin/theme.css`: Shoki colours, fonts and buttons. It matches Decap's generated class names, so check it after upgrading Decap.
- `public/admin/preview.js` + `preview.css`: the live "How it looks on the website" card for hampers and products. Availability wording is copied from `src/data/types.ts`.

## Notes
- Decap is loaded from unpkg, pinned to an exact version with an integrity hash (`public/admin/index.html`). To upgrade, change the version and recompute the hash.
- The admin page is `noindex` and blocked in `robots.txt`.
- Don't name any global `window.CMS_CONFIG`. Decap reads that name itself and it breaks the editor.
- Uploaded photos are not resized by Decap. Ask the owner to keep them under 3 MB.
