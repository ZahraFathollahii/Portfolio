/**
 * Fails while the site isn't ready to go live. Source checks (run before `yarn build`):
 * - profile email is not set
 * - a resume PDF linked from any locale is missing from public/ (FA falls back to EN, like lib/resume.ts)
 * - a visible project (respecting SHOW_GANOTIC) has an incomplete role or case study
 * With `--built` (run after `yarn build`), it also scans every generated HTML page in out/ for
 * rendered "TODO" text — the only way to prove no placeholder reaches a visitor.
 * Every project card must also be present in each locale's initial home-page HTML,
 * and every case study must export its required sections in both languages.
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
const { projects, caseStudyProjects } = await importApp<
  typeof import("../src/features/projects/projects.data.ts")
>("features/projects/projects.data.ts");
const { getProfilePhoto } =
  await importApp<typeof import("../src/lib/photo.ts")>("lib/photo.ts");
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
      const decisionsKey = `${project.slug}.caseStudy.decisions`;
      const decisions = lookup(copy, decisionsKey);
      if (
        !Array.isArray(decisions) ||
        decisions.length === 0 ||
        decisions.some(
          (decision: unknown) =>
            !isWritten(lookup(decision, "title")) ||
            !isWritten(lookup(decision, "body")),
        )
      ) {
        missing.push(
          `Project copy (${locale}): projects:${decisionsKey} is incomplete.`,
        );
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
      for (const project of projects) {
        if (!homeHtml.includes(`id="project-${project.slug}-title"`)) {
          missing.push(
            `Home page (${locale}): ${project.slug} is missing from the initial HTML.`,
          );
        }
      }
      for (const project of caseStudyProjects) {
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
        for (const section of [...requiredSections, "decisions"]) {
          if (!detailHtml.includes(`id="${section}"`)) {
            missing.push(
              `Case study (${locale}/${project.slug}): ${section} section is missing.`,
            );
          }
        }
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
