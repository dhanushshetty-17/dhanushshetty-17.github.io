# Dhanush Shetty

A static engineering portfolio built with Next.js. The site includes case studies, a filterable directory of public GitHub repositories, and selected credentials.

## Develop and build

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Node.js 20.9 or newer is required. A production build exports HTML and assets to `out/`. The build attempts to refresh the repository snapshot using GitHub’s public API. If the API is unavailable, the saved snapshot remains usable. Run `npm run sync:github` to refresh it separately. The optional `GITHUB_TOKEN` is read only by the build script.

## Deploy

On Vercel Hobby or Netlify, use `npm run build` and publish `out/`. Set `SITE_URL` to the production origin to enable canonical URLs, the sitemap, and social image URLs. For a GitHub Pages project site at `https://account.github.io/repo/`, use the same build with `SITE_URL=https://account.github.io` and `NEXT_PUBLIC_BASE_PATH=/repo`. Publish `out/` as the Pages artifact. Leave the base path unset for a site served from the domain root.

## Edit content

- Update profile and education in `data/profile.ts`.
- Update case studies in `data/projects-a.ts`, `data/projects-b.ts`, and `data/project-notes.ts`.
- Update the curated list and verification links in `data/credentials.ts`. Public previews live in `public/credentials/`.
- Replace `public/resume.pdf` when the source résumé changes.

## Hero artwork

The decorative image at `public/images/circuit-board.webp` was created with the built-in ImageGen tool. It also appears in the portfolio’s social image.

> Use case: photorealistic-natural. Asset: editorial image for the right half of a software engineer's portfolio hero, portrait 4:5 composition. Fine-art macro studio photograph of a single vintage forest-green printed circuit board standing vertically on muted dark green paper. Shot straight down at a slight diagonal with shallow angle, a large square black integrated circuit near center, hairline copper-gold traces radiating to carefully spaced components, a hint of film grain and a gentle highlight at the upper right. Keep the board architecture abstract and the depth realistic, broad pools of shadow, subdued organic olive and moss greens, subtle antique brass, high-end print magazine photography. Board visually dominates center, softly vignetted, tightly cropped, dim and sophisticated without looking murky. No text, no visible lettering, no human, no logos, no mock UI, no bright neon, no borders or typography. This is a decorative engineering image, not a screenshot.
