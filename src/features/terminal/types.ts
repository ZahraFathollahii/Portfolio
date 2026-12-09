import type { Locale } from "@/i18n/settings";
import type enCommon from "@/locales/en/common.json";

export type TerminalLabels = typeof enCommon.terminal;
export type TerminalLine = { text: string; href?: string };
export type TerminalData = {
  locale: Locale;
  labels: TerminalLabels;
  outputs: Record<
    | "whoami"
    | "skills"
    | "projects"
    | "ganotic"
    | "experience"
    | "github"
    | "linkedin"
    | "contact",
    TerminalLine[]
  >;
};
export type TerminalEntry = { command: string; lines: TerminalLine[] };
