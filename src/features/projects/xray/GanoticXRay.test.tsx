import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CaseStudyContent } from "@/features/projects/CaseStudyContent";
import { caseStudyProjects } from "@/features/projects/projects.data";
import { getT } from "@/i18n/getT";
import { GanoticXRay } from "./GanoticXRay";

async function setup(locale: "en" | "fa" = "en") {
  const t = await getT(locale, "projects");
  const content = t("ganotic.xray", { returnObjects: true });
  render(<GanoticXRay content={content} locale={locale} />);
  const user = userEvent.setup();
  const trigger = screen.getByRole("button", { name: content.entry });
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("tablist")).toBeNull();
  await user.click(trigger);
  await screen.findByRole("tablist");
  return { content, user, trigger };
}

describe("Ganotic X-Ray", () => {
  it("expands, selects connected architecture nodes, and collapses", async () => {
    const { user, trigger } = await setup();
    const ui = screen.getByRole("button", { name: "Shared UI" });
    await user.click(ui);
    expect(ui).toHaveAttribute("aria-pressed", "true");
    const detail = document.getElementById(
      ui.getAttribute("aria-controls") ?? "",
    );
    expect(detail).toHaveTextContent("@ganotic/ui exports shared styles");
    expect(detail).toHaveTextContent(
      "Next.js storefront · React admin · Verification",
    );
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("tablist")).toBeNull();
  });

  it("supports arrow, Home and End tab navigation and interactive data-flow steps", async () => {
    const { user } = await setup();
    await user.click(screen.getByRole("tab", { name: "Architecture" }));
    await user.keyboard("{ArrowRight}");
    expect(
      screen.getByRole("tab", { name: "Engineering Decisions" }),
    ).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Trade-offs");
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Data Flow" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await user.click(screen.getByRole("button", { name: "↳ Failure path" }));
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent(
      "a failed mutation does not replace the cache",
    );
    expect(
      within(panel).getByRole("button", { name: "↳ Failure path" }),
    ).toHaveAttribute("aria-pressed", "true");
    screen.getByRole("tab", { name: "Data Flow" }).focus();
    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Architecture" })).toHaveFocus();
  });

  it("renders Persian content and reverses directional tab navigation", async () => {
    const { user, content } = await setup("fa");
    await user.click(screen.getByRole("tab", { name: content.tabs[0] }));
    await user.keyboard("{ArrowLeft}");
    await waitFor(() =>
      expect(screen.getByRole("tab", { name: content.tabs[1] })).toHaveFocus(),
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent("موازنه‌ها");
  });
});

it("adds the collapsed entry exclusively to Ganotic and preserves existing case-study content", async () => {
  for (const slug of ["ganotic", "picopet"]) {
    const project = caseStudyProjects.find((entry) => entry.slug === slug);
    if (!project) throw new Error(`Missing project: ${slug}`);
    const markup = renderToStaticMarkup(
      await CaseStudyContent({ project, locale: "en" }),
    );
    expect(markup.includes("Under the Hood")).toBe(slug === "ganotic");
    expect(markup).toContain('id="decisions"');
    expect(markup).toContain('id="context"');
  }
});
