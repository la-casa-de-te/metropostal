# Architecture

Metrolog is a Gatsby 5 site built with React, TypeScript and MDX.
Run `npm ci` to install locked dependencies and `npm run develop` for local preview.

- Gatsby creates routes from files in `src/pages`. Shared UI lives in
  `src/components`. Layout imports Tailwind and global CSS and renders the header and footer.
- The footer theme toggle saves the selection as `metrolog.theme` in local
  storage. The inline Gatsby head script restores light mode before the page
  paints. Dark mode is the CSS default.
- `gatsby-config.js` registers the assets and posts directories, image processing,
  MDX and PostCSS. Keep processed images in `src/assets` or alongside a post.
- `gatsby-node.js` derives each post's title, URL, word count and preview, rejects root index files and duplicate URLs and
  passes the post ID, title and adjacent posts in blog index order to `src/templates/blog-post.tsx`.
- The homepage queries the first three posts in the blog index order. Both
  sort by date descending, then by URL ascending, with undated posts last.
  Check both pages when changing post fields or sorting.

The to-do page reads `metrolog.tasks.v1` after hydration. It keeps valid rows
from damaged data in memory and requires confirmation before replacing the
original. Before saving, it compares storage with the last value read or
written by this tab. A mismatch leaves edits in memory so the user can copy
them before reloading. This check cannot make simultaneous writes atomic.

Use `npm run serve` after a production build to inspect the output. Gatsby
regenerates `.cache` and `public`. Make changes in the source files.

## Publishing pipeline

`gatsby-node.js` walks the parsed MDX tree for prose, inline code, line breaks
and literal strings. It does not run expressions to compute excerpts.
`PostList` shares the `PostCard` fragment between the two indexes and maps
posts to `EntryList`, which also renders the React Apps cards. The two static
queries specify their own sort order. Run `npm run test:output` after building
to compare the generated lists.

`SiteHead` reads the brand from `siteMetadata.title` and supplies a page title,
description and English document language. Article descriptions use the preview
or fall back to the title. The derived `fields.lang` controls article prose and
the title and preview on each card.

`ArticleImages.tsx` wraps fixed image paths in Gatsby StaticImage components
for MDX. The Metromental originals stay in `static/metromental/` to preserve
their public URLs. Article readers receive responsive derivatives instead.

## Task recovery

`src/lib/tasks.ts` validates stored records and repairs duplicate IDs in one
pass over the combined list after reserving all existing IDs. After a failed
read, an explicit retry appends temporary tasks to recovered rows. Damaged
data still requires confirmation before replacement. A write failure keeps
the merged list available for retry.
