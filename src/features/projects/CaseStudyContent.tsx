import type { ReactNode } from "react";

import { Container, Heading } from "@/components/ui";
import { GanoticXRay } from "@/features/projects/xray/GanoticXRay";
import { CaseStudyBlock } from "@/features/projects/CaseStudyBlock";
import { GalleryPrivacyNote } from "@/features/projects/GalleryPrivacyNote";
import { getScreenshotGallery } from "@/features/projects/getScreenshotGallery";
import type { caseStudyProjects } from "@/features/projects/projects.data";
import { ScreenshotGallery } from "@/features/projects/ScreenshotGallery";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { formatNumber } from "@/lib/format";

type CaseStudyContentProps = {
  project: (typeof caseStudyProjects)[number];
  locale: Locale;
};

type Block = { id: string; title: string; content: ReactNode };

const isWritten = (value: string) => value.trim().length > 0;

/** Unwritten parts are dropped before numbering, so no empty heading or gap in the count. */
export async function CaseStudyContent({
  project,
  locale,
}: CaseStudyContentProps) {
  const t = await getT(locale, "projects");
  const { slug } = project;

  const prose = (id: string, title: string, text: string): Block | null =>
    isWritten(text)
      ? {
          id,
          title,
          content: <p className="text-lead text-pretty text-muted">{text}</p>,
        }
      : null;

  const decisions = t(`${slug}.caseStudy.decisions`, {
    returnObjects: true,
  }).filter((decision) => isWritten(decision.title));
  const result = t(`${slug}.caseStudy.result`);
  const outcomes = t(`${slug}.caseStudy.outcomes`, {
    returnObjects: true,
  }).filter((outcome) => isWritten(outcome.title) && isWritten(outcome.body));
  const gallery = await getScreenshotGallery(slug, locale);

  const blocks = [
    gallery && {
      id: "gallery",
      title: t("caseStudy.gallery"),
      content: (
        <div>
          <GalleryPrivacyNote locale={locale} />
          <ScreenshotGallery {...gallery} />
        </div>
      ),
    },
    prose("context", t("caseStudy.context"), t(`${slug}.caseStudy.context`)),
    prose("scope", t("caseStudy.scope"), t(`${slug}.caseStudy.scope`)),
    decisions.length > 0 && {
      id: "decisions",
      title: t("caseStudy.decisions"),
      content: (
        <ol className="space-y-8">
          {decisions.map((decision) => (
            <li key={decision.title}>
              <Heading level={3}>{decision.title}</Heading>
              {isWritten(decision.body) && (
                <p className="mt-2 text-pretty text-muted">{decision.body}</p>
              )}
            </li>
          ))}
        </ol>
      ),
    },
    prose(
      "challenges",
      t("caseStudy.challenges"),
      t(`${slug}.caseStudy.challenges`),
    ),
    isWritten(result) && {
      id: "result",
      title: t("caseStudy.result"),
      content: (
        <div>
          <p className="text-lead text-pretty text-text">{result}</p>
          <ul className="mt-6 space-y-5">
            {outcomes.map((outcome) => (
              <li
                key={outcome.title}
                className="border-s-2 border-accent/40 ps-5"
              >
                <Heading level={3} className="text-base">
                  {outcome.title}
                </Heading>
                <p className="mt-2 text-pretty text-muted">{outcome.body}</p>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ].filter((block): block is Block => Boolean(block));

  return (
    <Container>
      {slug === "ganotic" && (
        <GanoticXRay
          locale={locale}
          content={t("ganotic.xray", { returnObjects: true })}
        />
      )}
      {blocks.map((block, index) => (
        <CaseStudyBlock
          key={block.id}
          id={block.id}
          number={formatNumber(index + 1, locale, { minimumIntegerDigits: 2 })}
          title={block.title}
        >
          {block.content}
        </CaseStudyBlock>
      ))}
    </Container>
  );
}
