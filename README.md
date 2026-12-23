# Charles Ugbor — Portfolio

Personal portfolio site for **Charles Ugbor**, Fullstack Software Engineer.
Live at [trulynedum.dev](https://www.trulynedum.dev).

## Tech stack

- [Astro](https://astro.build/) — static site framework
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [astro-icon](https://github.com/natemoo-re/astro-icon) — icons, inlined at build time
- [lottie-web](https://github.com/airbnb/lottie-web) — animations, loaded only when scrolled near
- [Archivo](https://fontsource.org/fonts/archivo) — self-hosted variable font
- [Simple Analytics](https://www.simpleanalytics.com/) — privacy-first analytics

## Getting started

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:4321
npm run check     # typecheck
npm run build     # build to ./dist
npm run preview   # preview the production build locally
```

`check` and `build` share Astro's content cache, so run them one after the other.

## Project structure

```
public/                Résumé, icons, share image, robots.txt
scripts/               Generators for the Lottie files and the share image/icons
src/
  Layouts/Layout.astro Root HTML shell and SEO meta
  animations/*.json    Generated Lottie files
  components/          UI components
  content/posts/*.md   Blog posts
  data.ts              Site content: nav, tools, experience, projects, links
  images/              Portrait and project screenshots, optimised at build time
  lib/                 Client scripts, post queries, structured data
  pages/               Routes: index, projects, tools, blog, [slug], 404, rss.xml
  styles/global.css    Base styles, shared classes, scroll reveals
```

## Content

- **Projects, tools, experience, links** — edit `src/data.ts`.
- **Project screenshots** — drop the image in `src/images/projects/`, import it in
  `src/data.ts` and set it as `img`. Leave out `url` if a site is offline.
- **Blog posts** — add a Markdown file to `src/content/posts/` with `title`, `slug`,
  `date` (`YYYY-MM-DD`) and `description`. Set `draft: true` to keep it out of the build.
- **Résumé** — replace `public/resume.pdf`.
- **Animations** — edit `scripts/generate-animations.mjs`, then run
  `npm run generate:animations`.
- **Share image and icons** — edit `scripts/generate-images.mjs`, then run
  `npm run generate:images`.
