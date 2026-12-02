import type { ExperienceEntry } from "@/features/home/types";

// Experience sources provide month + year only → day 01 by convention.
export const experience = [
  {
    id: "pardazeshgaran-sepehr",
    companyKey: "experience.sepehr.company",
    locationKey: "experience.locations.tehranOnsite",
    roles: [
      {
        id: "frontend",
        titleKey: "experience.sepehr.frontend.title",
        descriptionKey: "experience.sepehr.frontend.description",
        start: "2023-07-01",
        end: null,
        techs: [
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "TanStack Query",
          "Redux Toolkit",
          "Tailwind CSS",
          "Ant Design",
          "Vitest",
          "Figma",
        ],
      },
    ],
  },
  {
    id: "freelance",
    companyKey: "experience.freelance.company",
    locationKey: "experience.locations.tehranRemote",
    roles: [
      {
        id: "frontend",
        titleKey: "experience.freelance.frontend.title",
        descriptionKey: "experience.freelance.frontend.description",
        start: "2023-01-01",
        end: "2023-06-01",
        techs: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "Tailwind CSS",
          "Figma",
        ],
      },
    ],
  },
  {
    id: "sigma",
    companyKey: "experience.sigma.company",
    locationKey: "experience.locations.tehranHybrid",
    roles: [
      {
        id: "instructor",
        titleKey: "experience.sigma.instructor.title",
        descriptionKey: "experience.sigma.instructor.description",
        start: "2021-07-01",
        end: "2023-06-01",
        techs: ["Arduino", "mBlock", "Scratch"],
      },
    ],
  },
] as const satisfies readonly ExperienceEntry[];
