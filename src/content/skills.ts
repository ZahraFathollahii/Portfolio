import type { ParseKeys } from "i18next";
import type { Skill } from "@/features/home/types";
import {
  SiAntdesign,
  SiFigma,
  SiFramer,
  SiGit,
  SiHtml5,
  SiI18Next,
  SiJavascript,
  SiNextdotjs,
  SiPwa,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiRedux,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbApi, TbChartBar } from "react-icons/tb";

export const skillGroups = [
  {
    labelKey: "skills.groups.core",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3" },
      { name: "React Router", icon: SiReactrouter },
    ],
  },
  {
    labelKey: "skills.groups.data",
    items: [
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "REST APIs", icon: TbApi },
      { name: "Server-Sent Events (SSE)" },
      { name: "WebSockets (Socket.IO)" },
      { name: "Axios", icon: TbApi },
      { name: "React Hook Form" },
      { name: "Zod" },
    ],
  },
  {
    labelKey: "skills.groups.ui",
    items: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Ant Design", icon: SiAntdesign },
      { name: "Framer Motion", icon: SiFramer },
      { name: "React Flow" },
      { name: "Recharts", icon: TbChartBar },
      { name: "i18next (RTL/LTR)", icon: SiI18Next },
      { name: "Figma", icon: SiFigma },
      { name: "Highcharts", icon: TbChartBar },
      { name: "MapLibre GL / PMTiles" },
      { name: "Leaflet" },
    ],
  },
  {
    labelKey: "skills.groups.architecture",
    items: [
      { labelKey: "skills.practices.solid" },
      { labelKey: "skills.practices.cleanCode" },
      { labelKey: "skills.practices.architecture" },
      { labelKey: "skills.practices.monorepo" },
      { labelKey: "skills.practices.designSystems" },
      { labelKey: "skills.practices.performance" },
      { labelKey: "skills.practices.agile" },
    ],
  },
  {
    labelKey: "skills.groups.tooling",
    items: [
      { name: "Vitest" },
      { name: "Playwright" },
      { name: "React Testing Library", icon: SiTestinglibrary },
      { name: "MSW" },
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGit },
      { name: "GitLab", icon: SiGit },
      { name: "Vite", icon: SiVite },
      { name: "PWA", icon: SiPwa },
      { name: "Service Workers", icon: SiPwa },
      { name: "Chrome DevTools" },
    ],
  },
] as const satisfies readonly {
  labelKey: ParseKeys<"home">;
  items: readonly Skill[];
}[];

export const familiarSkills = [
  { name: "Zustand" },
  { name: "Jest" },
  { name: "Cypress" },
  { name: "Material UI" },
  { name: "Nx" },
] as const satisfies readonly Skill[];
