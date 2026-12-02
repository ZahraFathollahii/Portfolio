/**
 * Fails while the site isn't ready to go live. Source checks (run before `yarn build`):
 * - profile email is not set
 * - a resume PDF linked from any locale is missing from public/ (FA falls back to EN, like lib/resume.ts)
 * - a visible project (respecting SHOW_GANOTIC) has an incomplete role or case study
 * With `--built` (run after `yarn build`), it also scans every generated HTML page in out/ for
 * rendered "TODO" text — the only way to prove no placeholder reaches a visitor.
 * Every project card must also be present in each locale's initial home-page HTML,
 * and every case study must export its required sections in both languages.
 * Indexable pages must have unique titles, descriptions, one H1, canonical URLs,
 * reciprocal language alternates and the expected structured data.
 *
 * The profile photo is optional: its absence is reported as a note, never a failure.
 *
 * Run with Node's native type stripping: `node scripts/launch-check.mts [--built]`.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

import { importApp, root } from "./app-modules.mts";

const srcDir = join(root, "src");
const checkBuilt = process.argv.includes("--built");

const { profile } =
  await importApp<typeof import("../src/content/profile.ts")>(
    "content/profile.ts",
  );
const { projects, detailProjects } = await importApp<
  typeof import("../src/features/projects/projects.data.ts")
>("features/projects/projects.data.ts");
const { getProfilePhoto } =
  await importApp<typeof import("../src/lib/photo.ts")>("lib/photo.ts");
const { SITE_URL } =
  await importApp<typeof import("../src/config/site.ts")>("config/site.ts");
// i18n/settings.ts isn't imported: it pulls in next/navigation, which only loads inside Next.
// profile.resume `satisfies Record<Locale, …>`, so its keys are exactly the locales.
type Locale = keyof typeof profile.resume;
const locales = Object.keys(profile.resume) as Locale[];
const defaultLocale: Locale = "en"; // = defaultLocale in src/i18n/settings.ts

const missing: string[] = [];

if (profile.email === null) {
  missing.push("Email: profile.email is null (src/content/profile.ts).");
}

for (const locale of locales) {
  const own = profile.resume[locale];
  const linked = existsSync(join(root, "public", own))
    ? own
    : profile.resume[defaultLocale];
  if (!existsSync(join(root, "public", linked))) {
    missing.push(
      `Resume (${locale}): links public${linked}${linked === own ? "" : " (EN fallback)"}, which does not exist.`,
    );
  }
}

function lookup(object: unknown, path: string): unknown {
  let value = object;
  for (const segment of path.split(".")) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      return undefined;
    }
    value = (value as Record<string, unknown>)[segment];
  }
  return value;
}

function isWritten(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !value.trimStart().startsWith("TODO")
  );
}

const requiredSections = ["context", "scope", "challenges", "result"] as const;

for (const locale of locales) {
  const copy = JSON.parse(
    readFileSync(join(srcDir, "locales", locale, "projects.json"), "utf8"),
  ) as unknown;
  for (const project of projects) {
    const keys = [`${project.slug}.role`];
    if (project.hasCaseStudy) {
      keys.push(
        ...requiredSections.map(
          (section) => `${project.slug}.caseStudy.${section}`,
        ),
      );
      for (const section of ["decisions", "outcomes"]) {
        const sectionKey = `${project.slug}.caseStudy.${section}`;
        const entries = lookup(copy, sectionKey);
        if (
          !Array.isArray(entries) ||
          entries.length === 0 ||
          entries.some(
            (entry: unknown) =>
              !isWritten(lookup(entry, "title")) ||
              !isWritten(lookup(entry, "body")),
          )
        ) {
          missing.push(
            `Project copy (${locale}): projects:${sectionKey} is incomplete.`,
          );
        }
      }
    }
    for (const key of keys) {
      if (!isWritten(lookup(copy, key))) {
        missing.push(
          `Project copy (${locale}): projects:${key} is incomplete.`,
        );
      }
    }
  }
}

function listHtml(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listHtml(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

// Next's exported tags use double-quoted attributes. Read metadata without
// executing hydration scripts or adding an HTML-parser dependency to this check.
function attributesFor(
  html: string,
  tag: "link" | "meta",
): Record<string, string>[] {
  return (html.match(new RegExp(`<${tag}\\b[^>]*>`, "g")) ?? []).map(
    (element) =>
      Object.fromEntries(
        Array.from(element.matchAll(/([\w-]+)="([^"]*)"/g), (match) => [
          match[1]?.toLowerCase() ?? "",
          match[2] ?? "",
        ]),
      ),
  );
}

const pageTitles = new Set<string>();

function checkPageSeo(
  html: string,
  locale: Locale,
  path: string,
  schemaType: "Person" | "BreadcrumbList",
) {
  const label = `${locale}/${path}`;
  const fail = (detail: string) => missing.push(`SEO (${label}): ${detail}.`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title || pageTitles.has(title)) fail("title is missing or duplicated");
  if (title) pageTitles.add(title);

  const meta = attributesFor(html, "meta");
  const descriptions = meta.filter((tag) => tag.name === "description");
  if (descriptions.length !== 1 || !descriptions[0]?.content?.trim()) {
    fail("expected one nonempty meta description");
  }
  if (
    meta.some(
      (tag) => tag.name === "robots" && /noindex/i.test(tag.content ?? ""),
    )
  ) {
    fail("public content is marked noindex");
  }
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail("expected one H1");

  const links = attributesFor(html, "link");
  const canonicals = links.filter((tag) => tag.rel === "canonical");
  if (
    canonicals.length !== 1 ||
    canonicals[0]?.href !== `${SITE_URL}/${locale}/${path}`
  ) {
    fail("canonical does not match the production route");
  }
  for (const language of [...locales, "x-default"]) {
    const target = language === "x-default" ? defaultLocale : language;
    if (
      !links.some(
        (tag) =>
          tag.rel === "alternate" &&
          tag.hreflang === language &&
          tag.href === `${SITE_URL}/${target}/${path}`,
      )
    ) {
      fail(`missing ${language} language alternate`);
    }
  }

  const schemas = Array.from(
    html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
    (match) => {
      try {
        const value: unknown = JSON.parse(match[1] ?? "");
        if (
          typeof value !== "object" ||
          value === null ||
          Array.isArray(value)
        ) {
          fail("JSON-LD must be an object");
          return {};
        }
        return value;
      } catch {
        fail("invalid JSON-LD");
        return {};
      }
    },
  );
  if (
    !schemas.some(
      (schema) => "@type" in schema && schema["@type"] === schemaType,
    )
  ) {
    fail(`missing ${schemaType} structured data`);
  }
}

if (checkBuilt) {
  const outDir = join(root, "out");
  if (!existsSync(outDir)) {
    missing.push("Build output: out/ not found — run `yarn build` first.");
  } else {
    for (const locale of locales) {
      const homePath = join(outDir, locale, "index.html");
      if (!existsSync(homePath)) {
        missing.push(`Home page (${locale}): generated HTML is missing.`);
        continue;
      }
      const homeHtml = readFileSync(homePath, "utf8");
      checkPageSeo(homeHtml, locale, "", "Person");
      for (const project of projects) {
        if (!homeHtml.includes(`id="project-${project.slug}-title"`)) {
          missing.push(
            `Home page (${locale}): ${project.slug} is missing from the initial HTML.`,
          );
        }
      }
      for (const project of detailProjects) {
        const detailPath = join(
          outDir,
          locale,
          "projects",
          project.slug,
          "index.html",
        );
        if (!existsSync(detailPath)) {
          missing.push(
            `Case study (${locale}/${project.slug}): generated HTML is missing.`,
          );
          continue;
        }
        const detailHtml = readFileSync(detailPath, "utf8");
        checkPageSeo(
          detailHtml,
          locale,
          `projects/${project.slug}/`,
          "BreadcrumbList",
        );
        for (const section of project.hasCaseStudy
          ? [...requiredSections, "decisions"]
          : ["gallery"]) {
          if (!detailHtml.includes(`id="${section}"`)) {
            missing.push(
              `Case study (${locale}/${project.slug}): ${section} section is missing.`,
            );
          }
        }
      }
    }
    for (const asset of [
      "robots.txt",
      "sitemap.xml",
      "favicon.ico",
      "404.html",
    ]) {
      if (!existsSync(join(outDir, asset))) {
        missing.push(`Public asset: ${asset} is missing from out/.`);
      }
    }
    for (const file of listHtml(outDir)) {
      const html = readFileSync(file, "utf8");
      for (const match of html.matchAll(/.{0,40}\bTODO\b.{0,40}/g)) {
        missing.push(`Rendered TODO in ${relative(root, file)}: …${match[0]}…`);
      }
    }
  }
}

if (getProfilePhoto() === null) {
  console.log("Note: no profile photo (optional) — see `yarn photo:build`.");
}

if (missing.length > 0) {
  console.error(
    `Not ready to launch (${missing.length}):\n  ${missing.join("\n  ")}`,
  );
  process.exit(1);
}

console.log(
  `Launch check passed${checkBuilt ? " (source + built pages)" : " (source)"}.`,
);
