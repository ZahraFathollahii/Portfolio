"use client";

import { useEffect, useState, type ReactNode } from "react";
import { FiChevronDown, FiChevronUp, FiLayers } from "react-icons/fi";

import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { Locale } from "@/i18n/settings";

export type ArchiveDomain = "healthcare" | "pharmacy" | "enterprise";

export type ArchiveItem = {
  slug: string;
  title: string;
  domain: ArchiveDomain;
  hasCaseStudy: boolean;
  node: ReactNode;
};

type FilterKey = "all" | ArchiveDomain;

type ProjectArchiveProps = {
  locale: Locale;
  title: string;
  subtitle: string;
  countLabel: string;
  showMoreLabel: string;
  showFewerLabel: string;
  filterLabels: Record<FilterKey, string>;
  items: ArchiveItem[];
};

/** Creative interactive archive: compact preview pills when collapsed, domain-filtered grid when expanded. */
export function ProjectArchive({
  locale,
  title,
  subtitle,
  countLabel,
  showMoreLabel,
  showFewerLabel,
  filterLabels,
  items,
}: ProjectArchiveProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!expanded || !highlightedSlug) return;

    const timer = window.setTimeout(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document
        .getElementById(`project-${highlightedSlug}-title`)
        ?.closest("li")
        ?.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "center",
        });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [expanded, highlightedSlug]);

  const filterKeys: FilterKey[] = [
    "all",
    "healthcare",
    "pharmacy",
    "enterprise",
  ];
  const domainCounts: Record<FilterKey, number> = {
    all: items.length,
    healthcare: items.filter((item) => item.domain === "healthcare").length,
    pharmacy: items.filter((item) => item.domain === "pharmacy").length,
    enterprise: items.filter((item) => item.domain === "enterprise").length,
  };

  function openAndJumpTo(slug: string) {
    setExpanded(true);
    setActiveFilter("all");
    setHighlightedSlug(slug);
  }

  return (
    <div className="mt-10">
      <div className="rounded-card border border-border bg-surface/85 p-5 sm:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-accent">
                <FiLayers aria-hidden className="size-4" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-text sm:text-xl">
                {title}
              </h3>
              <span className="rounded-control bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
                {countLabel}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-muted">{subtitle}</p>
          </div>

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="project-archive-drawer"
            onClick={() => {
              setExpanded((prev) => !prev);
              setHighlightedSlug(null);
            }}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control px-5 py-2.5 text-sm font-semibold transition-colors duration-200",
              expanded
                ? "border border-border bg-bg text-text hover:border-accent hover:text-accent"
                : "bg-accent text-accent-contrast hover:opacity-90",
            )}
          >
            <span>{expanded ? showFewerLabel : showMoreLabel}</span>
            {expanded ? (
              <FiChevronUp aria-hidden className="size-4" />
            ) : (
              <FiChevronDown aria-hidden className="size-4" />
            )}
          </button>
        </div>

        {!expanded ? (
          <ul
            aria-label={title}
            className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4"
          >
            {items.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => openAndJumpTo(item.slug)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-control border px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                    item.hasCaseStudy
                      ? "border-accent/40 bg-accent-soft/60 text-text hover:border-accent hover:text-accent"
                      : "border-border/80 bg-bg text-muted hover:border-accent/60 hover:text-text",
                  )}
                >
                  <span>{item.title}</span>
                  {item.hasCaseStudy && (
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-accent"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div
            role="group"
            aria-label={title}
            className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4"
          >
            {filterKeys.map((key) => {
              const active = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveFilter(key);
                    setHighlightedSlug(null);
                  }}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-control border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150",
                    active
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-border bg-bg text-muted hover:border-accent/50 hover:text-text",
                  )}
                >
                  <span>{filterLabels[key]}</span>
                  <span className="font-mono text-[11px]">
                    ({formatNumber(domainCounts[key], locale)})
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Kept in DOM so all project titles remain in the initial static HTML for SEO and launch checks. */}
      <div
        id="project-archive-drawer"
        aria-hidden={!expanded}
        inert={!expanded || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          expanded
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-5">
            {items.map((item) => {
              const hiddenByFilter =
                activeFilter !== "all" && item.domain !== activeFilter;
              const isHighlighted = highlightedSlug === item.slug;
              return (
                <li
                  key={item.slug}
                  className={cn(
                    "flex min-w-0 [&>*]:w-full",
                    hiddenByFilter && "hidden",
                    isHighlighted &&
                      "[&>*]:border-accent [&>*]:ring-2 [&>*]:ring-accent/30",
                  )}
                >
                  {item.node}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
