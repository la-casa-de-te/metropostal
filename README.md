# Metrolog

Metrolog is a blog of essays and poems in English and Spanish. See the
[architecture guide](docs/ARCHITECTURE.md) for routes and data flow.

Use Node.js 24. With nvm, run `nvm install` and `nvm use` from the project root
to select the version in `.nvmrc`. Run `npm ci` and `npm start`, then open
http://localhost:4200.

## Where files go

- Gatsby copies `static/` directly to the site root. Use Gatsby’s
  `withPrefix("/icons/crest.png")` for static URLs and `Link` for internal routes.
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

Run these checks locally after installation. CI adds the Pages prefix at build time.

```sh
npm run typecheck
npm test
npm run build
npm run test:output
```

Run `npm run serve` for a local preview. See the [content guide](docs/CONTENT_STYLE.md)
for article languages, illustrations and preview rules.

## GitHub Pages

In [Settings → Pages](https://github.com/la-casa-de-te/metropostal/settings/pages),
set **Build and deployment → Source** to **GitHub Actions** before the first
push. If the `github-pages` environment restricts deployments, allow `main`.

Each push to `main` runs [CI](.github/workflows/ci.yml), uploads the checked
`public/` directory and deploys it using the built-in GitHub token. Pull
requests build and test with the repository prefix and skip publication.
Follow the deploy job in [Actions](https://github.com/la-casa-de-te/metropostal/actions)
for the published URL. The default is https://la-casa-de-te.github.io/metropostal/.
No separate publishing branch or personal token is needed.

To preview the project site locally, run these commands after `npm ci`.

```sh
npm run clean
export PAGES_BASE_PATH=/metropostal
npm run build -- --prefix-paths
npm run test:output
npm run serve -- --prefix-paths
```

Open http://localhost:9000/metropostal/ and try refreshing an article.
After stopping the server, run `unset PAGES_BASE_PATH` and `npm run clean`
before building at the root again. Cached styles can retain the previous
font URLs. For a custom domain, configure it in Pages settings and rerun
the workflow on main so Gatsby picks up the new base path.
