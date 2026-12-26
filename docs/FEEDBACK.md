> Historical review of an earlier checkout. See the [current backlog](FEEDBACK_TASKS.md) for implementation status. The security observations do not cover dependency advisories.

**[la-casa-de-te/metropostal](https://github.com/la-casa-de-te/metropostal)** (internally named **Metrolog**) is a clean, minimal Gatsby 5 + React 18 + TypeScript + MDX + Tailwind CSS v4 blog. The codebase is well-structured and strictly typed with no high-severity security issues, though it has a handful of real bugs around CSS cascade layering, post sorting, Node.js version compatibility, and client-side state edge cases.

### Overview & Stack

* **Activity:** `main` branch, 2 commits (`a77727c` — *"gourmet touches"*), 0 tags, 1 contributor (`davidxll`).
* **Languages:** TypeScript (53%), CSS (27%), JavaScript (10.7%), MDX (9.3%).
* **Core Stack:** Gatsby `^5.16.2`, React `^18.3.1`, TypeScript `^5.9.3`, MDX `^2.3.0` / `gatsby-plugin-mdx` `^5.16.1`, Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`), and Gatsby Image/Sharp.
* **Structure:** Clean split across `docs/` (architecture, code/content style, design system, UX guidelines), `src/components/`, `src/pages/`, `src/posts/`, `src/styles/`, `src/templates/`, and `static/`.

### What's Working Well

* **Strict TypeScript (`tsconfig.json`):** Uses `"strict": true`, `"noEmit": true`, `"target": "ES2022"`, `"module": "ESNext"`, `"moduleResolution": "Bundler"`, `"jsx": "react-jsx"`, and `"skipLibCheck": true`.
* **Content Pipeline (`gatsby-node.js`):** Clean separation between `onCreateNode`, `createPages`, and `createSchemaCustomization`, including an explicit duplicate URL guard (`throw new Error(...)`) if two MDX files map to the same `postPath`.
* **Semantic HTML & Accessibility:** `Layout.tsx`, `Header.tsx`, and `blog-post.tsx` use `<header>`, `<nav aria-label="Main">`, `<main>`, `<article>`, `<time dateTime={...}>`, and `<footer>`, with `aria-hidden="true"` on decorative elements.
* **Defensive State Handling (`src/pages/todo.tsx`):** Wraps `localStorage` reads/writes in `try/catch`, runtime-validates parsed task objects, includes a `role="status"` live summary, uses accessible labels, and restores focus on submit.
* **Custom MDX Component (`src/components/CustomChart.tsx`):** Cleanly uses semantic `<figure>`, `<figcaption>`, and `<meter>`.

### Bugs & Edge Cases

#### High Priority

* **Unlayered CSS overrides Tailwind v4 utilities (`src/styles/global.css` + `src/styles/tailwind.css`):** `tailwind.css` imports `theme.css` into `layer(theme)` and `utilities.css` into `layer(utilities)` while omitting `preflight.css`. Because `global.css` is imported afterward with *unlayered* rules (`body`, `a`, `img`, `h1, h2, h3`, etc.), CSS Cascade Layers dictate that `global.css` will always beat `@layer utilities` and silently override Tailwind classes. Omitting `preflight.css` also means `.todo ul` in `src/styles/todo.css` lacks `list-style: none;` and can show default browser bullets.
* **Node.js version mismatch (`.nvmrc` vs. Gatsby 5):** `.nvmrc` pins Node.js `26.15.1` (and `package.json` includes `@types/node: ^26.6.12`), but Gatsby `5.16.2` only declares support for `>=18 and <26` (Node.js 24 is in range). This risks subtle runtime or build failures, and `package.json` has no `engines` constraint to catch it.
* **Blog posts sorted alphabetically instead of by date (`src/pages/blog.tsx`, `src/pages/index.tsx`):** Both pages query `allMdx(sort: { fields: { postPath: ASC } })` instead of sorting by `frontmatter.date` descending. As a result, the home page's "From the Logbook" (`limit: 3`) shows the first 3 posts alphabetically rather than the 3 newest. `blog.tsx` also omits dates and excerpts.

#### Medium & Low Priority

* **`404.tsx` link target mismatch:** `<Link to="/">Browse all posts</Link>` sends users to the home page (capped at 3 posts) instead of `/blog/`.
* **Task ID collisions & misleading error message (`src/pages/todo.tsx`):** Uses `id: Date.now()`, so two tasks added in the same millisecond get duplicate React `key`s and toggle/delete together. Also, if corrupted JSON exists under `metrolog.tasks.v1`, the `catch` block reports *"Browser storage unavailable. Changes may be lost."* even though storage is working.
* **Date clipping risk (`src/styles/global.css`):** `.blog-post-header time` combines `contain: inline-size;`, `text-align: end;`, and `white-space: nowrap;`, which can overflow or clip long dates on narrow screens.
* **`gatsby-node.js` schema & slug edge cases:** `slug = file.relativePath.replace(/\.mdx?$/, "").replace(/\/index$/, "")` does not strip a bare root-level `index.mdx` (which would generate `/blog/index/`). Also, `title` is not declared on `MdxFrontmatter` in `createSchemaCustomization` (only `date`, `hero`, and `heroAlt` are).
* **`CustomChart.tsx` bounds handling:** `<meter min={0} max={maximum} value={value} />` does not guard against negative values, `NaN`, or `Infinity`.
* **Active nav highlighting (`src/components/Header.tsx`):** `/blog/` uses `partiallyActive`, but `/react-apps/` does not—visiting `/todo/` won't highlight **React Apps**.
* **Image CLS & payload (`src/pages/about.tsx`, `src/pages/index.tsx`):** `about.tsx` renders `<img className="seal" src="/icons/crest.png" ... />` without explicit `width`/`height` attributes, and `index.tsx` sets `quality={94}` on `windmills.png`, which inflates payload size unnecessarily.
* **Hardcoded site name & missing SEO tags:** `"Metrolog"` is hardcoded across `Header.tsx`, `Layout.tsx`, `blog-post.tsx`, `404.tsx`, `about.tsx`, `blog.tsx`, `index.tsx`, `react-apps.tsx`, and `todo.tsx` instead of pulling from `siteMetadata.title`. `gatsby-config.js` lacks `siteUrl`, `description`, `graphqlTypegen: true`, and SEO/feed plugins (sitemap, RSS, manifest), and `Head` exports only render `<title>`.

### Security & Tooling

* **No high-severity vulnerabilities found:** There is no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or hardcoded secrets in the inspected files; `.env` and `.env.*` are properly gitignored; and `todo.tsx` validates parsed `localStorage` data before updating state.
* **Missing automation:** `package.json` includes `start`/`develop` (`--port 4200`), `build`, `serve`, `clean`, and `typecheck`, but no `lint`, `format`, or `test` scripts. There is no GitHub Actions workflow, Dependabot config, or CSP setup yet.

### Recommended Next Steps

1. **Fix the CSS cascade:** Wrap base element rules in `src/styles/global.css` inside `@layer base { ... }` and add `list-style: none;` to `.todo ul`.
2. **Align Node.js & Gatsby:** Pin `.nvmrc` to Node.js `24` (matching Gatsby 5's supported `<26` range) and add an `engines` field in `package.json`.
3. **Fix sorting, routing, and IDs:** Sort `allMdx` queries by `frontmatter.date` descending, point the `404.tsx` link to `/blog/`, switch `todo.tsx` to `crypto.randomUUID()` (or a monotonic counter), and declare `title` in `MdxFrontmatter`.
4. **Centralize metadata & add CI:** Add `siteUrl`, `description`, and `graphqlTypegen: true` to `gatsby-config.js`, build a shared `<Seo />` Head component, and add ESLint/Prettier plus a basic GitHub Actions workflow (`npm ci`, `npm run typecheck`, `npm run build`).
5. **Reconcile naming:** Either align the repo name (`metropostal`) with the internal title (`Metrolog`) or note the relationship in `README.md`.

### What Wasn't Verified

* Individual files under `docs/`, `AGENTS.md`, `src/posts/materialist-dialectic.mdx`, `src/posts/welcome/`, `static/`, and `package-lock.json` were not opened individually, so MDX frontmatter, guidelines, and lockfile dependency advisories weren't audited.
* Because this was a read-only GitHub inspection, `npm ci`, `npm run typecheck`, `npm run build`, and live rendered output were not executed.
