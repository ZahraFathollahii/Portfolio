import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getClientResources } from "@/i18n/resources";

let frames: FrameRequestCallback[];
let scrollY: number;
let footerTop: number;
let viewportHeight: number;
let footer: HTMLElement;

function flushFrame() {
  const callbacks = frames.splice(0);
  act(() => callbacks.forEach((callback) => callback(0)));
}

function renderControl() {
  render(
    <I18nProvider locale="en" resources={getClientResources("en")}>
      <ScrollToTop />
    </I18nProvider>,
  );
  return screen.getByRole("button", { hidden: true });
}

beforeEach(() => {
  frames = [];
  scrollY = 500;
  footerTop = 1500;
  viewportHeight = 900;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    frames.push(callback);
    return frames.length;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.spyOn(window, "scrollY", "get").mockImplementation(() => scrollY);
  vi.spyOn(window, "innerHeight", "get").mockImplementation(
    () => viewportHeight,
  );
  footer = document.createElement("footer");
  vi.spyOn(footer, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, footerTop, 1200, 100),
  );
  document.body.append(footer);
});

afterEach(() => {
  footer.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ScrollToTop", () => {
  it("stays hidden near the top and appears after scrolling", () => {
    scrollY = 0;
    const button = renderControl();
    expect(button).toHaveAttribute("aria-hidden", "true");
    expect(button).toHaveAttribute("tabindex", "-1");

    scrollY = 500;
    act(() => window.dispatchEvent(new Event("scroll")));
    flushFrame();
    expect(button).toHaveAttribute("aria-hidden", "false");
    expect(button).toHaveAttribute("tabindex", "0");
  });

  it("hides when any part of the footer enters the viewport and returns when it leaves", () => {
    const button = renderControl();
    expect(button).toHaveAttribute("aria-hidden", "false");

    footerTop = viewportHeight - 1;
    act(() => window.dispatchEvent(new Event("scroll")));
    flushFrame();
    expect(button).toHaveAttribute("aria-hidden", "true");
    expect(button).toHaveAttribute("tabindex", "-1");
    expect(button).toHaveClass("pointer-events-none", "opacity-0");

    footerTop = viewportHeight;
    act(() => window.dispatchEvent(new Event("scroll")));
    flushFrame();
    expect(button).toHaveAttribute("aria-hidden", "false");
    expect(button).toHaveAttribute("tabindex", "0");
  });

  it("updates when resizing reveals the footer without scrolling", () => {
    footerTop = 1000;
    const button = renderControl();
    expect(button).toHaveAttribute("aria-hidden", "false");

    viewportHeight = 1100;
    act(() => window.dispatchEvent(new Event("resize")));
    flushFrame();
    expect(button).toHaveAttribute("aria-hidden", "true");
  });
});
