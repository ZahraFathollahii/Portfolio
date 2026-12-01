import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Link from "next/link";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ProjectArchive } from "@/features/projects/ProjectArchive";

function renderArchive() {
  return render(
    <ProjectArchive
      locale="en"
      title="More projects"
      subtitle="Browse by domain"
      countLabel="2"
      showMoreLabel="Show projects"
      showFewerLabel="Hide projects"
      filterLabels={{
        all: "All",
        healthcare: "Healthcare",
        pharmacy: "Pharmacy",
        enterprise: "Enterprise",
      }}
      items={[
        {
          slug: "clinic",
          title: "Clinic",
          domain: "healthcare",
          hasCaseStudy: true,
          node: (
            <Link id="project-clinic-title" href="/en/projects/clinic/">
              Clinic details
            </Link>
          ),
        },
        {
          slug: "pharmacy",
          title: "Pharmacy",
          domain: "pharmacy",
          hasCaseStudy: false,
          node: <span>Pharmacy details</span>,
        },
      ]}
    />,
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: true })),
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("ProjectArchive", () => {
  it("keeps collapsed project links out of the accessibility tree", () => {
    renderArchive();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show projects" }));
    expect(screen.getByRole("link", { name: "Clinic details" })).toBeVisible();
  });

  it("offers keyboard-operable toggle filters with an announced selection", async () => {
    vi.useRealTimers();
    const user = userEvent.setup();
    renderArchive();
    fireEvent.click(screen.getByRole("button", { name: "Show projects" }));

    const group = screen.getByRole("group", { name: "More projects" });
    expect(
      within(group).getByRole("button", { pressed: true }),
    ).toHaveTextContent("All");
    const healthcare = within(group).getByRole("button", {
      name: /^Healthcare/,
    });
    healthcare.focus();
    await user.keyboard(" ");

    expect(healthcare).toHaveFocus();
    expect(within(group).getByRole("button", { pressed: true })).toBe(
      healthcare,
    );
    expect(within(group).getByRole("button", { name: /^All/ })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it.each([true, false])(
    "respects reduced motion (%s) when revealing a project",
    (reduced) => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: reduced })),
      );
      renderArchive();
      const card = screen.getByText("Clinic details").closest("li");
      if (!card) throw new Error("Missing project card");
      const scroll = vi.fn();
      card.scrollIntoView = scroll;

      fireEvent.click(screen.getByRole("button", { name: "Clinic" }));
      act(() => vi.advanceTimersByTime(120));

      expect(scroll).toHaveBeenCalledWith({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      });
    },
  );

  it("cancels a pending scroll when collapsed or unmounted", () => {
    const { unmount } = renderArchive();
    const card = screen.getByText("Clinic details").closest("li");
    if (!card) throw new Error("Missing project card");
    const scroll = vi.fn();
    card.scrollIntoView = scroll;

    fireEvent.click(screen.getByRole("button", { name: "Clinic" }));
    fireEvent.click(screen.getByRole("button", { name: "Hide projects" }));
    act(() => vi.advanceTimersByTime(120));
    expect(scroll).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Clinic" }));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
    act(() => vi.advanceTimersByTime(120));
    expect(scroll).not.toHaveBeenCalled();
  });
});
