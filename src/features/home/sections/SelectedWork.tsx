import { Section } from "@/components/ui";
import {
  ProjectArchive,
  type ArchiveDomain,
} from "@/features/projects/ProjectArchive";
import { ProjectCard } from "@/features/projects/ProjectCard";
import {
  caseStudyProjects,
  projects,
  type ProjectSlug,
} from "@/features/projects/projects.data";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { formatNumber } from "@/lib/format";

type SelectedWorkProps = {
  locale: Locale;
};

const archiveDomains: Partial<Record<ProjectSlug, ArchiveDomain>> = {
  "sepehr-pharmacy": "pharmacy",
  "pharmacy-aggregator": "pharmacy",
  "sepehr-salamat": "healthcare",
  "4040": "healthcare",
  "helsan-admin": "healthcare",
  "consultation-admin": "healthcare",
  laboratory: "healthcare",
  paraclinic: "healthcare",
  "document-management": "enterprise",
  "hub-panel": "enterprise",
  "sepehr-website": "enterprise",
  "registration-portal": "enterprise",
  "training-management": "enterprise",
};

export async function SelectedWork({ locale }: SelectedWorkProps) {
  const t = await getT(locale, "home");
  const tActions = await getT(locale, "actions");
  const tProjects = await getT(locale, "projects");

  const featured = projects.filter((project) => project.featured);
  const archive = projects.filter((project) => !project.featured);

  const archiveItems = await Promise.all(
    archive.map(async (project) => ({
      slug: project.slug,
      title: tProjects(`${project.slug}.title`),
      domain: archiveDomains[project.slug] ?? "enterprise",
      hasCaseStudy: project.hasCaseStudy,
      node: (
        <ProjectCard
          key={project.slug}
          project={project}
          locale={locale}
          as="div"
        />
      ),
    })),
  );

  return (
    <Section
      id="work"
      locale={locale}
      title={t("work.title")}
      description={t("work.intro", {
        projectCount: formatNumber(projects.length, locale),
        caseStudyCount: formatNumber(caseStudyProjects.length, locale),
      })}
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </ul>

      {archiveItems.length > 0 && (
        <ProjectArchive
          locale={locale}
          title={t("work.archiveTitle")}
          subtitle={t("work.archiveSubtitle")}
          countLabel={formatNumber(archiveItems.length, locale)}
          showMoreLabel={tActions("showMoreProjects", {
            count: formatNumber(archiveItems.length, locale),
          })}
          showFewerLabel={tActions("showFewerProjects")}
          filterLabels={{
            all: t("work.archiveFilters.all"),
            healthcare: t("work.archiveFilters.healthcare"),
            pharmacy: t("work.archiveFilters.pharmacy"),
            enterprise: t("work.archiveFilters.enterprise"),
          }}
          items={archiveItems}
        />
      )}
    </Section>
  );
}
