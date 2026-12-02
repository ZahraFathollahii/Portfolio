import type { ParseKeys } from "i18next";
import type { StaticImageData } from "next/image";

export type ProjectStatusKey = "status.ganoticLaunch";

/**
 * Non-translatable project data. All copy lives in `projects.json` under the slug:
 * `<slug>.title|subtitle|category|summary|role`, plus `<slug>.caseStudy.*` when `hasCaseStudy`.
 */
export type Project = {
  slug: string;
  /** Only a confirmed public website; null hides the live-site action. */
  url: string | null;
  techs: readonly string[];
  /** Company projects have no status line. */
  statusKey: ProjectStatusKey | null;
  /** Original selection metadata; every project is visible in the same compact grid. */
  featured: boolean;
  hasCaseStudy: boolean;
  /** A public screenshot detail page without an engineering write-up. */
  hasGallery?: boolean;
};

/** Statically imported (gets the base path and intrinsic size from next/image). */
export type Screenshot = {
  image: StaticImageData;
  preview: StaticImageData;
  altKey: ParseKeys<"projects">;
  captionKey: ParseKeys<"projects">;
  source: "live" | "local";
  device: "desktop" | "mobile";
};
