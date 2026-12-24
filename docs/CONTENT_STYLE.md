# Content style

Keep the literary logbook voice in essays and homepage copy. Use direct,
descriptive labels for navigation and actions, such as “All posts” and “About
Metrolog”. Open posts with a self-contained sentence that works as an excerpt.

Create a post at `src/posts/short-slug.mdx` or `src/posts/short-slug/index.mdx`.
Both produce `/blog/short-slug/`, so choose one. Keep published slugs stable.

Start with a descriptive frontmatter title. For a post with a local image,
include the relative path and a description.

```yaml
---
title: "Measuring the Wind"
hero: "./windmill.jpg"
heroAlt: "A windmill casts a long shadow across a field at dusk."
---
```

Omit both image fields for text-only posts. Begin body sections at heading
level two so the template can supply the post heading.
