# Deploying the prototype (frontend only)

The storefront ships with **bundled demo data** (`lib/mockData.ts`) and **local
images** (`public/img/`), so it runs as a complete, clickable prototype with **no
backend**. Everything works through to the checkout confirmation screen — the
final "Pay" step is simulated (no real payment is taken).

This is ideal for a client pitch: host just this `frontend/` folder.

## What works in prototype mode
- Browse meals, recipe packages and the supermarket
- Full meal customisation with live totals (banku balls, Jollof per-piece **and**
  by-weight proteins, sides, spice…)
- Recipe ingredient builder (adjust quantity, swap brands, remove items)
- Department tree + search + filter in the supermarket
- Product galleries with hover / pinch zoom
- Unified cart and a working checkout form that ends on an "Order placed ✅"
  confirmation (no payment is processed)

## Run locally
```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
```

## Host it (recommended: Vercel — free, zero config)
1. Push the `frontend/` folder to a GitHub repo.
2. On https://vercel.com → "New Project" → import the repo.
3. Framework preset: **Next.js**. No environment variables needed — prototype
   mode is the default.
4. Deploy. Share the URL with your client.

> Netlify works too: "Import from Git", build command `npm run build`,
> publish handled by the Next.js plugin. Again, no env vars required.

## Regenerating the product images (optional)
The images are committed, so you don't need this. To re-create them:
```bash
node scripts/gen-placeholder-images.mjs
```
To use real photos instead, drop files into `public/img/` named
`<product-slug>-1.svg|jpg|png` (and `-2`, `-3` for extra gallery shots), or edit
the `main_image` / `gallery` URLs in `lib/mockData.ts`.

## Switching to the real Django backend later
Edit `frontend/.env.local`:
```
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_MEDIA_URL=https://your-api-host       # for uploaded images
NEXT_PUBLIC_API_URL=https://your-api-host/api/v1
```
No component changes are required — `lib/api.ts` swaps the data source based on
that one flag.
