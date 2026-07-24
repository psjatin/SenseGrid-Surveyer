import { describe, expect, it } from "vitest";
import { getRecentReports } from "./data.js";

describe("getRecentReports", () => {
  it("resolves recent report files", async () => {
    const reports = await getRecentReports();
    expect(reports.length).toBeGreaterThan(0);
    expect(reports.every((r) => r.ext && r.name)).toBe(true);
  });
});
