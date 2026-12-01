# Simran Bohara — portfolio

A premium editorial portfolio for Simran Bohara (marketing, content & UGC, Kathmandu).
Built with **Next.js 16 (App Router) + TypeScript + Motion**, exported as a static site and deployed on **Cloudflare** (Workers static assets).

The "book" is a feeling, not a gimmick:
- **Cover intro** — an oxblood cloth cover with a Dhaka-weave band parts at the spine and swings open (once per session). It respects reduced motion, and can be skipped with a click or Enter.
- **Section labels** numbered like chapters: `(01) About … i / viii`.
- **Index menu**: turns in like a book page.
- **Page-turn reveals**: blocks settle into place, and headlines rise line by line.
- **Back-cover footer**, with a **Close the book** link that replays the cover.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → ./out
npm start          # preview ./out
```

Node 20+ recommended.

## Deploy to Cloudflare (Workers static assets)

`next build` writes a static site to `out/`, and `wrangler.toml` tells Cloudflare to serve that folder (`[assets] directory = "./out"`).

**Git (connected in the Cloudflare dashboard):** Workers & Pages → Create → Import a repository.
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- The Worker name in the dashboard must match `name` in `wrangler.toml` (`simran-portfolio`).

**CLI:** `npx wrangler login`, then `npm run deploy`.

`public/_headers` sets long-term caching for hashed assets and basic security headers. A custom domain can be added under the Worker → Settings → Domains & Routes.

## SEO

- **Canonical, Open Graph and Twitter tags**, plus a share image at `public/og.jpg` (1200×630).
- **JSON-LD** structured data: Person, WebSite and ProfilePage, all set in `app/layout.tsx`.
- **`sitemap.xml` and `robots.txt`**, generated at build time from `app/sitemap.ts` and `app/robots.ts`.
- **Domain:** canonical URLs, the sitemap and structured data use `https://simranbohara.com.np` (`siteUrl` in `content/site.ts`, or override with `NEXT_PUBLIC_SITE_URL`).
- **Images:** photos in `public/media` are WebP. Share images stay JPEG (`og.jpg`) because some social apps ignore WebP.
- **Security headers** live in `public/_headers`: HSTS, CSP, nosniff, frame and referrer policy. If you add media from a new host, add that host to `img-src` or `media-src` in the CSP.
- **Fonts** are self-hosted with `next/font/local`, preloaded and with matched fallbacks. The wordmark is sized with container units, so the page has no layout shift.
- **Search Console:** add the site and submit `/sitemap.xml`.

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

- **Type:** Hanken Grotesk (variable) for display and text, set light (400) with tight tracking. Bodoni Moda italic is a rare accent: the hero tagline and the cover only. IBM Plex Mono is for captions, labels and meta. All three are self-hosted through Fontsource.
- **Grid:** 12 columns with one gutter (`.grid`), and every section snaps to it. It becomes 6 columns under 860px.
- **Section labels:** `(01) About ……… i / viii`, which nods to the book.
- **Media:** Simran’s own photos and reel covers live in `public/media/`, taken from her Instagram. Reel covers link to the live reels.
- **Colour:**

| Token | Value | Use |
|---|---|---|
| Night | `#0e0d0c` | dark bands |
| Paper | `#f2ede4` / `#e8e1d5` | light bands |
| Ink | `#141210` | text on paper |
| Oxblood | `#4a1a1f` | cover + contact |
| Accent | `#e2482a` | reserved, used sparingly |
