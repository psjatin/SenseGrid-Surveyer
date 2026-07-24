import { describe, expect, it } from "vitest";
import { getDashboardData } from "./data.js";

describe("getDashboardData", () => {
  it("resolves a fully-populated, typed dashboard payload", async () => {
    const data = await getDashboardData();

    expect(data.kpis.length).toBe(7);
    expect(data.projects.length).toBeGreaterThan(0);
    expect(data.alerts.length).toBeGreaterThan(0);
    expect(data.submissions.length).toBeGreaterThan(0);
    expect(data.activity.length).toBeGreaterThan(0);
    expect(data.liveActivity.length).toBeGreaterThan(0);
  });

  it("gives every map point real coordinates", async () => {
    const { mapPoints } = await getDashboardData();
    expect(mapPoints.length).toBeGreaterThan(0);
    expect(
      mapPoints.every((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng)),
    ).toBe(true);
  });

  it("links every project row to its workspace route", async () => {
    const { projects } = await getDashboardData();
    expect(projects.every((p) => p.href.startsWith("/projects/"))).toBe(true);
  });
});
