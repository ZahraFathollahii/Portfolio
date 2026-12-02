"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";

import { IconButton } from "@/components/ui";
import type { Locale } from "@/i18n/settings";
import { cn } from "@/lib/cn";

export type ScreenshotGalleryProps = {
  locale: Locale;
  images: readonly {
    image: StaticImageData;
    preview: StaticImageData;
    alt: string;
    caption: string;
    enlargeLabel: string;
    meta: string;
    position: string;
  }[];
  labels: {
    title: string;
    close: string;
    previous: string;
    next: string;
  };
};

/** Small previews; full images load only when opened in a native, keyboard-accessible dialog. */
export function ScreenshotGallery({
  locale,
  images,
  labels,
}: ScreenshotGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const captionId = useId();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : images[activeIndex];

  function open(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function move(delta: number) {
    setActiveIndex((index) =>
      index === null ? null : (index + delta + images.length) % images.length,
    );
  }

  if (!images.length) return null;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {images.map((entry, index) => (
          <li
            key={entry.alt}
            className={index === 0 ? "sm:col-span-2" : undefined}
          >
            <figure>
              <button
                type="button"
                aria-label={entry.enlargeLabel}
                aria-haspopup="dialog"
                onClick={() => open(index)}
                className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-accent"
              >
                <Image
                  src={entry.preview}
                  alt=""
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 48rem, 90vw"
                      : "(min-width: 640px) 24rem, 90vw"
                  }
                  className="object-contain"
                />
                <FiMaximize2
                  aria-hidden
                  className="absolute end-2 bottom-2 size-8 rounded-control border border-border bg-surface p-2 text-text"
                />
              </button>
              <figcaption className="mt-3 text-sm text-pretty">
                <p>{entry.caption}</p>
                <p className="mt-1 text-xs text-muted">{entry.meta}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={active ? captionId : undefined}
        onClose={() => setActiveIndex(null)}
        onClick={(event) => event.target === event.currentTarget && close()}
        onKeyDown={(event) => {
          if (
            images.length < 2 ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey
          )
            return;
          const forward = locale === "fa" ? "ArrowLeft" : "ArrowRight";
          const backward = locale === "fa" ? "ArrowRight" : "ArrowLeft";
          if (event.key === forward || event.key === backward) {
            event.preventDefault();
            move(event.key === forward ? 1 : -1);
          }
        }}
        className="m-auto h-[90dvh] max-h-[64rem] w-[calc(100%-1rem)] max-w-7xl overflow-hidden rounded-card border border-border bg-bg p-0 text-text shadow-card backdrop:bg-scrim sm:w-[calc(100%-3rem)]"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-2 sm:px-6">
            <h2
              id={titleId}
              className="min-w-0 text-sm font-semibold sm:text-base"
            >
              {labels.title}
            </h2>
            <IconButton label={labels.close} icon={FiX} onClick={close} />
          </div>
          {active && (
            <figure className="flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 p-2 sm:p-4">
                <Image
                  key={active.alt}
                  src={active.image}
                  alt={active.alt}
                  loading="eager"
                  sizes="90vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption
                id={captionId}
                className="shrink-0 border-t border-border px-4 py-3 sm:px-6"
                aria-live="polite"
              >
                <p className="text-sm text-pretty">{active.caption}</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="text-xs text-muted">{active.meta}</p>
                  <div className="flex shrink-0 items-center gap-2">
                    {images.length > 1 && (
                      <IconButton
                        label={labels.previous}
                        icon={FiArrowLeft}
                        onClick={() => move(-1)}
                        className="rtl:-scale-x-100"
                      />
                    )}
                    <span
                      className={cn(
                        "text-xs text-muted tabular-nums",
                        images.length > 1 && "min-w-12 text-center",
                      )}
                    >
                      {active.position}
                    </span>
                    {images.length > 1 && (
                      <IconButton
                        label={labels.next}
                        icon={FiArrowRight}
                        onClick={() => move(1)}
                        className="rtl:-scale-x-100"
                      />
                    )}
                  </div>
                </div>
              </figcaption>
            </figure>
          )}
        </div>
      </dialog>
    </>
  );
}
