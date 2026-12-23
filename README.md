# Kestrel

A travel layer for AI agents: one integration that lets an agent search, price and book flights, hotels and cars inside the conversation it is already having.

This is a static marketing site built as a visual study of [gojinko.com](https://gojinko.com). The layout language, colour tokens and motion are derived from a teardown of that site; the copy, product story and imagery here are our own.

**The repository is public because GitHub Pages on the free plan only publishes from public repositories.**

## Stack

- React 19 + Vite 6, exported as static files (`vite build` writes `dist/`)
- No server, no runtime dependencies beyond the bundle
- Self-hosted fonts: Work Sans (variable) and DM Mono, served from `src/fonts/` through CSS so Vite hashes and base-prefixes them
- The hero photograph is drawn to a canvas as a block-dither that resolves into the image, then cross-fades. The effect is reimplemented here, not copied: block size eases from 38px to 10px over 1.5s, then a 400ms cross-fade, with slow ambient flicker regions after that. `prefers-reduced-motion` gets a static block frame instead.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static export to dist/
npm run preview
```

## Deploy

`.github/workflows/pages.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. The base path is set from the repository name (`BASE_PATH=/<repo>/`) so assets resolve under the project path.

## Imagery

Photographs are CC0 / public domain, sourced from Openverse (rawpixel CC0 collections) and cropped, colour-graded and dithered here.
