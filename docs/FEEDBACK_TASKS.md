# Metrolog feedback backlog

Checked items describe implemented changes. Each task includes the evidence needed to close it. The [feedback review](FEEDBACK_REVIEW.md) explains the priorities.

## Fix first

### F01 · Send the 404 link to the full blog index

- [x] Set the “Browse all posts” link in `src/pages/404.tsx` to `/blog/`.
- Acceptance — From a missing route on a production preview, the link opens the full blog index.

### F02 · Make saved to-do items independently editable

- [x] Give new tasks unique IDs and read existing `metrolog.tasks.v1` data with numeric IDs. Repair duplicate IDs while retaining every valid task and its completion state.
- [x] Distinguish invalid saved content from storage read and write failures. Preserve unreadable data until the user explicitly resets it or a safe recovery preserves the original. Explain recovery in the UI.
- Acceptance — Add two tasks with the same mocked timestamp and toggle or delete each independently. Reload valid, duplicate-ID, mixed-validity, and malformed payloads. Verify that valid tasks survive recovery, malformed data survives ordinary edits until recovery, and storage failures display the correct status. Check keyboard focus after adding a task.

### F03 · Align the project with a supported Node release

- [x] Select a Node 24 release and align `.nvmrc`, `package.json` engines, `@types/node`, the lockfile, and the README. Use the same version for deployment if the project controls that setting.
- Acceptance — Run a fresh `npm ci`, `npm run typecheck`, and `npm run build` on the selected release. Verified from a clean copy using Node 24.24.0 and npm 11.21.3.

### F04 · Add the existing checks to CI

- [x] Add a GitHub Actions workflow for pull requests and pushes to the default branch. Use the Node version from F03 and run `npm ci`, `npm run typecheck`, and `npm run build`.
- Acceptance — The workflow succeeds from a clean checkout, and a failing check fails the job. The three commands passed locally. The first hosted run is pending.

### F05 · Show the latest dated posts first

- [x] Sort the homepage and blog queries by frontmatter date descending, with URL ascending as a tie-breaker. Put undated posts after dated posts while keeping them discoverable on the full index. Retain the homepage’s three-post limit and existing post URLs.
- [x] Update `README.md` and `docs/ARCHITECTURE.md` to describe the new ordering.
- Acceptance — Build with at least four temporary posts across different dates, including a date tie and an undated post. Check ordering and the three-post limit in generated page data or a production preview. Verified in two Node 24.24.0 production builds, including a homepage with fewer than three dated posts.

## Follow-up fixes

### F06 · Show which section owns the to-do page

- [x] Associate `/todo/` with React Apps in `Layout.tsx` and `Header.tsx`, including the section’s active styling.
- Acceptance — React Apps is highlighted at `/react-apps/` and `/todo/`, Blog remains highlighted on article routes, and exact-page semantics identify the actual current page. Verified in Chrome against a Node 24.24.0 production build.

### F07 · Put shared element defaults in the base layer

- [x] Move competing element defaults in `src/styles/global.css` into `@layer base` and keep the documented Tailwind layer order. Add a scoped to-do list marker reset and retain accessible list semantics. Update the design guide to document the new precedence.
- Acceptance — A utility can override a competing base declaration in a preview. Check homepage section alignment, article typography, list markers, and the to-do form below and above the 700px breakpoint.

### F08 · Check and fix post date overflow

- [x] Allow dates to size the header and wrap within the viewport. Retain end alignment.
- Acceptance — The complete date is readable without clipping or horizontal page scrolling, and `dateTime` still uses a machine-readable date.

### F09 · Make the MDX title schema and root-index policy explicit

- [x] Declare `title: String` on `MdxFrontmatter`. Reject root-level `src/posts/index.md` and `index.mdx` with an actionable error. Document the requirement for a named slug.
- Acceptance — Titled posts and title fallbacks still build. Named flat and folder posts keep their existing routes, duplicate paths still fail, and a root index reports the expected error.

### F10 · Validate chart values before scaling

- [x] Define the chart input as finite, nonnegative counts. Exclude invalid values from the scale and provide consistent visible treatment when a row or the whole chart has no valid value.
- Acceptance — Positive and zero values render correctly. Negative values, `NaN`, and infinities cannot distort valid meters or appear as valid counts. Empty and all-invalid inputs render clearly.

### F11 · Measure hero image delivery

- [x] The About crest now uses Gatsby StaticImage with a constrained width of 224px and responsive sizing.
- Chrome at device scale 1 loaded WebP images of 101,698 bytes at 320px and 208,134 bytes at 1440px. Keep the existing quality until comparing an alternative.

- [ ] Measure the homepage hero’s delivered format and bytes at representative phone and desktop widths, then compare a smaller export against the current artwork.
- Acceptance — The crest reserves space before loading. Record the hero’s before-and-after bytes and visual comparison, or document why the current output is preferable.

### F12 · Add dates and excerpts to the full blog index

- [x] After F05, display a semantic date where present and a short MDX excerpt on `/blog/`. Follow the content guide for excerpt voice and keep each post title as the link.
- Acceptance — Dated and undated entries render cleanly, and the list is easy to scan at phone widths.

## Maintenance and publishing

### F13 · Share site metadata and clarify the repository name

- [x] Share branding, page titles and descriptions through `SiteHead` and document the repository name in the README.
- [ ] Add `siteUrl` and canonical tags once the public origin is known.
- Acceptance — Inspect generated HTML for the homepage, blog index, an article, and the 404 page. Titles and descriptions fit each page, and any canonical URL uses the confirmed origin.

### F14 · Assess tooling and dependency maintenance

- [ ] After F04, review dependency advisories and decide which of Dependabot, ESLint, Prettier, and Gatsby GraphQL type generation address a current need. Introduce adopted tools in focused changes.
- Acceptance — Record each decision. Any adopted check is reproducible locally and in CI where applicable.

### F15 · Decide which publishing and hosting features to add

- [ ] Confirm the public origin and hosting configuration. Assess sitemap, RSS, and manifest independently, and assess a report-only CSP against production assets if the host supports it.
- Acceptance — Record which features are justified. Validate any generated feed or sitemap against the public origin, any manifest against the install experience, and any proposed CSP against production resource loading before enforcement.

## Follow-up review

- [x] Add CI checks for persistence, MDX extraction, route collisions, chart values, index ordering and generated HTML.
- [x] Mark bilingual content and describe inline illustrations in the article language.
- [x] Generate responsive images for the 21 inline archive references. At device scale 1, Chrome selected a 10,284-byte WebP at 320px and a 26,564-byte WebP at 1440px for “3 Feet”. The original PNG is 1,257,540 bytes.
- [x] Count literal MDX text and include the ellipsis within the preview limit.
- [x] Preserve temporary tasks during read recovery, repair duplicate IDs in linear time and restore focus after deletion.
- [x] Associate the three Jodorowsky video players with the adjacent quotations.
- [ ] Verify the three clips against their audio and provide synchronized captions where needed. The quotations alone do not establish timing or completeness.
