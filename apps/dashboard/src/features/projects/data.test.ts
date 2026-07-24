import { describe, expect, it } from "vitest";
import { getProjects } from "./data.js";

describe("getProjects", () => {
  it("resolves the project rows", async () => {
    const projects = await getProjects();
    expect(projects.length).toBeGreaterThan(0);
  });

  it("links every row to its workspace route", async () => {
    const projects = await getProjects();
    expect(projects.every((p) => p.href === `/projects/${p.id}`)).toBe(true);
  });

  it("keeps completion within 0–100", async () => {
    const projects = await getProjects();
    expect(projects.every((p) => p.pct >= 0 && p.pct <= 100)).toBe(true);
  });
});
