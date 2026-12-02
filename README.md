# Zahra Fathollahi — Portfolio

Bilingual (English / Persian) portfolio of Zahra Fathollahi, front-end developer.
Live at **https://zahrafathollahi.ir**.

## What's inside

- Home page: hero, all projects, about, grouped skills, experience timeline, research & education, contact
- Seven bilingual engineering write-ups covering context, contribution scope, implementation, constraints and delivered functionality
- Full RTL/LTR parity, Persian digits and Jalali dates in FA, dark/light theme without a flash on load
- Fully static export — no server, no API routes

## Stack

- [Next.js](https://nextjs.org) (App Router, static export) · React · TypeScript (strict)
- Tailwind CSS v4 with CSS-first design tokens
- i18next + react-i18next (`en`, `fa`)
- react-icons · self-hosted Inter + IRANSans (the Persian font files used by Salam)
- Vitest + React Testing Library

No UI, state-management or animation libraries.

## Local setup

Requires Node 24 (see `.nvmrc`) and Yarn 4 via Corepack.

```bash
corepack enable
yarn install
yarn dev        # http://localhost:3000/en/
```

## Scripts

| Command                        | What it does                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `yarn build`                   | Static export to `out/`                                                                                      |
| `yarn lint` · `yarn typecheck` | ESLint · route types + `tsc`                                                                                 |
| `yarn format` · `format:check` | Prettier (with Tailwind class sorting)                                                                       |
| `yarn test`                    | Vitest                                                                                                       |
| `yarn i18n:check`              | FA/EN translation keys match, nothing empty or unused; lists `TODO` values                                   |
| `yarn launch:check [--built]`  | Checks launch content; `--built` also checks exported metadata, headings, schemas and required public assets |
| `yarn photo:build`             | Profile photo → stripped, square WebP/JPEG in `public/images/profile/`                                       |
| `yarn resume:build`            | Render the editable resume HTML to the downloadable PDF using local Chrome                                   |
| `yarn og:build`                | Regenerates the per-locale Open Graph images in `public/og/` (needs Chrome)                                  |

## Project layout

```
src/
  app/          routes: /[locale], /[locale]/projects/[slug], sitemap, robots, 404
  components/   ui/ (primitives) and layout/ (shell)
  features/     home sections, project cards and case-study parts, shared domain types
  content/      non-translatable data: dates, URLs, tech lists, translation keys
  locales/      matching en/ and fa/ JSON namespaces
  config/       base path, site URL and feature flags
scripts/        i18n, launch, photo and OG tooling (Node 24 type stripping)
```

Hosting paths are defined once in `src/config/site.ts`.

The English resume lives at `public/resume/zahra-fathollahi-en.pdf`.
Persian pages use this PDF until a Persian version is added. Profile, experience, education and
the original project summaries follow that resume. Additional frontend projects have two concise
contribution bullets per card, based on source inspection and the author’s contribution notes.
Unconfirmed public URLs are omitted. Seven project write-ups explain engineering approaches,
implementation constraints and delivered functionality using the résumé and inspected source.
They do not claim measured business outcomes. Eight projects have selected public-page screenshots
on their detail pages, with lightweight previews, an accessible image viewer and translated captions.
The home page and project archive keep text-only cards. Local captures are
labeled separately from live websites; authenticated company workspaces are excluded. Capture
provenance and selection findings are in `docs/public-ui-review-2026-12-02.md` and
`docs/project-screenshots.json`.
Copy decks are in `docs/project-descriptions-en.md` and `docs/project-descriptions-fa.md`;
source evidence and scope limitations are recorded in `docs/project-evidence.md`.
The editable resume source is `docs/resume-draft.html`, synchronized with the supplied PDF
and the author's employment updates. Run `yarn resume:build` after editing it
(set `CHROME_PATH` if Chrome is installed elsewhere), then verify that the PDF remains two
pages with selectable text and no clipped content. The HTML uses the repository's local Inter font.
Download links include a revision derived from the PDF contents so a replacement bypasses stale CDN responses.

## Deployment

- **Deploy** (`.github/workflows/deploy.yml`) builds and uploads `out/` to the `zahrafathollahi-ir` bucket in ArvanCloud Object Storage on pushes to `main`, or when started manually from the Actions tab. GitHub Actions uses the existing `ARVAN_ACCESS_KEY` and `ARVAN_SECRET_KEY` secrets only in the upload step. Domain, TLS, redirects and response-header configuration belong to ArvanCloud; this export does not use a GitHub Pages `CNAME` file.
- Before publishing, run `yarn lint`, `yarn typecheck`, `yarn format:check`, `yarn test`, `yarn i18n:check`, `yarn build` and `yarn launch:check --built`. The deployment workflow runs these checks before uploading the site artifact.
- The upload publishes content-hashed `/_next/static/` assets first with one-year immutable caching, then syncs documents and other assets with revalidation. Older hashed bundles are retained for open tabs and cached documents; schedule their cleanup separately with a suitable retention period. Cache metadata applies when objects are uploaded; verify actual response headers after deployment and ensure the CDN respects the origin policy.

The production CDN should enable Brotli or gzip for HTML, CSS, JavaScript, JSON and Next.js
route payloads (`.txt`). Cache versioned `/_next/static/` assets as immutable; revalidate HTML
and route payloads when deploying. A bare local static server has no compression and is not
representative of production transfer sizes. Earlier browser and Lighthouse results are recorded in
`docs/browser-audit-2026-11-29.md` and `docs/browser-audit-2026-11-24.md`.
The refreshed release performance checks are in `docs/release-performance-2026-12-02.md`.
The latest browser and hosting findings are recorded in
`docs/portfolio-review-2026-12-02.md`; the earlier readiness review is in
`docs/production-readiness-2026-12-01.md`.

### Hosting configuration

- Serve the static export at the domain root. Redirect HTTP to HTTPS and `www.zahrafathollahi.ir` to `https://zahrafathollahi.ir`, preserving paths and queries. Keep the apex origin in `src/config/site.ts` as the canonical source.
- Resolve directory routes to their `index.html` files. Serve `404.html` as the body of missing-page responses with HTTP **404**; do not rewrite unknown paths to the home page with status 200. Preserve the actual MIME types of JavaScript, CSS, XML and text files.
- Configure response headers at ArvanCloud/CDN, since Next.js server headers do not run in a static export: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` are appropriate for this portfolio.
- A baseline response CSP can use `base-uri 'self'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests`. This constrains embedding, base URLs and plugins; it is **not** a script allowlist. A stricter script policy needs hashes for the actual inline Next.js hydration/theme scripts and browser verification after each build. Do not copy a policy that blocks hydration or add blanket unsafe-script exceptions.
- Enable HSTS, for example `Strict-Transport-Security: max-age=31536000`, only after verifying HTTPS for the intended host. Do not add `includeSubDomains` or preload without checking all affected hosts.
- Verify redirects, headers, compression, cache behavior and 404 responses on the deployed domain after changes. Updating repository configuration alone does not apply or validate external hosting settings.

## License

Code © Zahra Fathollahi — all rights reserved. No open-source license is granted.

The content — text and translations, profile photo, resume, project descriptions and screenshots — is
**not licensed for reuse** in any form.

Third-party fonts keep their own license: Inter and Vazirmatn are under the SIL Open Font License
(`src/assets/fonts/`).

## Visual design

A full-width portfolio with horizontal navigation, warm ink-and-paper colors, an editorial portrait,
numbered sections and compact project cards without decorative covers. Featured projects appear
first; the remaining projects are available through the expandable, domain-filtered archive. All
19 projects, including Payesh and Cancermed, are present in the initial HTML with their technical
contributions, including projects beyond the shorter résumé. `yarn launch:check --built`
verifies that every project card is present in both home pages. The hero separately displays the
author-confirmed 15+ project experience.

Shared primitives own spacing, card padding, buttons and typography. Persian uses IRANSans,
including monospace-styled labels; English uses Inter. Both locales, light/dark themes, keyboard
navigation and reduced-motion preferences are supported. Project cards retain their contribution
descriptions, technology lists and links. No UI library or animation dependency was added.

Project cards use two short contribution bullets and show four technology tags initially; a native
disclosure reveals the remaining technologies without leaving the card. Case-study result sections
pair a short summary with concrete, source-supported outcomes. These describe delivered workflows
and engineering behavior, without claiming measured business or performance improvements.
