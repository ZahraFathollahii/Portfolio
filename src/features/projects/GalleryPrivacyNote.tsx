import { FiEye, FiLock } from "react-icons/fi";

import { Card, Heading } from "@/components/ui";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";

/** A public preview beside a sealed workspace; no private product UI is illustrated. */
export async function GalleryPrivacyNote({ locale }: { locale: Locale }) {
  const t = await getT(locale, "projects");

  return (
    <aside aria-labelledby="gallery-privacy-title" className="mb-7">
      <Card padding="none" className="overflow-hidden">
        <span
          aria-hidden
          className="absolute inset-y-5 start-0 w-0.5 rounded-full bg-accent/60"
        />
        <div className="grid grid-cols-[3.5rem_1fr] items-center gap-x-4 gap-y-3 bg-accent-soft/30 p-5 sm:grid-cols-[5rem_1fr] sm:gap-x-5 sm:p-6">
          <div
            aria-hidden
            className="relative h-16 w-14 sm:row-span-2 sm:h-20 sm:w-20"
          >
            <div className="absolute start-2 top-0 h-12 w-11 rotate-6 rounded-lg border border-dashed border-accent/35 bg-bg sm:start-4 sm:h-16 sm:w-14" />
            <div className="absolute start-0 top-2 h-12 w-11 -rotate-6 overflow-hidden rounded-lg border border-accent/40 bg-surface shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-0 sm:top-3 sm:h-16 sm:w-14">
              <div className="flex h-3 items-center gap-0.5 border-b border-border px-1.5 sm:h-4">
                <span className="size-1 rounded-full bg-accent" />
                <span className="h-0.5 w-3 rounded-full bg-border" />
              </div>
              <div className="flex h-8 items-center justify-center text-accent sm:h-11">
                <FiEye className="size-4 sm:size-5" />
              </div>
            </div>
            <span className="absolute end-0 bottom-0 flex size-7 items-center justify-center rounded-full border border-accent/30 bg-bg text-accent sm:size-8">
              <FiLock className="size-3.5" />
            </span>
          </div>
          <div>
            <Heading level={3} size="h4" id="gallery-privacy-title">
              {t("screenshots.privacy.title")}
            </Heading>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <FiEye aria-hidden className="size-3.5 text-accent" />
                {t("screenshots.privacy.publicLabel")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiLock aria-hidden className="size-3.5" />
                {t("screenshots.privacy.privateLabel")}
              </span>
            </div>
          </div>
          <p className="col-span-2 text-sm leading-relaxed text-muted sm:col-span-1">
            {t("screenshots.privacy.body")}
          </p>
        </div>
      </Card>
    </aside>
  );
}
