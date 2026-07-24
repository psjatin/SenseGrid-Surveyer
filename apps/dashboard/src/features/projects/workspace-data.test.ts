import { describe, expect, it } from "vitest";
import { getProject } from "./workspace-data.js";

describe("getProject", () => {
  it("resolves a known project's detail + overview", async () => {
    const project = await getProject("cprr");
    expect(project).not.toBeNull();
    expect(project?.name).toBeTruthy();
    expect(project?.overview.stats.length).toBeGreaterThan(0);
  });

  it("includes every workspace tab's data", async () => {
    const project = await getProject("cprr");
    expect(project?.surveyDefinitions.length).toBeGreaterThan(0);
    expect(project?.surveyors.length).toBeGreaterThan(0);
    expect(project?.qa.summary.length).toBeGreaterThan(0);
    expect(project?.qa.flags.length).toBeGreaterThan(0);
  });

  it("returns null for an unknown project id", async () => {
    expect(await getProject("does-not-exist")).toBeNull();
  });
});
