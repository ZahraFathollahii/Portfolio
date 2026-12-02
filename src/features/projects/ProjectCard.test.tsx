import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ProjectCard } from "@/features/projects/ProjectCard";
import { projects } from "@/features/projects/projects.data";
import * as getTModule from "@/i18n/getT";
import type { Locale } from "@/i18n/settings";

// ProjectCard is an async Server Component: await it, then render its output.
async function renderCard(slug: string, locale: Locale = "en") {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Unknown project ${slug}`);
  render(<ul>{await ProjectCard({ project, locale })}</ul>);
  return screen.getByRole("article");
}

describe("ProjectCard", () => {
  it("links the title to the case study and shows role and stack", async () => {
    const card = await renderCard("mssp");

    expect(within(card).getByRole("link", { name: "MSSP" })).toHaveAttribute(
      "href",
      "/en/projects/mssp/",
    );
    expect(within(card).getByText("Cybersecurity")).toBeInTheDocument();
    expect(card.querySelector("img")).toBeNull();
    expect(card.querySelector("dialog")).toBeNull();
    expect(
      within(card).getByText("Front-End Developer · UI/UX Designer"),
    ).toBeInTheDocument();
    const stack = within(card).getByRole("list", { name: "Tech stack" });
    expect(stack).toHaveTextContent("TanStack Query");
    expect(within(stack).getAllByRole("listitem")).toHaveLength(4);
    expect(within(card).getByText("Recharts")).toBeInTheDocument();
  });

  it("opens the live site in a new tab, described by the project title", async () => {
    const card = await renderCard("mssp");

    // jsdom drops the space Chrome keeps before the sr-only hint (see Button.test.tsx).
    const live = within(card).getByRole("link", {
      name: /^Visit live site ?\(opens in a new tab\)$/,
    });
    expect(live).toHaveAttribute("href", "https://mssp.inhso.ir");
    expect(live).toHaveAttribute("target", "_blank");
    expect(live).toHaveAccessibleDescription("MSSP");
  });

  it("renders nothing for an unwritten (TODO) role", async () => {
    const originalGetT = getTModule.getT;
    const spy = vi
      .spyOn(getTModule, "getT")
      .mockImplementation(async (locale, ns) => {
        const realT = await originalGetT(locale, ns);
        if (ns === "projects") {
          const fakeT = (key: string, ...rest: unknown[]) => {
            if (key === "payesh.role") return "TODO: unwritten role";
            return (realT as unknown as (...args: unknown[]) => unknown)(
              key,
              ...rest,
            );
          };
          return fakeT as unknown as typeof realT;
        }
        return realT;
      });

    try {
      const card = await renderCard("payesh");
      expect(within(card).queryByText("My role")).not.toBeInTheDocument();
      expect(card).not.toHaveTextContent("TODO");
    } finally {
      spy.mockRestore();
    }
  });

  it("has no case-study link for projects without one", async () => {
    const card = await renderCard("paraclinic");

    expect(
      within(card).queryByRole("link", { name: "Paraclinic Management" }),
    ).not.toBeInTheDocument();
    expect(within(card).queryByText("Read the case study")).toBeNull();
    expect(within(card).getAllByRole("link")).toHaveLength(1);
  });

  it("renders the Persian copy and locale path in FA", async () => {
    const card = await renderCard("picopet", "fa");

    expect(within(card).getByRole("link", { name: "پیکوپت" })).toHaveAttribute(
      "href",
      "/fa/projects/picopet/",
    );
  });

  it("shows two contributions without a live link when no public URL is confirmed", async () => {
    const card = await renderCard("document-management");

    const contributions = within(card).getByRole("list", {
      name: "Technical contributions",
    });
    expect(within(contributions).getAllByRole("listitem")).toHaveLength(2);
    expect(contributions).toHaveTextContent("versioned document/media uploads");
    expect(within(card).queryAllByRole("link")).toHaveLength(0);
    expect(card).not.toHaveTextContent("NestJS");
  });

  it("links a gallery-only project to its details without inventing a public URL", async () => {
    const card = await renderCard("training-management", "fa");

    expect(within(card).getByText("آموزش سازمانی")).toBeInTheDocument();
    const contributions = within(card).getByRole("list", {
      name: "مشارکت‌های فنی",
    });
    expect(within(contributions).getAllByRole("listitem")).toHaveLength(2);
    expect(contributions).toHaveTextContent("اعتبارسنجی Zod");
    expect(
      within(card).getByRole("link", { name: "سامانه‌ی مدیریت آموزش" }),
    ).toHaveAttribute("href", "/fa/projects/training-management/");
    expect(within(card).queryAllByRole("link")).toHaveLength(1);
  });
});
