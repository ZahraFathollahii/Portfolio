import type { ProjectSlug } from "@/features/projects/projects.data";
import { screenshots } from "@/features/projects/screenshots.data";
import type { ScreenshotGalleryProps } from "@/features/projects/ScreenshotGallery";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { formatNumber } from "@/lib/format";

/** Resolve only this gallery's copy on the server, keeping the project namespace off the client. */
export async function getScreenshotGallery(
  slug: ProjectSlug,
  locale: Locale,
): Promise<ScreenshotGalleryProps | null> {
  const entries = screenshots[slug];
  if (!entries?.length) return null;

  const t = await getT(locale, "projects");
  const project = t(`${slug}.title`);
  const total = formatNumber(entries.length, locale);
  const sources = {
    live: t("screenshots.sources.live"),
    local: t("screenshots.sources.local"),
  };
  const devices = {
    desktop: t("screenshots.devices.desktop"),
    mobile: t("screenshots.devices.mobile"),
  };

  return {
    locale,
    images: entries.map((entry, index) => {
      const caption = t(entry.captionKey);
      return {
        image: entry.image,
        preview: entry.preview,
        alt: t(entry.altKey),
        caption,
        enlargeLabel: t("screenshots.enlarge", { caption }),
        meta: `${sources[entry.source]} · ${devices[entry.device]}`,
        position: t("screenshots.count", {
          current: formatNumber(index + 1, locale),
          total,
        }),
      };
    }),
    labels: {
      title: t("screenshots.viewerTitle", { project }),
      close: t("screenshots.close"),
      previous: t("screenshots.previous"),
      next: t("screenshots.next"),
    },
  };
}
