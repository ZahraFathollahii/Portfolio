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
- react-icons · self-hosted Inter & IRANSans web fonts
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
| `yarn i18n:check`              | FA/EN translation keys match and are non-empty and used                                                      |
| `yarn launch:check [--built]`  | Checks launch content; `--built` also checks exported metadata, headings, schemas and required public assets |
| `yarn photo:build`             | Profile photo → stripped, square WebP/JPEG in `public/images/profile/`                                       |
| `yarn resume:build`            | Render the local resume HTML to the downloadable PDF using Chrome                                            |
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
Persian pages fall back to this PDF until a Persian version is added. Download links include a revision derived from the PDF contents so a replacement bypasses stale CDN responses.

## Deployment

- **Deploy** (`.github/workflows/deploy.yml`) builds and uploads `out/` to the `zahrafathollahi-ir` bucket in ArvanCloud Object Storage on pushes to `main`, or when started manually from the Actions tab. GitHub Actions uses `ARVAN_ACCESS_KEY` and `ARVAN_SECRET_KEY` secrets only in the upload step.
- Before publishing, run `yarn lint`, `yarn typecheck`, `yarn format:check`, `yarn test`, `yarn i18n:check`, `yarn build` and `yarn launch:check --built`. The deployment workflow runs these checks before uploading the site artifact.
- Configure response headers at ArvanCloud/CDN (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security`, and `www` -> apex redirect).

## License

Source code is licensed under the [MIT License](LICENSE). Personal content (copy, profile photo, resume PDF, and project screenshots) remains © Zahra Fathollahi. Third-party fonts retain their respective licenses.
