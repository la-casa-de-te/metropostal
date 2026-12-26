# Metrolog

Use Node.js 24. With nvm, run `nvm install` and `nvm use` from the project root
to select the version in `.nvmrc`. Run `npm ci` and `npm start`, then open
http://localhost:4200.

## Where files go

- Gatsby copies `static/` directly to the site root. Reference files by URL,
  e.g. `/icons/favicon.svg`, `/images/banner.jpg`, or `/fonts/body.woff2`.
- Import shared assets from `src/assets/` in TSX or MDX. Use Gatsby's
  StaticImage for optimized raster images with a fixed source path.
- Use `src/components/` for reusable UI and MDX components.
  Layout loads Header and `src/styles/global.css`. Add @font-face rules there.
- Put standalone React routes in `src/pages/`. For example,
  `about.tsx` serves `/about/`. Reserve `/blog/` for posts.
- Edit `src/templates/blog-post.tsx` for shared article markup.
  Gatsby generates `public/` and `.cache/` during builds.

## Posts

Both `src/posts/notes.mdx` and `src/posts/notes/index.mdx` map to
`/blog/notes/`. Choose one per URL. Nested paths are preserved.
The MDX plugin also compiles .md files. The blog index lists newest posts first,
uses URL order for date ties, and lists undated posts last. The homepage shows
the first three posts in that same order.

For a post with an image, place hero.jpg beside index.mdx. Both hero
fields are optional. Gatsby Image generates responsive sizes. The template
renders the title as the main heading, falling back to the last URL segment.

```mdx
---
title: Weekly totals
hero: ./hero.jpg
heroAlt: A notebook with handwritten totals
---

import CustomChart from "../../components/CustomChart"

<CustomChart caption="Posts published" values={{ Monday: 2, Tuesday: 3 }} />
```

## Checks

Run `npm run typecheck`, then `npm run build` and `npm run serve` for a local preview.
