# Solae

Website for **Solae**, modest swim sets for teen girls.

The site is a quiet, photo-led storefront in the spirit of Almada and John Hardy:
lots of porcelain white space, small sans text, Lora serif only for headings and italic
accents, square image frames and Apple-style pill buttons in sentence case.
The home page opens on two pictures side by side, then one calm line, the four sets edge
to edge on flat tiles of their own colour, two small navigation tiles, an offset photo
pair, a centred quote and a light footer with the mailing list. Colour comes from the
sets themselves (berry, coral pink, seafoam, apricot), with berry ink for type.

Motion stays soft: a first-visit intro where the sun draws itself, a sun page transition,
the hero pictures settling in, text and pictures fading up on scroll, and a quick-add bar
on product tiles.

## Stack

- React 19, TypeScript, Vite
- React Router (data router, dynamic `/sets/:slug` route with a loader and a 404 boundary)
- shadcn/ui on Radix, Tailwind CSS v4
- GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis for motion and smooth scroll
- Fonts: Lora (headings) and Poppins (body), self-hosted via Fontsource

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: hero, benefits strip, product row, feature band, about, photo row |
| `/sets` | The launch collection: colourway names around the set, product grid, banner |
| `/sets/:slug` | One swim set (`berry`, `coral-pink`, `seafoam`, `apricot`): gallery, colourways, notify form, FAQ, packaging details. An unknown slug shows the 404 page |
| `/story` | Our story: the name, vision, mission, how Solae feels |
| `*` | 404, "Lost at sea" |

## Scripts

```bash
npm install
npm run dev            # local dev server
npm run build          # production build in dist/ (browser routing)
npm run build:preview  # static preview in dist-preview/ (hash routing, relative paths)
npm run typecheck
npm run deploy         # build and deploy to Cloudflare
```

Use `build:preview` for any host that serves from a subfolder or can't rewrite URLs.
It uses `#/` URLs, so it works from any folder.

## Deploying

Live on Cloudflare (Workers static assets): https://solae.snehagupta.workers.dev

`wrangler.jsonc` serves `dist/` and falls back to `index.html` for client routes,
so clean URLs like `/sets/seafoam` work. To redeploy:

```bash
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npm run deploy
```

The token needs the account's Workers Scripts edit permission. On Vercel,
`vercel.json` does the same `index.html` fallback.

## Placeholders to replace

- **Photos:** everything in `src/assets/photos/` is an AI-generated stand-in (no people).
  Swap in the real product and campaign photography, keeping the file names, or update
  the imports. Product shots are 4:5; `hero.webp` and `pool.webp` are wide.
- **Studio sets:** product tiles and the product page show cut-outs of the sets
  (`src/assets/cut/`) on a soft set built in CSS (`src/components/brand/stage.tsx`), with a
  palm-shadow texture (`src/assets/shade.webp`). Replace the cut-outs with real product
  shots on transparent backgrounds, or swap the `Stage` for photos.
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
