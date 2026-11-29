import { Section } from "@/components/ui";
import { ProjectCard } from "@/features/projects/ProjectCard";
import { caseStudyProjects, projects } from "@/features/projects/projects.data";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { formatNumber } from "@/lib/format";

type SelectedWorkProps = {
  locale: Locale;
};

export async function SelectedWork({ locale }: SelectedWorkProps) {
  const t = await getT(locale, "home");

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
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </ul>
    </Section>
  );
}
