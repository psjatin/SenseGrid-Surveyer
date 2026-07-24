import { describe, expect, it } from "vitest";
import { navSearchSource } from "./search-source.js";

describe("navSearchSource", () => {
  it("returns all navigation pages for an empty query", () => {
    const results = navSearchSource.search("");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((result) => result.kind === "Page")).toBe(true);
    expect(results.map((result) => result.label)).toContain("Projects");
  });

  it("filters by label, case-insensitively", () => {
    const results = navSearchSource.search("REPORT");
    expect(results).toHaveLength(1);
    expect(results[0]?.label).toBe("Reports");
    expect(results[0]?.href).toBe("/reports");
  });

  it("returns nothing for an unmatched query", () => {
    expect(navSearchSource.search("zzz-no-such-page")).toEqual([]);
  });
});
