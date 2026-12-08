# Solae

Website for **Solae**, modest swim sets for teen girls.

The design is built from flat fields of the brand colours (coral, berry, seafoam,
apricot, shell) on cream, drawing on the client's references: a coral ticker, icon
band and colour blocks with turning stamps; a three-panel hero, featured product grid
and two-voice headlines; a ribbon of words and a white product card; checkered bands
and arched photo frames; a huge serif word on the story hero and the wordmark set
across the footer. The spiral sun, coastal motifs and fonts (Lora headings, Poppins
body) come from the brand kit.

## Stack

- React 19, TypeScript, Vite
- React Router (data router, dynamic `/sets/:slug` route with a loader and a 404 boundary)
- shadcn/ui on Radix, Tailwind CSS v4
- GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis for motion and smooth scroll
- Fonts: Lora (headings) and Poppins (body), self-hosted via Fontsource

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: three-panel hero with a ribbon of words, icon band, product grid, what makes a set, colour block, about, photo frames |
| `/sets` | The launch collection: colourway names around the set, product card, colour block |
| `/sets/:slug` | One swim set (`berry`, `coral-pink`, `seafoam`, `apricot`): gallery, colourways, notify form, FAQ, packaging details. An unknown slug shows the 404 page |
| `/story` | Our story: the name, vision, mission, how Solae feels, colour block |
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
- **Set names, colours and copy** in `src/data/sets.ts`.
- **Launch date:** "April 2027" in the announcement bar, hero, product tiles and waitlist.
- **Instagram handle and link:** `INSTAGRAM` in `src/components/brand/logo.tsx`.
- **Waitlist:** front-end only for now (saved to `localStorage`). Connect it to an email
  service in `joinWaitlist()` in `src/components/sections/waitlist.tsx`.
- **Bag:** a placeholder until a store exists.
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
