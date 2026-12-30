# Content style

Keep the literary logbook voice in essays and homepage copy. Use direct,
descriptive labels for navigation and actions, such as “All posts” and “About
Metrolog”. Open posts with a self-contained sentence that works as an excerpt.

Create a post at `src/posts/short-slug.mdx` or `src/posts/short-slug/index.mdx`.
Both produce `/blog/short-slug/`, so choose one. Keep published slugs stable.
Root `src/posts/index.md` and `src/posts/index.mdx` fail the build. Without a
title, the template uses the last slug segment. The homepage and full index
show a preview of up to 118 characters and one metadata line, such as
“123 Words. Jan 5, 2026”. The date appears when present. Add an optional
`categories` list in frontmatter to show labels after the post metadata.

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

## Languages and media

Use `language: "Español"` or `language: "English"` in frontmatter. The short
codes `es` and `en` also work. Missing language defaults to English.
For a translated post, set the same unique `translationGroup` on both
versions and set each version’s language explicitly. The site adds a language
label and a switch link when it finds the other version. The build rejects
groups with more than one post in the same language.
`tags` and `para` preserve archive metadata. Write a dedication in the body
if it should appear on the page.

The preview limit includes the ellipsis and counts combined characters as
one. Word counts include headings, inline code and plain string literals in
MDX expressions. Dynamic expressions, component props and fenced code are
excluded. Keep essential prose in the body.

For inline artwork, import a named wrapper from `src/components/ArticleImages.tsx`
and pass an `alt` description in the language of the post. Add a wrapper with
a fixed source path for new artwork. Keep new originals in `src/assets` or
beside the post. Use `preload="none"` for video and supply verified captions
for speech and meaningful sounds.
