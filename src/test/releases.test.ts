import { describe, expect, it } from "vitest";

import type { Release } from "@/config";
import { splitReleases } from "@/data/releases";

const make = (version: string): Release => ({
  osName: "Test OS",
  version,
  codename: "x",
  date: "x",
  size: "1 GB",
  downloadUrl: "https://example.com/x.iso",
  summary: "x",
  added: [],
  fixed: [],
});

describe("splitReleases", () => {
  it("treats the first release as the latest and the rest as older", () => {
    const { latest, older } = splitReleases([make("3"), make("2"), make("1")]);
    expect(latest.version).toBe("3");
    expect(older.map((r) => r.version)).toEqual(["2", "1"]);
  });

  it("fails clearly when no release is configured", () => {
    expect(() => splitReleases([])).toThrow();
  });
});
