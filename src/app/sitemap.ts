import type { MetadataRoute } from "next";

import { detailProjects } from "@/features/projects/projects.data";
import { locales } from "@/i18n/settings";
import { languageAlternates, localeUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Every localized page with its hreflang alternates, excluding hidden projects. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...detailProjects.map((project) => `projects/${project.slug}/`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: localeUrl(locale, path),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
