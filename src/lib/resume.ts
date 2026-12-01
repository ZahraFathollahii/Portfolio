import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { profile } from "@/content/profile";
import { defaultLocale, type Locale } from "@/i18n/settings";
import { assetPath } from "@/lib/paths";

/** Build-time only (Server Components): the locale's resume, else the EN one, else null if neither file exists. */
export function getResume(
  locale: Locale,
): { href: string; locale: Locale } | null {
  const fileLocale = [locale, defaultLocale].find((candidate) =>
    existsSync(join(process.cwd(), "public", profile.resume[candidate])),
  );
  if (!fileLocale) return null;

  // A changed PDF needs a new URL even while a CDN retains its previous response.
  const revision = createHash("sha256")
    .update(
      readFileSync(join(process.cwd(), "public", profile.resume[fileLocale])),
    )
    .digest("hex")
    .slice(0, 12);

  return {
    href: `${assetPath(profile.resume[fileLocale])}?v=${revision}`,
    locale: fileLocale,
  };
}
