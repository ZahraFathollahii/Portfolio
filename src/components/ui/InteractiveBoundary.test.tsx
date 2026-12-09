import { lazy } from "react";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { getT } from "@/i18n/getT";
import { InteractiveBoundary } from "./InteractiveBoundary";

describe("optional interactive content", () => {
  it.each(["en", "fa"] as const)(
    "announces loading and contains a failed import in %s",
    async (locale) => {
      const t = await getT(locale, "common");
      let rejectImport: (error: Error) => void = () => {};
      const Feature = lazy(
        () =>
          new Promise<{ default: () => null }>((_, reject) => {
            rejectImport = reject;
          }),
      );
      const errors = vi.spyOn(console, "error").mockImplementation(() => {});
      try {
        render(
          <>
            <p>Portfolio content</p>
            <InteractiveBoundary
              loading={t("terminal.loading")}
              error={t("terminal.error")}
              reload={t("terminal.reload")}
            >
              <Feature />
            </InteractiveBoundary>
          </>,
        );
        expect(screen.getByRole("status")).toHaveTextContent(
          t("terminal.loading"),
        );
        await act(async () => {
          rejectImport(new Error("Internal chunk URL and stack"));
        });
        expect(await screen.findByRole("alert")).toHaveTextContent(
          t("terminal.error"),
        );
        expect(
          screen.getByRole("button", { name: t("terminal.reload") }),
        ).toBeVisible();
        expect(screen.getByText("Portfolio content")).toBeVisible();
        expect(screen.queryByText("Internal chunk URL and stack")).toBeNull();
        expect(screen.queryByRole("status")).toBeNull();
      } finally {
        errors.mockRestore();
      }
    },
  );
});
