import { describe, expect, it } from "vitest";
import { buildBreadcrumbs } from "./breadcrumbs.js";

describe("buildBreadcrumbs", () => {
  it("returns a single current crumb for the dashboard root", () => {
    expect(buildBreadcrumbs("/")).toEqual([{ label: "Dashboard" }]);
  });

  it("labels a top-level route from the nav registry", () => {
    expect(buildBreadcrumbs("/projects")).toEqual([{ label: "Projects" }]);
    expect(buildBreadcrumbs("/reports")).toEqual([{ label: "Reports" }]);
    expect(buildBreadcrumbs("/settings")).toEqual([{ label: "Settings" }]);
  });

  it("links every crumb except the current leaf", () => {
    const crumbs = buildBreadcrumbs("/projects/cprr");
    expect(crumbs[0]).toEqual({ label: "Projects", href: "/projects" });
    expect(crumbs[1]?.href).toBeUndefined();
  });

  it("uses an override to name a dynamic segment without hardcoding it", () => {
    const crumbs = buildBreadcrumbs("/projects/cprr", {
      "/projects/cprr": "Chennai Peripheral Ring Road",
    });
    expect(crumbs).toEqual([
      { label: "Projects", href: "/projects" },
      { label: "Chennai Peripheral Ring Road" },
    ]);
  });

  it("resolves known deep segments and humanizes unknown ones", () => {
    const crumbs = buildBreadcrumbs("/projects/cprr/points", {
      "/projects/cprr": "Chennai Peripheral Ring Road",
    });
    expect(crumbs.map((c) => c.label)).toEqual([
      "Projects",
      "Chennai Peripheral Ring Road",
      "Survey Points",
    ]);
    expect(buildBreadcrumbs("/some/new-area").map((c) => c.label)).toEqual(["Some", "New Area"]);
  });
});
