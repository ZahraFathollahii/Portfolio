import { profile, socialUrls } from "@/content/profile";
import { experience } from "@/content/experience";
import { projects } from "@/features/projects/projects.data";
import { getT } from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";
import { assetPath } from "@/lib/paths";
import type { TerminalData } from "./types";

/** Resolve localized public portfolio content on the server; no second personal-data copy. */
export async function getTerminalData(locale: Locale): Promise<TerminalData> {
  const [common, home, projectT] = await Promise.all([
    getT(locale, "common"),
    getT(locale, "home"),
    getT(locale, "projects"),
  ]);
  const ganotic = projects.find((p) => p.slug === "ganotic");
  return {
    locale,
    labels: {
      history: common("terminal.history"),
      open: common("terminal.open"),
      trigger: common("terminal.trigger"),
      close: common("terminal.close"),
      input: common("terminal.input"),
      run: common("terminal.run"),
      loading: common("terminal.loading"),
      error: common("terminal.error"),
      reload: common("terminal.reload"),
      welcome: common("terminal.welcome"),
      unknown: common("terminal.unknown"),
      coffee: common("terminal.coffee"),
      bug: common("terminal.bug"),
      sudo: common("terminal.sudo"),
      hire: common("terminal.hire"),
      unavailable: common("terminal.unavailable"),
      commands: {
        help: common("terminal.commands.help"),
        whoami: common("terminal.commands.whoami"),
        skills: common("terminal.commands.skills"),
        projects: common("terminal.commands.projects"),
        ganotic: common("terminal.commands.ganotic"),
        experience: common("terminal.commands.experience"),
        github: common("terminal.commands.github"),
        linkedin: common("terminal.commands.linkedin"),
        contact: common("terminal.commands.contact"),
        coffee: common("terminal.commands.coffee"),
        bug: common("terminal.commands.bug"),
        sudo: common("terminal.commands.sudo"),
        hire: common("terminal.commands.hire"),
        clear: common("terminal.commands.clear"),
        exit: common("terminal.commands.exit"),
      },
    },
    outputs: {
      whoami: [
        { text: `${common("site.name")} · ${home("hero.role")}` },
        { text: home("hero.intro") },
      ],
      skills: [{ text: profile.headlineTechs.join(" · ") }],
      projects: projects
        .filter((p) => p.featured)
        .map((p) => ({
          text: `${projectT(`${p.slug}.title`)} — ${projectT(`${p.slug}.summary`)}`,
          href: assetPath(`/${locale}/projects/${p.slug}/`),
        })),
      ganotic: ganotic
        ? [
            {
              text: `${projectT("ganotic.title")} — ${projectT("ganotic.summary")}`,
            },
            {
              text: projectT("ganotic.xray.entry"),
              href: assetPath(`/${locale}/projects/ganotic/#under-the-hood`),
            },
          ]
        : [{ text: common("terminal.unavailable") }],
      experience: experience.flatMap((entry) =>
        entry.roles.map((role) => ({
          text: `${home(entry.companyKey)} · ${home(role.titleKey)} — ${home(role.descriptionKey)}`,
        })),
      ),
      github: [{ text: socialUrls.github, href: socialUrls.github }],
      linkedin: [{ text: socialUrls.linkedin, href: socialUrls.linkedin }],
      contact: [
        { text: profile.email, href: `mailto:${profile.email}` },
        { text: profile.phoneFormatted, href: `tel:${profile.phone}` },
      ],
    },
  };
}
