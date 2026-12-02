import Link from "next/link";
import {
  FiArrowDownRight,
  FiArrowLeft,
  FiArrowUpRight,
  FiImage,
  FiLock,
} from "react-icons/fi";

import {
  ButtonLink,
  ChipList,
  Container,
  Eyebrow,
  Heading,
} from "@/components/ui";
import type { detailProjects } from "@/features/projects/projects.data";
import { screenshots } from "@/features/projects/screenshots.data";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { localeUrl } from "@/lib/seo";
import { isTodo } from "@/lib/todo";

type CaseStudyHeaderProps = {
  project: (typeof detailProjects)[number];
  locale: Locale;
};

export async function CaseStudyHeader({
  project,
  locale,
}: CaseStudyHeaderProps) {
  const t = await getT(locale, "projects");
  const tActions = await getT(locale, "actions");
  const { slug } = project;
  const role = t(`${slug}.role`);
  const title = t(`${slug}.title`);
  const allProjects = tActions("allProjects");
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: allProjects,
        item: localeUrl(locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: localeUrl(locale, `projects/${slug}/`),
      },
    ],
  };

  return (
    <header className="relative border-b border-border bg-surface/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
        }}
      />
      <Container className="relative pt-10 pb-16 sm:pt-14 sm:pb-20">
        <nav aria-label={t("labels.breadcrumbs")}>
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <li>
              <Link
                href={`/${locale}/#work`}
                className="group inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-text"
              >
                <FiArrowLeft
                  aria-hidden
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-x-1 rtl:-scale-x-100 rtl:motion-safe:group-hover:translate-x-1"
                />
                {allProjects}
              </Link>
            </li>
            <li aria-current="page" className="font-medium text-text">
              <span aria-hidden className="me-3 text-muted">
                /
              </span>
              {title}
            </li>
          </ol>
        </nav>
        <Eyebrow className="mt-10">{t(`${slug}.category`)}</Eyebrow>
        <Heading level={1} accentDot className="mt-4">
          {title}
        </Heading>
        <p className="mt-4 max-w-2xl text-lead text-pretty text-muted">
          {t(`${slug}.subtitle`)}
        </p>
        {!project.hasCaseStudy && (
          <p className="mt-4 max-w-3xl text-pretty text-muted">
            {t(`${slug}.summary`)}
          </p>
        )}
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
          {!isTodo(role) && (
            <div>
              <dt className="text-sm text-muted">{t("labels.role")}</dt>
              <dd className="mt-1 font-medium">{role}</dd>
            </div>
          )}
          {project.statusKey && (
            <div>
              <dt className="text-sm text-muted">{t("labels.status")}</dt>
              <dd className="mt-1 font-medium">{t(project.statusKey)}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-muted">{t("labels.stack")}</dt>
            <dd className="mt-2">
              <ChipList items={project.techs} />
            </dd>
          </div>
        </dl>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          {project.hasCaseStudy && (
            <ButtonLink
              href="#decisions"
              icon={FiArrowDownRight}
              iconPosition="end"
              mirrorIcon
            >
              {t("caseStudy.decisions")}
            </ButtonLink>
          )}
          {project.url && (
            <ButtonLink
              href={project.url}
              variant="secondary"
              icon={FiArrowUpRight}
              iconPosition="end"
              mirrorIcon
              newTabHint={tActions("newTab")}
            >
              {tActions("visitLiveSite")}
            </ButtonLink>
          )}
          {Boolean(screenshots[slug]?.length) && (
            <ButtonLink
              href="#gallery"
              variant={project.hasCaseStudy ? "ghost" : "primary"}
              icon={FiImage}
            >
              {t("caseStudy.gallery")}
            </ButtonLink>
          )}
          <p className="inline-flex items-center gap-1.5 text-sm text-muted">
            <FiLock aria-hidden className="size-4" />
            {t("labels.privateSource")}
          </p>
        </div>
      </Container>
    </header>
  );
}
