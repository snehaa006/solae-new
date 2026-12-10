# Solae

Website for **Solae**, modest swim sets for teen girls.

The site is a quiet, photo-led storefront in the spirit of Almada and John Hardy:
lots of porcelain white space, small sans text, Lora serif only for headings and italic
accents, square image frames and Apple-style pill buttons in sentence case.
Pictures do the work. Every set has a product shot (laid flat on linen) and a
campaign shot (out in the sun), and product tiles swap to the second on hover.
The home page opens on two pictures side by side; the shop and story pages each open
on one full-width picture with a small caption, and the header turns light over them.

Motion stays soft: a first-visit intro where the sun draws itself, a sun page transition,
the opening pictures settling in, text and pictures fading up on scroll, and a quick-add
bar on product tiles. Nothing spins or floats.

## Stack

- React 19, TypeScript, Vite
- React Router (data router, dynamic `/sets/:slug` route with a loader and a 404 boundary)
- shadcn/ui on Radix, Tailwind CSS v4
- GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis for motion and smooth scroll
- Fonts: Lora (headings) and Poppins (body), self-hosted via Fontsource

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: two-picture hero, the four sets, a word that writes itself across a picture, and her story as a timeline that slides sideways while the page holds |
| `/sets` | The shop: colourway strip, then the sets in an Almada-style grid (3, 4 or 6 across) with a quick view drawer. Four extra placeholder colourways (rose, sky, lemon, navy) fill the grid until the real line-up is set |
| `/sets/:slug` | One swim set (`berry`, `coral-pink`, `seafoam`, `apricot`): four-photo gallery, colourways, sizes, details, packaging. An unknown slug shows the 404 page |
| `/story` | Our story: "soleil" over the courtyard, the name, vision and mission, how Solae feels |
| `*` | 404, "Lost at sea" |

## Scripts

```bash
npm install
npm run dev            # local dev server
npm run build          # production build in dist/ (browser routing)
npm run build:preview  # static preview in dist-preview/ (hash routing, relative paths)
npm run typecheck
npm run deploy:staging # build and deploy the testing copy
npm run deploy         # build and deploy the live site (from main only)
```

Use `build:preview` for any host that serves from a subfolder or can't rewrite URLs.
It uses `#/` URLs, so it works from any folder.

## Deploying

Two Workers on Cloudflare (static assets), one config in `wrangler.jsonc`:

| Site | URL | Deploys from |
| --- | --- | --- |
| Staging (testing) | https://solae-staging.snehagupta.workers.dev | the work branch, after every change |
| Live | https://solae.snehagupta.workers.dev | `main`, once a change is checked on staging |

The flow: build on a branch and `npm run deploy:staging`; check it on the
staging URL; then merge to `main` and `npm run deploy` from `main`.

`wrangler.jsonc` serves `dist/` and falls back to `index.html` for client routes,
so clean URLs like `/sets/seafoam` work. To deploy:

```bash
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npm run deploy:staging
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npm run deploy
```

The token needs the account's Workers Scripts edit permission. On Vercel,
`vercel.json` does the same `index.html` fallback.

## Placeholders to replace

- **Photos:** everything in `src/assets/photos/` is an AI-generated stand-in (no people),
  drawn from the set designs. Swap in the real photography, keeping the file names, or
  update the imports:
  - `flat-<set>.webp`: the product shot for each set, 4:5, used on tiles, the bag and the
    first gallery image. The gallery's print close-up is a zoom of the same file.
  - `scene-<set>.webp`: the same set out in the sun, 4:5, shown on hover and in the gallery.
  - `pool.webp` (shop cover) and `courtyard.webp` (story cover) are wide;
    `sets-row.webp`, `shore.webp` and `pouch.webp` fill the rest.
- **Prices and sizes:** SAR 289 per set and sizes XS to XL in `src/data/sets.ts` are
  placeholders until they are confirmed.
- **Set names, colours and copy** in `src/data/sets.ts`.
- **Launch date:** "April 2027" in the announcement bar, hero, product tiles and waitlist.
- **Instagram handle and link:** `INSTAGRAM` in `src/components/brand/logo.tsx`.
- **Waitlist:** front-end only for now (saved to `localStorage`). Connect it to an email
  service in `joinWaitlist()` in `src/components/sections/waitlist.tsx`.
- **Bag:** works in the browser only (saved to `localStorage`); checkout is disabled until a store exists.
- **Size guide:** no measurements yet, by design. Add them once they're confirmed.

## Where things live

- `src/lib/brand.ts`: brand colours and the sun, letter and motif artwork parsed from the sprite
- `src/index.css`: Tailwind theme and shadcn tokens mapped to the brand palette
- `src/styles/solae.css`: the design system and section styles
- `src/hooks/use-reveals.ts`: quiet scroll reveals (`data-split`, `data-reveal`, `data-zoom`)
- `src/app/`: providers for the intro, smooth scroll, overlays and page transitions
- `src/components/home/`: home page sections
- `src/components/sections/`: shared pieces (product card, waitlist, packaging details)
- `src/pages/`: route pages
- `design/traced/`: source SVGs traced from the brand kit
