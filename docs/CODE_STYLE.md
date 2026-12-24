# Code style

Use two spaces, double quotes and no trailing semicolons in JavaScript and
TypeScript. Keep Gatsby configuration in CommonJS and use ES modules in `src`.

- Name React components in PascalCase. Use lowercase hyphenated page filenames
  because Gatsby uses them in URLs.
- Type page data with Gatsby's `PageProps` and keep the GraphQL query with the
  page that consumes it. Use type-only imports for types.
- Use complete Tailwind class names in JSX. For conditional styles, select
  between complete strings so Tailwind can detect each utility.
- Keep shared typography in `src/styles/global.css`. Scope page-specific CSS
  under a wrapper, following the `.todo` example in `src/styles/todo.css`.
