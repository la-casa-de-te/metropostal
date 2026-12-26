# Content style

Keep the literary logbook voice in essays and homepage copy. Use direct,
descriptive labels for navigation and actions, such as “All posts” and “About
Metrolog”. Open posts with a self-contained sentence that works as an excerpt.

Create a post at `src/posts/short-slug.mdx` or `src/posts/short-slug/index.mdx`.
Both produce `/blog/short-slug/`, so choose one. Keep published slugs stable.
Root `src/posts/index.md` and `src/posts/index.mdx` fail the build. Without a
title, the template uses the last slug segment. The homepage and full index
show a preview of up to 118 characters, a word count and the date when present.
Add an optional `categories` list in frontmatter to show labels beside the date.

Start with a descriptive frontmatter title. For a post with a local image,
include the relative path and a description.

```yaml
---
title: "Measuring the Wind"
date: "2026-12-24"
hero: "./windmill.jpg"
heroAlt: "A windmill casts a long shadow across a field at dusk."
---
```

Use the date the post was written in `YYYY-MM-DD` format. Omit both image fields
for text-only posts. Begin body sections at heading level two so the template
can supply the post heading.

Pass finite, nonnegative numbers to `CustomChart`. Zero is valid. Invalid
rows display “unavailable” and do not affect the meter scale.
