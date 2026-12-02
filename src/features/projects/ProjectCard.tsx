import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiChevronDown } from "react-icons/fi";

import {
  ButtonLink,
  Card,
  Chip,
  ChipList,
  Eyebrow,
  Heading,
} from "@/components/ui";
import { projects } from "@/features/projects/projects.data";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { formatNumber } from "@/lib/format";
import { isTodo } from "@/lib/todo";

type ProjectCardProps = {
  project: (typeof projects)[number];
  locale: Locale;
  as?: "li" | "div";
};

/** Compact project summary with contributions, technologies and direct links. */
export async function ProjectCard({
  project,
  locale,
  as = "li",
}: ProjectCardProps) {
  const t = await getT(locale, "projects");
  const tActions = await getT(locale, "actions");
  const { slug } = project;
  const role = t(`${slug}.role`);
  const highlights = t(`${slug}.highlights`, { returnObjects: true });
  const titleId = `project-${slug}-title`;
  const visibleTechs = project.techs.slice(0, 4);
  const remainingTechs = project.techs.slice(4);

  return (
    <Card
      as={as}
      interactive={project.hasCaseStudy}
      padding="none"
      className="min-w-0"
    >
      <article
        aria-labelledby={titleId}
        className="flex h-full min-w-0 flex-col p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Eyebrow>{t(`${slug}.category`)}</Eyebrow>
          {project.statusKey && (
            <Chip tone="accent">{t(project.statusKey)}</Chip>
          )}
        </div>
        <Heading level={3} id={titleId} className="mt-2">
          {project.hasCaseStudy ? (
            <Link
              href={`/${locale}/projects/${slug}/`}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
            >
              {t(`${slug}.title`)}
            </Link>
          ) : (
            t(`${slug}.title`)
          )}
        </Heading>
        <p className="mt-1 text-sm text-muted">{t(`${slug}.subtitle`)}</p>
        <ul
          aria-label={t("labels.contributions")}
          className="mt-4 list-disc space-y-2 ps-4 text-sm leading-relaxed text-pretty marker:text-accent"
        >
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        {!isTodo(role) && (
          <dl className="mt-3 flex flex-wrap gap-x-2 text-xs">
            <dt className="text-muted">{t("labels.role")}</dt>
            <dd className="font-medium">{role}</dd>
          </dl>
        )}
        <div className="mt-4">
          <ChipList items={visibleTechs} label={t("labels.stack")} />
          {remainingTechs.length > 0 && (
            <details className="group/stack relative z-10 mt-1">
              <summary
                aria-describedby={titleId}
                className="inline-flex min-h-9 cursor-pointer list-none items-center gap-1.5 rounded-control py-1 text-xs font-medium text-muted transition-colors hover:text-accent [&::-webkit-details-marker]:hidden"
              >
                {t("labels.moreTechs", {
                  count: formatNumber(remainingTechs.length, locale),
                })}
                <FiChevronDown
                  aria-hidden
                  className="size-3.5 transition-transform group-open/stack:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <ChipList
                items={remainingTechs}
                label={t("labels.additionalTechs")}
                className="mt-1"
              />
            </details>
          )}
        </div>
        {(project.hasCaseStudy || project.url) && (
          <div className="mt-auto pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-2">
              {project.hasCaseStudy && (
                <span
                  aria-hidden
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent"
                >
                  {tActions("viewCaseStudy")}
                  <FiArrowRight className="size-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:motion-safe:group-hover:-translate-x-0.5" />
                </span>
              )}
              {project.url && (
                <ButtonLink
                  href={project.url}
                  aria-describedby={titleId}
                  variant="ghost"
                  size="sm"
                  icon={FiArrowUpRight}
                  iconPosition="end"
                  mirrorIcon
                  newTabHint={tActions("newTab")}
                  className="relative z-10 -mx-4"
                >
                  {tActions("visitLiveSite")}
                </ButtonLink>
              )}
            </div>
          </div>
        )}
      </article>
    </Card>
  );
}
