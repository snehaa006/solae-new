# Solae

Website for **Solae**, modest swim sets for teen girls.

The concept is *a day in the sun*. The page runs from sunrise (the hero, where the
Solae mark rises out of the water) to sunset (the footer). The brand's spiral sun,
coastal motifs and colours come straight from the brand kit.

## Stack

- React 19, TypeScript, Vite
- React Router (data router, dynamic `/sets/:slug` route with a loader and a 404 boundary)
- shadcn/ui on Radix, Tailwind CSS v4
- GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis for motion and smooth scroll
- Fonts: Lora (headings) and Poppins (body), from Google Fonts

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: hero, the set, collection, story, details, waitlist |
| `/sets` | The launch collection |
| `/sets/:slug` | One swim set (`berry`, `coral-pink`, `seafoam`, `apricot`). An unknown slug shows the 404 page |
| `/story` | Our story: vision, mission, the name |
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

- **Product imagery:** the swim sets are fine-line SVG flats (`src/components/art/sketch.tsx`) until real product photos exist. The palm-shadow light in the arches is drawn live in code (`src/lib/palm-light.ts`), so it needs no photo.
- **Set names, colours and copy** in `src/data/sets.ts`.
- **Launch date:** "April 2027" in the announcement bar, hero and waitlist.
- **Instagram link** in `src/components/layout/site-footer.tsx`.
- **Waitlist:** front-end only for now (saved to `localStorage`). Connect it to an email
  service in `joinWaitlist()` in `src/components/sections/waitlist.tsx`.
- **Bag:** a placeholder until a store exists.
- **Size guide:** no measurements yet, by design. Add them once they're confirmed.

## Where things live

- `src/lib/brand.ts`: brand colours and the sun, letter and motif artwork parsed from the sprite
- `src/index.css`: Tailwind theme and shadcn tokens mapped to the brand palette
- `src/styles/solae.css`: the design system ("Golden hour, framed") and section styles
- `src/components/art/`: the palm-light canvas and the swim-set sketches
- `src/hooks/use-reveals.ts`: scroll reveals (`data-split`, `data-reveal`, `data-arch`, `data-draw`)
- `src/app/`: providers for the intro, smooth scroll, overlays and page transitions
- `src/components/sections/`: home page sections
- `src/pages/`: route pages
- `design/traced/`: source SVGs traced from the brand kit
