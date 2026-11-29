import { FiGlobe, FiUser } from "react-icons/fi";

import { Card, ChipList, Eyebrow, Heading, Section } from "@/components/ui";
import { degrees, thesis } from "@/content/education";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { formatNumber } from "@/lib/format";
import { isTodo } from "@/lib/todo";

type ResearchProps = {
  locale: Locale;
};

export async function Research({ locale }: ResearchProps) {
  const t = await getT(locale, "home");

  return (
    <Section id="research" locale={locale} title={t("research.title")}>
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Row 1, Col 1: M.Sc. Thesis */}
        <Card as="article" className="flex flex-col justify-between">
          <div>
            <Eyebrow>{t(thesis.labelKey)}</Eyebrow>
            <Heading level={3} className="mt-3">
              {t(thesis.titleKey)}
            </Heading>
            <p className="mt-4 text-sm leading-relaxed text-pretty text-muted">
              {t(thesis.summaryKey)}
            </p>
          </div>
          <ChipList items={thesis.methods} tone="accent" className="mt-6" />
        </Card>

        {/* Row 1, Col 2: Academic Degrees */}
        <ul className="flex flex-col gap-4">
          {degrees.map((degree) => {
            const year = degree.yearKey ? t(degree.yearKey) : null;
            const details = [
              year && !isTodo(year) ? year : null,
              degree.noteKey ? t(degree.noteKey) : null,
              t("research.degrees.gpa", {
                value: formatNumber(degree.gpa.value, locale, {
                  minimumFractionDigits: 2,
                }),
                scale: formatNumber(degree.gpa.scale, locale),
              }),
            ].filter((detail) => detail !== null);

            return (
              <Card as="li" key={degree.id} className="flex-1">
                <Heading level={3} className="text-lg">
                  {t(degree.degreeKey)}
                </Heading>
                <p className="mt-1 text-sm text-muted">{t(degree.schoolKey)}</p>
                <ChipList items={details} className="mt-3" />
              </Card>
            );
          })}
        </ul>

        {/* Row 2, Col 1: Languages Card */}
        <Card className="flex flex-col">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-full border border-accent/30 text-accent">
              <FiGlobe className="size-4" />
            </div>
            <Heading level={3} className="text-base">
              {t("research.languages.title")}
            </Heading>
          </div>
          <div className="mt-5 grid gap-3">
            {[
              {
                name: t("research.languages.en"),
                level: t("research.languages.enLevel"),
                note: t("research.languages.enNote"),
                score: 4,
              },
              {
                name: t("research.languages.fa"),
                level: t("research.languages.faLevel"),
                note: t("research.languages.faNote"),
                score: 5,
              },
            ].map(({ name, level, note, score }) => (
              <div
                key={name}
                className="rounded-xl border border-border/60 bg-bg/60 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-text">{name}</span>
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
                    {level}
                  </span>
                </div>
                <div aria-hidden className="mt-2.5 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <span
                      key={step}
                      className={
                        step <= score
                          ? "h-1.5 flex-1 rounded-full bg-accent"
                          : "h-1.5 flex-1 rounded-full bg-border/80"
                      }
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">{note}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Row 2, Col 2: Personal Details Card */}
        <Card className="flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-full border border-accent/30 text-accent">
              <FiUser className="size-4" />
            </div>
            <Heading level={3} className="text-base">
              {t("research.personal.title")}
            </Heading>
          </div>
          <dl className="mt-4 divide-y divide-border/50 text-sm">
            {[
              {
                label: t("research.personal.birthDateLabel"),
                value: t("research.personal.birthDateValue"),
              },
              {
                label: t("research.personal.maritalStatusLabel"),
                value: t("research.personal.maritalStatusValue"),
              },
              {
                label: t("research.personal.locationLabel"),
                value: t("research.personal.locationValue"),
              },
              {
                label: t("research.personal.availabilityLabel"),
                value: t("research.personal.availabilityValue"),
                accent: true,
              },
              {
                label: t("research.personal.workModeLabel"),
                value: t("research.personal.workModeValue"),
              },
            ].map(({ label, value, accent }) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-1 last:pb-0"
              >
                <dt className="text-muted">{label}</dt>
                <dd
                  className={
                    accent
                      ? "font-semibold text-accent"
                      : "font-semibold text-text"
                  }
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </Section>
  );
}
