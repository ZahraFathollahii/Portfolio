import { existsSync, readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@/content/profile";
import { assetPath } from "@/lib/paths";
import { getResume } from "@/lib/resume";

vi.mock("node:fs", () => ({ existsSync: vi.fn(), readFileSync: vi.fn() }));

function mockExistingResumes(...paths: string[]) {
  vi.mocked(existsSync).mockImplementation((path) =>
    paths.some((resume) => String(path).endsWith(resume)),
  );
}

describe("getResume", () => {
  beforeEach(() => {
    vi.mocked(existsSync).mockReset();
    vi.mocked(readFileSync)
      .mockReset()
      .mockReturnValue(Buffer.from("test-resume-v1"));
  });

  it("returns the locale's own resume when it exists", () => {
    mockExistingResumes(profile.resume.en, profile.resume.fa);

    expect(getResume("fa")).toEqual({
      href: `${assetPath(profile.resume.fa)}?v=d89a6f1b2b1f`,
      locale: "fa",
    });
  });

  it("falls back to the EN resume when the locale's own is missing", () => {
    mockExistingResumes(profile.resume.en);

    expect(getResume("fa")).toEqual({
      href: `${assetPath(profile.resume.en)}?v=d89a6f1b2b1f`,
      locale: "en",
    });
    expect(readFileSync).toHaveBeenCalledWith(
      expect.stringContaining(profile.resume.en),
    );
  });

  it("returns null when neither file exists", () => {
    mockExistingResumes();

    expect(getResume("fa")).toBeNull();
    expect(getResume("en")).toBeNull();
    expect(readFileSync).not.toHaveBeenCalled();
  });

  it("does not fall back from EN to another locale", () => {
    mockExistingResumes(profile.resume.fa);

    expect(getResume("en")).toBeNull();
  });

  it("keeps the download URL stable until the PDF contents change", () => {
    mockExistingResumes(profile.resume.en);
    const first = getResume("en");

    expect(getResume("en")).toEqual(first);
    vi.mocked(readFileSync).mockReturnValue(Buffer.from("test-resume-v2"));

    const updated = getResume("en");
    expect(updated?.href).not.toBe(first?.href);
    expect(updated?.href.split("?")[0]).toBe(assetPath(profile.resume.en));
    expect(updated?.locale).toBe("en");
  });
});
