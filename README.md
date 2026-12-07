# Create P Visuals

Portfolio of Pranav Ramachandran. Next.js (static export), TypeScript, hand-written CSS, GSAP.

## Run it

```powershell
npm install
npm run dev      # live reload on http://localhost:3000
npm run build    # writes the finished site to /out
npm start        # serves /out on http://localhost:3000
npm test         # browser checks against the running build (needs: npx playwright install chromium)
```

## Edit it

| To change | Edit |
| --- | --- |
| Contact details, jobs, education, metrics, toolkit | `src/content/site.ts` |
| Films: titles, roles, descriptions | `src/content/projects.ts` |
| A chapter's layout | `src/components/chapters/` and `src/styles/` (a: 01-03, b: 04-06, c: 07-12 and case files) |
| Illustrations | `src/components/Art.tsx` (vector), `tools/art.py` (portraits, lens, reel, textures, wordmark) |
| Scroll choreography | `src/components/Motion.tsx` |

### Add a film
1. Put the original in `source-media/` and add an entry to `tools/media_manifest.json` (poster time, preview range, still times, all in seconds).
2. `tools\venv\Scripts\python tools\media.py` makes the web video, preview, poster and stills and a local asset inventory.
3. Add one object to `src/content/projects.ts`. Its case file, archive entry and sitemap line follow. Set `featured: true` to put it under Selected.

`tools\venv\Scripts\python tools\showreel.py` recuts the reel from the cut list at the top of that file. If an official reel exists, replace `public/media/video/showreel.mp4` and update `src/content/showreel.json`.

The Python environment is `python -m venv tools/venv`, then `tools\venv\Scripts\pip install -r requirements.txt`. FFmpeg must be installed.

## Deploy

`/out` is a plain static site, so any static host works.

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain before building. Canonical links, the sitemap and share images depend on it.
2. Build, then upload `/out`. On Vercel, Netlify or Cloudflare Pages: build command `npm run build`, output folder `out`.
3. Every video is under 25 MB, which fits Cloudflare Pages' per-file limit. To host media elsewhere, upload `public/media` to a bucket such as Cloudflare R2 and set `NEXT_PUBLIC_MEDIA_BASE`.
4. Give `/media`, `/photo`, `/art` and `/_next/static` a long cache lifetime.

`source-media/` (about 4 GB of originals) is git-ignored and must not be deployed.

## Credits
Fonts, all SIL Open Font License, self-hosted: Anybody, Bricolage Grotesque, Martian Mono, Covered By Your Grace. All illustrations are original to this site.
