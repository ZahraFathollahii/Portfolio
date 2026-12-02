import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui";
import { CaseStudyBlock } from "@/features/projects/CaseStudyBlock";
import { CaseStudyContent } from "@/features/projects/CaseStudyContent";
import { CaseStudyHeader } from "@/features/projects/CaseStudyHeader";
import { GalleryPrivacyNote } from "@/features/projects/GalleryPrivacyNote";
import { ProjectPager } from "@/features/projects/ProjectPager";
import { detailProjects } from "@/features/projects/projects.data";
import { getScreenshotGallery } from "@/features/projects/getScreenshotGallery";
import { ScreenshotGallery } from "@/features/projects/ScreenshotGallery";
import { getT } from "@/i18n/getT";
import { assertLocale } from "@/i18n/settings";
import { pageMetadata } from "@/lib/seo";
import { formatNumber } from "@/lib/format";

// Only visible projects with a write-up or public gallery get detail pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return detailProjects.map((project) => ({ slug: project.slug }));
}

async function getProjectDetails(
  params: PageProps<"/[locale]/projects/[slug]">["params"],
) {
  const { locale: rawLocale, slug } = await params;
  const locale = assertLocale(rawLocale);
  const project = detailProjects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return { locale, project };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, project } = await getProjectDetails(params);
  const t = await getT(locale, "projects");

  return pageMetadata({
    locale,
    path: `projects/${project.slug}/`,
    title: t(`${project.slug}.title`),
    description: t(`${project.slug}.summary`),
  });
}

export default async function ProjectDetailsPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, project } = await getProjectDetails(params);
  const t = await getT(locale, "projects");
  const gallery = project.hasCaseStudy
    ? null
    : await getScreenshotGallery(project.slug, locale);

  return (
    <article>
      <CaseStudyHeader project={project} locale={locale} />
      {project.hasCaseStudy ? (
        <CaseStudyContent project={project} locale={locale} />
      ) : (
        gallery && (
          <Container>
            <CaseStudyBlock
              id="gallery"
              title={t("caseStudy.gallery")}
              number={formatNumber(1, locale, { minimumIntegerDigits: 2 })}
            >
              <GalleryPrivacyNote locale={locale} />
              <ScreenshotGallery {...gallery} />
            </CaseStudyBlock>
          </Container>
        )
      )}
      <ProjectPager slug={project.slug} locale={locale} />
    </article>
  );
}
