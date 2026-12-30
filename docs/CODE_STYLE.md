# Code style

Use two spaces, double quotes and no trailing semicolons in JavaScript and
TypeScript. Keep Gatsby configuration in CommonJS and use ES modules in `src`.
Gatsby and TypeScript use the automatic JSX runtime. Import React hooks and
types as needed.

- Name React components in PascalCase. Use lowercase hyphenated page filenames
  because Gatsby uses them in URLs.
- Type page data with Gatsby's `PageProps` and keep the GraphQL query with the
  page that consumes it. Use type-only imports for types.
- Use complete Tailwind class names in JSX. For conditional styles, select
  between complete strings so Tailwind can detect each utility.
- Keep shared typography in `src/styles/global.css`. Scope page-specific CSS
  under a wrapper, such as `.blog-post` for articles.

Keep pure validation and transformation functions in `src/lib`. Validate
browser storage at runtime before treating it as typed data. Share GraphQL
fragments and their result types when multiple pages consume the same fields.

Use Node's test runner for regression cases in `tests/*.test.mjs`. Run
`npm test` before building. Keep production HTML and page-data assertions in
`tests/output.mjs` and run `npm run test:output` after a successful build.
