"use client";

import { lazy, useId, useState } from "react";
import { FiChevronDown, FiLayers } from "react-icons/fi";

import { InteractiveBoundary } from "@/components/ui/InteractiveBoundary";
import type { Locale } from "@/i18n/settings";
import type { XRayContent } from "./architecture.data";

const XRayPanel = lazy(() => import("./XRayPanel"));

export function GanoticXRay({
  content,
  locale,
}: {
  content: XRayContent;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div
      id="under-the-hood"
      className="scroll-mt-24 border-b border-border py-8"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-11 items-center gap-3 rounded-control border border-border bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
      >
        <FiLayers aria-hidden />
        {content.entry}
        <FiChevronDown aria-hidden className={open ? "rotate-180" : ""} />
      </button>
      <div id={id} hidden={!open}>
        {open && (
          <InteractiveBoundary
            loading={content.loading}
            error={content.error}
            reload={content.reload}
          >
            <XRayPanel content={content} locale={locale} />
          </InteractiveBoundary>
        )}
      </div>
    </div>
  );
}
