# Architecture

Metrolog is a Gatsby 5 site built with React, TypeScript and MDX.
Run `npm ci` to install locked dependencies and `npm run develop` for local preview.

- Gatsby creates routes from files in `src/pages`. Shared UI lives in
  `src/components`. Layout imports Tailwind and global CSS and renders the header and footer.
- `gatsby-config.js` registers the assets and posts directories, image processing,
  MDX and PostCSS. Keep processed images in `src/assets` or alongside a post.
- `gatsby-node.js` derives each post's title, URL, word count and preview, rejects root index files and duplicate URLs and
  passes the post ID and title to `src/templates/blog-post.tsx`.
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
