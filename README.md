# Shutter UP Studios

Photography & videography landing site for **Shutter UP Studios by AJ Manabat** (San Fernando, Pampanga).

Built with **Next.js 14** (App Router), **TypeScript**, **Tailwind**, **Framer Motion**, and **Radix UI**.

---

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Script | Action |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | ESLint |
| `npm run audit:high` | Fail-fast `npm audit` at `high` severity |

Windows shortcut: double-click `start-dev.bat` (kills any process on port 3000, starts `npm run dev`, opens Chrome).

---

## Project structure

```
app/
  layout.tsx        # Metadata, JSON-LD, fonts, security CSP
  page.tsx          # Landing composition
  sitemap.ts        # /sitemap.xml
  robots.ts         # /robots.txt
  globals.css       # Tailwind + custom utilities (marquee keyframes, etc.)
components/
  site-header.tsx       # Adaptive header (Framer Motion shutter wipe)
  hero.tsx              # Cinematic video hero
  about-section.tsx     # Mouse-parallax photo stage with hanging strings
  photo-stack.tsx       # Drag-to-flip photo deck
  gallery-grid.tsx      # Category decks + modal viewer
  services-section.tsx  # Glassy service cards over photo slideshow
  logo-marquee.tsx      # JS-driven brand-logo marquee
  cta-section.tsx       # Two-column contact pitch + form
  floating-messenger.tsx# Scroll-revealed FAB
  site-footer.tsx       # Three-column dark footer
  ui/                   # Shadcn primitives (button, sheet, dialog)
lib/
  data.ts           # Gallery, services, testimonials (typed)
  utils.ts          # cn() helper
public/
  Samples/          # Local photography assets (compressed)
  companies/        # Client logos for the marquee
  hero-video.mp4    # ⚠️ Hero background video — SEE DEPLOYMENT NOTES BELOW
  logo-dark.png     # Brand mark (dark backgrounds)
  logo-light.png    # Brand mark (light backgrounds)
```

---

## Deployment — GitHub + Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create shutterupstudiosph --public --source=. --remote=origin --push
```

If you don't have the GitHub CLI (`gh`), create the repo manually at <https://github.com/new>, then:

```bash
git remote add origin https://github.com/<your-user>/shutterupstudiosph.git
git branch -M main
git push -u origin main
```

### 2. Connect to Vercel

1. Sign in at <https://vercel.com> with your GitHub account.
2. **Add New → Project** → pick the `shutterupstudiosph` repo.
3. Vercel auto-detects Next.js. Defaults are fine; `vercel.json` already pins the region to `sin1` (Singapore) and uses `npm install --no-audit --no-fund` for faster cold builds.
4. Click **Deploy**.

Every subsequent `git push` to `main` triggers an automatic production deploy. Pushes to other branches deploy as preview URLs.

### 3. Custom domain

In the Vercel project's **Settings → Domains**, add `shutterupstudiosph.com` (and `www.shutterupstudiosph.com`). Vercel will give you the DNS records to set with your registrar:

- A record `@` → `76.76.21.21`
- CNAME `www` → `cname.vercel-dns.com`

---

## ⚠️ Deployment notes

### Hero video (98 MB)

`public/hero-video.mp4` is **98 MB uncompressed** — that's large enough to:

- Slow every deployment significantly (Vercel uploads the full `public/` tree).
- Burn through Vercel's Hobby-tier bandwidth budget quickly (100 GB/mo).
- Hurt LCP for first-time mobile visitors.

**Recommended fix** — install [ffmpeg](https://ffmpeg.org/) and run:

```bash
ffmpeg -i public/hero-video.mp4 \
  -vf "scale=1920:-2" \
  -c:v libx264 -preset slow -crf 28 \
  -movflags +faststart -an \
  public/hero-video.compressed.mp4

# Replace once you've checked quality
mv public/hero-video.compressed.mp4 public/hero-video.mp4
```

Expected output: ~5–10 MB. Same visible quality.

**Even better**: host the video on a video CDN (Cloudinary, Mux, Bunny) and swap the `src` in [components/hero.tsx](components/hero.tsx).

### Image optimization

`next.config.js` is already set up for:

- AVIF / WebP delivery via `next/image`
- 1-year edge caching (`minimumCacheTTL`)
- Remote image hosts allowed: `images.unsplash.com`, `*.supabase.co`, `res.cloudinary.com`
- Bundle slimming via `optimizePackageImports`

### Security headers

`next.config.js` ships a baseline CSP plus `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. If you add third-party scripts (analytics, embeds), update the CSP to allow them.

---

## Future data layer (Supabase / Cloudinary)

`lib/data.ts` already exports typed interfaces (`GalleryItem`, `Service`, `Testimonial`). To wire up Supabase, replace the constant exports with server-side fetches:

```ts
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(URL, ANON_KEY);

export async function getGallery(): Promise<GalleryItem[]> {
  const { data } = await supabase
    .from("gallery")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}
```

Then convert `app/page.tsx` to `async` and `await getGallery()`. Next.js App Router will server-render it.

---

## Contact

Phone · `0994 819 3170`
Email · `ajlouissemanabat0@gmail.com`
Facebook · <https://www.facebook.com/ShutterupStudios08>
