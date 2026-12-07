# schoolsdragsters.com

The Schools' Dragsters website, built with [Astro](https://astro.build). Three pages: About, Gallery, Downloads.

## Run it locally

    npm install
    npm run dev

## Edit it

| To change | Edit |
|---|---|
| Download links, videos, photo captions, GitHub address, contact email | `src/data/site.js` |
| Photos | drop image files into `src/assets/gallery/` (shown in file-name order) |
| About page text | `src/pages/index.astro` |
| Colours, fonts, header and footer | `src/layouts/Base.astro` |

A download with an empty `url` shows as "Coming soon". Videos are YouTube embeds: add the video id to `VIDEOS`.

Keep big files (the app DMG, STEP files, PDFs) out of this repository. Put them in the files repository
and link to them; use GitHub Releases for the app.

## Deploy on Cloudflare Pages

Create a Pages project from this repository with:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

Then add `schoolsdragsters.com` as a custom domain on the project.
