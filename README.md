# Metrolog

Metrolog is a blog of essays and poems in English and Spanish. See the
[architecture guide](docs/ARCHITECTURE.md) for routes and data flow.

Use Node.js 24. With nvm, run `nvm install` and `nvm use` from the project root
to select the version in `.nvmrc`. Run `npm ci` and `npm start`, then open
http://localhost:4200.

## Where files go

- Gatsby copies `static/` directly to the site root. Reference files by URL,
  such as `/favicon.ico` or `/icons/crest.png`.
- Import shared assets from `src/assets/` in TSX or MDX. Use Gatsby's
  StaticImage for optimized raster images with a fixed source path.
- Use `src/components/` for reusable UI and MDX components.
  Layout loads Header and `src/styles/global.css`. Add @font-face rules there.
- Put public site pages in `src/pages/`. The full archive lives at `/blog/`
  and the About page lives at `/about/`. Gatsby generates individual post
  routes under `/blog/` from `src/posts/`.
- Edit `src/templates/blog-post.tsx` for shared article markup.
  Gatsby generates `public/` and `.cache/` during builds.

## Posts

Both `src/posts/notes.mdx` and `src/posts/notes/index.mdx` map to
`/blog/notes/`. Choose one per URL. Nested paths are preserved.
The MDX plugin also compiles `.md` files. Root `src/posts/index.md` and
`src/posts/index.mdx` are rejected. Use a named slug for every post.
The blog index lists newest posts first,
uses URL order for date ties, and lists undated posts last. The homepage shows
the first five posts in that same order.

For the example below, put `hero.jpg` beside `src/posts/notes/index.mdx`. Both hero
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

CI runs these checks after installation, in order.

```sh
npm run typecheck
npm test
npm run build
npm run test:output
```

Run `npm run serve` for a local preview. See the [content guide](docs/CONTENT_STYLE.md)
for article languages, illustrations and preview rules.
