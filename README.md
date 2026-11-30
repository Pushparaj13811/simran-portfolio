# Simran Bohara — portfolio

A premium editorial portfolio for Simran Bohara (marketing, content & UGC, Kathmandu).
Built with **Next.js 16 (App Router) + TypeScript + Motion**, exported as a static site and deployed on **Cloudflare Pages**.

The "book" is a feeling, not a gimmick:
- **Cover intro** — an oxblood cloth cover with a Dhaka-weave band parts at the spine and swings open (once per session). It respects reduced motion, and can be skipped with a click or Enter.
- **Chapter running heads** (i–vii) on every section, plus a live chapter label in the nav.
- **Contents menu**: the menu turns in like a book page.
- **Page-turn reveals**: blocks settle into place as you scroll, and media show a folded corner on hover.
- **Back-cover footer**, with a **Close the book** link that replays the cover.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → ./out
npm start          # preview ./out
```

Node 20+ recommended.

## Deploy to Cloudflare Pages

**Option A — Git (recommended)**
1. Push this folder to a GitHub/GitLab repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command: `npm run build` · Build output directory: `out` · Environment variable: `NODE_VERSION = 22`.
4. Every push to `main` redeploys. Add your custom domain under the project's *Custom domains*.

**Option B — CLI**
```bash
npm i -g wrangler
wrangler login
npm run deploy     # builds, then: wrangler pages deploy out --project-name simran-bohara
```

`public/_headers` sets long-term caching for hashed assets and basic security headers.

## Editing content

Everything lives in **`content/site.ts`**: profile, intro, experience, services, reels, stills, showreel, case studies and approach.

**Adding real work:** put files in `public/media/` and set `src` (and `poster` for videos):

```ts
{ kind: "video", title: "Glow serum UGC", meta: "9:16 · 30s", ratio: "9 / 16",
  src: "/media/glow-ugc.mp4", poster: "/media/glow-ugc.jpg", tone: ["#a7b09b", "#454e3f"] }
```

Anything without `src` shows a clearly labelled **Placeholder**. Videos never preload. They play on hover, and the showreel plays while it's on screen. Export reels as H.264 MP4, around 1080×1920, under about 8 MB each.

**Case studies:** replace the two placeholders in `cases`. Only add outcomes, client names and numbers that are verified.

## Structure

```
app/            layout (fonts, metadata), page, globals.css (design system)
components/     Cover, Nav, Hero, Showreel, Services, Portfolio, Contact, Sections, Media, Reveal…
content/site.ts all copy + media
public/         favicon, _headers, media/
```

## Design system

| Token | Value | Use |
|---|---|---|
| Night | `#0e0d0c` | dark bands |
| Paper | `#f2ede4` / `#e9e2d5` | light bands (lokta-paper ivory) |
| Ink | `#161412` | text on paper |
| Accent | `#e2482a` | dots, CTAs, numerals — sparingly |
| Oxblood | `#4a1a1f` | cover + back cover |

Type: **Instrument Sans** (variable) for display and text, **Instrument Serif** italic for accents. Both are self-hosted through Fontsource, so there are no Google Fonts requests at runtime.
