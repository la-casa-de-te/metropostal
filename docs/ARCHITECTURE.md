# Architecture

Metrolog is a Gatsby 5 site built with React, TypeScript and MDX.
Run `npm ci` to install locked dependencies and `npm run develop` for local preview.

- Gatsby creates the homepage, blog archive, About and 404 routes from
  `src/pages`. Shared UI lives in `src/components`. Layout imports Tailwind
  and global CSS and renders the header and footer.
- The footer theme toggle saves the selection as `metrolog.theme` in local
  storage. The inline Gatsby head script restores light mode before the page
  paints. Dark mode is the CSS default.
- `gatsby-config.js` registers the assets and posts directories, image processing,
  MDX and PostCSS. Keep processed images in `src/assets` or alongside a post.
- `gatsby-node.js` derives each post's title, URL, word count and preview. It
  validates post URLs and translation groups before creating pages. The article
  template queries the post by ID and receives adjacent posts in blog index order.
- The homepage queries the first five posts in the blog index order. Both
  sort by date descending, then by URL ascending, with undated posts last.
  Check both pages when changing post fields or sorting.

The to-do app is archived in `src/archived`, outside Gatsby’s public pages.

Use `npm run serve` after a production build to inspect the output. Gatsby
regenerates `.cache` and `public`. Make changes in the source files.

## Publishing pipeline

`gatsby-node.js` walks the parsed MDX tree for prose, inline code, line breaks
and literal strings. It does not run expressions to compute excerpts.
`PostList` renders cards for both the homepage and archive. Their page queries
share the `PostCard` fragment and specify the same sort order. Run
`npm run test:output` after building to compare the generated lists.

`SiteHead` reads the brand from `siteMetadata.title` and supplies a page title,
description and English document language. Article descriptions use the preview
or fall back to the title. The derived `fields.lang` controls article prose and
the title and preview on each card.

`ArticleImages.tsx` wraps fixed image paths in Gatsby StaticImage components
for MDX. The Metromental originals stay in `static/metromental/` to preserve
their public URLs. Article readers receive responsive derivatives instead.

## GitHub Pages

The [CI workflow](../.github/workflows/ci.yml) reads the Pages base path
from GitHub on pushes to main. It passes that path to Gatsby as
`PAGES_BASE_PATH` and builds with `--prefix-paths`. Keep Gatsby routes and
GraphQL post paths relative to the site root. Gatsby Link adds the prefix
automatically. Use `withPrefix` for static media in JSX and MDX.
The deployment artifact contains the contents of `public/`, including
`404.html`. See the [setup and preview instructions](../README.md#github-pages).
